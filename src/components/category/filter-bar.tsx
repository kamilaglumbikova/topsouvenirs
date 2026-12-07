import Link from "next/link";
import { X } from "lucide-react";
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

export function FilterBar({
  filters,
  params,
  pathname,
  shown,
  total,
  sortOptions,
  defaultSort,
}: {
  filters: Filter[];
  params: ListParams;
  pathname: string;
  shown: number;
  total: number;
  sortOptions: SortOption[];
  defaultSort: string;
}) {
  const labelOf = (code: string, value: string, fallback: string) =>
    code === "price" ? formatPriceRange(value) : fallback;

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
    <div className="mb-4 space-y-3">
      <div className="flex flex-wrap items-center gap-2.5 rounded-[14px] border bg-soft p-2.5">
        {dropdowns.map((d) => (
          <FilterDropdown key={d.code} {...d} />
        ))}

        <span className="flex-1" />
        <span className="text-sm whitespace-nowrap text-subtle">
          {shown < total
            ? `Zobrazeno ${shown} z ${total} ${total === 1 ? "produktu" : "produktů"}`
            : `${total} ${productsLabel(total)}`}
        </span>
        {sortOptions.length > 0 && (
          <SortSelect
            options={sortOptions}
            params={params}
            defaultSort={defaultSort}
          />
        )}
      </div>

      {chips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {chips.map((chip) => (
            <Link
              key={chip.key}
              href={chip.href}
              scroll={false}
              className="flex items-center gap-1.5 rounded-full border bg-card py-1.5 pr-2.5 pl-3.5 text-sm transition-colors hover:border-brand/35 hover:bg-soft"
            >
              {chip.label}
              <X className="size-3.5 text-subtle" aria-label="Odebrat filtr" />
            </Link>
          ))}
          <Link
            href={listHref(pathname, params, { filters: {} })}
            scroll={false}
            className="px-1 text-sm font-semibold text-brand hover:underline"
          >
            Zrušit vše
          </Link>
        </div>
      )}
    </div>
  );
}

// "1 produkt", "3 produkty", "12 produktů"
const productsLabel = (n: number) =>
  n === 1 ? "produkt" : n >= 2 && n <= 4 ? "produkty" : "produktů";
