"use client";

import { useEffect } from "react";

import { useAppStore } from "@/store/app-store";

export function MobileShellBehavior() {
  const { setKeyboardOpen, setStandalone } = useAppStore();

  useEffect(() => {
    const standaloneQuery = window.matchMedia("(display-mode: standalone)");
    const root = document.documentElement;

    function syncStandalone() {
      const iosStandalone =
        "standalone" in window.navigator &&
        Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);

      const standalone = standaloneQuery.matches || iosStandalone;
      setStandalone(standalone);
      root.dataset.displayMode = standalone ? "standalone" : "browser";
    }

    function syncKeyboardState() {
      const viewport = window.visualViewport;
      if (!viewport) {
        setKeyboardOpen(false);
        root.dataset.keyboardOpen = "false";
        return;
      }

      const keyboardGap = window.innerHeight - viewport.height;
      const mobileViewport = window.innerWidth < 1024;
      const keyboardOpen = mobileViewport && keyboardGap > 150;
      setKeyboardOpen(keyboardOpen);
      root.dataset.keyboardOpen = keyboardOpen ? "true" : "false";
    }

    syncStandalone();
    syncKeyboardState();

    standaloneQuery.addEventListener("change", syncStandalone);
    window.visualViewport?.addEventListener("resize", syncKeyboardState);
    window.addEventListener("resize", syncKeyboardState);

    return () => {
      standaloneQuery.removeEventListener("change", syncStandalone);
      window.visualViewport?.removeEventListener("resize", syncKeyboardState);
      window.removeEventListener("resize", syncKeyboardState);
      delete root.dataset.displayMode;
      delete root.dataset.keyboardOpen;
    };
  }, [setKeyboardOpen, setStandalone]);

  return null;
}
