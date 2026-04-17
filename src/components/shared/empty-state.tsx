import type { ReactNode } from "react";

import { Leaf } from "lucide-react";

import { FadeUp } from "@/components/motion/fade-up";

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <FadeUp className="surface-panel flex flex-col items-start gap-5 p-7 sm:p-8">
      <div className="relative inline-flex">
        <span className="absolute inset-0 rounded-full bg-brand/10 blur-xl" />
        <div className="relative rounded-[24px] bg-[linear-gradient(180deg,rgba(223,246,230,0.95),rgba(243,251,246,0.98))] p-4 text-brand-dark">
          <Leaf className="h-6 w-6" />
        </div>
      </div>
      <div className="space-y-3">
        <p className="eyebrow">Nothing here yet</p>
        <h3 className="text-2xl font-semibold tracking-[-0.04em] text-slate-950">
          {title}
        </h3>
        <p className="page-copy max-w-xl">{description}</p>
      </div>
      {action}
    </FadeUp>
  );
}
