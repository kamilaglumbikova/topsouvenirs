"use client";

import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import {
  AddressFields,
  Field,
  readAddress,
} from "@/components/checkout/address-fields";
import { useSetCheckoutAddress } from "@/hooks/use-checkout";
import type { Address, Checkout, Country } from "@/lib/magento/types";

// Krok 1: kontakt, doručovací a případně jiná fakturační adresa
export function AddressForm({
  checkout,
  countries,
  onSaved,
}: {
  checkout: Checkout;
  countries: Country[];
  onSaved: () => void;
}) {
  const save = useSetCheckoutAddress();
  const [otherBilling, setOtherBilling] = useState(!!checkout.billingAddress);

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        save.mutate(
          {
            email: String(form.get("email") ?? ""),
            shipping: readAddress(form, "shipping"),
            billing: otherBilling ? readAddress(form, "billing") : undefined,
          },
          { onSuccess: onSaved },
        );
      }}
    >
      <Field
        label="E-mail"
        name="email"
        type="email"
        autoComplete="email"
        required
        defaultValue={checkout.email}
      />
      <AddressFields
        section="shipping"
        countries={countries}
        defaultValue={checkout.shippingAddress}
      />
      <label className="flex cursor-pointer items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={otherBilling}
          onChange={(e) => setOtherBilling(e.target.checked)}
          className="size-4 accent-brand"
        />
        Fakturační adresa je jiná než doručovací
      </label>
      {otherBilling && (
        <fieldset>
          <legend className="mb-3 font-heading font-semibold">
            Fakturační adresa
          </legend>
          <AddressFields
            section="billing"
            countries={countries}
            defaultValue={checkout.billingAddress}
          />
        </fieldset>
      )}
      <button
        type="submit"
        disabled={save.isPending}
        className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-brand px-6 font-semibold text-brand-foreground transition hover:brightness-110 disabled:opacity-50 sm:w-auto"
      >
        {save.isPending && (
          <LoaderCircle className="size-5 animate-spin" aria-hidden />
        )}
        Pokračovat k dopravě a platbě
      </button>
    </form>
  );
}

// Vyplněný krok 1 zobrazený jen pro kontrolu
export function AddressSummary({
  checkout,
  countries,
}: {
  checkout: Checkout;
  countries: Country[];
}) {
  return (
    <div className="grid gap-4 text-sm sm:grid-cols-2">
      {checkout.shippingAddress && (
        <AddressBlock
          title="Doručovací adresa"
          address={checkout.shippingAddress}
          countries={countries}
          email={checkout.email}
        />
      )}
      {checkout.billingAddress ? (
        <AddressBlock
          title="Fakturační adresa"
          address={checkout.billingAddress}
          countries={countries}
        />
      ) : (
        <p className="text-subtle">Fakturační adresa je stejná.</p>
      )}
    </div>
  );
}

function AddressBlock({
  title,
  address: a,
  countries,
  email,
}: {
  title: string;
  address: Address;
  countries: Country[];
  email?: string;
}) {
  const lines = [
    `${a.firstname} ${a.lastname}`,
    a.company,
    a.vatId && `DIČ: ${a.vatId}`,
    a.street,
    `${a.postcode} ${a.city}`,
    countries.find((c) => c.code === a.countryCode)?.name ?? a.countryCode,
    a.telephone,
    email,
  ].filter(Boolean);
  return (
    <div className="min-w-0">
      <p className="mb-1 font-semibold">{title}</p>
      {lines.map((line, i) => (
        <p key={i} className="wrap-break-word text-subtle">
          {line}
        </p>
      ))}
    </div>
  );
}
