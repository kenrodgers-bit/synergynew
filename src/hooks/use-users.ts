"use client";

import { useCallback } from "react";

import { useAsyncResource } from "@/hooks/use-async-resource";
import { getAllUsers, getCollectors } from "@/services/user-service";
import type { AppUser } from "@/types";

const EMPTY_USERS: AppUser[] = [];

export function useUsers(enabled = true) {
  const loader = useCallback(() => getAllUsers(), []);

  return useAsyncResource(loader, {
    enabled,
    fallbackErrorMessage: "Unable to load Synergy users.",
    initialData: EMPTY_USERS,
  });
}

export function useCollectors(enabled = true) {
  const loader = useCallback(() => getCollectors(), []);

  return useAsyncResource(loader, {
    enabled,
    fallbackErrorMessage: "Unable to load Synergy collectors.",
    initialData: EMPTY_USERS,
  });
}
