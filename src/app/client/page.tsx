"use client";

import Link from "next/link";
import { Bell, ClipboardList, Scale, TimerReset } from "lucide-react";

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
import { useNotifications } from "@/hooks/use-notifications";
import { usePickupRequests } from "@/hooks/use-pickup-requests";
import { formatWeight } from "@/utils/formatters";

export default function ClientDashboardPage() {
  const { currentUser } = useAuth();
  const isEnabled = currentUser?.role === "client";
  const {
    data: requests,
    error: requestsError,
    isLoading: isRequestsLoading,
    refresh: refreshRequests,
  } = usePickupRequests(isEnabled ? "client" : undefined, currentUser?.userId);
  const {
    data: notifications,
    error: notificationsError,
    isLoading: isNotificationsLoading,
    refresh: refreshNotifications,
  } = useNotifications(currentUser?.userId);

  const totalKilograms = requests.reduce(
    (total, request) => total + (request.actualWeight ?? 0),
    0,
  );
  const activeRequests = requests.filter((request) =>
    ["Pending", "Assigned", "En Route", "Collected"].includes(request.status),
  ).length;
  const unreadNotifications = notifications.filter((item) => !item.isRead).length;
  const loadError = requestsError ?? notificationsError;

  return (
    <RoleGuard allowedRoles={["client"]}>
      <AppShell
        role="client"
        title="Client dashboard"
        description="Create new collection requests, track live status changes, and monitor recovered kilograms from one place."
        actions={
          <Link
            href="/client/requests/new"
            className="inline-flex items-center rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white shadow-card hover:bg-brand-dark"
          >
            New pickup
          </Link>
        }
      >
        {isRequestsLoading || isNotificationsLoading ? (
          <LoadingSpinner label="Loading your requests" />
        ) : loadError ? (
          <ErrorState
            title="Client dashboard unavailable"
            description={loadError}
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  void Promise.all([refreshRequests(), refreshNotifications()]);
                }}
              >
                Try again
              </Button>
            }
          />
        ) : (
          <div className="space-y-8">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <DashboardCard
                title="Total requests"
                value={requests.length.toString()}
                helper="All pickup requests submitted from your account."
                icon={<ClipboardList className="h-5 w-5" />}
                index={0}
              />
              <DashboardCard
                title="Active requests"
                value={activeRequests.toString()}
                helper="Requests still moving through the pickup workflow."
                icon={<TimerReset className="h-5 w-5" />}
                tone="brand"
                index={1}
              />
              <DashboardCard
                title="Recovered weight"
                value={formatWeight(totalKilograms)}
                helper="Actual kilograms recorded from completed collections."
                icon={<Scale className="h-5 w-5" />}
                index={2}
              />
              <DashboardCard
                title="Unread alerts"
                value={unreadNotifications.toString()}
                helper="Recent Synergy notifications waiting for your review."
                icon={<Bell className="h-5 w-5" />}
                tone="dark"
                index={3}
              />
            </div>

            <section className="grid gap-6 xl:grid-cols-[0.62fr_0.38fr]">
              <FadeUp className="space-y-4" delay={0.08}>
                <div className="flex items-center justify-between">
                  <div className="space-y-1.5">
                    <p className="eyebrow">Tracking</p>
                    <h2 className="section-heading text-[1.7rem]">
                      Recent requests
                    </h2>
                    <p className="page-copy">
                      Track progress from pending review to completed collection.
                    </p>
                  </div>
                  <Link href="/client/history" className="text-sm font-medium text-brand">
                    View all
                  </Link>
                </div>
                {requests.length ? (
                  <div className="grid gap-4">
                    {requests.slice(0, 3).map((request) => (
                      <RequestCard
                        key={request.requestId}
                        request={request}
                        href={`/client/requests/${request.requestId}`}
                      />
                    ))}
                  </div>
                ) : (
                  <EmptyState
                    title="No pickup requests yet"
                    description="Start by creating your first request and Synergy will guide it through assignment and collection."
                    action={
                      <Link
                        href="/client/requests/new"
                        className="inline-flex items-center rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white"
                      >
                        Create request
                      </Link>
                    }
                  />
                )}
              </FadeUp>
              <FadeUp className="space-y-4" delay={0.14}>
                <div className="surface-panel interactive-surface p-6">
                  <p className="eyebrow">
                    Next best action
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-slate-900">
                    Keep your contact and location details current
                  </h3>
                  <p className="page-copy mt-3">
                    Accurate profile data helps collectors reach you faster and reduces assignment delays.
                  </p>
                  <Link
                    href="/client/settings"
                    className="mt-5 inline-flex items-center rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-brand/30 hover:text-brand-dark"
                  >
                    Update profile
                  </Link>
                </div>
                <div className="surface-panel interactive-surface p-6">
                  <p className="eyebrow">
                    Documents
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-slate-900">
                    Download Synergy forms and proposal material
                  </h3>
                  <p className="page-copy mt-3">
                    Access registration forms, collection records, and partnership documents whenever you need them.
                  </p>
                  <Link
                    href="/documents"
                    className="mt-5 inline-flex items-center rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-brand/30 hover:text-brand-dark"
                  >
                    Open documents
                  </Link>
                </div>
              </FadeUp>
            </section>
          </div>
        )}
      </AppShell>
    </RoleGuard>
  );
}
