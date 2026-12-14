"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { CircleCheck, LoaderCircle } from "lucide-react";
import { Field } from "@/components/checkout/address-fields";
import {
  login,
  register,
  requestPasswordReset,
  resetPassword,
} from "@/lib/magento/customer-actions";
import type { FormState } from "@/lib/magento/types";

const PASSWORD_HINT =
  "Aspoň 8 znaků a tři z těchto skupin: malá písmena, velká písmena, číslice, speciální znaky.";

// Po přihlášení: košík se změnil (sloučil se se zákaznickým), tak ho načteme
// znovu, a přejdeme dál. Cookie nastavená v akci obnoví i stránky ze serveru.
function useAfterSignIn(state: FormState, next: string) {
  const router = useRouter();
  const queryClient = useQueryClient();
  useEffect(() => {
    if (!state.done) return;
    queryClient.invalidateQueries();
    router.replace(next);
  }, [state, next, router, queryClient]);
}

function FormError({ state }: { state: FormState }) {
  if (!state.error) return null;
  return (
    <p
      role="alert"
      className="rounded-[10px] bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive"
    >
      {state.error}
    </p>
  );
}

function Submit({ pending, children }: { pending: boolean; children: string }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-brand px-6 font-semibold text-brand-foreground transition hover:brightness-110 disabled:opacity-50"
    >
      {pending && <LoaderCircle className="size-5 animate-spin" aria-hidden />}
      {children}
    </button>
  );
}

const linkClass = "font-semibold text-brand underline-offset-2 hover:underline";

const withNext = (href: string, next: string) =>
  next === "/account" ? href : `${href}?next=${encodeURIComponent(next)}`;

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(login, {});
  useAfterSignIn(state, next);

  return (
    <form action={action} className="space-y-4">
      <FormError state={state} />
      <Field
        label="E-mail"
        name="email"
        type="email"
        autoComplete="email"
        required
        autoFocus
      />
      <Field
        label="Heslo"
        name="password"
        type="password"
        autoComplete="current-password"
        required
      />
      <p className="text-right text-sm">
        <Link href="/account/forgot-password" className={linkClass}>
          Zapomenuté heslo?
        </Link>
      </p>
      <Submit pending={pending || !!state.done}>Přihlásit se</Submit>
      <p className="text-center text-sm text-subtle">
        Nemáte účet?{" "}
        <Link href={withNext("/account/register", next)} className={linkClass}>
          Zaregistrujte se
        </Link>
      </p>
    </form>
  );
}

export function RegisterForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(register, {});
  useAfterSignIn(state, next);

  return (
    <form action={action} className="space-y-4">
      <FormError state={state} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Jméno"
          name="firstname"
          autoComplete="given-name"
          required
          autoFocus
        />
        <Field
          label="Příjmení"
          name="lastname"
          autoComplete="family-name"
          required
        />
      </div>
      <Field
        label="E-mail"
        name="email"
        type="email"
        autoComplete="email"
        required
      />
      <div>
        <Field
          label="Heslo"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
        />
        <p className="mt-1 text-xs text-subtle">{PASSWORD_HINT}</p>
      </div>
      <Field
        label="Heslo znovu"
        name="passwordConfirm"
        type="password"
        autoComplete="new-password"
        minLength={8}
        required
      />
      <label className="flex cursor-pointer items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="newsletter"
          className="size-4 accent-brand"
        />
        Chci dostávat novinky e-mailem
      </label>
      <Submit pending={pending || !!state.done}>Vytvořit účet</Submit>
      <p className="text-center text-sm text-subtle">
        Už máte účet?{" "}
        <Link href={withNext("/account/login", next)} className={linkClass}>
          Přihlaste se
        </Link>
      </p>
    </form>
  );
}

export function ForgotPasswordForm() {
  const [state, action, pending] = useActionState(requestPasswordReset, {});

  if (state.done) {
    return (
      <div className="space-y-3 text-center">
        <CircleCheck className="mx-auto size-10 text-success" aria-hidden />
        <p>
          Pokud k e-mailu existuje účet, poslali jsme na něj odkaz pro nastavení
          nového hesla.
        </p>
        <Link href="/account/login" className={linkClass}>
          Zpět na přihlášení
        </Link>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-4">
      <p className="text-sm text-subtle">
        Zadejte e-mail, se kterým jste se registrovali. Pošleme vám odkaz pro
        nastavení nového hesla.
      </p>
      <FormError state={state} />
      <Field
        label="E-mail"
        name="email"
        type="email"
        autoComplete="email"
        required
        autoFocus
      />
      <Submit pending={pending}>Poslat odkaz</Submit>
      <p className="text-center text-sm">
        <Link href="/account/login" className={linkClass}>
          Zpět na přihlášení
        </Link>
      </p>
    </form>
  );
}

export function ResetPasswordForm({
  token,
  email,
}: {
  token: string;
  email?: string;
}) {
  const [state, action, pending] = useActionState(resetPassword, {});
  useAfterSignIn(state, "/account");

  return (
    <form action={action} className="space-y-4">
      <FormError state={state} />
      <input type="hidden" name="token" value={token} />
      <Field
        label="E-mail"
        name="email"
        type="email"
        autoComplete="email"
        required
        defaultValue={email}
        autoFocus={!email}
      />
      <div>
        <Field
          label="Nové heslo"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
          autoFocus={!!email}
        />
        <p className="mt-1 text-xs text-subtle">{PASSWORD_HINT}</p>
      </div>
      <Field
        label="Nové heslo znovu"
        name="passwordConfirm"
        type="password"
        autoComplete="new-password"
        minLength={8}
        required
      />
      <Submit pending={pending || !!state.done}>Nastavit heslo</Submit>
    </form>
  );
}
