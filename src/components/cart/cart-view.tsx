"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import {
  useCart,
  useRemoveCartItem,
  useUpdateCartItem,
} from "@/hooks/use-cart";
import { QuantityInput } from "@/components/cart/quantity-input";

const formatPrice = (value: number, currency: string) =>
  new Intl.NumberFormat("cs-CZ", { style: "currency", currency }).format(value);

export function CartView() {
  const { data: cart, isPending } = useCart();
  const update = useUpdateCartItem();
  const remove = useRemoveCartItem();
  const busy = update.isPending || remove.isPending;

  if (isPending) {
    return <div className="h-64 animate-pulse rounded-2xl bg-muted" />;
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-lg">Košík je prázdný.</p>
        <Link href="/" className="mt-4 inline-block text-primary underline">
          Pokračovat v nákupu
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <ul className="divide-y rounded-2xl border">
        {cart.items.map((item) => (
          <li key={item.uid} className="flex items-center gap-4 p-4">
            <Link
              href={`/product/${item.url_key}`}
              className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-muted"
            >
              {item.image.url && (
                <Image
                  src={item.image.url}
                  alt={item.image.label || item.name}
                  fill
                  sizes="80px"
                  className="object-contain p-1"
                />
              )}
            </Link>

            <div className="min-w-0 flex-1">
              <Link
                href={`/product/${item.url_key}`}
                className="font-medium hover:underline"
              >
                {item.name}
              </Link>
              <p className="text-sm text-muted-foreground">
                {formatPrice(item.price.value, item.price.currency)} / ks
              </p>
            </div>

            <QuantityInput
              value={item.quantity}
              step={item.minQty}
              disabled={busy}
              onChange={(quantity) =>
                quantity !== item.quantity &&
                update.mutate({ uid: item.uid, quantity })
              }
            />

            <p className="w-24 text-right font-semibold">
              {formatPrice(item.rowTotal.value, item.rowTotal.currency)}
            </p>

            <button
              type="button"
              aria-label={`Odebrat ${item.name}`}
              disabled={busy}
              onClick={() => remove.mutate(item.uid)}
              className="rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-destructive"
            >
              <Trash2 className="size-4" />
            </button>
          </li>
        ))}
      </ul>

      <aside className="h-fit space-y-3 rounded-2xl border p-6">
        <div className="flex justify-between text-sm">
          <span>Mezisoučet</span>
          <span>
            {formatPrice(cart.subtotal.value, cart.subtotal.currency)}
          </span>
        </div>
        {cart.shipping && (
          <div className="flex justify-between text-sm">
            <span>Doprava</span>
            <span>
              {formatPrice(cart.shipping.value, cart.shipping.currency)}
            </span>
          </div>
        )}
        <div className="flex justify-between border-t pt-3 text-lg font-bold">
          <span>Celkem</span>
          <span>
            {formatPrice(cart.grandTotal.value, cart.grandTotal.currency)}
          </span>
        </div>
        <Link
          href="/checkout"
          className="mt-2 flex h-12 w-full items-center justify-center rounded-[10px] bg-price font-semibold text-white transition hover:brightness-95"
        >
          Pokračovat k pokladně
        </Link>
      </aside>
    </div>
  );
}
