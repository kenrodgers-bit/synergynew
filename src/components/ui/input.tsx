import type { InputHTMLAttributes } from "react";

import { cn } from "@/utils/cn";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "field-shell h-12 w-full rounded-2xl px-4 text-sm text-slate-900 outline-none ring-0 placeholder:text-slate-400",
        className,
      )}
      {...props}
    />
  );
}
