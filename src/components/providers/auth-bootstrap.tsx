"use client";

import { useEffect } from "react";

import { subscribeToAuthSession } from "@/services/auth-service";
import { useAuthStore } from "@/store/auth-store";

export function AuthBootstrap() {
  const {
    setAuthError,
    setCurrentUser,
    setInitialized,
    setLoading,
  } = useAuthStore();

  useEffect(() => {
    let mounted = true;

    const unsubscribe = subscribeToAuthSession({
      onError: (message) => {
        if (!mounted) {
          return;
        }

        setAuthError(message);
      },
      onLoadingChange: (isLoading) => {
        if (!mounted) {
          return;
        }

        setLoading(isLoading);
      },
      onUserResolved: (user) => {
        if (!mounted) {
          return;
        }

        setCurrentUser(user);
        setInitialized(true);
      },
    });

    return () => {
      mounted = false;
      unsubscribe();
    };
  }, [setAuthError, setCurrentUser, setInitialized, setLoading]);

  return null;
}
