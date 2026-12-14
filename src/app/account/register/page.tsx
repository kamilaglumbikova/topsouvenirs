import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getCustomer } from "@/lib/magento/customer";
import { safeNext } from "@/lib/safe-redirect";
import { AuthCard, AuthSkeleton } from "@/components/account/auth-card";
import { RegisterForm } from "@/components/account/auth-forms";

export const metadata: Metadata = {
  title: "Registrace",
  robots: { index: false },
};

export default function RegisterPage(props: PageProps<"/account/register">) {
  return (
    <Suspense fallback={<AuthSkeleton />}>
      <Register {...props} />
    </Suspense>
  );
}

async function Register({ searchParams }: PageProps<"/account/register">) {
  const next = safeNext((await searchParams).next);
  if (await getCustomer()) redirect(next);

  return (
    <AuthCard title="Registrace">
      <RegisterForm next={next} />
    </AuthCard>
  );
}
