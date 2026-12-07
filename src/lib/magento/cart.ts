"use server";

// Server Actions pro košík. Běží jen na serveru: URL Magenta i ID košíku
// (httpOnly cookie) zůstávají skryté před prohlížečem.
// Klient je volá přes TanStack Query (src/hooks/use-cart.ts).

import { magentoFetch } from "./client";
import {
  AddToCartMutation,
  CartQuery,
  RemoveCartItemMutation,
  UpdateCartItemMutation,
} from "./cart-queries";
import { toCart, userMessage, withCart } from "./cart-session";
import type { Cart, CartResult } from "./types";

// ---- Akce, které volá klient ----

export async function getCart(): Promise<Cart | null> {
  const data = await withCart(
    (cartId) => magentoFetch(CartQuery, { cartId }),
    false,
  );
  return data?.cart ? toCart(data.cart) : null;
}

export async function addToCart(
  sku: string,
  quantity: number,
): Promise<CartResult> {
  try {
    const data = await withCart(
      (cartId) => magentoFetch(AddToCartMutation, { cartId, sku, quantity }),
      true,
    );
    const result = data?.addProductsToCart;
    const error = result?.user_errors?.find((e) => e != null)?.message;
    return { cart: result?.cart ? toCart(result.cart) : null, error };
  } catch (e) {
    return { cart: null, error: userMessage(e) };
  }
}

export async function updateCartItem(
  uid: string,
  quantity: number,
): Promise<CartResult> {
  try {
    const data = await withCart(
      (cartId) =>
        magentoFetch(UpdateCartItemMutation, { cartId, uid, quantity }),
      false,
    );
    const cart = data?.updateCartItems?.cart;
    return { cart: cart ? toCart(cart) : null };
  } catch (e) {
    return { cart: null, error: userMessage(e) };
  }
}

export async function removeCartItem(uid: string): Promise<CartResult> {
  try {
    const data = await withCart(
      (cartId) => magentoFetch(RemoveCartItemMutation, { cartId, uid }),
      false,
    );
    const cart = data?.removeItemFromCart?.cart;
    return { cart: cart ? toCart(cart) : null };
  } catch (e) {
    return { cart: null, error: userMessage(e) };
  }
}
