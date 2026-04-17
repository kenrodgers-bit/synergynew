"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Download, Smartphone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { MOTION_DURATION, PREMIUM_EASE } from "@/constants/motion";
import { useInstallPrompt } from "@/hooks/use-install-prompt";

export function MobileInstallDock() {
  const { canInstall, dismissInstall, isKeyboardOpen, promptInstall } =
    useInstallPrompt();
  const shouldReduceMotion = useReducedMotion();
  const isVisible = canInstall && !isKeyboardOpen;

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.985 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.985 }}
          transition={
            shouldReduceMotion
              ? { duration: MOTION_DURATION.instant }
              : { duration: MOTION_DURATION.base, ease: PREMIUM_EASE }
          }
          className="pointer-events-none fixed inset-x-4 bottom-[calc(6.9rem+env(safe-area-inset-bottom))] z-40 lg:hidden"
        >
          <div className="pointer-events-auto interactive-surface overflow-hidden rounded-[30px] border border-white/80 bg-[linear-gradient(135deg,rgba(220,252,231,0.88),rgba(248,250,252,0.96))] shadow-[0_30px_70px_-30px_rgba(15,23,42,0.22)] backdrop-blur-2xl">
            <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />
            <div className="flex items-start gap-3 px-4 pt-4">
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[18px] bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(220,252,231,0.94))] text-brand-dark shadow-[0_16px_30px_-22px_rgba(20,83,45,0.18)]">
                <Smartphone className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
                  Install Synergy
                </p>
                <h3 className="mt-1 text-[15px] font-semibold tracking-[-0.03em] text-slate-950">
                  Add the app to your home screen
                </h3>
                <p className="mt-1 text-[13px] leading-6 text-slate-600">
                  Faster launch, cleaner navigation, and offline access for pickup
                  tracking on Android.
                </p>
              </div>
            </div>
            <div className="flex gap-2 px-4 pb-4 pt-3">
              <Button
                variant="secondary"
                size="sm"
                className="flex-1"
                onClick={dismissInstall}
              >
                Later
              </Button>
              <Button
                size="sm"
                className="flex-1"
                onClick={() => void promptInstall()}
              >
                <Download className="h-4 w-4" />
                Install
              </Button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
