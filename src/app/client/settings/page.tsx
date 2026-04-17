"use client";

import { AppShell } from "@/components/layouts/app-shell";
import { RoleGuard } from "@/components/guards/role-guard";
import { ProfileSettingsForm } from "@/features/auth/components/profile-settings-form";
import { useAuth } from "@/hooks/use-auth";

export default function ClientSettingsPage() {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return null;
  }

  return (
    <RoleGuard allowedRoles={["client"]}>
      <AppShell
        role="client"
        title="Profile settings"
        description="Keep your organization details, phone, and location up to date for smoother pickup coordination."
      >
        <ProfileSettingsForm user={currentUser} />
      </AppShell>
    </RoleGuard>
  );
}
