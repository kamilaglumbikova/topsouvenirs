import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout/checkout-view";
import { getCheckoutCountries } from "@/lib/magento";

export const metadata: Metadata = {
  title: "Pokladna",
  robots: { index: false },
};

export default async function CheckoutPage() {
  const countries = await getCheckoutCountries();
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold">Pokladna</h1>
      <CheckoutView countries={countries} />
    </div>
  );
}
