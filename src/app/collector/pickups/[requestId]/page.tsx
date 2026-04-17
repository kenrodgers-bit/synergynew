"use client";

import { useParams } from "next/navigation";

import { AppShell } from "@/components/layouts/app-shell";
import { RoleGuard } from "@/components/guards/role-guard";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { Button } from "@/components/ui/button";
import { RequestDetailPanel } from "@/features/requests/components/request-detail-panel";
import { useAuth } from "@/hooks/use-auth";
import { usePickupRequest } from "@/hooks/use-pickup-request";

export default function CollectorPickupDetailPage() {
  const params = useParams<{ requestId: string }>();
  const { currentUser } = useAuth();
  const { data: request, error, isLoading, refresh } = usePickupRequest(
    params.requestId,
  );

  return (
    <RoleGuard allowedRoles={["collector"]}>
      <AppShell
        role="collector"
        title="Pickup detail"
        description="Review collection context and update this request as work progresses on the ground."
      >
        {isLoading ? (
          <LoadingSpinner label="Loading pickup details" />
        ) : error ? (
          <ErrorState
            title="Pickup detail unavailable"
            description={error}
            action={
              <Button variant="secondary" onClick={() => void refresh()}>
                Try again
              </Button>
            }
          />
        ) : request && request.assignedCollectorId === currentUser?.userId ? (
          <RequestDetailPanel request={request} role="collector" />
        ) : (
          <ErrorState
            title="Pickup unavailable"
            description="This request is not assigned to your collector profile or could not be found."
          />
        )}
      </AppShell>
    </RoleGuard>
  );
}
