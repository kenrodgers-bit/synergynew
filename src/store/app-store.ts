import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface DeferredInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

interface AppState {
  installEvent: DeferredInstallPromptEvent | null;
  installDismissed: boolean;
  isStandalone: boolean;
  isKeyboardOpen: boolean;
  setInstallEvent: (event: DeferredInstallPromptEvent | null) => void;
  dismissInstall: () => void;
  resetInstallDismissal: () => void;
  setStandalone: (value: boolean) => void;
  setKeyboardOpen: (value: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      installEvent: null,
      installDismissed: false,
      isStandalone: false,
      isKeyboardOpen: false,
      setInstallEvent: (installEvent) => set({ installEvent }),
      dismissInstall: () => set({ installDismissed: true }),
      resetInstallDismissal: () => set({ installDismissed: false }),
      setStandalone: (isStandalone) => set({ isStandalone }),
      setKeyboardOpen: (isKeyboardOpen) => set({ isKeyboardOpen }),
    }),
    {
      name: "synergy-ui-state",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        installDismissed: state.installDismissed,
      }),
    },
  ),
);
