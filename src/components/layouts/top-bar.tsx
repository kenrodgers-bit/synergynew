"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Download, LogOut, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useAuthActions } from "@/hooks/use-auth-actions";
import { buildWhatsAppLink } from "@/utils/whatsapp";

export function TopBar({
  title,
  description,
  actions,
}: {
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  const { currentUser } = useAuth();
  const { logout } = useAuthActions();
  const roleLabel = currentUser?.role
    ? `${currentUser.role.charAt(0).toUpperCase()}${currentUser.role.slice(1)} workspace`
    : "Synergy workspace";

  async function handleLogout() {
    await logout();
    window.location.href = "/login";
  }

  return (
    <div
      className="sticky top-0 z-30 border-b border-white/55 bg-[rgba(248,250,252,0.82)] backdrop-blur-2xl"
      style={{ paddingTop: "max(env(safe-area-inset-top), 0.35rem)" }}
    >
      <div className="section-shell py-3 sm:py-4 lg:px-6">
        <div className="surface-subtle flex flex-col gap-4 border border-white/85 bg-[rgba(255,255,255,0.82)] px-4 py-4 shadow-[0_14px_42px_-28px_rgba(15,23,42,0.16)] sm:px-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center rounded-full border border-brand/12 bg-[#DCFCE7] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-dark">
                  {roleLabel}
                </div>
                <div className="inline-flex items-center rounded-full border border-white/90 bg-white/[0.92] px-3 py-1 text-xs font-medium text-[#64748B] shadow-sm">
                  {currentUser?.fullName ?? "Synergy"}
                </div>
              </div>
              <div>
                <h1 className="text-[1.8rem] font-semibold tracking-[-0.045em] text-[#0F172A] sm:text-[2.1rem]">
                  {title}
                </h1>
                <p className="page-copy mt-2 max-w-2xl">{description}</p>
              </div>
            </div>
            <div className="lg:max-w-[48rem]">
              <div className="flex items-center gap-2 overflow-x-auto pb-1 pr-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-wrap lg:justify-end">
                {actions ? <div className="shrink-0">{actions}</div> : null}
                <Link href="/documents" className="shrink-0">
                  <Button variant="secondary" size="sm">
                    <Download className="h-4 w-4" />
                    Docs
                  </Button>
                </Link>
                <Link
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0"
                >
                  <Button variant="secondary" size="sm">
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  className="shrink-0"
                  onClick={() => void handleLogout()}
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
