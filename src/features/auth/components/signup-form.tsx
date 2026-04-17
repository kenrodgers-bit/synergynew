"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { ACCOUNT_TYPE_OPTIONS } from "@/constants/app";
import { useAuthActions } from "@/hooks/use-auth-actions";
import { getErrorMessage } from "@/utils/errors";
import type { SignupSchema } from "@/features/auth/schemas";
import { signupSchema } from "@/features/auth/schemas";

export function SignupForm() {
  const router = useRouter();
  const { signup } = useAuthActions();
  const [error, setError] = useState<string | null>(null);
  const form = useForm<SignupSchema>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      accountType: "school",
    },
  });

  async function onSubmit(values: SignupSchema) {
    setError(null);

    try {
      await signup(values);
      router.replace("/client");
    } catch (submitError) {
      setError(
        getErrorMessage(submitError, "Unable to create your account right now."),
      );
    }
  }

  return (
    <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <label className="text-sm font-medium text-slate-700">Full name</label>
          <Input placeholder="Jane Wambui" {...form.register("fullName")} />
          {form.formState.errors.fullName ? (
            <p className="text-sm text-rose-600">
              {form.formState.errors.fullName.message}
            </p>
          ) : null}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Email</label>
          <Input type="email" placeholder="you@organization.com" {...form.register("email")} />
          {form.formState.errors.email ? (
            <p className="text-sm text-rose-600">{form.formState.errors.email.message}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Phone</label>
          <Input placeholder="+2547..." {...form.register("phone")} />
          {form.formState.errors.phone ? (
            <p className="text-sm text-rose-600">{form.formState.errors.phone.message}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Account type</label>
          <Select {...form.register("accountType")}>
            {ACCOUNT_TYPE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Organization / Home name</label>
          <Input placeholder="Greenfields Academy" {...form.register("organizationName")} />
          {form.formState.errors.organizationName ? (
            <p className="text-sm text-rose-600">
              {form.formState.errors.organizationName.message}
            </p>
          ) : null}
        </div>
        <div className="space-y-2 sm:col-span-2">
          <label className="text-sm font-medium text-slate-700">Location</label>
          <Input placeholder="Upper Hill, Nairobi" {...form.register("location")} />
          {form.formState.errors.location ? (
            <p className="text-sm text-rose-600">{form.formState.errors.location.message}</p>
          ) : null}
        </div>
        <div className="space-y-2 sm:col-span-2">
          <label className="text-sm font-medium text-slate-700">Password</label>
          <Input type="password" placeholder="Create a secure password" {...form.register("password")} />
          {form.formState.errors.password ? (
            <p className="text-sm text-rose-600">{form.formState.errors.password.message}</p>
          ) : null}
        </div>
      </div>
      {error ? <p className="text-sm text-rose-600">{error}</p> : null}
      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? "Creating account..." : "Create account"}
      </Button>
      <p className="text-sm text-slate-500">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-brand hover:text-brand-dark">
          Log in
        </Link>
      </p>
    </form>
  );
}
