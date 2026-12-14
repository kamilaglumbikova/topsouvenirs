"use client";

import { useState } from "react";
import Link from "next/link";
import { LoaderCircle } from "lucide-react";
import {
  AddressForm,
  AddressSummary,
} from "@/components/checkout/address-step";
import { MethodList } from "@/components/checkout/method-list";
import { OrderSummary } from "@/components/checkout/order-summary";
import {
  useCheckout,
  usePlaceOrder,
  useSetPaymentMethod,
  useSetShippingMethod,
} from "@/hooks/use-checkout";
import { formatPrice } from "@/lib/format";
import type { Country, ShippingMethod } from "@/lib/magento/types";

const shippingId = (m?: ShippingMethod) =>
  m && `${m.carrierCode}/${m.methodCode}`;

export function CheckoutView({ countries }: { countries: Country[] }) {
  const {
    data: checkout,
    isPending,
    isError,
    isFetching,
    refetch,
  } = useCheckout();
  const setShipping = useSetShippingMethod();
  const setPayment = useSetPaymentMethod();
  const order = usePlaceOrder();
  const [editing, setEditing] = useState(false);

  // Po odeslání čekáme na přesměrování na děkovací stránku
  if (isPending || order.isSuccess) {
    return <div className="h-96 animate-pulse rounded-2xl bg-muted" />;
  }

  if (isError && !checkout) {
    return (
      <div className="py-16 text-center">
        <p className="text-lg">Pokladnu se nepodařilo načíst.</p>
        <button
          type="button"
          onClick={() => refetch()}
          className="mt-4 cursor-pointer text-brand underline"
        >
          Zkusit znovu
        </button>
      </div>
    );
  }

  if (!checkout || checkout.cart.items.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-lg">Košík je prázdný.</p>
        <Link href="/" className="mt-4 inline-block text-brand underline">
          Pokračovat v nákupu
        </Link>
      </div>
    );
  }

  const showForm = editing || !checkout.shippingAddress;
  const busy =
    isFetching ||
    setShipping.isPending ||
    setPayment.isPending ||
    order.isPending;
  const ready =
    !showForm && !!checkout.selectedShipping && !!checkout.selectedPayment;

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
      <div className="min-w-0 space-y-6">
        <section className="rounded-2xl border bg-card p-5 sm:p-6">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h2 className="text-xl font-bold">1. Kontakt a adresa</h2>
            {!showForm && (
              <button
                type="button"
                disabled={order.isPending}
                onClick={() => setEditing(true)}
                className="cursor-pointer text-sm text-brand hover:underline"
              >
                Upravit
              </button>
            )}
          </div>
          {showForm ? (
            <AddressForm
              checkout={checkout}
              countries={countries}
              onSaved={() => setEditing(false)}
            />
          ) : (
            <AddressSummary checkout={checkout} countries={countries} />
          )}
        </section>

        <section className="rounded-2xl border bg-card p-5 sm:p-6">
          <h2 className="text-xl font-bold">2. Doprava a platba</h2>
          {showForm ? (
            <p className="mt-2 text-sm text-subtle">
              Možnosti se zobrazí po vyplnění adresy.
            </p>
          ) : (
            <div className="mt-5 space-y-6">
              <MethodList
                name="shipping-method"
                legend="Způsob dopravy"
                emptyText="Na tuto adresu bohužel nedoručujeme."
                options={checkout.shippingMethods.map((m) => ({
                  id: shippingId(m) ?? "",
                  title: m.title,
                  note:
                    m.price.value === 0
                      ? "Zdarma"
                      : formatPrice(m.price.value, m.price.currency),
                }))}
                // Během ukládání ukazujeme rovnou to, na co zákazník klikl
                value={shippingId(
                  setShipping.isPending
                    ? setShipping.variables
                    : checkout.selectedShipping,
                )}
                onChange={(id) => {
                  const method = checkout.shippingMethods.find(
                    (m) => shippingId(m) === id,
                  );
                  if (method && !order.isPending) setShipping.mutate(method);
                }}
              />
              <MethodList
                name="payment-method"
                legend="Způsob platby"
                emptyText="Pro tuto objednávku není dostupná žádná platba."
                options={checkout.paymentMethods.map((m) => ({
                  id: m.code,
                  title: m.title,
                }))}
                value={
                  setPayment.isPending
                    ? setPayment.variables
                    : checkout.selectedPayment
                }
                onChange={(code) => {
                  if (!order.isPending) setPayment.mutate(code);
                }}
              />
            </div>
          )}
        </section>
      </div>

      <OrderSummary cart={checkout.cart}>
        <button
          type="button"
          disabled={!ready || busy}
          onClick={() => order.mutate()}
          className="flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-price px-4 py-2 font-semibold text-white transition hover:brightness-95 disabled:cursor-default disabled:opacity-50"
        >
          {order.isPending && (
            <LoaderCircle className="size-5 animate-spin" aria-hidden />
          )}
          Objednat s povinností platby
        </button>
        <p className="text-xs text-subtle">
          {ready ? (
            <>
              Odesláním objednávky souhlasíte s{" "}
              <Link href="/obchodni-podminky" className="underline">
                obchodními podmínkami
              </Link>
              .
            </>
          ) : (
            "Nejdřív vyplňte adresu a vyberte dopravu a platbu."
          )}
        </p>
      </OrderSummary>
    </div>
  );
}
