import "server-only";

// Společné pomůcky pro košík a pokladnu. Záměrně NENÍ "use server":
// z takového souboru by se každý export stal veřejně volatelnou akcí.

import { cookies } from "next/headers";
import { magentoFetch } from "./client";
import { CreateGuestCartMutation } from "./cart-queries";
import type { CartFieldsFragment } from "@/gql/graphql";
import type { Cart } from "./types";

const COOKIE = "cart_id";

async function getCartId() {
  return (await cookies()).get(COOKIE)?.value;
}

async function setCartId(id: string) {
  (await cookies()).set(COOKIE, id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 dní
  });
}

export async function clearCartId() {
  (await cookies()).delete(COOKIE);
}

async function createCart() {
  const { createGuestCart } = await magentoFetch(CreateGuestCartMutation);
  const id = createGuestCart?.cart?.id;
  if (!id) throw new Error("Magento nevytvořilo košík");
  await setCartId(id);
  return id;
}

// Magento hlásí neplatný/objednaný košík touto chybou → založíme nový
const isCartGone = (e: unknown) =>
  e instanceof Error &&
  /could not find a cart|isn't active|not active/i.test(e.message);

// Spustí operaci nad košíkem. Když košík neexistuje nebo vypršel, založí nový a zkusí to znovu.
export async function withCart<T>(
  run: (cartId: string) => Promise<T>,
  createIfMissing: boolean,
) {
  let cartId = await getCartId();
  if (!cartId) {
    if (!createIfMissing) return null;
    cartId = await createCart();
  }
  try {
    return await run(cartId);
  } catch (e) {
    if (!isCartGone(e)) throw e;
    await clearCartId();
    if (!createIfMissing) return null;
    return run(await createCart());
  }
}

export function toCart(c: CartFieldsFragment): Cart {
  const items = (c.itemsV2?.items ?? []).filter((i) => i != null);
  const shipping = c.shipping_addresses[0]?.selected_shipping_method;
  return {
    id: c.id,
    totalQuantity: c.total_quantity,
    items: items.map((i) => ({
      uid: i.uid,
      quantity: i.quantity,
      sku: i.product.sku ?? "",
      name: i.product.name ?? "",
      url_key: i.product.url_key ?? "",
      image: {
        url: i.product.small_image?.url ?? "",
        label: i.product.small_image?.label ?? "",
      },
      minQty: i.product.min_sale_qty || 1,
      price: {
        value: i.prices?.price.value ?? 0,
        currency: i.prices?.price.currency ?? "CZK",
      },
      rowTotal: {
        value: i.prices?.row_total.value ?? 0,
        currency: i.prices?.row_total.currency ?? "CZK",
      },
    })),
    subtotal: {
      value: c.prices?.subtotal_including_tax?.value ?? 0,
      currency: c.prices?.subtotal_including_tax?.currency ?? "CZK",
    },
    shipping: shipping
      ? {
          value: shipping.price_incl_tax.value ?? 0,
          currency: shipping.price_incl_tax.currency ?? "CZK",
        }
      : undefined,
    grandTotal: {
      value: c.prices?.grand_total?.value ?? 0,
      currency: c.prices?.grand_total?.currency ?? "CZK",
    },
  };
}

export const userMessage = (e: unknown) =>
  e instanceof Error ? e.message : "Něco se pokazilo, zkuste to prosím znovu.";
