"use client";

import { useSyncExternalStore } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  addToCart,
  getCart,
  removeCartItem,
  updateCartItem,
} from "@/lib/magento/cart";
import type { Cart, CartResult } from "@/lib/magento/types";

export const cartKey = ["cart"] as const;

const subscribeNever = () => () => {};

// Košík načtený přes Server Action. Sdílí ho header (počet kusů), tlačítka i stránka košíku.
export function useCart() {
  const { data, isPending } = useQuery({
    queryKey: cartKey,
    queryFn: () => getCart(),
  });
  // Header se oživí dřív než stránka a košík už může být v cache. Při hydrataci
  // proto vrátíme stejný stav jako server (načítá se), jinak HTML nesedí.
  const hydrated = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false,
  );
  return {
    data: hydrated ? data : undefined,
    isPending: !hydrated || isPending,
  };
}

// Společné chování všech změn: nový košík z odpovědi rovnou uložit do cache, chybu ukázat v toastu
function useCartMutation<TVars>(action: (vars: TVars) => Promise<CartResult>) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (vars: TVars) => {
      const result = await action(vars);
      if (result.error) throw new Error(result.error);
      return result.cart;
    },
    onSuccess: (cart) => queryClient.setQueryData<Cart | null>(cartKey, cart),
    onError: (error) => toast.error(error.message),
  });
}

export function useAddToCart() {
  return useCartMutation(
    ({ sku, quantity }: { sku: string; quantity: number }) =>
      addToCart(sku, quantity),
  );
}

export function useUpdateCartItem() {
  return useCartMutation(
    ({ uid, quantity }: { uid: string; quantity: number }) =>
      updateCartItem(uid, quantity),
  );
}

export function useRemoveCartItem() {
  return useCartMutation((uid: string) => removeCartItem(uid));
}
