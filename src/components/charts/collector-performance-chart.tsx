"use client";

import { useReducedMotion } from "framer-motion";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { FadeUp } from "@/components/motion/fade-up";
import type { AnalyticsSummary } from "@/types";

export function CollectorPerformanceChart({
  data,
}: {
  data: AnalyticsSummary["collectorPerformance"];
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <FadeUp className="surface-panel interactive-surface p-6 transition-shadow duration-300 hover:shadow-[0_32px_76px_-40px_rgba(15,23,42,0.24)]">
      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-slate-900">Collector performance</h3>
        <p className="page-copy">Weight recovered and completed jobs by assigned collector.</p>
      </div>
      <div className="mt-6 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 8, left: -14, bottom: 0 }}>
            <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 4" />
            <XAxis dataKey="collectorName" stroke="#64748b" tickLine={false} />
            <YAxis stroke="#64748b" />
            <Tooltip />
            <Bar
              dataKey="totalWeight"
              fill="#166534"
              radius={[12, 12, 0, 0]}
              isAnimationActive={!shouldReduceMotion}
              animationBegin={140}
              animationDuration={400}
              animationEasing="ease-out"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </FadeUp>
  );
}
