"use client";

import { motion } from "framer-motion";
import { Download, Smartphone } from "lucide-react";

import { MOTION_DURATION, PREMIUM_EASE } from "@/constants/motion";
import { Button } from "@/components/ui/button";
import { useInstallPrompt } from "@/hooks/use-install-prompt";

export function InstallPromptCard() {
  const { canInstall, dismissInstall, promptInstall } = useInstallPrompt();

  if (!canInstall) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: MOTION_DURATION.slow, ease: PREMIUM_EASE }}
      className="surface-panel interactive-surface border border-white/85 bg-[linear-gradient(135deg,rgba(220,252,231,0.88),rgba(255,255,255,0.96))] p-5 hover:shadow-[0_34px_84px_-36px_rgba(15,23,42,0.2)] sm:p-6"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-3">
          <div className="inline-flex rounded-[22px] bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(220,252,231,0.94))] p-3 text-brand-dark shadow-[0_14px_30px_-20px_rgba(20,83,45,0.18)]">
            <Smartphone className="h-5 w-5" />
          </div>
          <div className="space-y-2">
            <p className="eyebrow">Installable experience</p>
            <h3 className="text-2xl font-semibold tracking-[-0.04em] text-slate-950">
            Install Synergy on this device
            </h3>
            <p className="page-copy max-w-xl">
              Add Synergy to your home screen for fast access, offline support, and
              a cleaner app-like feel on Android.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={dismissInstall}>
            Not now
          </Button>
          <Button onClick={() => void promptInstall()}>
            <Download className="h-4 w-4" />
            Install App
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
