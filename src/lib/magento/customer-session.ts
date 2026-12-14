import "server-only";

// Přihlášení zákazníka: token z Magenta v httpOnly cookie. Prohlížeč ho
// nevidí, posílá ho jen server při dotazech do Magenta.
// Záměrně NENÍ "use server" (každý export by byl veřejně volatelnou akcí).

import { cookies } from "next/headers";

const TOKEN_COOKIE = "customer_token";

// Musí odpovídat platnosti tokenu v Magentu (Stores > Configuration > Services >
// OAuth > Access Token Expiration > Customer Token Lifetime, výchozí 1 hodina)
const SESSION_HOURS = Number(process.env.CUSTOMER_SESSION_HOURS) || 1;

export async function getCustomerToken() {
  return (await cookies()).get(TOKEN_COOKIE)?.value;
}

export async function setCustomerToken(token: string) {
  (await cookies()).set(TOKEN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * SESSION_HOURS,
  });
}

// Cookie jde měnit jen v Server Action / Route Handleru; při vykreslování
// stránky to Next nedovolí, proto chybu ignorujeme (token stejně vyprší)
export async function clearCustomerToken() {
  try {
    (await cookies()).delete(TOKEN_COOKIE);
  } catch {}
}
