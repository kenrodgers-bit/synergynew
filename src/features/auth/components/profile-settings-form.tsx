"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { AppUser } from "@/types";
import { getErrorMessage } from "@/utils/errors";
import type { ProfileSchema } from "@/features/auth/schemas";
import { profileSchema } from "@/features/auth/schemas";
import { updateUserProfile } from "@/services/user-service";
import { useAuthStore } from "@/store/auth-store";

export function ProfileSettingsForm({ user }: { user: AppUser }) {
  const { setCurrentUser } = useAuthStore();
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const form = useForm<ProfileSchema>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: user.fullName,
      phone: user.phone,
      location: user.location,
      organizationName: user.organizationName,
    },
  });

  async function onSubmit(values: ProfileSchema) {
    setMessage(null);
    setError(null);

    try {
      const nextUser = await updateUserProfile(user.userId, values);
      if (nextUser) {
        setCurrentUser(nextUser);
      }
      setMessage("Profile updated successfully.");
    } catch (submitError) {
      setError(getErrorMessage(submitError, "Unable to update your profile."));
    }
  }

  return (
    <form className="surface-panel space-y-5 p-6" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="space-y-1">
        <h3 className="text-xl font-semibold text-slate-900">Profile and settings</h3>
        <p className="page-copy">
          Update your operational contact details so pickup coordination stays accurate.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Full name</label>
          <Input {...form.register("fullName")} />
          {form.formState.errors.fullName ? (
            <p className="text-sm text-rose-600">{form.formState.errors.fullName.message}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Phone</label>
          <Input {...form.register("phone")} />
          {form.formState.errors.phone ? (
            <p className="text-sm text-rose-600">{form.formState.errors.phone.message}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Location</label>
          <Input {...form.register("location")} />
          {form.formState.errors.location ? (
            <p className="text-sm text-rose-600">{form.formState.errors.location.message}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Organization name</label>
          <Input {...form.register("organizationName")} />
          {form.formState.errors.organizationName ? (
            <p className="text-sm text-rose-600">
              {form.formState.errors.organizationName.message}
            </p>
          ) : null}
        </div>
      </div>
      {message ? <p className="text-sm text-emerald-600">{message}</p> : null}
      {error ? <p className="text-sm text-rose-600">{error}</p> : null}
      <Button type="submit" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? "Saving..." : "Save changes"}
      </Button>
    </form>
  );
}
