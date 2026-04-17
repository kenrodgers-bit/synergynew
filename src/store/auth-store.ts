import { create } from "zustand";

import { clearPersistedSession, persistSession } from "@/lib/auth/session";
import type { AppUser } from "@/types";

interface AuthState {
  currentUser: AppUser | null;
  authError: string | null;
  isLoading: boolean;
  isInitialized: boolean;
  setCurrentUser: (user: AppUser | null) => void;
  setAuthError: (value: string | null) => void;
  setLoading: (value: boolean) => void;
  setInitialized: (value: boolean) => void;
  reset: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  currentUser: null,
  authError: null,
  isLoading: true,
  isInitialized: false,
  setCurrentUser: (currentUser) => {
    if (currentUser) {
      persistSession(currentUser);
    } else {
      clearPersistedSession();
    }

    set({ currentUser });
  },
  setAuthError: (authError) => set({ authError }),
  setLoading: (isLoading) => set({ isLoading }),
  setInitialized: (isInitialized) => set({ isInitialized }),
  reset: () => {
    clearPersistedSession();

    set({
      currentUser: null,
      authError: null,
      isLoading: false,
      isInitialized: true,
    });
  },
}));
