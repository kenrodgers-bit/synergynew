"use client";

import { CollectorPerformanceChart } from "@/components/charts/collector-performance-chart";
import { MonthlyVolumeChart } from "@/components/charts/monthly-volume-chart";
import { StatusBreakdownChart } from "@/components/charts/status-breakdown-chart";
import { RoleGuard } from "@/components/guards/role-guard";
import { AppShell } from "@/components/layouts/app-shell";
import { FadeUp } from "@/components/motion/fade-up";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { Button } from "@/components/ui/button";
import { useAnalyticsSummary } from "@/hooks/use-analytics-summary";
import { useAuth } from "@/hooks/use-auth";
import { formatDateTime, formatWeight } from "@/utils/formatters";

export default function AdminAnalyticsPage() {
  const { currentUser } = useAuth();
  const { data: summary, error, isLoading, refresh } = useAnalyticsSummary(
    currentUser?.role === "admin",
  );

  return (
    <RoleGuard allowedRoles={["admin"]}>
      <AppShell
        role="admin"
        title="Analytics"
        description="Dive into request distribution, monthly recovery trends, collector output, and recent operational activity."
      >
        {isLoading ? (
          <LoadingSpinner label="Loading analytics" />
        ) : error ? (
          <ErrorState
            title="Analytics unavailable"
            description={error}
            action={
              <Button variant="secondary" onClick={() => void refresh()}>
                Try again
              </Button>
            }
          />
        ) : !summary ? (
          <LoadingSpinner label="Loading analytics" />
        ) : (
          <div className="space-y-6">
            <div className="grid gap-6 xl:grid-cols-3">
              <StatusBreakdownChart data={summary.statusBreakdown} />
              <MonthlyVolumeChart data={summary.monthlyVolume} />
              <CollectorPerformanceChart data={summary.collectorPerformance} />
            </div>
            <div className="grid gap-6 xl:grid-cols-[0.44fr_0.56fr]">
              <FadeUp className="surface-panel interactive-surface p-6" delay={0.08}>
                <h2 className="text-xl font-semibold text-slate-900">
                  Collector leaderboard
                </h2>
                <div className="mt-5 space-y-4">
                  {summary.collectorPerformance.map((collector) => (
                    <div
                      key={collector.collectorId}
                      className="interactive-surface flex items-center justify-between rounded-3xl bg-slate-50 px-4 py-4"
                    >
                      <div>
                        <p className="font-semibold text-slate-900">
                          {collector.collectorName}
                        </p>
                        <p className="text-sm text-slate-500">
                          {collector.completedJobs} completed jobs / {collector.inProgressJobs} active
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-brand-dark">
                        {formatWeight(collector.totalWeight)}
                      </p>
                    </div>
                  ))}
                </div>
              </FadeUp>
              <FadeUp className="surface-panel interactive-surface p-6" delay={0.14}>
                <h2 className="text-xl font-semibold text-slate-900">
                  Recent activity
                </h2>
                <div className="mt-5 space-y-4">
                  {summary.recentActivity.map((activity) => (
                    <div
                      key={activity.id}
                      className="interactive-surface rounded-3xl border border-slate-100 bg-slate-50/80 px-4 py-4"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <p className="font-semibold text-slate-900">{activity.title}</p>
                        <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-dark">
                          {activity.role}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-slate-600">{activity.description}</p>
                      <p className="mt-3 text-xs uppercase tracking-[0.18em] text-slate-400">
                        {formatDateTime(activity.timestamp)}
                      </p>
                    </div>
                  ))}
                </div>
              </FadeUp>
            </div>
          </div>
        )}
      </AppShell>
    </RoleGuard>
  );
}
