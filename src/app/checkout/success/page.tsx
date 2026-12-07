import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { Suspense } from "react";
import { CircleCheck } from "lucide-react";
import { siteInfo } from "@/config/site";

export const metadata: Metadata = {
  title: "Objednávka",
  robots: { index: false },
};

export default function CheckoutSuccessPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <Suspense
        fallback={<div className="h-48 animate-pulse rounded-2xl bg-muted" />}
      >
        <OrderConfirmation />
      </Suspense>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center rounded-[10px] bg-brand px-6 font-semibold text-brand-foreground transition hover:brightness-110"
      >
        Zpět do obchodu
      </Link>
    </div>
  );
}

// Číslo objednávky ukládá akce placeOrder do cookie na jednu hodinu
async function OrderConfirmation() {
  const number = (await cookies()).get("last_order")?.value;
  if (!number) {
    return <h1 className="text-2xl font-bold">Žádná nedávná objednávka</h1>;
  }
  return (
    <>
      <CircleCheck className="mx-auto size-14 text-success" aria-hidden />
      <h1 className="mt-4 text-3xl font-bold">Děkujeme za objednávku</h1>
      <p className="mt-3 text-lg">
        Číslo objednávky: <b>{number}</b>
      </p>
      <p className="mt-2 text-subtle">
        S dotazy k objednávce nám napište na{" "}
        <a href={`mailto:${siteInfo.email}`} className="text-brand underline">
          {siteInfo.email}
        </a>{" "}
        nebo zavolejte na {siteInfo.phone}.
      </p>
    </>
  );
}
