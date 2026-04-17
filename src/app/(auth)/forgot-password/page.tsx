import { AuthShell } from "@/features/auth/components/auth-shell";
import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Reset your password"
      subtitle="Enter the email linked to your Synergy account and we will send reset instructions."
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
