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

export default function ClientRequestDetailPage() {
  const params = useParams<{ requestId: string }>();
  const { currentUser } = useAuth();
  const { data: request, error, isLoading, refresh } = usePickupRequest(
    params.requestId,
  );

  return (
    <RoleGuard allowedRoles={["client"]}>
      <AppShell
        role="client"
        title="Pickup detail"
        description="Review status progress, assigned collector information, and recorded collection details."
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
        ) : request && request.clientId === currentUser?.userId ? (
          <RequestDetailPanel request={request} role="client" />
        ) : (
          <ErrorState
            title="Request unavailable"
            description="This pickup request could not be found in your client workspace."
          />
        )}
      </AppShell>
    </RoleGuard>
  );
}
