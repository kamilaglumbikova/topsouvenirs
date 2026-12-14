import "server-only";

// Data přihlášeného zákazníka (Data Access Layer). Token se čte z cookie
// tady, nikdy ho nepředáváme do "use cache" (klíč cache je v čitelné podobě)
// a data zákazníka se na serveru necachují.

import { cache } from "react";
import type { CustomerAddressFieldsFragment } from "@/gql/graphql";
import { MagentoError, magentoFetch } from "./client";
import { getCustomerToken } from "./customer-session";
import {
  CustomerAccountQuery,
  CustomerAddressesQuery,
} from "./customer-queries";
import type { Customer, CustomerAddress } from "./types";

export function toCustomerAddress(
  a: CustomerAddressFieldsFragment,
): CustomerAddress {
  return {
    id: a.id ?? 0,
    isDefaultShipping: !!a.default_shipping,
    isDefaultBilling: !!a.default_billing,
    firstname: a.firstname ?? "",
    lastname: a.lastname ?? "",
    company: a.company ?? "",
    vatId: a.vat_id ?? "",
    street: (a.street ?? []).filter(Boolean).join(", "),
    city: a.city ?? "",
    postcode: a.postcode ?? "",
    countryCode: a.country_code ?? "",
    regionId: a.region?.region_id || undefined,
    telephone: a.telephone ?? "",
  };
}

// Dotaz s tokenem přihlášeného zákazníka; bez platného přihlášení null
async function withCustomer<T>(run: (token: string) => Promise<T>) {
  const token = await getCustomerToken();
  if (!token) return null;
  try {
    return await run(token);
  } catch (e) {
    // Vypršelý token = nepřihlášený (cookie smaže až další akce)
    if (e instanceof MagentoError && e.unauthorized) return null;
    throw e;
  }
}

export const isLoggedIn = async () => !!(await getCustomerToken());

// Přehled účtu. cache() = během jednoho požadavku se Magento ptá jen jednou.
export const getCustomer = cache(
  async (ordersPageSize = 20): Promise<Customer | null> =>
    withCustomer(async (token) => {
      const { customer: c } = await magentoFetch(
        CustomerAccountQuery,
        { ordersPageSize },
        { token },
      );
      if (!c) return null;
      return {
        firstname: c.firstname ?? "",
        lastname: c.lastname ?? "",
        email: c.email ?? "",
        addresses: (c.addresses ?? [])
          .filter((a) => a != null)
          .map(toCustomerAddress),
        orders: (c.orders?.items ?? [])
          .filter((o) => o != null)
          .map((o) => ({
            number: o.number,
            date: o.order_date,
            status: o.status,
            total: {
              value: o.total?.grand_total.value ?? 0,
              currency: o.total?.grand_total.currency ?? "CZK",
            },
          })),
        ordersTotal: c.orders?.total_count ?? 0,
      };
    }),
);

// Pro pokladnu: adresy z adresáře (výchozí doručovací a fakturační)
export async function getCustomerAddresses() {
  return withCustomer(async (token) => {
    const { customer } = await magentoFetch(CustomerAddressesQuery, undefined, {
      token,
    });
    return (customer?.addresses ?? [])
      .filter((a) => a != null)
      .map(toCustomerAddress);
  });
}
