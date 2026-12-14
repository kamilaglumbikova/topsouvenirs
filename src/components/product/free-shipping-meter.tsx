"use client";

import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/format";

// "Do dopravy zdarma zbývá 1 900 Kč" + ukazatel podle obsahu košíku.
// Hranici posílá server už přepočtenou do zvolené měny.
export function FreeShippingMeter({
  limit,
  currency,
}: {
  limit: number;
  currency: string;
}) {
  const { data: cart } = useCart();
  const subtotal = cart?.subtotal.value ?? 0;
  const left = Math.max(0, limit - subtotal);
  const percent = Math.min(100, (subtotal / limit) * 100);

  return (
    <div className="text-sm text-subtle">
      {left > 0 ? (
        <>
          Do dopravy zdarma zbývá{" "}
          <b className="font-semibold text-foreground">
            {formatPrice(left, currency)}
          </b>
        </>
      ) : (
        <b className="font-semibold text-success">Máte dopravu zdarma</b>
      )}
      <div
        role="progressbar"
        aria-label="Doprava zdarma"
        aria-valuenow={Math.round(percent)}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-1.5 h-2 overflow-hidden rounded-full bg-soft"
      >
        <div
          className="h-full rounded-full bg-success transition-[width] motion-reduce:transition-none"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
