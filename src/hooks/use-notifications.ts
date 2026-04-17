"use client";

import { startTransition, useCallback } from "react";

import { useAsyncResource } from "@/hooks/use-async-resource";
import {
  listNotifications,
  markNotificationRead,
} from "@/services/notification-service";
import type { NotificationItem } from "@/types";

const EMPTY_NOTIFICATIONS: NotificationItem[] = [];

export function useNotifications(userId?: string) {
  const loader = useCallback(() => {
    if (!userId) {
      return Promise.resolve<NotificationItem[]>(EMPTY_NOTIFICATIONS);
    }

    return listNotifications(userId);
  }, [userId]);

  const state = useAsyncResource(loader, {
    enabled: Boolean(userId),
    fallbackErrorMessage: "Unable to load Synergy notifications.",
    initialData: EMPTY_NOTIFICATIONS,
  });
  const { setData } = state;

  const markAsRead = useCallback(
    async (notificationId: string) => {
      await markNotificationRead(notificationId);
      startTransition(() => {
        setData((current) =>
          current.map((item) =>
            item.notificationId === notificationId
              ? { ...item, isRead: true }
              : item,
          ),
        );
      });
    },
    [setData],
  );

  return {
    ...state,
    markAsRead,
  };
}
