import type { Metadata } from "next";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Reset password — Nexkal",
  description: "Request a password reset link for your Nexkal admin account.",
};

export default function ForgotPasswordPage() {
  return (
    <AuthSplitLayout theme="emerald" maxWidthClassName="max-w-[376px]">
      <ForgotPasswordForm />
    </AuthSplitLayout>
  );
}
