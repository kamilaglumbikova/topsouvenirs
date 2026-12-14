"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { cn } from "@/lib/utils";

const formatPrice = (value: number, currency: string) =>
  new Intl.NumberFormat("cs-CZ", {
    style: "currency",
    currency,
    // Koruny zaokrouhlené, eura s centy
    maximumFractionDigits: currency === "CZK" ? 0 : 2,
  }).format(value);

const itemsLabel = (n: number) =>
  n === 1 ? "položka" : n >= 2 && n <= 4 ? "položky" : "položek";

export function CartIndicator({ className }: { className?: string }) {
  const { data: cart } = useCart();
  const count = cart?.items.length ?? 0;

  return (
    <Link
      href="/cart"
      aria-label={count ? `Košík, ${count} ${itemsLabel(count)}` : "Košík"}
      className={cn(
        "flex h-11.5 shrink-0 items-center gap-2 rounded-xl bg-price px-3.5 whitespace-nowrap text-white transition hover:brightness-95",
        className,
      )}
    >
      <ShoppingCart className="size-5" aria-hidden />
      <span className="leading-tight text-sm" aria-hidden>
        <span className="hidden sm:inline">
          {count} {itemsLabel(count)}
        </span>
        <span className="sm:hidden">{count}</span>
        {cart && count > 0 && (
          <small className="hidden text-xs leading-none opacity-85 sm:block">
            {formatPrice(cart.subtotal.value, cart.subtotal.currency)} s DPH
          </small>
        )}
      </span>
    </Link>
  );
}
