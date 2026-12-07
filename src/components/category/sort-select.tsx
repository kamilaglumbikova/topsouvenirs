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
    <label className="flex items-center">
      <span className="sr-only">Řazení</span>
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
        className="h-10 cursor-pointer rounded-[10px] border bg-card px-2.5 text-[15px]"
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
