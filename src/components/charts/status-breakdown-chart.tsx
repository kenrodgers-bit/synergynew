"use client";

import { useReducedMotion } from "framer-motion";
import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import { FadeUp } from "@/components/motion/fade-up";
import type { AnalyticsSummary } from "@/types";

const COLORS = ["#d39d3a", "#15803d", "#0284c7", "#65a30d", "#166534", "#e11d48"];

export function StatusBreakdownChart({
  data,
}: {
  data: AnalyticsSummary["statusBreakdown"];
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <FadeUp className="surface-panel interactive-surface p-6 transition-shadow duration-300 hover:shadow-[0_32px_76px_-40px_rgba(15,23,42,0.24)]">
      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-slate-900">Status breakdown</h3>
        <p className="page-copy">Live distribution of pickup requests across the workflow.</p>
      </div>
      <div className="mt-6 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="status"
              innerRadius={72}
              outerRadius={100}
              paddingAngle={4}
              isAnimationActive={!shouldReduceMotion}
              animationBegin={80}
              animationDuration={380}
              animationEasing="ease-out"
            >
              {data.map((entry, index) => (
                <Cell key={entry.status} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </FadeUp>
  );
}
