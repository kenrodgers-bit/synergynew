"use client";

import { useAppStore } from "@/store/app-store";

export function useInstallPrompt() {
  const {
    installDismissed,
    installEvent,
    isKeyboardOpen,
    isStandalone,
    dismissInstall,
    setInstallEvent,
  } = useAppStore();

  async function promptInstall() {
    if (!installEvent) {
      return null;
    }

    const pendingEvent = installEvent;
    setInstallEvent(null);

    await pendingEvent.prompt();
    const choice = await pendingEvent.userChoice;

    if (choice.outcome !== "accepted") {
      dismissInstall();
    }

    return choice;
  }

  return {
    canInstall: Boolean(installEvent) && !installDismissed && !isStandalone,
    dismissInstall,
    isKeyboardOpen,
    isStandalone,
    promptInstall,
  };
}
