import Link from "next/link";
import type { ListParams } from "@/lib/magento/types";
import { ChevronLeft, ChevronRight } from "lucide-react";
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

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 2,
  );

  const item =
    "flex h-10 min-w-10 items-center justify-center rounded-[10px] border bg-card px-3 font-semibold transition-colors hover:border-brand/35 hover:bg-soft";

  return (
    <nav
      aria-label="Stránkování"
      className="mt-7 flex flex-wrap items-center justify-center gap-1.5"
    >
      {currentPage > 1 && (
        <Link
          href={listHref(pathname, params, { page: currentPage - 1 })}
          className={item}
          rel="prev"
          aria-label="Předchozí stránka"
        >
          <ChevronLeft className="size-4.5" aria-hidden />
        </Link>
      )}
      {pages.map((p, i) => (
        <span key={p} className="flex items-center gap-1.5">
          {i > 0 && p - pages[i - 1] > 1 && (
            <span className="px-1 text-subtle">…</span>
          )}
          <Link
            href={listHref(pathname, params, { page: p })}
            aria-current={p === currentPage ? "page" : undefined}
            className={cn(
              item,
              p === currentPage &&
                "border-brand bg-brand text-brand-foreground hover:border-brand hover:bg-brand",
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
          aria-label="Další stránka"
        >
          <ChevronRight className="size-4.5" aria-hidden />
        </Link>
      )}
    </nav>
  );
}
