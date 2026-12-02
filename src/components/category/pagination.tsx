import Link from "next/link";
import type { ListParams } from "@/lib/magento/types";
import { listHref } from "@/lib/list-params";
import { cn } from "@/lib/utils";

export function Pagination({
  currentPage,
  totalPages,
  params,
  pathname,
}: {
  currentPage: number;
  totalPages: number;
  params: ListParams;
  pathname: string;
}) {
  if (totalPages <= 1) return null;

  // 1 … 4 5 [6] 7 8 … 12
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 2,
  );

  const item =
    "flex h-9 min-w-9 items-center justify-center rounded-md border px-3 text-sm";

  return (
    <nav
      aria-label="Stránkování"
      className="mt-10 flex flex-wrap items-center justify-center gap-1"
    >
      {currentPage > 1 && (
        <Link
          href={listHref(pathname, params, { page: currentPage - 1 })}
          className={item}
          rel="prev"
        >
          ‹ Předchozí
        </Link>
      )}
      {pages.map((p, i) => (
        <span key={p} className="flex items-center gap-1">
          {i > 0 && p - pages[i - 1] > 1 && (
            <span className="px-1 text-muted-foreground">…</span>
          )}
          <Link
            href={listHref(pathname, params, { page: p })}
            aria-current={p === currentPage ? "page" : undefined}
            className={cn(
              item,
              p === currentPage &&
                "border-primary bg-primary text-primary-foreground",
            )}
          >
            {p}
          </Link>
        </span>
      ))}
      {currentPage < totalPages && (
        <Link
          href={listHref(pathname, params, { page: currentPage + 1 })}
          className={item}
          rel="next"
        >
          Další ›
        </Link>
      )}
    </nav>
  );
}
