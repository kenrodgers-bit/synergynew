"use client";

import { AnimatePresence, motion } from "framer-motion";

import { MOTION_DURATION, PREMIUM_EASE } from "@/constants/motion";
import type { PickupStatus } from "@/types";
import { STATUS_STYLES } from "@/constants/statuses";
import { cn } from "@/utils/cn";

export function StatusBadge({ status }: { status: PickupStatus }) {
  const style = STATUS_STYLES[status];

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={status}
        initial={{ opacity: 0, scale: 0.94, y: 2 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: -2 }}
        transition={{ duration: MOTION_DURATION.fast, ease: PREMIUM_EASE }}
        className={cn(
          "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] will-change-transform",
          style.className,
        )}
      >
        <motion.span
          className="h-1.5 w-1.5 rounded-full bg-current opacity-75"
          initial={{ scale: 0.7, opacity: 0.45 }}
          animate={{ scale: 1, opacity: 0.75 }}
          transition={{ duration: MOTION_DURATION.instant, delay: 0.04, ease: PREMIUM_EASE }}
        />
        {style.label}
      </motion.span>
    </AnimatePresence>
  );
}
