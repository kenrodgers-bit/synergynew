"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MapPin, Scale, UserRound } from "lucide-react";

import { MOTION_DURATION, PREMIUM_EASE } from "@/constants/motion";
import { StatusBadge } from "@/components/shared/status-badge";
import type { PickupRequest } from "@/types";
import { formatDateOnly, formatWeight } from "@/utils/formatters";

export function RequestCard({
  request,
  href,
}: {
  request: PickupRequest;
  href: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 18, scale: 0.985 }
      }
      whileInView={
        shouldReduceMotion
          ? { opacity: 1 }
          : { opacity: 1, y: 0, scale: 1 }
      }
      viewport={{ once: true, amount: 0.2 }}
      whileHover={shouldReduceMotion ? undefined : { y: -5 }}
      transition={{ duration: MOTION_DURATION.slow, ease: PREMIUM_EASE }}
      className="group"
    >
      <Link
        href={href}
        className="surface-panel interactive-surface flex flex-col gap-5 border border-white/85 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(248,250,252,0.95))] p-5 hover:border-brand/15 hover:shadow-[0_34px_84px_-38px_rgba(15,23,42,0.22)] sm:p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                {request.requestId}
              </span>
              <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-dark">
                {request.accountType}
              </span>
            </div>
            <p className="text-lg font-semibold tracking-[-0.035em] text-slate-950">
              {request.organizationName}
            </p>
            <p className="text-sm font-medium text-slate-500">{request.wasteType}</p>
          </div>
          <StatusBadge status={request.status} />
        </div>
        <div className="grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
          <div className="surface-subtle flex items-center gap-3 px-4 py-3">
            <MapPin className="h-4 w-4 text-brand" />
            <span>{request.location}</span>
          </div>
          <div className="surface-subtle flex items-center gap-3 px-4 py-3">
            <Scale className="h-4 w-4 text-brand" />
            <span>{formatWeight(request.actualWeight ?? request.estimatedWeight)}</span>
          </div>
          <div className="surface-subtle flex items-center gap-3 px-4 py-3">
            <UserRound className="h-4 w-4 text-brand" />
            <span>{request.assignedCollectorName ?? "Awaiting assignment"}</span>
          </div>
          <div className="surface-subtle flex items-center justify-between gap-3 px-4 py-3">
            <span className="font-medium">{formatDateOnly(request.updatedAt)}</span>
            <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
