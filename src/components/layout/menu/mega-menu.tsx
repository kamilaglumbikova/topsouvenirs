"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { MenuItem } from "@/lib/magento/types";
import { cn } from "@/lib/utils";

// Tlačítko "Kategorie" + panel se všemi kategoriemi ve sloupcích.
// Používá se jako hlavní menu ve variantě "top" a jako mobilní menu ve variantě "left".
export function MegaMenu({
  items,
  className,
}: {
  items: MenuItem[];
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // zavřít klávesou Escape nebo kliknutím mimo
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div ref={ref} className={cn("static", className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mega-menu"
        className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
      >
        <span aria-hidden>☰</span> Kategorie
      </button>

      {open && (
        <div
          id="mega-menu"
          className="absolute inset-x-0 top-full z-50 max-h-[75vh] overflow-y-auto border-b bg-background shadow-lg"
        >
          <ul
            onClick={(e) =>
              (e.target as HTMLElement).closest("a") && setOpen(false)
            }
            className="mx-auto max-w-7xl columns-2 gap-8 px-4 py-6 text-sm sm:columns-3 lg:columns-5"
          >
            {items.map((item) => (
              <li key={item.uid} className="mb-3 break-inside-avoid">
                <Link
                  href={`/category/${item.url_key}`}
                  className="font-medium hover:underline"
                >
                  {item.name}
                </Link>
                {item.children.length > 0 && (
                  <ul className="mt-1 space-y-1">
                    {item.children.map((child) => (
                      <li key={child.uid}>
                        <Link
                          href={`/category/${child.url_key}`}
                          className="text-muted-foreground hover:text-foreground hover:underline"
                        >
                          {child.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
