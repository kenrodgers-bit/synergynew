"use client";

import Link from "next/link";

import { AppShell } from "@/components/layouts/app-shell";
import { RoleGuard } from "@/components/guards/role-guard";
import { ProfileSettingsForm } from "@/features/auth/components/profile-settings-form";
import { useAuth } from "@/hooks/use-auth";

export default function AdminSettingsPage() {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return null;
  }

  return (
    <RoleGuard allowedRoles={["admin"]}>
      <AppShell
        role="admin"
        title="Admin settings"
        description="Maintain your operations profile and keep access to shared Synergy documents and export-ready records."
      >
        <div className="grid gap-6 xl:grid-cols-[0.62fr_0.38fr]">
          <ProfileSettingsForm user={currentUser} />
          <div className="surface-panel p-6">
            <p className="text-sm uppercase tracking-[0.18em] text-brand">
              Operations resources
            </p>
            <h3 className="mt-3 text-xl font-semibold text-slate-900">
              Export-ready record foundation
            </h3>
            <p className="page-copy mt-3">
              Synergy stores request data, collection records, and structured tables so future PDF and Excel exports can be added without reworking the product model.
            </p>
            <Link
              href="/documents"
              className="mt-5 inline-flex items-center rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-brand/30 hover:text-brand-dark"
            >
              Open documents
            </Link>
          </div>
        </div>
      </AppShell>
    </RoleGuard>
  );
}
