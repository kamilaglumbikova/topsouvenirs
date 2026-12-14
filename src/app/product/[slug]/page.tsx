import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Phone } from "lucide-react";
import { getProduct, getSimilarProducts } from "@/lib/magento";
import { getCurrency, getExchangeRate } from "@/lib/magento/currency";
import type { ProductDetail } from "@/lib/magento/types";
import { pick, toDescription } from "@/lib/seo";
import { formatPrice } from "@/lib/format";
import { menuLayout, siteInfo } from "@/config/site";
import { cn } from "@/lib/utils";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import CarouselProducts from "@/components/layout/carousel-products";
import { AddToCart } from "@/components/cart/add-to-cart";
import { StockStatus } from "@/components/product/product-card";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductTabs } from "@/components/product/product-tabs";
import { FreeShippingMeter } from "@/components/product/free-shipping-meter";

export async function generateMetadata({
  params,
}: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};

  return {
    title: pick(product.meta.title, product.name),
    description:
      pick(product.meta.description) ??
      toDescription(product.shortDescription ?? product.description?.html),
    keywords: pick(product.meta.keywords),
    alternates: { canonical: `/product/${product.url_key}` },
    openGraph: { images: product.images.slice(0, 1).map((i) => i.url) },
  };
}

// Bez levého menu je stránka přes celou šířku main, proto si drží vlastní kontejner
const container = cn(menuLayout === "top" && "mx-auto max-w-7xl px-4 py-6");

export default function ProductPage(props: PageProps<"/product/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductContent {...props} />
    </Suspense>
  );
}

async function ProductContent({ params }: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const currency = await getCurrency();
  const [similar, rate] = await Promise.all([
    getSimilarProducts(product),
    getExchangeRate(currency),
  ]);
  const price = product.price_range.minimum_price.final_price;
  const categoryHref =
    product.category && `/category/${product.category.url_key}`;

  // Parametry: v Magentu zatím nejsou rozměr ani materiál, jen kód a balení
  const specs: { label: string; value: React.ReactNode }[] = [
    { label: "Kód", value: product.sku },
    { label: "V balení", value: `${product.minQty} ks` },
    ...(product.category && categoryHref
      ? [
          {
            label: "Kategorie",
            value: (
              <Link href={categoryHref} className="hover:text-brand">
                {product.category.name}
              </Link>
            ),
          },
        ]
      : []),
  ];

  const tabs = [
    ...(product.description?.html
      ? [
          {
            value: "popis",
            label: "Popis",
            content: (
              <div
                className="space-y-3 [&_a]:text-brand [&_a]:underline [&_li]:ml-5 [&_ul]:list-disc"
                dangerouslySetInnerHTML={{ __html: product.description.html }}
              />
            ),
          },
        ]
      : []),
    {
      value: "parametry",
      label: "Parametry",
      content: <Params items={specs} />,
    },
    {
      value: "doprava",
      label: "Doprava a platba",
      content: (
        <div className="space-y-3">
          {siteInfo.shippingInfo.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <p>
            <Link
              href={siteInfo.shippingLink.href}
              className="font-semibold text-brand hover:underline"
            >
              {siteInfo.shippingLink.label}
            </Link>
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className={container}>
      <ProductJsonLd product={product} />

      <Breadcrumbs
        className="mb-4"
        items={
          product.category && categoryHref
            ? [{ name: product.category.name, href: categoryHref }]
            : []
        }
        current={product.name}
      />

      <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <ProductGallery images={product.images} />

        <div className="flex flex-col gap-4">
          <h1 className="text-[clamp(26px,3vw,36px)] leading-[1.12] font-extrabold text-balance">
            {product.name}
          </h1>
          {product.inStock !== undefined && (
            <StockStatus inStock={product.inStock} />
          )}

          <Params items={specs} />

          <div className="flex flex-col gap-3.5 rounded-[18px] border bg-card p-4.5">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <b className="font-heading text-[32px] leading-none font-extrabold text-price">
                {formatPrice(price.value, price.currency)}
              </b>
              <span className="text-sm text-subtle">/ ks</span>
            </div>
            <AddToCart
              sku={product.sku}
              name={product.name}
              minQty={product.minQty}
              disabled={product.inStock === false}
              size="lg"
            />
            <FreeShippingMeter
              limit={siteInfo.freeShippingFrom * rate}
              currency={currency}
            />
          </div>

          <div className="flex items-center gap-3 rounded-[14px] bg-soft px-3.5 py-3 text-sm text-subtle">
            <Phone className="size-5 shrink-0 text-brand" aria-hidden />
            <p>
              <b className="block font-semibold text-foreground">
                Odebíráte větší množství?
              </b>
              Zavolejte{" "}
              <a
                href={`tel:${siteInfo.phone.replace(/\s/g, "")}`}
                className="whitespace-nowrap hover:text-brand"
              >
                {siteInfo.phone}
              </a>{" "}
              nebo napište na{" "}
              <a href={`mailto:${siteInfo.email}`} className="hover:text-brand">
                {siteInfo.email}
              </a>
            </p>
          </div>
        </div>
      </div>

      <ProductTabs tabs={tabs} />

      <CarouselProducts
        title="Ze stejné série"
        products={similar}
        link={
          categoryHref
            ? { label: "Celá kategorie", href: categoryHref }
            : undefined
        }
        className="mt-12"
      />
    </div>
  );
}

function Params({
  items,
}: {
  items: { label: string; value: React.ReactNode }[];
}) {
  return (
    <dl className="grid grid-cols-[max-content_minmax(0,1fr)] gap-x-5 gap-y-1.5 text-[15px]">
      {items.map((item) => (
        <div key={item.label} className="contents">
          <dt className="text-subtle">{item.label}</dt>
          <dd className="font-medium">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

// Strukturovaná data pro Google (cena, dostupnost, fotky)
function ProductJsonLd({ product }: { product: ProductDetail }) {
  const price = product.price_range.minimum_price.final_price;
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    image: product.images.map((i) => i.url),
    description: toDescription(product.description?.html, 5000),
    offers: {
      "@type": "Offer",
      price: price.value,
      priceCurrency: price.currency,
      availability:
        product.inStock === false
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
    },
  };
  return (
    <script
      type="application/ld+json"
      // "<" escapujeme, aby text z Magenta nemohl ukončit <script>
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

function ProductSkeleton() {
  return (
    <div className={cn(container, "animate-pulse")}>
      <div className="mb-4 h-4 w-56 rounded bg-muted" />
      <div className="grid gap-8 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <div className="aspect-5/4 rounded-[20px] bg-sand" />
        <div className="flex flex-col gap-4">
          <div className="h-10 w-3/4 rounded-lg bg-muted" />
          <div className="h-4 w-24 rounded bg-muted" />
          <div className="h-16 w-1/2 rounded bg-muted" />
          <div className="h-44 rounded-[18px] bg-soft" />
        </div>
      </div>
    </div>
  );
}
