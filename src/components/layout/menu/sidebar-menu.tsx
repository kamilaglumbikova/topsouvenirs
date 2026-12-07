"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Search } from "lucide-react";
import type { MenuItem } from "@/lib/magento/types";
import { siteInfo } from "@/config/site";
import { cn } from "@/lib/utils";

type Props = { items: MenuItem[]; hideHeading?: boolean };

// Levé menu kategorií: nadpis s filtrem, seznam (scrolluje) a poznámka dole.
// Vyplní výšku rodiče, takže rodič určuje max. výšku (sticky karta / šuplík).
export function SidebarMenu(props: Props) {
  return (
    <Suspense fallback={<SidebarMenuView {...props} />}>
      <ActiveSidebarMenu {...props} />
    </Suspense>
  );
}

function ActiveSidebarMenu(props: Props) {
  return <SidebarMenuView {...props} pathname={usePathname()} />;
}

const href = (item: MenuItem) => `/category/${item.url_key}`;

// Kategorie, které odpovídají filtru; rodič zůstává, když odpovídá některé dítě
function filterItems(items: MenuItem[], query: string): MenuItem[] {
  const q = query.trim().toLocaleLowerCase("cs");
  if (!q) return items;
  const matches = (item: MenuItem) =>
    item.name.toLocaleLowerCase("cs").includes(q);
  return items.flatMap((item) => {
    if (matches(item)) return [item];
    const children = item.children.filter(matches);
    return children.length ? [{ ...item, children }] : [];
  });
}

export function SidebarMenuView({
  items,
  pathname,
  hideHeading,
}: Props & { pathname?: string }) {
  const [query, setQuery] = useState("");
  const visible = filterItems(items, query);
  const isActive = (item: MenuItem) => pathname === href(item);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="border-b px-3.5 pt-3.5 pb-2.5">
        {!hideHeading && (
          <p className="mb-2 font-heading text-[15px] font-bold">Kategorie</p>
        )}
        <label className="flex h-9.5 items-center gap-2 rounded-[10px] bg-soft px-2.5">
          <Search className="size-4 shrink-0 text-subtle" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Najít kategorii"
            aria-label="Najít kategorii"
            className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-subtle"
          />
        </label>
      </div>

      <nav aria-label="Kategorie" className="min-h-0 flex-1 overflow-y-auto p-2">
        {visible.length === 0 ? (
          <p className="px-2.5 py-2 text-sm text-subtle">
            Žádná kategorie neodpovídá.
          </p>
        ) : (
          <ul className="space-y-0.5">
            {visible.map((item) => (
              <li key={item.uid}>
                {item.children.length > 0 ? (
                  <details
                    open={
                      !!query ||
                      isActive(item) ||
                      item.children.some(isActive)
                    }
                    className="group"
                  >
                    <summary className="flex cursor-pointer list-none items-center gap-2 rounded-[10px] px-2.5 py-2 font-semibold hover:bg-soft [&::-webkit-details-marker]:hidden">
                      <ChevronRight
                        className="size-4 shrink-0 text-subtle transition-transform group-open:rotate-90 motion-reduce:transition-none"
                        aria-hidden
                      />
                      <Link
                        href={href(item)}
                        className={cn(isActive(item) && "text-brand")}
                      >
                        {item.name}
                      </Link>
                    </summary>
                    <ul className="mb-1.5 ml-4.5 border-l-2 pl-2">
                      {item.children.map((child) => (
                        <li key={child.uid}>
                          <MenuLink item={child} active={isActive(child)} />
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <MenuLink item={item} active={isActive(item)} />
                )}
              </li>
            ))}
          </ul>
        )}
      </nav>

      <div className="border-t px-3.5 py-3 text-sm text-subtle">
        <b className="block font-semibold text-foreground">
          {siteInfo.sidebarNote.title}
        </b>
        {siteInfo.sidebarNote.text}
      </div>
    </div>
  );
}

function MenuLink({ item, active }: { item: MenuItem; active: boolean }) {
  return (
    <Link
      href={href(item)}
      aria-current={active ? "page" : undefined}
      className={cn(
        "block rounded-lg px-2.5 py-1.5 text-[15px] transition-colors hover:bg-soft",
        active && "bg-brand-soft font-semibold text-brand hover:bg-brand-soft",
      )}
    >
      {item.name}
    </Link>
  );
}
