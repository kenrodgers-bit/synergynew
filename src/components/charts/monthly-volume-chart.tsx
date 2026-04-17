"use client";

import { useReducedMotion } from "framer-motion";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { FadeUp } from "@/components/motion/fade-up";
import type { AnalyticsSummary } from "@/types";

export function MonthlyVolumeChart({
  data,
}: {
  data: AnalyticsSummary["monthlyVolume"];
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <FadeUp className="surface-panel interactive-surface p-6 transition-shadow duration-300 hover:shadow-[0_32px_76px_-40px_rgba(15,23,42,0.24)]">
      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-slate-900">Recovered kilograms</h3>
        <p className="page-copy">Six-month recovery trend based on completed and collected requests.</p>
      </div>
      <div className="mt-6 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 4" />
            <XAxis dataKey="month" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="kilograms"
              stroke="#15803d"
              strokeWidth={3}
              dot={{ fill: "#15803d", strokeWidth: 0, r: 4 }}
              isAnimationActive={!shouldReduceMotion}
              animationBegin={120}
              animationDuration={400}
              animationEasing="ease-out"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </FadeUp>
  );
}
