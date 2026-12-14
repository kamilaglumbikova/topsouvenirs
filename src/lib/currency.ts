// Měny, mezi kterými může zákazník přepínat (sdílené serverem i prohlížečem).
// Musí být povolené v Magentu (Stores > Configuration > General > Currency Setup)
// a mít kurz (Stores > Currency Rates). Ceny přepočítává Magento.

export const CURRENCIES = ["CZK", "EUR"] as const;
export type Currency = (typeof CURRENCIES)[number];

// Základní měna obchodu; použije se, dokud si zákazník nic nevybere
export const DEFAULT_CURRENCY: Currency = "CZK";

export const CURRENCY_COOKIE = "currency";

export const currencyLabels: Record<Currency, string> = {
  CZK: "Kč",
  EUR: "€",
};

export const isCurrency = (value: unknown): value is Currency =>
  CURRENCIES.includes(value as Currency);
