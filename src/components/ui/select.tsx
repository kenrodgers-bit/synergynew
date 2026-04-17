import type { SelectHTMLAttributes } from "react";

import { cn } from "@/utils/cn";

export function Select({
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "field-shell h-12 w-full rounded-2xl px-4 text-sm text-slate-900 outline-none ring-0",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}
