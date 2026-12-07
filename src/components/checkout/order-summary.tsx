import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Cart } from "@/lib/magento/types";

// Souhrn objednávky vpravo; `children` je místo pro odesílací tlačítko
export function OrderSummary({
  cart,
  children,
}: {
  cart: Cart;
  children: React.ReactNode;
}) {
  return (
    <aside
      aria-label="Souhrn objednávky"
      className="h-fit space-y-4 rounded-2xl border bg-card p-5 xl:sticky xl:top-23"
    >
      <div className="flex items-baseline justify-between">
        <h2 className="text-lg font-bold">Vaše objednávka</h2>
        <Link href="/cart" className="text-sm text-brand hover:underline">
          Upravit košík
        </Link>
      </div>
      <ul className="max-h-80 space-y-3 overflow-y-auto">
        {cart.items.map((item) => (
          <li key={item.uid} className="flex items-center gap-3 text-sm">
            <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-sand">
              {item.image.url && (
                <Image
                  src={item.image.url}
                  alt=""
                  fill
                  sizes="48px"
                  className="object-contain p-1"
                />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="line-clamp-2">{item.name}</p>
              <p className="text-subtle">{item.quantity} ks</p>
            </div>
            <span className="whitespace-nowrap">
              {formatPrice(item.rowTotal.value, item.rowTotal.currency)}
            </span>
          </li>
        ))}
      </ul>
      <dl className="space-y-2 border-t pt-4 text-sm">
        <div className="flex justify-between">
          <dt>Mezisoučet</dt>
          <dd>{formatPrice(cart.subtotal.value, cart.subtotal.currency)}</dd>
        </div>
        <div className="flex justify-between">
          <dt>Doprava</dt>
          <dd>
            {cart.shipping
              ? formatPrice(cart.shipping.value, cart.shipping.currency)
              : "Zatím nevybrána"}
          </dd>
        </div>
        <div className="flex justify-between border-t pt-3 text-lg font-bold">
          <dt>Celkem</dt>
          <dd className="text-price">
            {formatPrice(cart.grandTotal.value, cart.grandTotal.currency)}
          </dd>
        </div>
      </dl>
      {children}
    </aside>
  );
}
