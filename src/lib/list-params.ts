import type { ListParams } from "@/lib/magento/types";

type SearchParams = Record<string, string | string[] | undefined>;

const RESERVED = new Set(["q", "sort", "dir", "page"]);

export function parseListParams(sp: SearchParams): ListParams {
  const first = (v: string | string[] | undefined) =>
    Array.isArray(v) ? v[0] : v;
  const filters: ListParams["filters"] = {};

  for (const [key, value] of Object.entries(sp)) {
    if (RESERVED.has(key) || value === undefined) continue;
    const values = (Array.isArray(value) ? value : [value]).flatMap((v) =>
      v.split(","),
    );
    if (values.length) filters[key] = values.filter(Boolean);
  }

  const page = Number(first(sp.page)) || 1;
  const dir = first(sp.dir) === "desc" ? "desc" : "asc";
  const q = first(sp.q)?.trim();
  return {
    ...(q && { q }),
    filters,
    sort: first(sp.sort) || undefined,
    dir,
    page: Math.max(1, page),
  };
}

export function listHref(
  pathname: string,
  current: ListParams,
  changes: {
    filters?: ListParams["filters"];
    sort?: string | null;
    dir?: "asc" | "desc";
    page?: number;
  },
) {
  const filters = changes.filters ?? current.filters;
  const sort =
    changes.sort === null ? undefined : (changes.sort ?? current.sort);
  const dir = changes.dir ?? current.dir;
  const resetPage =
    changes.filters !== undefined ||
    changes.sort !== undefined ||
    changes.dir !== undefined;
  const page = changes.page ?? (resetPage ? 1 : current.page);

  const sp = new URLSearchParams();
  if (current.q) sp.set("q", current.q);
  for (const [code, values] of Object.entries(filters)) {
    if (values.length) sp.set(code, values.join(","));
  }
  if (sort) {
    sp.set("sort", sort);
    if (dir === "desc") sp.set("dir", "desc");
  }
  if (page > 1) sp.set("page", String(page));

  const qs = sp.toString();
  return qs ? `${pathname}?${qs}` : pathname;
}

export function toggleFilter(current: ListParams, code: string, value: string) {
  const values = current.filters[code] ?? [];
  const active = values.includes(value);
  const next = active
    ? values.filter((v) => v !== value)
    : code === "price"
      ? [value]
      : [...values, value];
  return { ...current.filters, [code]: next };
}
