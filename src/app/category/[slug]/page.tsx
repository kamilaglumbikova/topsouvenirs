import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getCategory, getCategoryProducts } from "@/lib/magento";
import { parseListParams } from "@/lib/list-params";
import { pick, toDescription } from "@/lib/seo";
import { menuLayout } from "@/config/site";
import { cn } from "@/lib/utils";
import { ProductCard } from "@/components/product/product-card";
import { FilterBar } from "@/components/category/filter-bar";
import { Pagination } from "@/components/category/pagination";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";

export async function generateMetadata({
  params,
}: PageProps<"/category/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategory(slug);
  if (!category) return {};

  return {
    title: pick(category.meta.title, category.name),
    description:
      pick(category.meta.description) ?? toDescription(category.description),
    keywords: pick(category.meta.keywords),
    alternates: { canonical: `/category/${category.url_key}` },
  };
}

// Bez levého menu je stránka přes celou šířku main, proto si drží vlastní kontejner
const container = cn(menuLayout === "top" && "mx-auto max-w-7xl px-4 py-6");

const productGrid =
  "grid grid-cols-2 gap-4 sm:grid-cols-[repeat(auto-fill,minmax(210px,1fr))]";

export default function CategoryPage(props: PageProps<"/category/[slug]">) {
  return (
    <Suspense fallback={<CategorySkeleton />}>
      <CategoryContent {...props} />
    </Suspense>
  );
}

async function CategoryContent({
  params,
  searchParams,
}: PageProps<"/category/[slug]">) {
  const { slug } = await params;
  const category = await getCategory(slug);
  if (!category) notFound();

  const listParams = parseListParams(await searchParams);
  const list = await getCategoryProducts(category.uid, listParams);
  const pathname = `/category/${category.url_key}`;

  return (
    <div className={container}>
      <Breadcrumbs
        className="mb-3"
        items={category.breadcrumbs.map((b) => ({
          name: b.name,
          href: `/category/${b.url_key}`,
        }))}
        current={category.name}
      />

      <h1 className="text-[clamp(30px,4vw,46px)] leading-[1.08] font-extrabold text-balance">
        {category.name}
      </h1>
      {category.description && (
        <div
          className="mt-1.5 max-w-[70ch] text-subtle"
          dangerouslySetInnerHTML={{ __html: category.description }}
        />
      )}

      <div className="mt-4">
        <FilterBar
          filters={list.filters}
          params={listParams}
          pathname={pathname}
          shown={list.items.length}
          total={list.total}
          sortOptions={list.sortOptions}
          defaultSort={list.defaultSort}
        />

        {list.items.length > 0 ? (
          <ul className={productGrid}>
            {list.items.map((p) => (
              <li key={p.uid} className="flex">
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-16 text-center text-subtle">
            Žádné produkty neodpovídají filtrům.
          </p>
        )}

        <Pagination
          currentPage={list.currentPage}
          totalPages={list.totalPages}
          params={listParams}
          pathname={pathname}
        />
      </div>
    </div>
  );
}

function CategorySkeleton() {
  return (
    <div className={cn(container, "animate-pulse")}>
      <div className="mb-3 h-4 w-40 rounded bg-muted" />
      <div className="h-11 w-64 rounded-lg bg-muted" />
      <div className="mt-4 mb-4 h-15 rounded-[14px] bg-soft" />
      <div className={productGrid}>
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="aspect-[4/5] rounded-2xl bg-muted" />
        ))}
      </div>
    </div>
  );
}
