import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AuthCard, AuthSkeleton } from "@/components/account/auth-card";
import { ResetPasswordForm } from "@/components/account/auth-forms";

export const metadata: Metadata = {
  title: "Nové heslo",
  robots: { index: false },
};

// Odkaz z e-mailu Magenta: /account/reset-password?token=…(&email=…)
export default function ResetPasswordPage(
  props: PageProps<"/account/reset-password">,
) {
  return (
    <Suspense fallback={<AuthSkeleton />}>
      <ResetPassword {...props} />
    </Suspense>
  );
}

async function ResetPassword({
  searchParams,
}: PageProps<"/account/reset-password">) {
  const sp = await searchParams;
  const first = (v: string | string[] | undefined) =>
    Array.isArray(v) ? v[0] : v;
  const token = first(sp.token);
  const email = first(sp.email);

  return (
    <AuthCard title="Nové heslo">
      {token ? (
        <ResetPasswordForm token={token} email={email} />
      ) : (
        <p className="text-subtle">
          Odkaz není úplný.{" "}
          <Link
            href="/account/forgot-password"
            className="font-semibold text-brand underline-offset-2 hover:underline"
          >
            Požádejte o nový
          </Link>
          .
        </p>
      )}
    </AuthCard>
  );
}
