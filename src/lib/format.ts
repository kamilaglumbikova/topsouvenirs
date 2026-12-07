export const formatPrice = (value: number, currency = "CZK") =>
  new Intl.NumberFormat("cs-CZ", { style: "currency", currency }).format(value);
