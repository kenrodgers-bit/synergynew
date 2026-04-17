"use client";

import {
  startTransition,
  useCallback,
  useEffect,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";

import { getErrorMessage } from "@/utils/errors";

interface UseAsyncResourceOptions<T> {
  enabled?: boolean;
  fallbackErrorMessage?: string;
  initialData: T;
}

interface UseAsyncResourceResult<T> {
  data: T;
  error: string | null;
  isLoading: boolean;
  refresh: () => Promise<T | undefined>;
  setData: Dispatch<SetStateAction<T>>;
}

export function useAsyncResource<T>(
  loader: () => Promise<T>,
  {
    enabled = true,
    fallbackErrorMessage = "Unable to load data right now.",
    initialData,
  }: UseAsyncResourceOptions<T>,
): UseAsyncResourceResult<T> {
  const [data, setData] = useState<T>(initialData);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(enabled);

  const refresh = useCallback(async () => {
    if (!enabled) {
      setError(null);
      setIsLoading(false);
      return undefined;
    }

    setIsLoading(true);
    setError(null);

    try {
      const next = await loader();
      startTransition(() => {
        setData(next);
      });
      return next;
    } catch (loadError) {
      setError(getErrorMessage(loadError, fallbackErrorMessage));
      return undefined;
    } finally {
      setIsLoading(false);
    }
  }, [enabled, fallbackErrorMessage, loader]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return {
    data,
    error,
    isLoading,
    refresh,
    setData,
  };
}
