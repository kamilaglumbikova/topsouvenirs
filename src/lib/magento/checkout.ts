"use server";

// Server Actions pro pokladnu (nákup bez registrace).
// Klient je volá přes TanStack Query (src/hooks/use-checkout.ts).

import { cookies } from "next/headers";
import { siteInfo } from "@/config/site";
import type { CartAddressInput, CheckoutFieldsFragment } from "@/gql/graphql";
import {
  cartFetch,
  clearCartId,
  toCart,
  userMessage,
  withCart,
} from "./cart-session";
import {
  CheckoutQuery,
  PlaceOrderMutation,
  SetCheckoutAddressMutation,
  SetCustomerCheckoutAddressMutation,
  SetPaymentMethodMutation,
  SetShippingMethodMutation,
} from "./checkout-queries";
import { getCustomerAddresses } from "./customer";
import { getCustomerToken } from "./customer-session";
import type {
  Address,
  Checkout,
  CheckoutAddressInput,
  CheckoutResult,
} from "./types";

// Platby, které zvládneme dokončit bez platební brány. Ostatní (Mollie, karty…)
// nenabízíme: objednávka by vznikla, ale zákazník by neměl jak zaplatit.
const OFFLINE_PAYMENTS = ["checkmo", "banktransfer", "cashondelivery", "free"];

const CART_GONE = "Košík už není dostupný. Načtěte prosím stránku znovu.";

type MagentoAddress = NonNullable<CheckoutFieldsFragment["billing_address"]>;

function toAddress(a: MagentoAddress): Address {
  return {
    firstname: a.firstname,
    lastname: a.lastname,
    company: a.company ?? "",
    vatId: a.vat_id ?? "",
    street: a.street.filter(Boolean).join(", "),
    city: a.city,
    postcode: a.postcode ?? "",
    countryCode: a.country.code,
    regionId: a.region?.region_id || undefined,
    telephone: a.telephone ?? "",
  };
}

function toCheckout(
  c: CheckoutFieldsFragment,
): Omit<Checkout, "isCustomer" | "suggestedShipping" | "suggestedBilling"> {
  const address = c.shipping_addresses[0];
  const shippingAddress = address ? toAddress(address) : undefined;
  const billingAddress = c.billing_address
    ? toAddress(c.billing_address)
    : undefined;

  const shippingMethods = (address?.available_shipping_methods ?? [])
    .filter((m) => m != null)
    .filter((m) => m.available && m.method_code)
    .map((m) => ({
      carrierCode: m.carrier_code,
      methodCode: m.method_code ?? "",
      title: [m.carrier_title, m.method_title].filter(Boolean).join(" – "),
      price: {
        value: m.price_incl_tax.value ?? 0,
        currency: m.price_incl_tax.currency ?? "CZK",
      },
    }));
  const paymentMethods = (c.available_payment_methods ?? [])
    .filter((m) => m != null)
    .filter((m) => OFFLINE_PAYMENTS.includes(m.code))
    .map(({ code, title }) => ({ code, title }));

  // Vybrané metody bereme jen tehdy, když jsou pořád v nabídce
  const selected = address?.selected_shipping_method;
  return {
    cart: toCart(c),
    email: c.email ?? "",
    shippingAddress,
    billingAddress:
      JSON.stringify(billingAddress) === JSON.stringify(shippingAddress)
        ? undefined
        : billingAddress,
    shippingMethods,
    selectedShipping: shippingMethods.find(
      (m) =>
        m.carrierCode === selected?.carrier_code &&
        m.methodCode === selected?.method_code,
    ),
    paymentMethods,
    selectedPayment: paymentMethods.find(
      (m) => m.code === c.selected_payment_method?.code,
    )?.code,
  };
}

// Doplní údaje přihlášeného zákazníka. Adresy z adresáře načítáme, jen dokud
// v košíku žádná adresa není (slouží k předvyplnění formuláře).
async function withCustomerInfo(c: CheckoutFieldsFragment): Promise<Checkout> {
  const checkout = toCheckout(c);
  if (!(await getCustomerToken())) return { ...checkout, isCustomer: false };
  if (checkout.shippingAddress) return { ...checkout, isCustomer: true };

  const addresses = (await getCustomerAddresses()) ?? [];
  const pick = (a?: (typeof addresses)[number]): Address | undefined =>
    a && {
      firstname: a.firstname,
      lastname: a.lastname,
      company: a.company,
      vatId: a.vatId,
      street: a.street,
      city: a.city,
      postcode: a.postcode,
      countryCode: a.countryCode,
      regionId: a.regionId,
      telephone: a.telephone,
    };
  const shipping = pick(
    addresses.find((a) => a.isDefaultShipping) ?? addresses[0],
  );
  const billing = pick(addresses.find((a) => a.isDefaultBilling));
  return {
    ...checkout,
    isCustomer: true,
    suggestedShipping: shipping,
    suggestedBilling:
      JSON.stringify(billing) === JSON.stringify(shipping)
        ? undefined
        : billing,
  };
}

const toAddressInput = (
  a: Address,
  saveInAddressBook = false,
): CartAddressInput => ({
  firstname: a.firstname.trim(),
  lastname: a.lastname.trim(),
  company: a.company.trim(),
  vat_id: a.vatId.trim(),
  street: [a.street.trim()],
  city: a.city.trim(),
  postcode: a.postcode.trim(),
  country_code: a.countryCode,
  region_id: a.regionId,
  telephone: a.telephone.trim(),
  save_in_address_book: saveInAddressBook,
});

// Formulář hlídá prohlížeč, ale akci jde zavolat i mimo něj
function isValidAddress(a: Address) {
  return (
    [a.firstname, a.lastname, a.street, a.city, a.postcode, a.telephone].every(
      (v) => v.trim() !== "",
    ) && siteInfo.checkoutCountries.includes(a.countryCode)
  );
}

// ---- Akce, které volá klient ----

export async function getCheckout(): Promise<Checkout | null> {
  const data = await withCart(
    (cartId) => cartFetch(CheckoutQuery, { cartId }),
    false,
  );
  return data?.cart ? withCustomerInfo(data.cart) : null;
}

export async function setCheckoutAddress({
  email,
  shipping,
  billing,
}: CheckoutAddressInput): Promise<CheckoutResult> {
  try {
    const isCustomer = !!(await getCustomerToken());
    if (
      (!isCustomer && !email.trim()) ||
      !isValidAddress(shipping) ||
      (billing && !isValidAddress(billing))
    ) {
      return { checkout: null, error: "Vyplňte prosím všechna povinná pole." };
    }
    // Zákazníkovi bez adres v adresáři je tam rovnou uložíme
    const save = isCustomer && !(await getCustomerAddresses())?.length;
    const data = await withCart(
      (cartId) =>
        isCustomer
          ? cartFetch(SetCustomerCheckoutAddressMutation, {
              cartId,
              shipping: toAddressInput(shipping, save),
              // Stejná fakturační adresa by se do adresáře uložila podruhé
              billing: {
                address: toAddressInput(billing ?? shipping, save && !!billing),
              },
            })
          : cartFetch(SetCheckoutAddressMutation, {
              cartId,
              email: email.trim(),
              shipping: toAddressInput(shipping),
              billing: { address: toAddressInput(billing ?? shipping) },
            }),
      false,
    );
    const cart = data?.setBillingAddressOnCart?.cart;
    return cart
      ? { checkout: await withCustomerInfo(cart) }
      : { checkout: null, error: CART_GONE };
  } catch (e) {
    return { checkout: null, error: userMessage(e) };
  }
}

export async function setShippingMethod(
  carrierCode: string,
  methodCode: string,
): Promise<CheckoutResult> {
  try {
    const data = await withCart(
      (cartId) =>
        cartFetch(SetShippingMethodMutation, {
          cartId,
          carrierCode,
          methodCode,
        }),
      false,
    );
    const cart = data?.setShippingMethodsOnCart?.cart;
    return cart
      ? { checkout: await withCustomerInfo(cart) }
      : { checkout: null, error: CART_GONE };
  } catch (e) {
    return { checkout: null, error: userMessage(e) };
  }
}

export async function setPaymentMethod(code: string): Promise<CheckoutResult> {
  try {
    if (!OFFLINE_PAYMENTS.includes(code)) {
      return { checkout: null, error: "Tento způsob platby nepodporujeme." };
    }
    const data = await withCart(
      (cartId) => cartFetch(SetPaymentMethodMutation, { cartId, code }),
      false,
    );
    const cart = data?.setPaymentMethodOnCart?.cart;
    return cart
      ? { checkout: await withCustomerInfo(cart) }
      : { checkout: null, error: CART_GONE };
  } catch (e) {
    return { checkout: null, error: userMessage(e) };
  }
}

// Odešle objednávku. Číslo uloží do krátké cookie, přečte ho děkovací stránka.
export async function placeOrder(): Promise<{ error?: string }> {
  try {
    const data = await withCart(
      (cartId) => cartFetch(PlaceOrderMutation, { cartId }),
      false,
    );
    const result = data?.placeOrder;
    const number = result?.orderV2?.number;
    if (!number) {
      const error = result?.errors.find((e) => e != null);
      // Košík zmizel: předchozí pokus mohl projít, jen nedorazila odpověď
      if (
        !result ||
        error?.code === "CART_NOT_ACTIVE" ||
        error?.code === "CART_NOT_FOUND"
      ) {
        return {
          error:
            "Košík už není aktivní. Objednávka mohla být odeslána, zkontrolujte prosím e-mail, než ji zopakujete.",
        };
      }
      return { error: error?.message ?? "Objednávku se nepodařilo odeslat." };
    }

    await clearCartId();
    (await cookies()).set("last_order", number, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/checkout/success",
      maxAge: 60 * 60,
    });
    return {};
  } catch (e) {
    return { error: userMessage(e) };
  }
}
