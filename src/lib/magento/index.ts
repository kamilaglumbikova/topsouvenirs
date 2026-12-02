import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { magentoFetch } from "./client";
import {
  CategoryByUrlKeyQuery,
  CmsPageMetaQuery,
  MenuCategoriesQuery,
  ProductByUrlKeyQuery,
  ProductListQuery,
  StoreConfigQuery,
} from "./queries";
import { banners } from "./mock-data";
import type {
  Category,
  CategoryDetail,
  ListParams,
  MenuItem,
  Product,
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
function toMagentoFilter(categoryUid: string, filters: ListParams["filters"]) {
  const filter: Record<string, unknown> = { category_uid: { eq: categoryUid } };
  for (const [code, values] of Object.entries(filters)) {
    if (!values.length) continue;
    if (code === "price") {
      const [from, to] = values[0].split("_");
      filter.price = { ...(from && { from }), ...(to && { to }) };
    } else {
      filter[code] = { in: values };
    }
  }
  // Filtrovatelné atributy se v Magentu nastavují v adminu, proto je typ obecný
  return filter as ProductAttributeFilterInput;
}

export async function getCategoryProducts(
  categoryUid: string,
  params: ListParams,
  pageSize = 12,
): Promise<ProductList> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");

  const sort = params.sort
    ? ({
        [params.sort]: params.dir === "desc" ? "DESC" : "ASC",
      } as ProductAttributeSortInput)
    : undefined;

  const { products } = await magentoFetch(ProductListQuery, {
    filter: toMagentoFilter(categoryUid, params.filters),
    sort,
    pageSize,
    currentPage: params.page,
  });

  return {
    items: (products?.items ?? []).filter(notNull).map(toProduct),
    total: products?.total_count ?? 0,
    currentPage: products?.page_info?.current_page ?? 1,
    totalPages: products?.page_info?.total_pages ?? 1,
    filters: (products?.aggregations ?? [])
      .filter(notNull)
      .filter((a) => a.attribute_code !== "category_uid") // kategorie máme v menu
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
    sortOptions: (products?.sort_fields?.options ?? [])
      .filter(notNull)
      .map((o) => ({ label: o.label ?? "", value: o.value ?? "" })),
    defaultSort: products?.sort_fields?.default ?? "position",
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

export async function getProduct(urlKey: string): Promise<Product | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");

  const data = await magentoFetch(ProductByUrlKeyQuery, { urlKey });
  const p = data.products?.items?.[0];
  return p ? toProduct(p) : null;
}

// Magento nemá "top produkty" jako takové. Zatím bereme první kategorii z menu.
// Později: založ v Magentu skrytou kategorii "Top produkty" a dej její url_key do .env.
export async function getTopProducts(limit = 15): Promise<Product[]> {
  const urlKey =
    process.env.MAGENTO_TOP_CATEGORY ?? (await getCategories())[0]?.url_key;
  if (!urlKey) return [];
  return getProductsByCategory(urlKey, limit);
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

  return {
    src: `${c.secure_base_media_url}logo/${c.header_logo_src}`,
    alt: c.logo_alt || c.store_name || "Logo",
    width: c.logo_width ?? 180,
    height: c.logo_height ?? 48,
  };
}

export async function getCmsPageMeta(identifier: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("cms");

  const { cmsPage } = await magentoFetch(CmsPageMetaQuery, { identifier });
  return cmsPage ?? null;
}
