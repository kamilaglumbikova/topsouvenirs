import type { Metadata } from "next";
import { Suspense } from "react";
import { searchProducts } from "@/lib/magento";
import { parseListParams } from "@/lib/list-params";
import { SEARCH_MIN_LENGTH } from "@/lib/search";
import { menuLayout } from "@/config/site";
import { cn } from "@/lib/utils";
import { ProductCard } from "@/components/product/product-card";
import { FilterBar } from "@/components/category/filter-bar";
import { Pagination } from "@/components/category/pagination";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";

export async function generateMetadata({
  searchParams,
}: PageProps<"/search">): Promise<Metadata> {
  const { q } = parseListParams(await searchParams);
  return {
    title: q ? `Hledání: ${q}` : "Hledání",
    // Výsledky hledání nemají být ve vyhledávačích
    robots: { index: false, follow: true },
  };
}

const container = cn(menuLayout === "top" && "mx-auto max-w-7xl px-4 py-6");

const productGrid =
  "grid grid-cols-2 gap-4 sm:grid-cols-[repeat(auto-fill,minmax(210px,1fr))]";

export default function SearchPage(props: PageProps<"/search">) {
  return (
    <Suspense fallback={<SearchSkeleton />}>
      <SearchContent {...props} />
    </Suspense>
  );
}

async function SearchContent({ searchParams }: PageProps<"/search">) {
  const listParams = parseListParams(await searchParams);
  const { q } = listParams;

  return (
    <div className={container}>
      <Breadcrumbs className="mb-3" items={[]} current="Hledání" />

      <h1 className="text-[clamp(30px,4vw,46px)] leading-[1.08] font-extrabold text-balance">
        {q ? <>Výsledky pro „{q}“</> : "Hledání"}
      </h1>

      {!q ? (
        <p className="py-16 text-center text-subtle">
          Zadejte, co hledáte, do vyhledávacího pole nahoře.
        </p>
      ) : q.length < SEARCH_MIN_LENGTH ? (
        <p className="py-16 text-center text-subtle">
          Zadejte prosím aspoň {SEARCH_MIN_LENGTH} znaky.
        </p>
      ) : (
        <SearchResults q={q} listParams={listParams} />
      )}
    </div>
  );
}

async function SearchResults({
  q,
  listParams,
}: {
  q: string;
  listParams: ReturnType<typeof parseListParams>;
}) {
  const list = await searchProducts(q, listParams);
  const filtered = Object.values(listParams.filters).some((v) => v.length);

  if (!list.items.length && !filtered) {
    return (
      <p className="py-16 text-center text-subtle">
        Pro „{q}“ jsme nic nenašli. Zkuste jiné slovo nebo kód produktu.
      </p>
    );
  }

  return (
    <div className="mt-4">
      <FilterBar
        filters={list.filters}
        params={listParams}
        pathname="/search"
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
        pathname="/search"
      />
    </div>
  );
}

function SearchSkeleton() {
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
