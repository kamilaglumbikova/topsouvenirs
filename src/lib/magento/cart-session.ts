import "server-only";

// Společné pomůcky pro košík a pokladnu. Záměrně NENÍ "use server":
// z takového souboru by se každý export stal veřejně volatelnou akcí.

import { cookies } from "next/headers";
import { MagentoError, magentoFetch } from "./client";
import { getCurrency } from "./currency";
import { clearCustomerToken, getCustomerToken } from "./customer-session";
import { CustomerCartQuery, MergeCartsMutation } from "./customer-queries";
import type { TypedDocumentString } from "@/gql/graphql";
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

// Požadavky na košík a pokladnu: Magento vrátí ceny a součty ve zvolené měně
// (košík si měnu přepočítá při každém načtení). Přihlášenému zákazníkovi
// posíláme token, jeho košík jinak Magento nevydá.
export async function cartFetch<TResult, TVariables>(
  query: TypedDocumentString<TResult, TVariables>,
  variables?: TVariables,
) {
  const currency = await getCurrency();
  const token = await getCustomerToken();
  try {
    return await magentoFetch(query, variables, { currency, token });
  } catch (e) {
    // Token vypršel: odhlásíme a zkusíme to jako host. Zákaznický košík pak
    // Magento hostovi nevydá → withCart založí nový (ten původní zůstane
    // zákazníkovi v Magentu na příští přihlášení).
    if (!token || !(e instanceof MagentoError) || !e.unauthorized) throw e;
    await clearCustomerToken();
    return magentoFetch(query, variables, { currency });
  }
}

async function createCart() {
  const id = (await getCustomerToken())
    ? (await cartFetch(CustomerCartQuery)).customerCart.id
    : (await cartFetch(CreateGuestCartMutation)).createGuestCart?.cart?.id;
  if (!id) throw new Error("Magento nevytvořilo košík");
  await setCartId(id);
  return id;
}

// Po přihlášení: zboží z košíku hosta přesune do košíku zákazníka a dál se
// pracuje s ním (Magento ho má u účtu, takže ho zákazník uvidí i jinde)
export async function adoptCustomerCart(token: string) {
  const currency = await getCurrency();
  const { customerCart } = await magentoFetch(CustomerCartQuery, undefined, {
    currency,
    token,
  });
  const guestId = await getCartId();
  if (guestId && guestId !== customerCart.id) {
    try {
      await magentoFetch(
        MergeCartsMutation,
        { source: guestId, destination: customerCart.id },
        { currency, token },
      );
    } catch (e) {
      // Prázdný nebo už objednaný košík hosta nevadí, přihlášení pokračuje
      console.warn("Sloučení košíků:", e);
    }
  }
  await setCartId(customerCart.id);
}

// Magento hlásí neplatný/objednaný/cizí košík těmito chybami → založíme nový
const isCartGone = (e: unknown) =>
  e instanceof Error &&
  /could not find a cart|isn't active|not active|cannot perform operations on cart/i.test(
    e.message,
  );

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
