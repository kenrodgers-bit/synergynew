"use client";

import { useCallback } from "react";

import { useAsyncResource } from "@/hooks/use-async-resource";
import { getAnalyticsSummary } from "@/services/analytics-service";
import type { AnalyticsSummary } from "@/types";

export function useAnalyticsSummary(enabled = true) {
  const loader = useCallback(() => getAnalyticsSummary(), []);

  return useAsyncResource(loader, {
    enabled,
    fallbackErrorMessage: "Unable to load Synergy analytics.",
    initialData: null as AnalyticsSummary | null,
  });
}
