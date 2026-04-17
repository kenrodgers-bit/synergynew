"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { MOTION_DURATION, PREMIUM_EASE } from "@/constants/motion";
import { ROLE_NAVIGATION } from "@/constants/navigation";
import { useAppStore } from "@/store/app-store";
import type { UserRole } from "@/types";
import { cn } from "@/utils/cn";

export function MobileBottomNav({ role }: { role: UserRole }) {
  const pathname = usePathname();
  const { isKeyboardOpen } = useAppStore();
  const shouldReduceMotion = useReducedMotion();
  const items = ROLE_NAVIGATION[role].slice(0, 4);

  return (
    <AnimatePresence>
      {!isKeyboardOpen ? (
        <motion.nav
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 22, scale: 0.98 }}
          transition={{ duration: MOTION_DURATION.base, ease: PREMIUM_EASE }}
          className="fixed inset-x-4 bottom-[calc(0.9rem+env(safe-area-inset-bottom))] z-50 lg:hidden"
          aria-label="Primary mobile navigation"
        >
          <div className="relative overflow-hidden rounded-[30px] border border-white/80 bg-[rgba(248,250,252,0.94)] p-2 shadow-[0_28px_60px_-30px_rgba(15,23,42,0.24)] backdrop-blur-2xl">
            <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent" />
            <div className="grid grid-cols-4 gap-1">
              {items.map((item) => {
                const Icon = item.icon;
                const isActive =
                  item.href === `/${role}`
                    ? pathname === item.href
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "relative flex min-h-[4.4rem] flex-col items-center justify-center gap-1 overflow-hidden rounded-[22px] px-2 py-2.5 text-[11px] font-medium transition-colors duration-300",
                      isActive
                        ? "text-white"
                        : "text-slate-500 hover:bg-brand-soft/70 hover:text-brand-dark",
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="mobile-nav-active-pill"
                        transition={
                          shouldReduceMotion
                            ? { duration: MOTION_DURATION.instant }
                            : { duration: MOTION_DURATION.base, ease: PREMIUM_EASE }
                        }
                        className="absolute inset-0 rounded-[22px] bg-[linear-gradient(135deg,#14532D_0%,#16A34A_100%)] shadow-[0_18px_40px_-24px_rgba(20,83,45,0.52)]"
                      />
                    ) : null}
                    <motion.span
                      className={cn(
                        "relative inline-flex h-10 w-10 items-center justify-center rounded-[18px]",
                        isActive ? "bg-white/12" : "bg-white/[0.86]",
                      )}
                    >
                      <motion.span
                        animate={
                          shouldReduceMotion
                            ? undefined
                            : {
                                scale: isActive ? 1.04 : 1,
                                y: isActive ? -1 : 0,
                              }
                        }
                        transition={{ duration: MOTION_DURATION.base, ease: PREMIUM_EASE }}
                        className="inline-flex h-full w-full items-center justify-center"
                      >
                        <Icon className="h-[18px] w-[18px]" />
                      </motion.span>
                    </motion.span>
                    <motion.span
                      className="relative leading-none"
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : {
                              opacity: isActive ? 1 : 0.88,
                              y: isActive ? 0 : 1,
                            }
                      }
                      transition={{ duration: MOTION_DURATION.fast, ease: PREMIUM_EASE }}
                    >
                      {item.label}
                    </motion.span>
                  </Link>
                );
              })}
            </div>
          </div>
        </motion.nav>
      ) : null}
    </AnimatePresence>
  );
}
