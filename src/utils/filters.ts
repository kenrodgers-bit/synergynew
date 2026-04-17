import { subDays } from "date-fns";

import type { PickupRequest, RequestFilters } from "@/types";

function withinRange(dateValue: string, range: RequestFilters["dateRange"]) {
  if (range === "All") {
    return true;
  }

  const createdAt = new Date(dateValue);
  const now = new Date();

  if (range === "Today") {
    return createdAt >= subDays(now, 1);
  }

  if (range === "7 Days") {
    return createdAt >= subDays(now, 7);
  }

  return createdAt >= subDays(now, 30);
}

export function filterRequests(
  requests: PickupRequest[],
  filters: RequestFilters,
) {
  const query = filters.query.trim().toLowerCase();

  return requests.filter((request) => {
    const matchesQuery =
      !query ||
      request.clientName.toLowerCase().includes(query) ||
      request.organizationName.toLowerCase().includes(query) ||
      request.location.toLowerCase().includes(query) ||
      request.wasteType.toLowerCase().includes(query) ||
      request.requestId.toLowerCase().includes(query);

    const matchesStatus =
      filters.status === "All" || request.status === filters.status;
    const matchesAccountType =
      filters.accountType === "All" ||
      request.accountType === filters.accountType;
    const matchesCollector =
      filters.collectorId === "All" ||
      request.assignedCollectorId === filters.collectorId;

    return (
      matchesQuery &&
      matchesStatus &&
      matchesAccountType &&
      matchesCollector &&
      withinRange(request.createdAt, filters.dateRange)
    );
  });
}
