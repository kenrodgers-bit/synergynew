"use client";

import { AppShell } from "@/components/layouts/app-shell";
import { RoleGuard } from "@/components/guards/role-guard";
import { ProfileSettingsForm } from "@/features/auth/components/profile-settings-form";
import { useAuth } from "@/hooks/use-auth";

export default function CollectorSettingsPage() {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return null;
  }

  return (
    <RoleGuard allowedRoles={["collector"]}>
      <AppShell
        role="collector"
        title="Collector settings"
        description="Update your contact information so route assignments and operations communication stay accurate."
      >
        <ProfileSettingsForm user={currentUser} />
      </AppShell>
    </RoleGuard>
  );
}
