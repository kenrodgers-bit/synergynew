"use client";

import { format, subMonths } from "date-fns";

import type {
  AnalyticsSummary,
  PickupStatus,
  UserRole,
} from "@/types";
import { getAllPickupRequests } from "@/services/pickup-service";
import { getAllUsers } from "@/services/user-service";

export async function getAnalyticsSummary(): Promise<AnalyticsSummary> {
  const [users, requests] = await Promise.all([
    getAllUsers(),
    getAllPickupRequests(),
  ]);

  const statusKeys: PickupStatus[] = [
    "Pending",
    "Assigned",
    "En Route",
    "Collected",
    "Completed",
    "Cancelled",
  ];

  const completedRequests = requests.filter(
    (request) => request.status === "Completed",
  );
  const totalKilogramsCollected = requests.reduce(
    (total, request) => total + (request.actualWeight ?? 0),
    0,
  );

  const activeClients = new Set(
    requests
      .filter((request) => request.status !== "Cancelled")
      .map((request) => request.clientId),
  ).size;

  const collectors = users.filter((user) => user.role === "collector");
  const collectorPerformance = collectors
    .map((collector) => {
      const collectorRequests = requests.filter(
        (request) => request.assignedCollectorId === collector.userId,
      );

      return {
        collectorId: collector.userId,
        collectorName: collector.fullName,
        completedJobs: collectorRequests.filter(
          (request) => request.status === "Completed",
        ).length,
        totalWeight: collectorRequests.reduce(
          (total, request) => total + (request.actualWeight ?? 0),
          0,
        ),
        inProgressJobs: collectorRequests.filter((request) =>
          ["Assigned", "En Route", "Collected"].includes(request.status),
        ).length,
      };
    })
    .sort((left, right) => right.totalWeight - left.totalWeight);

  const statusBreakdown = statusKeys.map((status) => ({
    status,
    value: requests.filter((request) => request.status === status).length,
  }));

  const monthlyVolume = Array.from({ length: 6 }).map((_, index) => {
    const date = subMonths(new Date(), 5 - index);
    const monthKey = format(date, "MMM");
    const kilograms = requests
      .filter((request) => format(new Date(request.updatedAt), "MMM") === monthKey)
      .reduce((total, request) => total + (request.actualWeight ?? 0), 0);

    return {
      month: monthKey,
      kilograms,
    };
  });

  const recentActivity = [...requests]
    .sort(
      (left, right) =>
        new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime(),
    )
    .slice(0, 6)
    .map((request) => {
      const role: UserRole =
        request.status === "Pending"
          ? "client"
          : request.status === "Completed"
            ? "admin"
            : "collector";

      return {
        id: request.requestId,
        title: `${request.organizationName} is ${request.status}`,
        description: `${request.clientName} | ${request.location} | ${request.wasteType}`,
        timestamp: request.updatedAt,
        role,
      };
    });

  return {
    totalRequests: requests.length,
    totalCompletedPickups: completedRequests.length,
    totalKilogramsCollected,
    pendingRequests: requests.filter((request) => request.status === "Pending")
      .length,
    activeClients,
    collectorPerformance,
    recentActivity,
    statusBreakdown,
    monthlyVolume,
  };
}
