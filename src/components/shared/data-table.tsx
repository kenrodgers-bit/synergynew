import type { ReactNode } from "react";

import { FadeUp } from "@/components/motion/fade-up";
import { EmptyState } from "@/components/shared/empty-state";

interface Column<T> {
  key: string;
  header: string;
  cell: (row: T) => ReactNode;
  className?: string;
}

export function DataTable<T>({
  columns,
  rows,
  mobileCard,
  emptyTitle,
  emptyDescription,
}: {
  columns: Column<T>[];
  rows: T[];
  mobileCard: (row: T, index: number) => ReactNode;
  emptyTitle: string;
  emptyDescription: string;
}) {
  if (!rows.length) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <FadeUp className="space-y-4">
      <div className="interactive-surface hidden overflow-hidden rounded-[30px] border border-white/80 bg-white/95 shadow-[0_28px_70px_-36px_rgba(15,23,42,0.22)] lg:block">
        <table className="min-w-full divide-y divide-slate-100">
          <thead className="bg-[linear-gradient(180deg,rgba(248,251,249,0.95),rgba(242,247,244,0.88))]">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500"
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row, index) => (
              <tr key={index} className="transition-colors hover:bg-brand-faint/55">
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={`px-5 py-[18px] text-sm text-slate-700 ${column.className ?? ""}`}
                  >
                    {column.cell(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid gap-3.5 lg:hidden">
        {rows.map((row, index) => mobileCard(row, index))}
      </div>
    </FadeUp>
  );
}
