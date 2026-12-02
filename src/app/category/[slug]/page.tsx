import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getCategory, getCategoryProducts } from "@/lib/magento";
import { parseListParams } from "@/lib/list-params";
import { pick, toDescription } from "@/lib/seo";
import { ProductCard } from "@/components/product/product-card";
import { FilterBar } from "@/components/category/filter-bar";
import { Pagination } from "@/components/category/pagination";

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

// Stránka sama je jen "skořápka". Obsah závisí na URL (slug, filtry),
// proto je v <Suspense> a skeleton se ukáže okamžitě.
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
    <div className="mx-auto max-w-7xl px-4 py-6">
      {/* Drobečková navigace */}
      <nav
        aria-label="Drobečková navigace"
        className="mb-4 text-sm text-muted-foreground"
      >
        <Link href="/" className="hover:underline">
          Domů
        </Link>
        {category.breadcrumbs.map((b) => (
          <span key={b.uid}>
            {" / "}
            <Link href={`/category/${b.url_key}`} className="hover:underline">
              {b.name}
            </Link>
          </span>
        ))}
        {" / "}
        <span className="text-foreground">{category.name}</span>
      </nav>

      <h1 className="text-3xl font-bold">{category.name}</h1>
      {category.description && (
        <div
          className="prose mt-3 max-w-none text-muted-foreground"
          dangerouslySetInnerHTML={{ __html: category.description }}
        />
      )}

      <div className="mt-8">
        <FilterBar
          filters={list.filters}
          params={listParams}
          pathname={pathname}
          total={list.total}
          sortOptions={list.sortOptions}
          defaultSort={list.defaultSort}
        />

        {list.items.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
            {list.items.map((p) => (
              <ProductCard key={p.uid} product={p} />
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-muted-foreground">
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
    <div className="mx-auto max-w-7xl animate-pulse px-4 py-6">
      <div className="mb-4 h-4 w-48 rounded bg-muted" />
      <div className="h-9 w-64 rounded bg-muted" />
      <div className="mt-8 mb-6 flex gap-2 border-b pb-4">
        <div className="h-8 w-24 rounded-full bg-muted" />
        <div className="h-8 w-24 rounded-full bg-muted" />
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="aspect-square rounded-lg bg-muted" />
        ))}
      </div>
    </div>
  );
}
