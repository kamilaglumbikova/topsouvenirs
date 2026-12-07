"use client";

import Form from "next/form";
import { useEffect, useRef } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

// Vyhledávací pole v headeru; klávesa "/" do něj skočí odkudkoli na stránce
export function HeaderSearch({ className }: { className?: string }) {
  const inputRef = useRef<HTMLInputElement>(null);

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

  return (
    <Form
      action="/search"
      role="search"
      className={cn(
        "flex h-11.5 items-center gap-2.5 rounded-xl border bg-soft px-3.5 transition focus-within:border-brand focus-within:ring-3 focus-within:ring-brand-soft",
        className,
      )}
    >
      <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden />
      <input
        ref={inputRef}
        name="q"
        type="search"
        aria-label="Hledat"
        placeholder="Hledat suvenýr, kód nebo místo…"
        className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
      />
      <kbd className="hidden rounded-md border px-1.5 text-xs text-muted-foreground sm:block">
        /
      </kbd>
    </Form>
  );
}
