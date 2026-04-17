"use client";

import { useState } from "react";

import { AppShell } from "@/components/layouts/app-shell";
import { RoleGuard } from "@/components/guards/role-guard";
import { DataTable } from "@/components/shared/data-table";
import { ErrorState } from "@/components/shared/error-state";
import { FilterChips } from "@/components/shared/filter-chips";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { RequestCard } from "@/components/shared/request-card";
import { SearchBar } from "@/components/shared/search-bar";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { usePickupRequests } from "@/hooks/use-pickup-requests";
import { filterRequests } from "@/utils/filters";
import { formatDateOnly, formatWeight } from "@/utils/formatters";

const statusOptions = [
  { label: "All", value: "All" },
  { label: "Pending", value: "Pending" },
  { label: "Assigned", value: "Assigned" },
  { label: "En Route", value: "En Route" },
  { label: "Completed", value: "Completed" },
] as const;

export default function ClientHistoryPage() {
  const { currentUser } = useAuth();
  const {
    data: requests,
    error,
    isLoading,
    refresh,
  } = usePickupRequests(
    currentUser?.role === "client" ? "client" : undefined,
    currentUser?.userId,
  );
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<(typeof statusOptions)[number]["value"]>("All");

  if (!currentUser) {
    return null;
  }

  const filtered = filterRequests(requests, {
    query,
    status,
    accountType: "All",
    collectorId: "All",
    dateRange: "All",
  });

  return (
    <RoleGuard allowedRoles={["client"]}>
      <AppShell
        role="client"
        title="Pickup history"
        description="Review previous requests, their collection status, and recorded recovery weights."
      >
        <div className="space-y-5">
          <div className="grid gap-3 lg:grid-cols-[1fr_auto]">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Search by request, location, or waste type"
            />
            <FilterChips
              options={statusOptions}
              value={status}
              onChange={setStatus}
            />
          </div>
          {isLoading ? (
            <LoadingSpinner label="Loading request history" />
          ) : error ? (
            <ErrorState
              title="Request history unavailable"
              description={error}
              action={
                <Button variant="secondary" onClick={() => void refresh()}>
                  Try again
                </Button>
              }
            />
          ) : (
            <DataTable
              rows={filtered}
              emptyTitle="No matching requests"
              emptyDescription="Try changing the search or status filters."
              mobileCard={(request) => (
                <RequestCard
                  request={request}
                  href={`/client/requests/${request.requestId}`}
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
                  key: "status",
                  header: "Status",
                  cell: (request) => <StatusBadge status={request.status} />,
                },
                {
                  key: "weight",
                  header: "Weight",
                  cell: (request) =>
                    formatWeight(request.actualWeight ?? request.estimatedWeight),
                },
                {
                  key: "updated",
                  header: "Updated",
                  cell: (request) => formatDateOnly(request.updatedAt),
                },
              ]}
            />
          )}
        </div>
      </AppShell>
    </RoleGuard>
  );
}
