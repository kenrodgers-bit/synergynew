import { cn } from "@/utils/cn";

export function FilterChips<T extends string>({
  options,
  value,
  onChange,
}: {
  options: ReadonlyArray<{ label: string; value: T }>;
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={cn(
            "whitespace-nowrap rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-200",
            value === option.value
              ? "border-brand bg-brand text-white shadow-[0_16px_34px_-20px_rgba(22,101,52,0.5)]"
              : "border-slate-200 bg-white/90 text-slate-600 shadow-[0_14px_30px_-24px_rgba(15,23,42,0.18)] hover:-translate-y-0.5 hover:border-brand/30 hover:text-brand-dark",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
