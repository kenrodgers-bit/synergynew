"use client";

import Link from "next/link";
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
import { Select } from "@/components/ui/select";
import { useAuth } from "@/hooks/use-auth";
import { usePickupRequests } from "@/hooks/use-pickup-requests";
import { useCollectors } from "@/hooks/use-users";
import type { RequestFilters } from "@/types";
import { filterRequests } from "@/utils/filters";
import { formatDateOnly, formatWeight } from "@/utils/formatters";

const statusOptions = [
  { label: "All", value: "All" },
  { label: "Pending", value: "Pending" },
  { label: "Assigned", value: "Assigned" },
  { label: "En Route", value: "En Route" },
  { label: "Completed", value: "Completed" },
] as const;

export default function AdminRequestsPage() {
  const { currentUser } = useAuth();
  const [filters, setFilters] = useState<RequestFilters>({
    query: "",
    status: "All",
    accountType: "All",
    collectorId: "All",
    dateRange: "All",
  });
  const isEnabled = currentUser?.role === "admin";
  const {
    data: requests,
    error: requestsError,
    isLoading: isRequestsLoading,
    refresh: refreshRequests,
  } = usePickupRequests(isEnabled ? "admin" : undefined, currentUser?.userId);
  const {
    data: collectors,
    error: collectorsError,
    isLoading: isCollectorsLoading,
    refresh: refreshCollectors,
  } = useCollectors(isEnabled);

  const filtered = filterRequests(requests, filters);
  const loadError = requestsError ?? collectorsError;

  return (
    <RoleGuard allowedRoles={["admin"]}>
      <AppShell
        role="admin"
        title="All pickup requests"
        description="Search and filter by status, account type, collector, or date range to keep the workflow moving."
      >
        <div className="space-y-5">
          <div className="grid gap-3 xl:grid-cols-[1fr_0.9fr]">
            <SearchBar
              value={filters.query}
              onChange={(query) => setFilters((current) => ({ ...current, query }))}
              placeholder="Search by request, client, waste type, or location"
            />
            <FilterChips
              options={statusOptions}
              value={filters.status}
              onChange={(status) => setFilters((current) => ({ ...current, status }))}
            />
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <Select
              value={filters.accountType}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  accountType: event.target.value as RequestFilters["accountType"],
                }))
              }
            >
              <option value="All">All account types</option>
              <option value="school">School</option>
              <option value="office">Office</option>
              <option value="home">Home</option>
            </Select>
            <Select
              value={filters.collectorId}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  collectorId: event.target.value,
                }))
              }
            >
              <option value="All">All collectors</option>
              {collectors.map((collector) => (
                <option key={collector.userId} value={collector.userId}>
                  {collector.fullName}
                </option>
              ))}
            </Select>
            <Select
              value={filters.dateRange}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  dateRange: event.target.value as RequestFilters["dateRange"],
                }))
              }
            >
              <option value="All">All dates</option>
              <option value="Today">Today</option>
              <option value="7 Days">Last 7 days</option>
              <option value="30 Days">Last 30 days</option>
            </Select>
          </div>
          {isRequestsLoading || isCollectorsLoading ? (
            <LoadingSpinner label="Loading requests" />
          ) : loadError ? (
            <ErrorState
              title="Requests unavailable"
              description={loadError}
              action={
                <Button
                  variant="secondary"
                  onClick={() => {
                    void Promise.all([refreshRequests(), refreshCollectors()]);
                  }}
                >
                  Try again
                </Button>
              }
            />
          ) : (
            <DataTable
              rows={filtered}
              emptyTitle="No requests match these filters"
              emptyDescription="Adjust the filters to expand the result set."
              mobileCard={(request) => (
                <RequestCard
                  request={request}
                  href={`/admin/requests/${request.requestId}/assign`}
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
                  key: "collector",
                  header: "Collector",
                  cell: (request) => request.assignedCollectorName ?? "Unassigned",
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
                {
                  key: "action",
                  header: "Action",
                  cell: (request) => (
                    <Link
                      href={`/admin/requests/${request.requestId}/assign`}
                      className="font-medium text-brand"
                    >
                      Assign
                    </Link>
                  ),
                },
              ]}
            />
          )}
        </div>
      </AppShell>
    </RoleGuard>
  );
}
