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
  { label: "Assigned", value: "Assigned" },
  { label: "En Route", value: "En Route" },
  { label: "Collected", value: "Collected" },
  { label: "Completed", value: "Completed" },
] as const;

export default function CollectorPickupsPage() {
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
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<(typeof statusOptions)[number]["value"]>("All");

  const filtered = filterRequests(requests, {
    query,
    status,
    accountType: "All",
    collectorId: "All",
    dateRange: "All",
  });

  return (
    <RoleGuard allowedRoles={["collector"]}>
      <AppShell
        role="collector"
        title="Assigned pickups"
        description="Review all assigned routes, search collection jobs, and move each request through the field workflow."
      >
        <div className="space-y-5">
          <div className="grid gap-3 lg:grid-cols-[1fr_auto]">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Search by request, client, or location"
            />
            <FilterChips
              options={statusOptions}
              value={status}
              onChange={setStatus}
            />
          </div>
          {isLoading ? (
            <LoadingSpinner label="Loading assigned pickups" />
          ) : error ? (
            <ErrorState
              title="Assigned pickups unavailable"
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
              emptyTitle="No pickups found"
              emptyDescription="Try changing the filters or wait for new assignments from the admin team."
              mobileCard={(request) => (
                <RequestCard
                  request={request}
                  href={`/collector/pickups/${request.requestId}`}
                />
              )}
              columns={[
                {
                  key: "client",
                  header: "Client",
                  cell: (request) => (
                    <div>
                      <p className="font-semibold text-slate-900">
                        {request.organizationName}
                      </p>
                      <p className="text-xs text-slate-500">{request.location}</p>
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
