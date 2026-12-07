"use client";

import { useState } from "react";
import type { Address, Country } from "@/lib/magento/types";
import { cn } from "@/lib/utils";

const controlClass =
  "h-11 w-full rounded-[10px] border bg-background px-3 text-base outline-none transition-shadow focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/30 sm:text-sm";

export function Field({
  label,
  className,
  ...props
}: { label: string } & React.ComponentProps<"input">) {
  return (
    <label className={cn("block text-sm", className)}>
      <span className="mb-1 block font-medium">
        {label}
        {!props.required && (
          <span className="font-normal text-subtle"> (nepovinné)</span>
        )}
      </span>
      <input {...props} className={controlClass} />
    </label>
  );
}

// Políčka jedné adresy. `section` odlišuje doručovací a fakturační adresu
// v názvech polí i v automatickém vyplňování prohlížeče.
export function AddressFields({
  section,
  countries,
  defaultValue,
}: {
  section: "shipping" | "billing";
  countries: Country[];
  defaultValue?: Address;
}) {
  const [countryCode, setCountryCode] = useState(
    defaultValue?.countryCode ?? countries[0]?.code,
  );
  const regions = countries.find((c) => c.code === countryCode)?.regions ?? [];

  const field = (name: keyof Address, autoComplete: string) => ({
    name: `${section}.${name}`,
    autoComplete: `${section} ${autoComplete}`,
    defaultValue: defaultValue?.[name],
  });

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Jméno" required {...field("firstname", "given-name")} />
      <Field label="Příjmení" required {...field("lastname", "family-name")} />
      <Field label="Firma" {...field("company", "organization")} />
      <Field label="DIČ" {...field("vatId", "off")} />
      <Field
        label="Ulice a číslo"
        required
        className="sm:col-span-2"
        {...field("street", "street-address")}
      />
      <Field label="Město" required {...field("city", "address-level2")} />
      <Field
        label="PSČ"
        required
        inputMode="numeric"
        // České i slovenské PSČ: 110 00 nebo 11000
        pattern={
          countryCode === "CZ" || countryCode === "SK"
            ? "\\s*\\d{3}\\s?\\d{2}\\s*"
            : undefined
        }
        title="PSČ ve tvaru 110 00"
        {...field("postcode", "postal-code")}
      />
      <label className="block text-sm">
        <span className="mb-1 block font-medium">Země</span>
        <select
          name={`${section}.countryCode`}
          autoComplete={`${section} country`}
          value={countryCode}
          onChange={(e) => setCountryCode(e.target.value)}
          className={controlClass}
        >
          {countries.map((c) => (
            <option key={c.code} value={c.code}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
      {regions.length > 0 && (
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Kraj</span>
          <select
            key={countryCode}
            name={`${section}.regionId`}
            required
            defaultValue={
              defaultValue?.countryCode === countryCode
                ? (defaultValue?.regionId ?? "")
                : ""
            }
            className={controlClass}
          >
            <option value="" disabled>
              Vyberte kraj
            </option>
            {regions.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </label>
      )}
      <Field
        label="Telefon"
        type="tel"
        required
        {...field("telephone", "tel")}
      />
    </div>
  );
}

export function readAddress(
  form: FormData,
  section: "shipping" | "billing",
): Address {
  const get = (name: keyof Address) =>
    String(form.get(`${section}.${name}`) ?? "").trim();
  return {
    firstname: get("firstname"),
    lastname: get("lastname"),
    company: get("company"),
    vatId: get("vatId"),
    street: get("street"),
    city: get("city"),
    postcode: get("postcode"),
    countryCode: get("countryCode"),
    regionId: Number(get("regionId")) || undefined,
    telephone: get("telephone"),
  };
}
