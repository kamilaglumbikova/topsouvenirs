import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { MagentoError, magentoFetch } from "./client";
import { getCurrency, getExchangeRate } from "./currency";
import type { Currency } from "@/lib/currency";
import {
  CategoryByUrlKeyQuery,
  CatalogPageQuery,
  CategoryCountsQuery,
  CmsPageMetaQuery,
  CmsPageQuery,
  MenuCategoriesQuery,
  PopularCategoriesQuery,
  ProductByUrlKeyQuery,
  ProductListQuery,
  SearchSuggestionsQuery,
  StoreConfigQuery,
} from "./queries";
import { CheckoutCountryQuery } from "./checkout-queries";
import { banners } from "./mock-data";
import { siteInfo } from "@/config/site";
import { SEARCH_MIN_LENGTH, type SearchSuggestions } from "@/lib/search";
import type {
  Category,
  CategoryDetail,
  CategoryTile,
  CmsPage,
  Country,
  ListParams,
  MenuItem,
  Product,
  ProductDetail,
  ProductList,
} from "./types";
import type {
  ProductAttributeFilterInput,
  ProductAttributeSortInput,
} from "@/gql/graphql";

// Magento vrací skoro všechno jako nullable. Tady to převedeme na naše čisté typy,
// takže komponenty (ProductCard apod.) se nemusí měnit.
type MagentoProduct = {
  uid: string;
  sku?: string | null;
  name?: string | null;
  url_key?: string | null;
  small_image?: { url?: string | null; label?: string | null } | null;
  price_range: {
    minimum_price: {
      final_price: { value?: number | null; currency?: string | null };
    };
  };
  description?: { html: string } | null;
  stock_status?: string | null;
  min_sale_qty?: number | null;
};

function toProduct(p: MagentoProduct): Product {
  const price = p.price_range.minimum_price.final_price;
  return {
    uid: p.uid,
    sku: p.sku ?? "",
    name: p.name ?? "",
    url_key: p.url_key ?? "",
    small_image: {
      url: p.small_image?.url ?? "",
      label: p.small_image?.label ?? p.name ?? "",
    },
    price_range: {
      minimum_price: {
        final_price: {
          value: price.value ?? 0,
          currency: price.currency ?? "CZK",
        },
      },
    },
    description: p.description ? { html: p.description.html } : undefined,
    inStock: p.stock_status ? p.stock_status === "IN_STOCK" : undefined,
    minQty: p.min_sale_qty || 1,
  };
}

const notNull = <T>(x: T | null | undefined): x is T => x != null;

type MagentoMenuCategory = {
  uid: string;
  name?: string | null;
  url_key?: string | null;
  include_in_menu?: number | null;
  position?: number | null;
  children?: (MagentoMenuCategory | null)[] | null;
};

function toMenu(
  items: (MagentoMenuCategory | null)[] | null | undefined,
): MenuItem[] {
  return (items ?? [])
    .filter(notNull)
    .filter((c) => c.include_in_menu !== 0)
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
    .map((c) => ({
      uid: c.uid,
      name: c.name ?? "",
      url_key: c.url_key ?? "",
      children: toMenu(c.children),
    }));
}

// Strom kategorií pro menu (2 úrovně, seřazené podle pozice v adminu)
export async function getMenu(): Promise<MenuItem[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("categories");

  const data = await magentoFetch(MenuCategoriesQuery);
  return toMenu(data.categories?.items?.[0]?.children);
}

// Ploché pole hlavních kategorií (používá getTopProducts)
export async function getCategories(): Promise<Category[]> {
  const menu = await getMenu();
  return menu.map(({ uid, name, url_key }) => ({ uid, name, url_key }));
}

export async function getCategory(
  urlKey: string,
): Promise<CategoryDetail | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("categories");

  const data = await magentoFetch(CategoryByUrlKeyQuery, { urlKey });
  const c = data.categories?.items?.[0];
  if (!c) return null;

  return {
    uid: c.uid,
    name: c.name ?? "",
    url_key: c.url_key ?? "",
    description: c.description ?? undefined,
    image: c.image ?? undefined,
    productCount: c.product_count ?? 0,
    meta: {
      title: c.meta_title ?? undefined,
      description: c.meta_description ?? undefined,
      keywords: c.meta_keywords ?? undefined,
    },
    breadcrumbs: (c.breadcrumbs ?? []).filter(notNull).map((b) => ({
      uid: b.category_uid,
      name: b.category_name ?? "",
      url_key: b.category_url_key ?? "",
    })),
  };
}

// Převod parametrů z URL na Magento filtr.
// price "10_20" → { from: "10", to: "20" }, ostatní atributy → { in: [...] }
// Rozsahy cen Magento nabízí ve zvolené měně, ale filtr čte v základní měně
// obchodu, proto je přepočteme zpět kurzem `rate`.
function toMagentoFilter(
  categoryUid: string | undefined,
  filters: ListParams["filters"],
  rate: number,
) {
  const toBase = (v: string) =>
    String(Math.round((Number(v) / rate) * 100) / 100);
  const filter: Record<string, unknown> = categoryUid
    ? { category_uid: { eq: categoryUid } }
    : {};
  for (const [code, values] of Object.entries(filters)) {
    if (!values.length) continue;
    if (code === "price") {
      const [from, to] = values[0].split("_");
      filter.price = {
        ...(from && { from: toBase(from) }),
        ...(to && { to: toBase(to) }),
      };
    } else {
      filter[code] = { in: values };
    }
  }
  // Filtrovatelné atributy se v Magentu nastavují v adminu, proto je typ obecný
  return filter as ProductAttributeFilterInput;
}

// Společný výpis produktů pro kategorii i vyhledávání.
// Měna je parametr, aby byla součástí klíče cache (každá měna má vlastní záznam).
async function getProducts(
  scope: { categoryUid?: string; search?: string },
  params: ListParams,
  pageSize: number,
  currency: Currency,
): Promise<ProductList> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");

  const sort = params.sort
    ? ({
        [params.sort]: params.dir === "desc" ? "DESC" : "ASC",
      } as ProductAttributeSortInput)
    : undefined;

  const rate = await getExchangeRate(currency);
  const { products } = await magentoFetch(
    ProductListQuery,
    {
      search: scope.search,
      filter: toMagentoFilter(scope.categoryUid, params.filters, rate),
      sort,
      pageSize,
      currentPage: params.page,
    },
    { currency },
  );

  return {
    items: (products?.items ?? []).filter(notNull).map(toProduct),
    total: products?.total_count ?? 0,
    currentPage: products?.page_info?.current_page ?? 1,
    totalPages: products?.page_info?.total_pages ?? 1,
    filters: (products?.aggregations ?? [])
      .filter(notNull)
      // V kategorii je filtr kategorií zbytečný (máme menu), ve vyhledávání se hodí
      .filter((a) => !scope.categoryUid || a.attribute_code !== "category_uid")
      .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
      .map((a) => ({
        code: a.attribute_code,
        label: a.label ?? a.attribute_code,
        options: (a.options ?? []).filter(notNull).map((o) => ({
          label: o.label ?? o.value,
          value: o.value,
          count: o.count ?? 0,
        })),
      })),
    ...sorting(products?.sort_fields, Boolean(scope.search)),
  };
}

// Při hledání Magento bez parametru sort řadí podle relevance, ale v sort_fields
// ji nevrací (a jako výchozí uvádí "position"). Proto relevanci doplníme sami
// a pozici v kategorii, která tu nedává smysl, vynecháme.
function sorting(
  fields:
    | {
        default?: string | null;
        options?:
          ({ label?: string | null; value?: string | null } | null)[] | null;
      }
    | null
    | undefined,
  isSearch: boolean,
) {
  const options = (fields?.options ?? [])
    .filter(notNull)
    .map((o) => ({ label: o.label ?? "", value: o.value ?? "" }));
  if (!isSearch) {
    return { sortOptions: options, defaultSort: fields?.default ?? "position" };
  }
  return {
    sortOptions: [
      { label: "Nejrelevantnější", value: "relevance" },
      ...options.filter(
        (o) => o.value !== "position" && o.value !== "relevance",
      ),
    ],
    defaultSort: "relevance",
  };
}

export async function getCategoryProducts(
  categoryUid: string,
  params: ListParams,
  pageSize = 40,
): Promise<ProductList> {
  return getProducts({ categoryUid }, params, pageSize, await getCurrency());
}

// Fulltextové hledání v Magentu (products(search: ...)); výchozí řazení je
// podle relevance
export async function searchProducts(
  search: string,
  params: ListParams,
  pageSize = 40,
): Promise<ProductList> {
  return getProducts({ search }, params, pageSize, await getCurrency());
}

// Našeptávač v hlavičce. Stejné výrazy se opakují, proto krátká cache.
export async function getSearchSuggestions(
  query: string,
  limit = 6,
): Promise<SearchSuggestions> {
  return loadSearchSuggestions(query, limit, await getCurrency());
}

async function loadSearchSuggestions(
  query: string,
  limit: number,
  currency: Currency,
): Promise<SearchSuggestions> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");

  const search = query.trim();
  if (search.length < SEARCH_MIN_LENGTH)
    return { query: search, total: 0, products: [], categories: [] };

  const { products, categories } = await magentoFetch(
    SearchSuggestionsQuery,
    { search, pageSize: limit },
    { currency },
  );

  return {
    query: search,
    total: products?.total_count ?? 0,
    products: (products?.items ?? [])
      .filter(notNull)
      .map(toProduct)
      .map((p) => ({
        uid: p.uid,
        sku: p.sku,
        name: p.name,
        url_key: p.url_key,
        image: p.small_image.url || undefined,
        price: p.price_range.minimum_price.final_price,
      })),
    categories: (categories?.items ?? [])
      .filter(notNull)
      .filter((c) => c.include_in_menu !== 0 && c.url_key)
      .sort((a, b) => (b.product_count ?? 0) - (a.product_count ?? 0))
      .slice(0, 4)
      .map((c) => ({ uid: c.uid, name: c.name ?? "", url_key: c.url_key! })),
  };
}

// Pro homepage carousel: produkty z kategorie podle url_key
export async function getProductsByCategory(
  urlKey: string,
  pageSize = 24,
): Promise<Product[]> {
  const category = await getCategory(urlKey);
  if (!category) return [];
  const list = await getCategoryProducts(
    category.uid,
    { filters: {}, page: 1 },
    pageSize,
  );
  return list.items;
}

export async function getProduct(
  urlKey: string,
): Promise<ProductDetail | null> {
  return loadProduct(urlKey, await getCurrency());
}

async function loadProduct(
  urlKey: string,
  currency: Currency,
): Promise<ProductDetail | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");

  const data = await magentoFetch(
    ProductByUrlKeyQuery,
    { urlKey },
    { currency },
  );
  const p = data.products?.items?.[0];
  if (!p) return null;

  const product = toProduct(p);
  const images = (p.media_gallery ?? [])
    .filter(notNull)
    .filter((m) => !m.disabled && m.url)
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
    .map((m) => ({ url: m.url!, label: m.label || product.name }));
  // Produkt bez galerie: aspoň malý obrázek
  if (!images.length && product.small_image.url)
    images.push(product.small_image);

  // Kategorie s nejvyšší úrovní je ta nejkonkrétnější
  const category = (p.categories ?? [])
    .filter(notNull)
    .filter((c) => c.url_key)
    .sort((a, b) => (b.level ?? 0) - (a.level ?? 0))[0];

  return {
    ...product,
    images,
    shortDescription: p.short_description?.html || undefined,
    category: category && {
      uid: category.uid,
      name: category.name ?? "",
      url_key: category.url_key!,
    },
    meta: {
      title: p.meta_title ?? undefined,
      description: p.meta_description ?? undefined,
      keywords: p.meta_keyword ?? undefined,
    },
    related: (p.related_products ?? []).filter(notNull).map(toProduct),
  };
}

// "Ze stejné série": související produkty z adminu, jinak další produkty
// ze stejné kategorie (bez aktuálního produktu)
export async function getSimilarProducts(
  product: ProductDetail,
  limit = 10,
): Promise<Product[]> {
  if (product.related.length) return product.related.slice(0, limit);
  if (!product.category) return [];
  const list = await getCategoryProducts(
    product.category.uid,
    { filters: {}, page: 1 },
    limit + 1,
  );
  return list.items.filter((p) => p.uid !== product.uid).slice(0, limit);
}

// Magento nemá "top produkty" jako takové. Zatím bereme první kategorii z menu.
// Později: založ v Magentu skrytou kategorii "Top produkty" a dej její url_key do .env.
export async function getTopProducts(limit = 15): Promise<Product[]> {
  const urlKey =
    process.env.MAGENTO_TOP_CATEGORY ?? (await getCategories())[0]?.url_key;
  if (!urlKey) return [];
  return getProductsByCategory(urlKey, limit);
}

// Náhodné produkty z celého katalogu (zatím místo "Novinek": Magento neumí
// řadit podle data přidání). Výběr se drží v cache hodinu, pak se vylosuje nový.
export async function getRandomProducts(limit = 10): Promise<Product[]> {
  const picks = await pickRandomCatalogPages(limit);
  return loadCatalogPages(picks, await getCurrency());
}

// Losování je zvlášť (bez měny), aby obě měny ukazovaly stejné produkty
async function pickRandomCatalogPages(limit: number): Promise<number[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  const first = await magentoFetch(CatalogPageQuery, {
    pageSize: 1,
    currentPage: 1,
  });
  const total = first.products?.total_count ?? 0;

  // Náhodná různá pořadí v katalogu; každé načteme jako stránku o 1 produktu
  const picks = new Set<number>();
  while (picks.size < Math.min(limit, total))
    picks.add(Math.floor(Math.random() * total) + 1);
  return [...picks];
}

async function loadCatalogPages(
  picks: number[],
  currency: Currency,
): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  const pages = await Promise.all(
    picks.map((page) =>
      magentoFetch(
        CatalogPageQuery,
        { pageSize: 1, currentPage: page },
        { currency },
      ),
    ),
  );
  return pages
    .map((d) => d.products?.items?.[0])
    .filter(notNull)
    .map(toProduct);
}

// Oblíbené kategorie na homepage: ty ze siteInfo.popularCategories, jinak
// kategorie z menu s nejvíce produkty. Magento kategoriím obrázky zatím nemá,
// proto jako záložní obrázek bereme fotku prvního produktu kategorie.
export async function getPopularCategories(limit = 8): Promise<CategoryTile[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("categories");

  let urlKeys = siteInfo.popularCategories;
  if (!urlKeys.length) {
    const counts = await magentoFetch(CategoryCountsQuery);
    urlKeys = (counts.categories?.items?.[0]?.children ?? [])
      .filter(notNull)
      .filter((c) => c.include_in_menu !== 0 && c.url_key)
      .sort((a, b) => (b.product_count ?? 0) - (a.product_count ?? 0))
      .slice(0, limit)
      .map((c) => c.url_key!);
  }
  if (!urlKeys.length) return [];

  const data = await magentoFetch(PopularCategoriesQuery, { urlKeys });
  const tiles = (data.categories?.items ?? []).filter(notNull).map((c) => {
    const photo = c.products?.items?.[0]?.small_image;
    // image kategorie bývá podle verze Magenta i relativní cesta; bereme jen celou URL
    const image = c.image?.startsWith("http")
      ? { url: c.image, label: c.name ?? "" }
      : photo?.url
        ? { url: photo.url, label: photo.label ?? c.name ?? "" }
        : undefined;
    return {
      uid: c.uid,
      name: c.name ?? "",
      url_key: c.url_key ?? "",
      productCount: c.product_count ?? 0,
      image,
    };
  });

  // Magento vrací kategorie v pořadí podle sebe, ne podle filtru
  return urlKeys
    .map((key) => tiles.find((t) => t.url_key === key))
    .filter(notNull);
}

// Bannery zatím zůstávají jako demo data (v Magentu později CMS bloky).
export async function getBanners() {
  return banners;
}

// Nastavení obchodu: logo + výchozí SEO. Mění se zřídka, proto cache na dny.
export async function getStoreConfig() {
  "use cache";
  cacheLife("days");
  cacheTag("store-config");

  const { storeConfig } = await magentoFetch(StoreConfigQuery);
  return storeConfig ?? null;
}

export async function getStoreLogo() {
  const c = await getStoreConfig();
  if (!c?.header_logo_src || !c.secure_base_media_url) return null;

  // Rozměry musí odpovídat skutečnému poměru stran loga, jinak Next hlásí
  // "width or height modified". Ideálně je nastavit v Magento adminu
  // (Content > Design > Configuration > Header > Logo Image Width/Height).
  // Z Magenta je bereme jen když jsou vyplněné oba, jinak by se míchal
  // nastavený rozměr se záložním a poměr stran by neseděl.
  const dims =
    c.logo_width && c.logo_height
      ? { width: c.logo_width, height: c.logo_height }
      : { width: 291, height: 82 };

  return {
    src: `${c.secure_base_media_url}logo/${c.header_logo_src}`,
    alt: c.logo_alt || c.store_name || "Logo",
    ...dims,
  };
}

export async function getCmsPageMeta(identifier: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("cms");

  const { cmsPage } = await magentoFetch(CmsPageMetaQuery, { identifier });
  return cmsPage ?? null;
}

// CMS stránka z Magenta podle URL klíče (např. "jak-nakupovat").
// Vypnutou nebo neexistující stránku Magento nevrátí → null (404).
export async function getCmsPage(identifier: string): Promise<CmsPage | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("cms");

  try {
    const { cmsPage: p } = await magentoFetch(CmsPageQuery, { identifier });
    if (!p) return null;
    return {
      identifier: p.identifier ?? identifier,
      urlKey: p.url_key ?? identifier,
      title: p.title ?? "",
      heading: p.content_heading?.trim() || p.title || "",
      // Prázdné odstavce (<p>&nbsp;</p>) se v Magentu používají jako mezery;
      // odsazení řešíme styly, takže by dělaly zbytečně velké díry
      content: (p.content ?? "").replace(/<p>(\s|&nbsp;|\u00a0)*<\/p>/g, ""),
      meta: {
        title: p.meta_title ?? undefined,
        description: p.meta_description ?? undefined,
        keywords: p.meta_keywords ?? undefined,
      },
    };
  } catch (error) {
    if (error instanceof MagentoError && error.notFound) return null;
    throw error;
  }
}

// Země pro adresní formulář v pokladně (seznam je v config/site.ts)
export async function getCheckoutCountries(): Promise<Country[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("store-config");

  return Promise.all(
    siteInfo.checkoutCountries.map(async (code) => {
      const { country, storeConfig } = await magentoFetch(
        CheckoutCountryQuery,
        { code },
      );
      const regionRequired = storeConfig?.countries_with_required_region
        ?.split(",")
        .includes(code);
      return {
        code,
        name: country?.full_name_locale ?? code,
        regions: regionRequired
          ? (country?.available_regions ?? [])
              .filter(notNull)
              .map((r) => ({ id: r.id ?? 0, name: r.name ?? "" }))
          : [],
      };
    }),
  );
}
