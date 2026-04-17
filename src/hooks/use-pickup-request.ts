"use client";

import { useCallback } from "react";

import { useAsyncResource } from "@/hooks/use-async-resource";
import { getPickupRequestById } from "@/services/pickup-service";
import type { PickupRequest } from "@/types";

export function usePickupRequest(requestId?: string) {
  const loader = useCallback(() => {
    if (!requestId) {
      return Promise.resolve<PickupRequest | null>(null);
    }

    return getPickupRequestById(requestId);
  }, [requestId]);

  return useAsyncResource(loader, {
    enabled: Boolean(requestId),
    fallbackErrorMessage: "Unable to load this pickup request.",
    initialData: null as PickupRequest | null,
  });
}
