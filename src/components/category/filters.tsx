import Link from "next/link";
import type { Filter, ListParams } from "@/lib/magento/types";
import { listHref, toggleFilter } from "@/lib/list-params";
import { cn } from "@/lib/utils";

// Filtry jsou obyčejné odkazy: fungují bez JavaScriptu, dají se sdílet a vyhledávače je vidí.
export function Filters({
  filters,
  params,
  pathname,
}: {
  filters: Filter[];
  params: ListParams;
  pathname: string;
}) {
  const hasActive = Object.values(params.filters).some((v) => v.length);
  if (!filters.length && !hasActive) return null;

  return (
    <div className="space-y-6 text-sm">
      {hasActive && (
        <Link
          href={listHref(pathname, params, { filters: {} })}
          className="text-primary underline"
        >
          Zrušit všechny filtry
        </Link>
      )}

      {filters.map((filter) => (
        <fieldset key={filter.code}>
          <legend className="mb-2 font-semibold">{filter.label}</legend>
          <ul className="space-y-1">
            {filter.options.map((option) => {
              const active =
                params.filters[filter.code]?.includes(option.value) ?? false;
              return (
                <li key={option.value}>
                  <Link
                    href={listHref(pathname, params, {
                      filters: toggleFilter(params, filter.code, option.value),
                    })}
                    scroll={false}
                    aria-current={active ? "true" : undefined}
                    className="flex items-center gap-2 rounded px-1 py-0.5 hover:bg-muted"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "flex size-4 shrink-0 items-center justify-center rounded border text-[10px]",
                        active &&
                          "border-primary bg-primary text-primary-foreground",
                      )}
                    >
                      {active && "✓"}
                    </span>
                    <span className="flex-1">
                      {filter.code === "price"
                        ? formatPriceRange(option.value)
                        : option.label}
                    </span>
                    <span className="text-muted-foreground">
                      {option.count}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </fieldset>
      ))}
    </div>
  );
}

// "10_20" → "10 – 20", "50_" → "od 50"
function formatPriceRange(value: string) {
  const [from, to] = value.split("_");
  if (from && to) return `${from} – ${to}`;
  if (from) return `od ${from}`;
  return `do ${to}`;
}
