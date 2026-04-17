import Link from "next/link";
import { ArrowRight, ClipboardList, MapPin, Phone, Scale, Truck } from "lucide-react";

import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { STATUS_FLOW } from "@/constants/app";
import type { PickupRequest, UserRole } from "@/types";
import { formatDateTime, formatWeight } from "@/utils/formatters";

export function RequestDetailPanel({
  request,
  role,
}: {
  request: PickupRequest;
  role: UserRole;
}) {
  const actionHref =
    role === "admin"
      ? `/admin/requests/${request.requestId}/assign`
      : role === "collector"
        ? `/collector/pickups/${request.requestId}/update`
        : null;

  const actionLabel =
    role === "admin"
      ? "Assign collector"
      : role === "collector"
        ? "Update status"
        : null;

  return (
    <div className="space-y-6">
      <div className="surface-panel space-y-6 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.2em] text-brand">
              {request.requestId}
            </p>
            <h2 className="text-2xl font-semibold text-slate-950">
              {request.organizationName}
            </h2>
            <p className="page-copy">{request.notes}</p>
          </div>
          <div className="flex flex-col items-start gap-3">
            <StatusBadge status={request.status} />
            {actionHref && actionLabel ? (
              <Link href={actionHref}>
                <Button variant="secondary" size="sm">
                  {actionLabel}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            ) : null}
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-3xl bg-slate-50 p-4">
            <MapPin className="h-4 w-4 text-brand" />
            <p className="mt-3 text-xs uppercase tracking-[0.18em] text-slate-400">
              Location
            </p>
            <p className="mt-1 text-sm font-medium text-slate-800">
              {request.location}
            </p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-4">
            <Phone className="h-4 w-4 text-brand" />
            <p className="mt-3 text-xs uppercase tracking-[0.18em] text-slate-400">
              Contact
            </p>
            <p className="mt-1 text-sm font-medium text-slate-800">{request.phone}</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-4">
            <Scale className="h-4 w-4 text-brand" />
            <p className="mt-3 text-xs uppercase tracking-[0.18em] text-slate-400">
              Weight
            </p>
            <p className="mt-1 text-sm font-medium text-slate-800">
              {formatWeight(request.actualWeight ?? request.estimatedWeight)}
            </p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-4">
            <Truck className="h-4 w-4 text-brand" />
            <p className="mt-3 text-xs uppercase tracking-[0.18em] text-slate-400">
              Collector
            </p>
            <p className="mt-1 text-sm font-medium text-slate-800">
              {request.assignedCollectorName ?? "Awaiting assignment"}
            </p>
          </div>
        </div>
      </div>
      <div className="surface-panel p-6">
        <div className="flex items-center gap-3">
          <ClipboardList className="h-5 w-5 text-brand" />
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Status flow</h3>
            <p className="page-copy">
              Latest update: {formatDateTime(request.updatedAt)}
            </p>
          </div>
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-6">
          {STATUS_FLOW.map((status) => {
            const active =
              request.status === "Cancelled"
                ? status === "Cancelled"
                : STATUS_FLOW.indexOf(status) <= STATUS_FLOW.indexOf(request.status);

            return (
              <div
                key={status}
                className={`rounded-3xl border px-4 py-4 text-sm ${
                  active
                    ? "border-brand/20 bg-brand-soft text-brand-dark"
                    : "border-slate-100 bg-slate-50 text-slate-400"
                }`}
              >
                {status}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
