import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getCustomer } from "@/lib/magento/customer";
import { safeNext } from "@/lib/safe-redirect";
import { AuthCard, AuthSkeleton } from "@/components/account/auth-card";
import { LoginForm } from "@/components/account/auth-forms";

export const metadata: Metadata = {
  title: "Přihlášení",
  robots: { index: false },
};

export default function LoginPage(props: PageProps<"/account/login">) {
  return (
    <Suspense fallback={<AuthSkeleton />}>
      <Login {...props} />
    </Suspense>
  );
}

async function Login({ searchParams }: PageProps<"/account/login">) {
  const next = safeNext((await searchParams).next);
  // Už přihlášený (a s platným tokenem) rovnou dál
  if (await getCustomer()) redirect(next);

  return (
    <AuthCard title="Přihlášení">
      <LoginForm next={next} />
    </AuthCard>
  );
}
