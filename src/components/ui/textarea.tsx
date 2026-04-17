import type { TextareaHTMLAttributes } from "react";

import { cn } from "@/utils/cn";

export function Textarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "field-shell min-h-[128px] w-full rounded-2xl px-4 py-3.5 text-sm text-slate-900 outline-none ring-0 placeholder:text-slate-400",
        className,
      )}
      {...props}
    />
  );
}
