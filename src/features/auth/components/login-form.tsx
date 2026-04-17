"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuthActions } from "@/hooks/use-auth-actions";
import { getHomePathForRole } from "@/lib/auth/route-access";
import { getErrorMessage } from "@/utils/errors";
import type { LoginSchema } from "@/features/auth/schemas";
import { loginSchema } from "@/features/auth/schemas";

export function LoginForm() {
  const router = useRouter();
  const { login } = useAuthActions();
  const [error, setError] = useState<string | null>(null);
  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "client@synergy.ke",
      password: "Synergy123!",
    },
  });

  async function onSubmit(values: LoginSchema) {
    setError(null);

    try {
      const user = await login(values);
      router.replace(getHomePathForRole(user.role));
    } catch (submitError) {
      setError(getErrorMessage(submitError, "Unable to sign in right now."));
    }
  }

  return (
    <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700">Email address</label>
        <Input
          type="email"
          placeholder="you@organization.com"
          {...form.register("email")}
        />
        {form.formState.errors.email ? (
          <p className="text-sm text-rose-600">
            {form.formState.errors.email.message}
          </p>
        ) : null}
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-slate-700">Password</label>
          <Link href="/forgot-password" className="text-sm text-brand hover:text-brand-dark">
            Forgot password?
          </Link>
        </div>
        <Input
          type="password"
          placeholder="Enter your password"
          {...form.register("password")}
        />
        {form.formState.errors.password ? (
          <p className="text-sm text-rose-600">
            {form.formState.errors.password.message}
          </p>
        ) : null}
      </div>
      {error ? <p className="text-sm text-rose-600">{error}</p> : null}
      <Button
        type="submit"
        className="w-full"
        disabled={form.formState.isSubmitting}
      >
        {form.formState.isSubmitting ? "Signing in..." : "Log in"}
      </Button>
      <p className="text-sm text-slate-500">
        New to Synergy?{" "}
        <Link href="/signup" className="font-medium text-brand hover:text-brand-dark">
          Create an account
        </Link>
      </p>
    </form>
  );
}
