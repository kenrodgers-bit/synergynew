import type { ReactNode } from "react";

import { TriangleAlert } from "lucide-react";

import { FadeUp } from "@/components/motion/fade-up";

export function ErrorState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <FadeUp className="surface-panel flex flex-col gap-5 border-rose-100/70 p-7 sm:p-8">
      <div className="relative inline-flex">
        <span className="absolute inset-0 rounded-full bg-rose-200/60 blur-xl" />
        <div className="relative rounded-[24px] bg-rose-50 p-4 text-rose-700">
          <TriangleAlert className="h-6 w-6" />
        </div>
      </div>
      <div className="space-y-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-500">
          Attention needed
        </p>
        <h3 className="text-2xl font-semibold tracking-[-0.04em] text-slate-950">
          {title}
        </h3>
        <p className="page-copy">{description}</p>
      </div>
      {action}
    </FadeUp>
  );
}
