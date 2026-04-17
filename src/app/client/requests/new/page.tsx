"use client";

import { AppShell } from "@/components/layouts/app-shell";
import { RoleGuard } from "@/components/guards/role-guard";
import { CreateRequestForm } from "@/features/client/components/create-request-form";
import { useAuth } from "@/hooks/use-auth";

export default function NewClientRequestPage() {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return null;
  }

  return (
    <RoleGuard allowedRoles={["client"]}>
      <AppShell
        role="client"
        title="Create pickup request"
        description="Share the waste type, estimated volume, and collection notes so Synergy can schedule the right pickup flow."
      >
        <CreateRequestForm user={currentUser} />
      </AppShell>
    </RoleGuard>
  );
}
