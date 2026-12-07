"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { cartKey } from "@/hooks/use-cart";
import {
  getCheckout,
  placeOrder,
  setCheckoutAddress,
  setPaymentMethod,
  setShippingMethod,
} from "@/lib/magento/checkout";
import type {
  Checkout,
  CheckoutResult,
  ShippingMethod,
} from "@/lib/magento/types";

const checkoutKey = ["checkout"] as const;

// staleTime 0: košík se mohl mezitím změnit, a s ním i dopravy a ceny
export function useCheckout() {
  return useQuery({
    queryKey: checkoutKey,
    queryFn: () => getCheckout(),
    staleTime: 0,
  });
}

// Každý krok vrátí celý nový stav pokladny. Uložíme ho i do košíku (header, souhrn).
function useCheckoutMutation<TVars>(
  action: (vars: TVars) => Promise<CheckoutResult>,
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (vars: TVars) => {
      const { checkout, error } = await action(vars);
      if (error || !checkout) throw new Error(error ?? "Něco se pokazilo.");
      return checkout;
    },
    onSuccess: (checkout) => {
      queryClient.setQueryData<Checkout | null>(checkoutKey, checkout);
      queryClient.setQueryData(cartKey, checkout.cart);
    },
    onError: (error) => toast.error(error.message),
  });
}

export function useSetCheckoutAddress() {
  return useCheckoutMutation(setCheckoutAddress);
}

export function useSetShippingMethod() {
  return useCheckoutMutation((m: ShippingMethod) =>
    setShippingMethod(m.carrierCode, m.methodCode),
  );
}

export function useSetPaymentMethod() {
  return useCheckoutMutation(setPaymentMethod);
}

export function usePlaceOrder() {
  return useMutation({
    mutationFn: async () => {
      const { error } = await placeOrder();
      if (error) throw new Error(error);
    },
    // Plné načtení stránky: zahodí košík i osobní údaje z paměti
    // a "zpět" se nevrátí do už odeslané pokladny
    onSuccess: () => window.location.replace("/checkout/success"),
    onError: (error) => toast.error(error.message, { duration: 10_000 }),
  });
}
