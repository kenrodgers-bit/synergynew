"use client";

import { AppShell } from "@/components/layouts/app-shell";
import { RoleGuard } from "@/components/guards/role-guard";
import { DataTable } from "@/components/shared/data-table";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { RequestCard } from "@/components/shared/request-card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { usePickupRequests } from "@/hooks/use-pickup-requests";
import { formatDateOnly, formatWeight } from "@/utils/formatters";

export default function CollectorCompletedPage() {
  const { currentUser } = useAuth();
  const {
    data: requests,
    error,
    isLoading,
    refresh,
  } = usePickupRequests(
    currentUser?.role === "collector" ? "collector" : undefined,
    currentUser?.userId,
  );
  const completedRequests = requests.filter((request) => request.status === "Completed");

  return (
    <RoleGuard allowedRoles={["collector"]}>
      <AppShell
        role="collector"
        title="Completed jobs"
        description="Review your completed collections and the recorded kilograms recovered from each job."
      >
        {isLoading ? (
          <LoadingSpinner label="Loading completed jobs" />
        ) : error ? (
          <ErrorState
            title="Completed jobs unavailable"
            description={error}
            action={
              <Button variant="secondary" onClick={() => void refresh()}>
                Try again
              </Button>
            }
          />
        ) : (
          <DataTable
            rows={completedRequests}
            emptyTitle="No completed jobs yet"
            emptyDescription="Completed collections will appear here once you finish and record them."
            mobileCard={(request) => (
              <RequestCard
                request={request}
                href={`/collector/pickups/${request.requestId}`}
              />
            )}
            columns={[
              {
                key: "request",
                header: "Request",
                cell: (request) => (
                  <div>
                    <p className="font-semibold text-slate-900">
                      {request.organizationName}
                    </p>
                    <p className="text-xs text-slate-500">{request.requestId}</p>
                  </div>
                ),
              },
              {
                key: "weight",
                header: "Recovered",
                cell: (request) => formatWeight(request.actualWeight),
              },
              {
                key: "completed",
                header: "Completed",
                cell: (request) => formatDateOnly(request.updatedAt),
              },
            ]}
          />
        )}
      </AppShell>
    </RoleGuard>
  );
}
