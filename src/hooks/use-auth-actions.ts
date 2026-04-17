"use client";

import { useCallback } from "react";

import {
  sendResetPasswordEmail,
  signInUser,
  signOutUser,
  signUpUser,
} from "@/services/auth-service";
import { useAuthStore } from "@/store/auth-store";
import type { LoginInput, SignupInput } from "@/types";

export function useAuthActions() {
  const { reset, setAuthError, setCurrentUser } = useAuthStore();

  const login = useCallback(
    async (values: LoginInput) => {
      const user = await signInUser(values);
      setAuthError(null);
      setCurrentUser(user);
      return user;
    },
    [setAuthError, setCurrentUser],
  );

  const signup = useCallback(
    async (values: SignupInput) => {
      const user = await signUpUser(values);
      setAuthError(null);
      setCurrentUser(user);
      return user;
    },
    [setAuthError, setCurrentUser],
  );

  const logout = useCallback(async () => {
    await signOutUser();
    reset();
  }, [reset]);

  const sendPasswordReset = useCallback(async (email: string) => {
    await sendResetPasswordEmail(email);
  }, []);

  return {
    login,
    logout,
    sendPasswordReset,
    signup,
  };
}
