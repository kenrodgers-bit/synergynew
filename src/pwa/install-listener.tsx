"use client";

import { useEffect } from "react";

import type { DeferredInstallPromptEvent } from "@/store/app-store";
import { useAppStore } from "@/store/app-store";

export function PwaInstallListener() {
  const { resetInstallDismissal, setInstallEvent, setStandalone } = useAppStore();

  useEffect(() => {
    function handleBeforeInstallPrompt(event: Event) {
      event.preventDefault();
      setInstallEvent(event as DeferredInstallPromptEvent);
      resetInstallDismissal();
    }

    function handleAppInstalled() {
      setInstallEvent(null);
      setStandalone(true);
    }

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt,
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, [resetInstallDismissal, setInstallEvent, setStandalone]);

  return null;
}
