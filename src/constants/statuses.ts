import type { PickupStatus } from "@/types";

export const STATUS_STYLES: Record<
  PickupStatus,
  { label: string; className: string }
> = {
  Pending: {
    label: "Pending",
    className: "border-[#FDE68A] bg-[#FEF3C7] text-[#92400E] shadow-[inset_0_1px_0_rgba(255,255,255,0.78)]",
  },
  Assigned: {
    label: "Assigned",
    className: "border-[#BFDBFE] bg-[#DBEAFE] text-[#1D4ED8] shadow-[inset_0_1px_0_rgba(255,255,255,0.78)]",
  },
  "En Route": {
    label: "En Route",
    className: "border-[#BAE6FD] bg-[#E0F2FE] text-[#0369A1] shadow-[inset_0_1px_0_rgba(255,255,255,0.78)]",
  },
  Collected: {
    label: "Collected",
    className: "border-[#BBF7D0] bg-[#DCFCE7] text-[#166534] shadow-[inset_0_1px_0_rgba(255,255,255,0.78)]",
  },
  Completed: {
    label: "Completed",
    className: "border-[#86EFAC] bg-[#BBF7D0] text-[#14532D] shadow-[inset_0_1px_0_rgba(255,255,255,0.78)]",
  },
  Cancelled: {
    label: "Cancelled",
    className: "border-[#FECACA] bg-[#FEE2E2] text-[#991B1B] shadow-[inset_0_1px_0_rgba(255,255,255,0.78)]",
  },
};
