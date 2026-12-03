import type { Metadata } from "next";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";
import { EmailSupportPanel } from "@/components/auth/EmailSupportPanel";

export const metadata: Metadata = {
  title: "Check your inbox — Nexkal",
  description: "Password reset link sent to your Nexkal admin email.",
};

export default function EmailSupportPage() {
  return (
    <AuthSplitLayout maxWidthClassName="max-w-[388px]">
      <EmailSupportPanel />
    </AuthSplitLayout>
  );
}
