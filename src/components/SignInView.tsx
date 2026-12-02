import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";
import { SignInForm } from "@/components/auth/SignInForm";

export default function SignInView() {
  return (
    <AuthSplitLayout theme="coral" maxWidthClassName="max-w-[390px]">
      <SignInForm />
    </AuthSplitLayout>
  );
}
