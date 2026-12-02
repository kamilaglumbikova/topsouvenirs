"use client";

import { usePathname, useRouter } from "next/navigation";
import type { ListParams, SortOption } from "@/lib/magento/types";
import { listHref } from "@/lib/list-params";

export function SortSelect({
  options,
  params,
  defaultSort,
}: {
  options: SortOption[];
  params: ListParams;
  defaultSort: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const value = `${params.sort ?? defaultSort}:${params.dir ?? "asc"}`;

  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="text-muted-foreground">Řadit:</span>
      <select
        value={value}
        onChange={(e) => {
          const [sort, dir] = e.target.value.split(":") as [
            string,
            "asc" | "desc",
          ];
          router.push(
            listHref(pathname, params, {
              sort: sort === defaultSort && dir === "asc" ? null : sort,
              dir,
            }),
            {
              scroll: false,
            },
          );
        }}
        className="rounded-md border bg-background px-2 py-1.5"
      >
        {options.flatMap((o) =>
          o.value === "price"
            ? [
                <option key="price:asc" value="price:asc">
                  Cena: od nejlevnějšího
                </option>,
                <option key="price:desc" value="price:desc">
                  Cena: od nejdražšího
                </option>,
              ]
            : [
                <option key={o.value} value={`${o.value}:asc`}>
                  {o.label}
                </option>,
              ],
        )}
      </select>
    </label>
  );
}
