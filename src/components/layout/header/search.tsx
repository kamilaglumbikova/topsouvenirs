"use client";

import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { ArrowRight, FolderOpen, LoaderCircle, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/format";
import {
  SEARCH_MIN_LENGTH,
  highlight,
  type SearchSuggestions,
} from "@/lib/search";

const DEBOUNCE_MS = 200;

async function fetchSuggestions(q: string, signal: AbortSignal) {
  const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal });
  if (!res.ok) throw new Error(`Našeptávač HTTP ${res.status}`);
  return (await res.json()) as SearchSuggestions;
}

function useDebounced<T>(value: T, ms: number) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return debounced;
}

type Item = {
  id: string;
  href: string;
  kind: "category" | "product" | "all";
};

// Vyhledávací pole v headeru s našeptávačem; klávesa "/" do něj skočí odkudkoli
export function HeaderSearch({ className }: { className?: string }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const query = useDebounced(value.trim(), DEBOUNCE_MS);
  const enabled = query.length >= SEARCH_MIN_LENGTH;
  const { data, isFetching, isError, isPlaceholderData } = useQuery({
    queryKey: ["search-suggestions", query],
    queryFn: ({ signal }) => fetchSuggestions(query, signal),
    enabled,
    // Při psaní necháme zobrazené předchozí výsledky, ať seznam neblikne
    placeholderData: keepPreviousData,
    staleTime: 5 * 60_000,
    // Našeptávač má odpovědět hned; dlouhé opakování by jen nechalo točit ikonku
    retry: 1,
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement;
      const typing =
        el instanceof HTMLInputElement ||
        el instanceof HTMLTextAreaElement ||
        el instanceof HTMLSelectElement ||
        (el instanceof HTMLElement && el.isContentEditable);
      if (e.key === "/" && !typing) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const results = enabled ? data : undefined;
  // Návrhy patří k právě napsanému textu (ne k předchozímu, který zůstává
  // zobrazený během psaní). Jen takové jde vybrat klávesnicí.
  const fresh = !!results && !isPlaceholderData && query === value.trim();
  const allHref = results
    ? `/search?q=${encodeURIComponent(results.query)}`
    : "/search";
  const items: Item[] = results
    ? [
        ...results.categories.map((c) => ({
          id: `${listId}-c-${c.uid}`,
          href: `/category/${c.url_key}`,
          kind: "category" as const,
        })),
        ...results.products.map((p) => ({
          id: `${listId}-p-${p.uid}`,
          href: `/product/${p.url_key}`,
          kind: "product" as const,
        })),
        ...(results.total > results.products.length
          ? [{ id: `${listId}-all`, href: allHref, kind: "all" as const }]
          : []),
      ]
    : [];
  const activeItem = items[active];
  const showPanel =
    open && value.trim().length >= SEARCH_MIN_LENGTH && (!!results || isError);
  const listShown = showPanel && items.length > 0;

  const close = () => {
    setOpen(false);
    setActive(-1);
  };

  const choose = () => {
    close();
    inputRef.current?.blur();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!showPanel) return setOpen(true);
      if (!fresh || !items.length) return;
      const step = e.key === "ArrowDown" ? 1 : -1;
      // -1 = zpět do pole (bez vybrané položky)
      setActive((i) => {
        const next = i + step;
        if (next < -1) return items.length - 1;
        if (next >= items.length) return -1;
        return next;
      });
    } else if (e.key === "Enter" && showPanel && fresh && activeItem) {
      e.preventDefault();
      choose();
      router.push(activeItem.href);
    } else if (e.key === "Escape") {
      // Prohlížeč by jinak pole typu search na Escape vymazal
      e.preventDefault();
      if (showPanel) close();
      else inputRef.current?.blur();
    }
  };

  const itemProps = (id: string) => {
    const index = items.findIndex((i) => i.id === id);
    return {
      id,
      role: "option" as const,
      "aria-selected": index === active,
      onMouseEnter: () => setActive(index),
    };
  };

  const itemClass = (id: string) =>
    cn(
      "flex items-center gap-3 rounded-lg px-2.5 py-2",
      activeItem?.id === id && "bg-soft",
    );

  return (
    <div
      className={cn("relative", className)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <Form
        action="/search"
        role="search"
        onSubmit={choose}
        className="flex h-11.5 items-center gap-2.5 rounded-xl border bg-soft px-3.5 transition focus-within:border-brand focus-within:ring-3 focus-within:ring-brand-soft"
      >
        <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden />
        <input
          ref={inputRef}
          name="q"
          type="search"
          role="combobox"
          aria-label="Hledat"
          aria-autocomplete="list"
          aria-expanded={showPanel}
          aria-controls={listShown ? listId : undefined}
          aria-activedescendant={listShown ? activeItem?.id : undefined}
          autoComplete="off"
          placeholder="Hledat suvenýr, kód nebo místo…"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setActive(-1);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
        />
        {isFetching ? (
          <LoaderCircle
            className="size-4 shrink-0 animate-spin text-muted-foreground"
            aria-hidden
          />
        ) : (
          <kbd className="hidden rounded-md border px-1.5 text-xs text-muted-foreground sm:block">
            /
          </kbd>
        )}
      </Form>

      {showPanel && (
        <div
          // Klik do panelu nesmí vzít fokus poli (jinak by se panel zavřel dřív, než se klik zpracuje)
          onMouseDown={(e) => e.preventDefault()}
          className="absolute inset-x-0 top-full z-50 mt-2 max-h-[min(70vh,560px)] overflow-y-auto rounded-xl border bg-card p-1.5 shadow-[0_16px_40px_-16px_rgba(20,30,80,.35)]"
        >
          {isError && !results ? (
            <p className="px-2.5 py-6 text-center text-sm text-subtle">
              Hledání se teď nepodařilo. Zkuste to prosím znovu.
            </p>
          ) : results && items.length === 0 ? (
            <p className="px-2.5 py-6 text-center text-sm text-subtle">
              Pro „{results.query}“ jsme nic nenašli.
            </p>
          ) : (
            results && (
              <ul id={listId} role="listbox" aria-label="Návrhy hledání">
                {results.categories.length > 0 && (
                  <SectionTitle>Kategorie</SectionTitle>
                )}
                {results.categories.map((c) => {
                  const id = `${listId}-c-${c.uid}`;
                  return (
                    <li key={id} {...itemProps(id)}>
                      <Link
                        href={`/category/${c.url_key}`}
                        onClick={choose}
                        tabIndex={-1}
                        className={itemClass(id)}
                      >
                        <FolderOpen
                          className="size-4 shrink-0 text-muted-foreground"
                          aria-hidden
                        />
                        <Highlighted text={c.name} query={results.query} />
                      </Link>
                    </li>
                  );
                })}

                {results.products.length > 0 && (
                  <SectionTitle>Produkty</SectionTitle>
                )}
                {results.products.map((p) => {
                  const id = `${listId}-p-${p.uid}`;
                  return (
                    <li key={id} {...itemProps(id)}>
                      <Link
                        href={`/product/${p.url_key}`}
                        onClick={choose}
                        tabIndex={-1}
                        className={itemClass(id)}
                      >
                        <span className="relative size-12 shrink-0 overflow-hidden rounded-md bg-white">
                          {p.image && (
                            <Image
                              src={p.image}
                              alt=""
                              fill
                              sizes="48px"
                              className="object-contain p-0.5"
                            />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="line-clamp-2 text-sm leading-snug font-semibold">
                            <Highlighted text={p.name} query={results.query} />
                          </span>
                          <span className="block truncate text-xs text-subtle">
                            {p.sku}
                          </span>
                        </span>
                        <span className="text-sm font-bold whitespace-nowrap text-price">
                          {formatPrice(p.price.value, p.price.currency)}
                        </span>
                      </Link>
                    </li>
                  );
                })}

                {results.total > results.products.length && (
                  <li
                    key="all"
                    {...itemProps(`${listId}-all`)}
                    className="mt-1 border-t pt-1"
                  >
                    <Link
                      href={allHref}
                      onClick={choose}
                      tabIndex={-1}
                      className={cn(
                        itemClass(`${listId}-all`),
                        "justify-center text-sm font-semibold text-brand",
                      )}
                    >
                      Zobrazit všech {results.total} výsledků
                      <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </li>
                )}
              </ul>
            )
          )}
        </div>
      )}
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <li
      role="presentation"
      className="px-2.5 pt-2 pb-1 text-xs font-semibold tracking-wide text-subtle uppercase"
    >
      {children}
    </li>
  );
}

function Highlighted({ text, query }: { text: string; query: string }) {
  return highlight(text, query).map((part, i) =>
    part.match ? (
      <mark key={i} className="bg-transparent font-extrabold text-inherit">
        {part.text}
      </mark>
    ) : (
      <span key={i}>{part.text}</span>
    ),
  );
}
