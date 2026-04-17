"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuthActions } from "@/hooks/use-auth-actions";
import { getErrorMessage } from "@/utils/errors";
import type { ForgotPasswordSchema } from "@/features/auth/schemas";
import { forgotPasswordSchema } from "@/features/auth/schemas";

export function ForgotPasswordForm() {
  const { sendPasswordReset } = useAuthActions();
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const form = useForm<ForgotPasswordSchema>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  async function onSubmit(values: ForgotPasswordSchema) {
    setError(null);
    setMessage(null);

    try {
      await sendPasswordReset(values.email);
      setMessage("Password reset instructions have been sent to your email.");
      form.reset();
    } catch (submitError) {
      setError(
        getErrorMessage(
          submitError,
          "Unable to send reset instructions right now.",
        ),
      );
    }
  }

  return (
    <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700">Email address</label>
        <Input type="email" placeholder="you@organization.com" {...form.register("email")} />
        {form.formState.errors.email ? (
          <p className="text-sm text-rose-600">{form.formState.errors.email.message}</p>
        ) : null}
      </div>
      {message ? <p className="text-sm text-emerald-600">{message}</p> : null}
      {error ? <p className="text-sm text-rose-600">{error}</p> : null}
      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? "Sending..." : "Send reset link"}
      </Button>
      <p className="text-sm text-slate-500">
        Back to{" "}
        <Link href="/login" className="font-medium text-brand hover:text-brand-dark">
          login
        </Link>
      </p>
    </form>
  );
}
