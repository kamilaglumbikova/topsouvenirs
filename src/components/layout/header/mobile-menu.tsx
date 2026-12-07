"use client";

import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { Menu, X } from "lucide-react";
import type { MenuItem } from "@/lib/magento/types";
import { SidebarMenu } from "@/components/layout/menu/sidebar-menu";
import { cn } from "@/lib/utils";

// Tlačítko "Kategorie" a šuplík zleva s menu kategorií (pod lg breakpointem)
export function MobileMenu({
  items,
  className,
}: {
  items: MenuItem[];
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        className={cn(
          "flex h-11.5 shrink-0 items-center gap-2 rounded-xl border bg-card px-3.5 font-medium whitespace-nowrap hover:bg-soft",
          className,
        )}
      >
        <Menu className="size-5" aria-hidden />
        <span className="hidden sm:inline">Kategorie</span>
        <span className="sr-only sm:hidden">Kategorie</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-[rgba(10,15,40,.45)] transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup className="fixed inset-y-0 left-0 z-50 flex w-[min(320px,86vw)] flex-col rounded-r-2xl bg-background shadow-xl transition-transform duration-250 data-[ending-style]:-translate-x-full data-[starting-style]:-translate-x-full motion-reduce:transition-none">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <Dialog.Title className="font-heading text-base font-bold">
              Kategorie
            </Dialog.Title>
            <Dialog.Close
              aria-label="Zavřít"
              className="rounded-lg p-1.5 hover:bg-soft"
            >
              <X className="size-5" />
            </Dialog.Close>
          </div>
          <div
            className="flex min-h-0 flex-1 flex-col"
            onClick={(e) =>
              (e.target as HTMLElement).closest("a") && setOpen(false)
            }
          >
            <SidebarMenu items={items} hideHeading />
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
