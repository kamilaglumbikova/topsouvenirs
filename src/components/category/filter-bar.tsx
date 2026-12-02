import Link from "next/link";
import { SlidersHorizontal, X } from "lucide-react";
import type { Filter, ListParams, SortOption } from "@/lib/magento/types";
import { listHref, toggleFilter } from "@/lib/list-params";
import { FilterDropdown } from "@/components/category/filter-dropdown";
import { SortSelect } from "@/components/category/sort-select";

// "10_20" → "10 – 20", "50_" → "od 50"
export function formatPriceRange(value: string) {
  const [from, to] = value.split("_");
  if (from && to) return `${from} – ${to}`;
  if (from) return `od ${from}`;
  return `do ${to}`;
}

// Vodorovná lišta nad produkty: "Filtrovat: [Cena ▾] [Barva ▾] ...    Řadit [▾]  36 produktů"
// a pod ní aktivní filtry jako štítky s křížkem.
export function FilterBar({
  filters,
  params,
  pathname,
  total,
  sortOptions,
  defaultSort,
}: {
  filters: Filter[];
  params: ListParams;
  pathname: string;
  total: number;
  sortOptions: SortOption[];
  defaultSort: string;
}) {
  const labelOf = (code: string, value: string, fallback: string) =>
    code === "price" ? formatPriceRange(value) : fallback;

  // Odkazy počítáme tady na serveru, do klientského dropdownu jdou hotové
  const dropdowns = filters.map((filter) => ({
    code: filter.code,
    label: filter.label,
    activeCount: params.filters[filter.code]?.length ?? 0,
    options: filter.options.map((option) => ({
      label: labelOf(filter.code, option.value, option.label),
      count: option.count,
      active: params.filters[filter.code]?.includes(option.value) ?? false,
      href: listHref(pathname, params, {
        filters: toggleFilter(params, filter.code, option.value),
      }),
    })),
  }));

  // Aktivní filtry jako štítky
  const chips = Object.entries(params.filters).flatMap(([code, values]) =>
    values.map((value) => {
      const option = filters
        .find((f) => f.code === code)
        ?.options.find((o) => o.value === value);
      return {
        key: `${code}:${value}`,
        label: labelOf(code, value, option?.label ?? value),
        href: listHref(pathname, params, {
          filters: toggleFilter(params, code, value),
        }),
      };
    }),
  );

  return (
    <div className="mb-6 space-y-3 border-b pb-4">
      <div className="flex flex-wrap items-center gap-2">
        {dropdowns.length > 0 && (
          <span className="mr-1 flex items-center gap-1.5 text-sm text-muted-foreground">
            <SlidersHorizontal className="size-4" aria-hidden /> Filtrovat:
          </span>
        )}
        {dropdowns.map((d) => (
          <FilterDropdown key={d.code} {...d} />
        ))}

        <div className="ml-auto flex items-center gap-4">
          {sortOptions.length > 0 && (
            <SortSelect
              options={sortOptions}
              params={params}
              defaultSort={defaultSort}
            />
          )}
          <span className="whitespace-nowrap text-sm text-muted-foreground">
            {total} produktů
          </span>
        </div>
      </div>

      {chips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {chips.map((chip) => (
            <Link
              key={chip.key}
              href={chip.href}
              scroll={false}
              className="flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-sm hover:bg-muted/70"
            >
              {chip.label}
              <X className="size-3.5" aria-label="Odebrat filtr" />
            </Link>
          ))}
          <Link
            href={listHref(pathname, params, { filters: {} })}
            scroll={false}
            className="text-sm text-primary underline"
          >
            Zrušit vše
          </Link>
        </div>
      )}
    </div>
  );
}
