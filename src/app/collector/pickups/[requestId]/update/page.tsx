"use client";

import { useParams } from "next/navigation";

import { AppShell } from "@/components/layouts/app-shell";
import { RoleGuard } from "@/components/guards/role-guard";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { Button } from "@/components/ui/button";
import { StatusUpdateForm } from "@/features/collector/components/status-update-form";
import { useAuth } from "@/hooks/use-auth";
import { usePickupRequest } from "@/hooks/use-pickup-request";

export default function CollectorPickupUpdatePage() {
  const params = useParams<{ requestId: string }>();
  const { currentUser } = useAuth();
  const { data: request, error, isLoading, refresh } = usePickupRequest(
    params.requestId,
  );

  if (!currentUser) {
    return null;
  }

  return (
    <RoleGuard allowedRoles={["collector"]}>
      <AppShell
        role="collector"
        title="Update pickup"
        description="Capture route progress, actual weight, and any collection notes before marking the request complete."
      >
        {isLoading ? (
          <LoadingSpinner label="Loading pickup update form" />
        ) : error ? (
          <ErrorState
            title="Pickup update unavailable"
            description={error}
            action={
              <Button variant="secondary" onClick={() => void refresh()}>
                Try again
              </Button>
            }
          />
        ) : request && request.assignedCollectorId === currentUser.userId ? (
          <StatusUpdateForm user={currentUser} request={request} />
        ) : (
          <ErrorState
            title="Pickup unavailable"
            description="This request is not assigned to your profile or could not be found."
          />
        )}
      </AppShell>
    </RoleGuard>
  );
}
