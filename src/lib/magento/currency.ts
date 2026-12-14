import "server-only";
import { cookies } from "next/headers";
import { cacheLife, cacheTag } from "next/cache";
import { CURRENCY_COOKIE, DEFAULT_CURRENCY, isCurrency } from "@/lib/currency";
import type { Currency } from "@/lib/currency";
import { magentoFetch } from "./client";
import { ExchangeRatesQuery } from "./queries";

// Měna zvolená zákazníkem (cookie). Čte cookie, takže ji nejde volat
// uvnitř "use cache": měnu je potřeba předat cachované funkci parametrem.
export async function getCurrency(): Promise<Currency> {
  const value = (await cookies()).get(CURRENCY_COOKIE)?.value;
  return isCurrency(value) ? value : DEFAULT_CURRENCY;
}

// Kurz ze základní měny obchodu do `currency` (pro částky z konfigurace,
// např. hranici dopravy zdarma). Produkty a košík přepočítává Magento samo.
export async function getExchangeRate(currency: Currency): Promise<number> {
  "use cache";
  cacheLife("hours");
  cacheTag("store-config");

  const { currency: c } = await magentoFetch(ExchangeRatesQuery);
  if (c?.base_currency_code === currency) return 1;
  const rate = c?.exchange_rates?.find(
    (r) => r?.currency_to === currency,
  )?.rate;
  if (!rate) throw new Error(`Magento nemá kurz pro ${currency}`);
  return rate;
}
