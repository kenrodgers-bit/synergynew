"use client";

import { useCallback } from "react";

import { useAsyncResource } from "@/hooks/use-async-resource";
import { listPickupRequests } from "@/services/pickup-service";
import type { PickupRequest, UserRole } from "@/types";

const EMPTY_REQUESTS: PickupRequest[] = [];

export function usePickupRequests(role?: UserRole, userId?: string) {
  const loader = useCallback(() => listPickupRequests(role, userId), [role, userId]);

  return useAsyncResource(loader, {
    enabled: role === "admin" || Boolean(userId),
    fallbackErrorMessage: "Unable to load pickup requests.",
    initialData: EMPTY_REQUESTS,
  });
}
