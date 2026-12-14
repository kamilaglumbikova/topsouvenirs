"use server";

// Server Actions zákaznického účtu. Volají je formuláře přes useActionState.
// Token z Magenta ukládáme jen do httpOnly cookie (customer-session.ts).

import { MagentoError, magentoFetch } from "./client";
import { adoptCustomerCart, clearCartId } from "./cart-session";
import {
  clearCustomerToken,
  getCustomerToken,
  setCustomerToken,
} from "./customer-session";
import {
  CreateCustomerMutation,
  GenerateCustomerTokenMutation,
  RequestPasswordResetMutation,
  ResetPasswordMutation,
  RevokeCustomerTokenMutation,
} from "./customer-queries";
import type { FormState } from "./types";

const text = (form: FormData, name: string) =>
  String(form.get(name) ?? "").trim();

// Hesla neořezáváme: mezera na začátku/konci může být jeho součástí
const password = (form: FormData, name: string) => String(form.get(name) ?? "");

const GENERIC_ERROR = "Něco se pokazilo, zkuste to prosím znovu.";

// Magento vrací anglické hlášky; ty běžné přeložíme, zbytek necháme být
function toMessage(e: unknown) {
  if (!(e instanceof MagentoError)) return GENERIC_ERROR;
  const m = e.message;
  if (/sign-in was incorrect|account is disabled/i.test(m))
    return "Nesprávný e-mail nebo heslo.";
  if (/isn't confirmed|not confirmed/i.test(m))
    return "Účet ještě není potvrzený. Klikněte prosím na odkaz v e-mailu, který jsme vám poslali.";
  if (/same email address already exists/i.test(m))
    return "Účet s tímto e-mailem už existuje. Přihlaste se, nebo si obnovte heslo.";
  if (
    /minimum of different classes|minimum length|password.*(length|characters)/i.test(
      m,
    )
  )
    return "Heslo musí mít aspoň 8 znaků a obsahovat aspoň tři z těchto skupin: malá písmena, velká písmena, číslice, speciální znaky.";
  // Neplatný/vypršelý odkaz z e-mailu Magento hlásí obecnou větou
  if (
    /token.*(expired|invalid|mismatch)|reset.*(expired|invalid)|cannot set the customer's password/i.test(
      m,
    )
  )
    return "Odkaz pro obnovu hesla je neplatný nebo vypršel. Požádejte prosím o nový.";
  if (/too many|locked/i.test(m))
    return "Příliš mnoho pokusů. Zkuste to prosím za chvíli.";
  return m;
}

async function signIn(email: string, pass: string) {
  const { generateCustomerToken } = await magentoFetch(
    GenerateCustomerTokenMutation,
    { email, password: pass },
  );
  const token = generateCustomerToken?.token;
  if (!token) throw new Error("Magento nevrátilo token");
  await setCustomerToken(token);
  // Košík z doby před přihlášením se připojí k účtu
  await adoptCustomerCart(token);
}

export async function login(
  _prev: FormState,
  form: FormData,
): Promise<FormState> {
  const email = text(form, "email");
  const pass = password(form, "password");
  if (!email || !pass) return { error: "Vyplňte prosím e-mail a heslo." };

  try {
    await signIn(email, pass);
    return { done: true };
  } catch (e) {
    return { error: toMessage(e) };
  }
}

export async function register(
  _prev: FormState,
  form: FormData,
): Promise<FormState> {
  const input = {
    firstname: text(form, "firstname"),
    lastname: text(form, "lastname"),
    email: text(form, "email"),
    password: password(form, "password"),
    is_subscribed: form.get("newsletter") === "on",
  };
  if (!input.firstname || !input.lastname || !input.email || !input.password)
    return { error: "Vyplňte prosím všechna povinná pole." };
  if (input.password !== password(form, "passwordConfirm"))
    return { error: "Hesla se neshodují." };

  try {
    await magentoFetch(CreateCustomerMutation, { input });
  } catch (e) {
    return { error: toMessage(e) };
  }

  try {
    await signIn(input.email, input.password);
    return { done: true };
  } catch (e) {
    // Účet vznikl, ale Magento vyžaduje potvrzení e-mailem
    return { error: toMessage(e) };
  }
}

export async function logout() {
  const token = await getCustomerToken();
  if (token) {
    try {
      await magentoFetch(RevokeCustomerTokenMutation, undefined, { token });
    } catch {
      // Vypršelý token: stačí smazat cookie
    }
  }
  await clearCustomerToken();
  // Košík patří účtu; po odhlášení začíná host s prázdným
  await clearCartId();
}

// Vždy hlásí úspěch, aby nešlo zjišťovat, které e-maily mají účet
export async function requestPasswordReset(
  _prev: FormState,
  form: FormData,
): Promise<FormState> {
  const email = text(form, "email");
  if (!email) return { error: "Vyplňte prosím e-mail." };
  try {
    await magentoFetch(RequestPasswordResetMutation, { email });
  } catch (e) {
    if (!(e instanceof MagentoError && e.notFound)) {
      console.error("Obnova hesla:", e);
    }
  }
  return { done: true };
}

export async function resetPassword(
  _prev: FormState,
  form: FormData,
): Promise<FormState> {
  const email = text(form, "email");
  const token = text(form, "token");
  const newPassword = password(form, "password");
  if (!email || !token || !newPassword)
    return { error: "Vyplňte prosím všechna pole." };
  if (newPassword !== password(form, "passwordConfirm"))
    return { error: "Hesla se neshodují." };

  try {
    await magentoFetch(ResetPasswordMutation, { email, token, newPassword });
    await signIn(email, newPassword);
    return { done: true };
  } catch (e) {
    return { error: toMessage(e) };
  }
}
