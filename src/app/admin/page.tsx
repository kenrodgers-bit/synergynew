"use client";

import Link from "next/link";
import {
  ChartColumnBig,
  ClipboardList,
  Scale,
  Users,
} from "lucide-react";

import { AppShell } from "@/components/layouts/app-shell";
import { RoleGuard } from "@/components/guards/role-guard";
import { FadeUp } from "@/components/motion/fade-up";
import { DashboardCard } from "@/components/shared/dashboard-card";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { RequestCard } from "@/components/shared/request-card";
import { Button } from "@/components/ui/button";
import { useAnalyticsSummary } from "@/hooks/use-analytics-summary";
import { useAuth } from "@/hooks/use-auth";
import { usePickupRequests } from "@/hooks/use-pickup-requests";
import { formatWeight } from "@/utils/formatters";

export default function AdminDashboardPage() {
  const { currentUser } = useAuth();
  const isEnabled = currentUser?.role === "admin";
  const {
    data: summary,
    error: summaryError,
    isLoading: isSummaryLoading,
    refresh: refreshSummary,
  } = useAnalyticsSummary(isEnabled);
  const {
    data: requests,
    error: requestsError,
    isLoading: isRequestsLoading,
    refresh: refreshRequests,
  } = usePickupRequests(isEnabled ? "admin" : undefined, currentUser?.userId);
  const loadError = summaryError ?? requestsError;

  return (
    <RoleGuard allowedRoles={["admin"]}>
      <AppShell
        role="admin"
        title="Admin dashboard"
        description="Monitor live request volumes, collector output, client activity, and upcoming assignments across the entire Synergy operation."
        actions={
          <Link
            href="/admin/requests"
            className="inline-flex items-center rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white shadow-card hover:bg-brand-dark"
          >
            Manage requests
          </Link>
        }
      >
        {isSummaryLoading || isRequestsLoading ? (
          <LoadingSpinner label="Loading operational overview" />
        ) : loadError ? (
          <ErrorState
            title="Operational overview unavailable"
            description={loadError}
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  void Promise.all([refreshSummary(), refreshRequests()]);
                }}
              >
                Try again
              </Button>
            }
          />
        ) : !summary ? (
          <LoadingSpinner label="Loading operational overview" />
        ) : (
          <div className="space-y-8">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <DashboardCard
                title="Total requests"
                value={summary.totalRequests.toString()}
                helper="All pickup requests created inside the system."
                icon={<ClipboardList className="h-5 w-5" />}
                index={0}
              />
              <DashboardCard
                title="Completed pickups"
                value={summary.totalCompletedPickups.toString()}
                helper="Requests successfully marked completed."
                icon={<ChartColumnBig className="h-5 w-5" />}
                tone="brand"
                index={1}
              />
              <DashboardCard
                title="Recovered kilograms"
                value={formatWeight(summary.totalKilogramsCollected)}
                helper="Actual kilograms recovered across requests."
                icon={<Scale className="h-5 w-5" />}
                index={2}
              />
              <DashboardCard
                title="Active clients"
                value={summary.activeClients.toString()}
                helper="Clients with active or completed request activity."
                icon={<Users className="h-5 w-5" />}
                tone="dark"
                index={3}
              />
            </div>
            <section className="grid gap-6 xl:grid-cols-[0.66fr_0.34fr]">
              <FadeUp className="space-y-4" delay={0.08}>
                <div className="flex items-center justify-between">
                  <div className="space-y-1.5">
                    <p className="eyebrow">Operations feed</p>
                    <h2 className="section-heading text-[1.7rem]">
                      Recent request activity
                    </h2>
                    <p className="page-copy">
                      The latest updates moving through the pickup pipeline.
                    </p>
                  </div>
                  <Link href="/admin/requests" className="text-sm font-medium text-brand">
                    View all
                  </Link>
                </div>
                <div className="grid gap-4">
                  {requests.slice(0, 4).map((request) => (
                    <RequestCard
                      key={request.requestId}
                      request={request}
                      href={`/admin/requests/${request.requestId}/assign`}
                    />
                  ))}
                </div>
              </FadeUp>
              <FadeUp className="space-y-4" delay={0.14}>
                <div className="surface-panel interactive-surface p-6">
                  <p className="eyebrow">
                    Pending review
                  </p>
                  <h3 className="mt-3 text-4xl font-semibold text-slate-950">
                    {summary.pendingRequests}
                  </h3>
                  <p className="page-copy mt-3">
                    Requests are waiting for assignment or the next operational action.
                  </p>
                </div>
                <div className="surface-panel interactive-surface p-6">
                  <p className="eyebrow">
                    Top collector
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-slate-950">
                    {summary.collectorPerformance[0]?.collectorName ?? "No data yet"}
                  </h3>
                  <p className="page-copy mt-3">
                    {summary.collectorPerformance[0]
                      ? `${formatWeight(summary.collectorPerformance[0].totalWeight)} recovered across ${summary.collectorPerformance[0].completedJobs} completed jobs.`
                      : "Collector performance will appear once field activity is recorded."}
                  </p>
                </div>
              </FadeUp>
            </section>
          </div>
        )}
      </AppShell>
    </RoleGuard>
  );
}
