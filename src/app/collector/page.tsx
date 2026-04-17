"use client";

import Link from "next/link";
import { CheckCircle2, ClipboardList, Scale, Truck } from "lucide-react";

import { AppShell } from "@/components/layouts/app-shell";
import { RoleGuard } from "@/components/guards/role-guard";
import { FadeUp } from "@/components/motion/fade-up";
import { DashboardCard } from "@/components/shared/dashboard-card";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { RequestCard } from "@/components/shared/request-card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { usePickupRequests } from "@/hooks/use-pickup-requests";
import { formatWeight } from "@/utils/formatters";

export default function CollectorDashboardPage() {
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

  const activeJobs = requests.filter((request) =>
    ["Assigned", "En Route", "Collected"].includes(request.status),
  );
  const completedJobs = requests.filter((request) => request.status === "Completed");
  const totalWeight = completedJobs.reduce(
    (total, request) => total + (request.actualWeight ?? 0),
    0,
  );

  return (
    <RoleGuard allowedRoles={["collector"]}>
      <AppShell
        role="collector"
        title="Collector dashboard"
        description="Manage your assigned pickup routes, update field progress, and track completed recovery work."
      >
        {isLoading ? (
          <LoadingSpinner label="Loading assigned jobs" />
        ) : error ? (
          <ErrorState
            title="Collector workspace unavailable"
            description={error}
            action={
              <Button variant="secondary" onClick={() => void refresh()}>
                Try again
              </Button>
            }
          />
        ) : (
          <div className="space-y-8">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <DashboardCard
                title="Assigned jobs"
                value={requests.length.toString()}
                helper="Total pickups currently associated with your account."
                icon={<ClipboardList className="h-5 w-5" />}
                index={0}
              />
              <DashboardCard
                title="In progress"
                value={activeJobs.length.toString()}
                helper="Jobs actively moving through route execution."
                icon={<Truck className="h-5 w-5" />}
                tone="brand"
                index={1}
              />
              <DashboardCard
                title="Completed"
                value={completedJobs.length.toString()}
                helper="Successfully completed collection jobs."
                icon={<CheckCircle2 className="h-5 w-5" />}
                index={2}
              />
              <DashboardCard
                title="Recovered"
                value={formatWeight(totalWeight)}
                helper="Actual kilograms captured in your completed jobs."
                icon={<Scale className="h-5 w-5" />}
                tone="dark"
                index={3}
              />
            </div>
            <div className="grid gap-6 xl:grid-cols-[0.64fr_0.36fr]">
              <FadeUp className="space-y-4" delay={0.08}>
                <div className="flex items-center justify-between">
                  <div className="space-y-1.5">
                    <p className="eyebrow">Field queue</p>
                    <h2 className="section-heading text-[1.7rem]">
                      Active pickups
                    </h2>
                    <p className="page-copy">
                      Stay on top of the next assignments and route updates.
                    </p>
                  </div>
                  <Link href="/collector/pickups" className="text-sm font-medium text-brand">
                    View all
                  </Link>
                </div>
                {activeJobs.length ? (
                  <div className="grid gap-4">
                    {activeJobs.slice(0, 3).map((request) => (
                      <RequestCard
                        key={request.requestId}
                        request={request}
                        href={`/collector/pickups/${request.requestId}`}
                      />
                    ))}
                  </div>
                ) : (
                  <EmptyState
                    title="No active pickup jobs"
                    description="New assignments from the Synergy admin team will appear here as soon as they are routed to you."
                  />
                )}
              </FadeUp>
              <FadeUp className="space-y-4" delay={0.14}>
                <div className="surface-panel interactive-surface p-6">
                  <p className="eyebrow">
                    Field focus
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-slate-900">
                    Record actual weight and notes before marking complete
                  </h3>
                  <p className="page-copy mt-3">
                    Capturing weight and completion notes helps Synergy keep recovery records accurate for clients and reporting.
                  </p>
                </div>
                <div className="surface-panel interactive-surface p-6">
                  <p className="eyebrow">
                    Quick access
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-slate-900">
                    Need proposal or collection record templates?
                  </h3>
                  <p className="page-copy mt-3">
                    Open the document centre directly from your collector workspace whenever you need a reusable file.
                  </p>
                  <Link
                    href="/documents"
                    className="mt-5 inline-flex items-center rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-brand/30 hover:text-brand-dark"
                  >
                    Open documents
                  </Link>
                </div>
              </FadeUp>
            </div>
          </div>
        )}
      </AppShell>
    </RoleGuard>
  );
}
