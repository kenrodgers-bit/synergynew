"use client";

import { AppShell } from "@/components/layouts/app-shell";
import { RoleGuard } from "@/components/guards/role-guard";
import { NotificationsList } from "@/features/notifications/components/notifications-list";
import { useAuth } from "@/hooks/use-auth";

export default function ClientNotificationsPage() {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return null;
  }

  return (
    <RoleGuard allowedRoles={["client"]}>
      <AppShell
        role="client"
        title="Notifications"
        description="Stay updated on assignments, route changes, and completed collection records."
      >
        <NotificationsList userId={currentUser.userId} />
      </AppShell>
    </RoleGuard>
  );
}
