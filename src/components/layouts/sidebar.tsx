"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, MessageCircle, Recycle } from "lucide-react";

import { APP_NAME, APP_TAGLINE } from "@/constants/app";
import { ROLE_NAVIGATION } from "@/constants/navigation";
import type { UserRole } from "@/types";
import { cn } from "@/utils/cn";
import { buildWhatsAppLink } from "@/utils/whatsapp";

export function Sidebar({ role }: { role: UserRole }) {
  const pathname = usePathname();
  const roleLabel = `${role.charAt(0).toUpperCase()}${role.slice(1)} workspace`;

  return (
    <aside className="hidden w-[296px] shrink-0 flex-col border-r border-white/60 bg-[rgba(248,250,252,0.74)] px-4 py-5 backdrop-blur-2xl lg:flex">
      <Link href="/" className="flex items-center gap-3 rounded-[28px] px-3 py-3">
        <div className="rounded-[22px] bg-[linear-gradient(135deg,#16A34A_0%,#14532D_100%)] p-3 text-white shadow-[0_18px_42px_-24px_rgba(20,83,45,0.45)]">
          <Recycle className="h-5 w-5" />
        </div>
        <div>
          <p className="font-display text-xl font-semibold tracking-[-0.04em] text-slate-900">
            {APP_NAME}
          </p>
          <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">
            {APP_TAGLINE}
          </p>
        </div>
      </Link>
      <div className="mt-7 rounded-[28px] border border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.94),rgba(248,250,252,0.9))] p-4 shadow-[0_16px_42px_-28px_rgba(15,23,42,0.14)]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
          {roleLabel}
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Navigate your operational tools, live requests, and shared Synergy resources from one place.
        </p>
      </div>
      <nav className="mt-7 flex flex-col gap-2">
        {ROLE_NAVIGATION[role].map((item) => {
          const isActive =
            item.href === `/${role}`
              ? pathname === item.href
              : pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 rounded-[22px] px-4 py-3.5 text-sm font-medium",
                isActive
                  ? "bg-[linear-gradient(135deg,#14532D_0%,#16A34A_100%)] text-white shadow-[0_22px_46px_-24px_rgba(20,83,45,0.5)]"
                  : "text-[#64748B] hover:bg-white hover:text-brand-dark hover:shadow-[0_18px_38px_-28px_rgba(15,23,42,0.18)]",
              )}
            >
              <span
                className={cn(
                  "inline-flex h-10 w-10 items-center justify-center rounded-2xl",
                  isActive
                    ? "bg-white/12 text-white"
                    : "bg-brand-faint text-brand-dark group-hover:bg-brand-soft",
                )}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span className="flex-1">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto space-y-3 rounded-[30px] border border-brand/10 bg-[linear-gradient(180deg,rgba(220,252,231,0.8),rgba(255,255,255,0.96))] p-5 shadow-[0_20px_52px_-30px_rgba(15,23,42,0.14)]">
        <p className="text-sm font-semibold text-[#0F172A]">
          Keep Synergy close
        </p>
        <p className="page-copy">
          Install the app for faster field updates and download reusable company
          documents when you need them.
        </p>
        <div className="flex flex-col gap-2">
          <Link
            href="/documents"
            className="inline-flex items-center gap-2 rounded-full px-1 py-1 text-sm font-medium text-slate-700 hover:text-brand-dark"
          >
            <Download className="h-4 w-4" />
            Open document centre
          </Link>
          <Link
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-1 py-1 text-sm font-medium text-slate-700 hover:text-brand-dark"
          >
            <MessageCircle className="h-4 w-4" />
            Contact on WhatsApp
          </Link>
        </div>
      </div>
    </aside>
  );
}
