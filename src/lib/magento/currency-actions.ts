"use server";

import { cookies } from "next/headers";
import { CURRENCY_COOKIE, isCurrency } from "@/lib/currency";

// Přepnutí měny. Po nastavení cookie Next stránku na serveru vykreslí znovu,
// takže ceny přijdou rovnou v nové měně.
export async function setCurrency(currency: string) {
  if (!isCurrency(currency)) return;
  (await cookies()).set(CURRENCY_COOKIE, currency, {
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365, // rok
  });
}
