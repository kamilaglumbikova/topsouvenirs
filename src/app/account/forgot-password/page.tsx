import type { Metadata } from "next";
import { AuthCard } from "@/components/account/auth-card";
import { ForgotPasswordForm } from "@/components/account/auth-forms";

export const metadata: Metadata = {
  title: "Zapomenuté heslo",
  robots: { index: false },
};

export default function ForgotPasswordPage() {
  return (
    <AuthCard title="Zapomenuté heslo">
      <ForgotPasswordForm />
    </AuthCard>
  );
}
