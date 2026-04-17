import { AuthShell } from "@/features/auth/components/auth-shell";
import { SignupForm } from "@/features/auth/components/signup-form";

export default function SignupPage() {
  return (
    <AuthShell
      title="Create your Synergy account"
      subtitle="Register your school, office, or home and start tracking every recyclable pickup."
    >
      <SignupForm />
    </AuthShell>
  );
}
