import type { Metadata } from "next";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";
import { VerificationCodeForm } from "@/components/auth/VerificationCodeForm";

export const metadata: Metadata = {
  title: "Two-step verification — Nexkal",
  description: "Enter your 6-digit authenticator code to access Nexkal admin.",
};

export default function VerificationPage() {
  return (
    <AuthSplitLayout theme="emerald" maxWidthClassName="max-w-[376px]">
      <VerificationCodeForm />
    </AuthSplitLayout>
  );
}
