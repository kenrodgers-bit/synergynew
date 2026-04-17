"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";

import { MobileInstallDock } from "@/components/layouts/mobile-install-dock";
import { MobileBottomNav } from "@/components/layouts/mobile-bottom-nav";
import { Sidebar } from "@/components/layouts/sidebar";
import { TopBar } from "@/components/layouts/top-bar";
import { MOTION_DURATION, PREMIUM_EASE } from "@/constants/motion";
import { useInstallPrompt } from "@/hooks/use-install-prompt";
import type { UserRole } from "@/types";
import { cn } from "@/utils/cn";

export function AppShell({
  role,
  title,
  description,
  actions,
  children,
}: {
  role: UserRole;
  title: string;
  description: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const { canInstall, isKeyboardOpen } = useInstallPrompt();
  const showInstallDock = canInstall && !isKeyboardOpen;

  return (
    <div className="min-h-[100dvh] bg-transparent">
      <div className="flex min-h-[100dvh]">
        <Sidebar role={role} />
        <div className="relative flex min-h-[100dvh] flex-1 flex-col overflow-x-hidden">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,rgba(22,163,74,0.12),transparent_54%),radial-gradient(circle_at_78%_2%,rgba(14,165,233,0.06),transparent_18%)]" />
          <TopBar title={title} description={description} actions={actions} />
          <main
            className={cn(
              "section-shell mobile-safe-bottom flex-1 px-4 py-6 sm:px-6 sm:py-7 lg:px-6 lg:py-8 lg:pb-10",
              showInstallDock && "mobile-safe-bottom-docked",
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={pathname}
                initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                transition={{ duration: MOTION_DURATION.medium, ease: PREMIUM_EASE }}
                className="space-y-7 sm:space-y-8"
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
      <MobileInstallDock />
      <MobileBottomNav role={role} />
    </div>
  );
}
