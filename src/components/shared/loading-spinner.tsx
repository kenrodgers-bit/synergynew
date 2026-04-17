"use client";

import { motion } from "framer-motion";

import { MOTION_DURATION, PREMIUM_EASE } from "@/constants/motion";
import { cn } from "@/utils/cn";

export function LoadingSpinner({
  className,
  label = "Loading Synergy",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: MOTION_DURATION.base, ease: PREMIUM_EASE }}
      className={cn(
        "surface-panel inline-flex min-w-[18rem] max-w-[24rem] flex-col items-start gap-4 p-5 text-slate-600 sm:p-6",
        className,
      )}
    >
      <div className="flex w-full items-start gap-4">
        <span className="skeleton-shimmer inline-flex h-11 w-11 shrink-0 rounded-[18px]" />
        <div className="w-full space-y-2.5 pt-0.5">
          <div className="skeleton-shimmer h-3 w-24 rounded-full" />
          <div className="skeleton-shimmer h-3 w-full rounded-full" />
          <div className="skeleton-shimmer h-3 w-2/3 rounded-full" />
        </div>
      </div>
      <span className="text-sm font-medium text-slate-600">{label}</span>
    </motion.div>
  );
}
