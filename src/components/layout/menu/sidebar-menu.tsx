"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MenuItem } from "@/lib/magento/types";
import { cn } from "@/lib/utils";

export function SidebarMenu({ items }: { items: MenuItem[] }) {
  return (
    <Suspense fallback={<SidebarMenuView items={items} />}>
      <ActiveSidebarMenu items={items} />
    </Suspense>
  );
}

function ActiveSidebarMenu({ items }: { items: MenuItem[] }) {
  return <SidebarMenuView items={items} pathname={usePathname()} />;
}

export function SidebarMenuView({
  items,
  pathname,
}: {
  items: MenuItem[];
  pathname?: string;
}) {
  const isActive = (item: MenuItem) => pathname === `/category/${item.url_key}`;
  const hasActiveChild = (item: MenuItem) => item.children.some(isActive);

  return (
    <nav aria-label="Kategorie" className="text-sm">
      <p className="mb-3 font-semibold">Kategorie</p>
      <ul className="space-y-0.5">
        {items.map((item) => (
          <li key={item.uid}>
            {item.children.length > 0 ? (
              <details
                open={isActive(item) || hasActiveChild(item)}
                className="group"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between rounded px-2 py-1.5 hover:bg-muted">
                  <Link
                    href={`/category/${item.url_key}`}
                    className={cn(
                      isActive(item) && "font-semibold text-primary",
                    )}
                  >
                    {item.name}
                  </Link>
                  <span
                    className="text-muted-foreground transition group-open:rotate-90"
                    aria-hidden
                  >
                    ›
                  </span>
                </summary>
                <ul className="ml-3 border-l pl-2">
                  {item.children.map((child) => (
                    <li key={child.uid}>
                      <Link
                        href={`/category/${child.url_key}`}
                        className={cn(
                          "block rounded px-2 py-1 text-muted-foreground hover:bg-muted hover:text-foreground",
                          isActive(child) && "font-semibold text-primary",
                        )}
                      >
                        {child.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ) : (
              <Link
                href={`/category/${item.url_key}`}
                className={cn(
                  "block rounded px-2 py-1.5 hover:bg-muted",
                  isActive(item) && "bg-muted font-semibold text-primary",
                )}
              >
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
