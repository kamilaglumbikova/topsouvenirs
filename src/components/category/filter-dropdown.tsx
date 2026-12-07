"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type Option = { label: string; count: number; active: boolean; href: string };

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

  const url = `${usePathname()}?${useSearchParams()}`;
  const [lastUrl, setLastUrl] = useState(url);
  if (url !== lastUrl) {
    setLastUrl(url);
    setOpen(false);
  }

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
          "flex h-10 items-center gap-1.5 rounded-[10px] border bg-card px-3 text-[15px] transition-colors hover:border-brand/35",
          activeCount > 0 &&
            "border-brand bg-brand-soft font-semibold text-brand hover:border-brand",
        )}
      >
        {label}
        {activeCount > 0 && <span className="text-xs">({activeCount})</span>}
        <ChevronDown
          className={cn(
            "size-4 text-subtle transition",
            activeCount > 0 && "text-brand",
            open && "rotate-180",
          )}
          aria-hidden
        />
      </button>

      {open && (
        <ul className="absolute top-full left-0 z-20 mt-2 max-h-80 min-w-56 overflow-y-auto rounded-xl border bg-card p-1.5 shadow-[0_12px_32px_-12px_rgba(20,30,80,.3)]">
          {options.map((option) => (
            <li key={option.href}>
              <Link
                href={option.href}
                scroll={false}
                aria-current={option.active ? "true" : undefined}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[15px] hover:bg-soft"
              >
                <span
                  aria-hidden
                  className={cn(
                    "flex size-4.5 shrink-0 items-center justify-center rounded border text-[11px]",
                    option.active &&
                      "border-brand bg-brand text-brand-foreground",
                  )}
                >
                  {option.active && "✓"}
                </span>
                <span className="flex-1">{option.label}</span>
                <span className="text-sm text-subtle">{option.count}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
