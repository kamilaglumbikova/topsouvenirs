import type { ListParams } from "@/lib/magento/types";

type SearchParams = Record<string, string | string[] | undefined>;

// Parametry, které nejsou filtry
const RESERVED = new Set(["sort", "dir", "page"]);

// ?price=10_20&color=5,7&sort=price&dir=desc&page=2  →  ListParams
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
  return {
    filters,
    sort: first(sp.sort) || undefined,
    dir,
    page: Math.max(1, page),
  };
}

// Postaví URL ze současných parametrů a změn. undefined = parametr smazat.
// Při změně filtru nebo řazení se vždy vrací na 1. stránku.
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

// Zapne/vypne hodnotu filtru. Cena je jen jedna hodnota, ostatní atributy multi-select.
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
