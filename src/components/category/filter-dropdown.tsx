"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type Option = { label: string; count: number; active: boolean; href: string };

// Jedna "pilulka" s rozbalovacím seznamem hodnot (jako na radbag.de)
export function FilterDropdown({
  label,
  activeCount,
  options,
}: {
  label: string;
  activeCount: number;
  options: Option[];
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // po kliknutí na filtr se změní URL → dropdown zavřít
  const url = `${usePathname()}?${useSearchParams()}`;
  const [lastUrl, setLastUrl] = useState(url);
  if (url !== lastUrl) {
    setLastUrl(url);
    setOpen(false);
  }

  // zavřít kliknutím mimo nebo Escapem
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={cn(
          "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition hover:border-foreground",
          activeCount > 0 && "border-foreground bg-foreground text-background",
        )}
      >
        {label}
        {activeCount > 0 && <span className="text-xs">({activeCount})</span>}
        <ChevronDown
          className={cn("size-4 transition", open && "rotate-180")}
          aria-hidden
        />
      </button>

      {open && (
        <ul className="absolute left-0 top-full z-30 mt-2 max-h-80 min-w-56 overflow-y-auto rounded-lg border bg-background p-2 shadow-lg">
          {options.map((option) => (
            <li key={option.href}>
              <Link
                href={option.href}
                scroll={false}
                aria-current={option.active ? "true" : undefined}
                className="flex items-center gap-2 rounded px-2 py-1.5 text-sm hover:bg-muted"
              >
                <span
                  aria-hidden
                  className={cn(
                    "flex size-4 shrink-0 items-center justify-center rounded border text-[10px]",
                    option.active &&
                      "border-primary bg-primary text-primary-foreground",
                  )}
                >
                  {option.active && "✓"}
                </span>
                <span className="flex-1">{option.label}</span>
                <span className="text-muted-foreground">{option.count}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
