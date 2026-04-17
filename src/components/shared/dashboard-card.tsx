"use client";

import type { ReactNode } from "react";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { MOTION_DURATION, PREMIUM_EASE } from "@/constants/motion";
import { cn } from "@/utils/cn";

export function DashboardCard({
  title,
  value,
  helper,
  icon,
  tone = "default",
  index = 0,
}: {
  title: string;
  value: string;
  helper: string;
  icon: ReactNode;
  tone?: "default" | "brand" | "dark";
  index?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 22, scale: 0.985 }
      }
      whileInView={
        shouldReduceMotion
          ? { opacity: 1 }
          : { opacity: 1, y: 0, scale: 1 }
      }
      viewport={{ once: true, amount: 0.25 }}
      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
      transition={{
        duration: MOTION_DURATION.slow,
        delay: index * 0.07,
        ease: PREMIUM_EASE,
      }}
      className={cn(
        "surface-panel interactive-surface min-h-[210px] border border-white/85 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(248,250,252,0.96))] p-5 hover:shadow-[0_34px_84px_-36px_rgba(15,23,42,0.22)] sm:p-6",
        tone === "brand" &&
          "border-emerald-800/10 bg-[linear-gradient(180deg,rgba(20,83,45,0.98),rgba(22,163,74,0.92))] text-white",
        tone === "dark" &&
          "border-slate-900/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.98),rgba(30,41,59,0.94))] text-white",
      )}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3">
            <p
              className={cn(
                "eyebrow text-brand",
                tone !== "default" && "text-white/60",
              )}
            >
              {title}
            </p>
            <p className="text-[2rem] font-semibold tracking-[-0.06em] sm:text-[2.2rem]">
              {value}
            </p>
          </div>
          <div
            className={cn(
              "rounded-[22px] p-3.5",
              tone === "default" &&
                "bg-[linear-gradient(180deg,rgba(220,252,231,0.98),rgba(248,250,252,0.96))] text-brand-dark",
              tone === "brand" && "bg-white/12 text-white",
              tone === "dark" && "bg-white/10 text-white",
            )}
          >
            {icon}
          </div>
        </div>
        <div className="mt-auto pt-7">
          <p
            className={cn(
              "text-sm font-medium text-[#64748B]",
              tone !== "default" && "text-white/68",
            )}
          >
            {helper}
          </p>
          <div className="mt-4 flex items-center justify-between border-t border-slate-100/80 pt-4">
            <span
              className={cn(
                "text-xs font-semibold uppercase tracking-[0.2em] text-slate-400",
                tone !== "default" && "border-white/10 text-white/55",
              )}
            >
              Live metric
            </span>
            <ArrowUpRight
              className={cn(
                "h-4 w-4 text-brand",
                tone !== "default" && "text-white/70",
              )}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
