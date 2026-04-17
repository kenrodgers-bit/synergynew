"use client";

import { useParams } from "next/navigation";

import { AppShell } from "@/components/layouts/app-shell";
import { RoleGuard } from "@/components/guards/role-guard";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { Button } from "@/components/ui/button";
import { AssignCollectorForm } from "@/features/admin/components/assign-collector-form";
import { RequestDetailPanel } from "@/features/requests/components/request-detail-panel";
import { usePickupRequest } from "@/hooks/use-pickup-request";

export default function AdminAssignPage() {
  const params = useParams<{ requestId: string }>();
  const { data: request, error, isLoading, refresh } = usePickupRequest(
    params.requestId,
  );

  return (
    <RoleGuard allowedRoles={["admin"]}>
      <AppShell
        role="admin"
        title="Assign request"
        description="Review the pickup details, then assign the most suitable collector for this route."
      >
        {isLoading ? (
          <LoadingSpinner label="Loading assignment details" />
        ) : error ? (
          <ErrorState
            title="Assignment details unavailable"
            description={error}
            action={
              <Button variant="secondary" onClick={() => void refresh()}>
                Try again
              </Button>
            }
          />
        ) : request ? (
          <div className="grid gap-6 xl:grid-cols-[0.62fr_0.38fr]">
            <RequestDetailPanel request={request} role="admin" />
            <AssignCollectorForm request={request} />
          </div>
        ) : (
          <ErrorState
            title="Request not found"
            description="This pickup request could not be found inside the admin workspace."
          />
        )}
      </AppShell>
    </RoleGuard>
  );
}
