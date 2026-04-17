"use client";

import { where } from "firebase/firestore";

import { generateId, readMockDb, updateMockDb } from "@/lib/db/mock-db";
import { FIRESTORE_COLLECTIONS } from "@/lib/firebase/collections";
import { useMockData } from "@/lib/firebase/config";
import {
  listCollectionDocuments,
  patchCollectionDocument,
  writeCollectionDocument,
} from "@/lib/firebase/query";
import type { NotificationItem } from "@/types";
import { toUserFacingError } from "@/utils/errors";

function sortNotifications(items: NotificationItem[]) {
  return [...items].sort(
    (left, right) =>
      new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime(),
  );
}

export async function listNotifications(userId: string) {
  try {
    if (useMockData) {
      return sortNotifications(
        readMockDb().notifications.filter((item) => item.userId === userId),
      );
    }

    return sortNotifications(
      await listCollectionDocuments<NotificationItem>(
        FIRESTORE_COLLECTIONS.notifications,
        [where("userId", "==", userId)],
      ),
    );
  } catch (error) {
    throw toUserFacingError(error, "Unable to load Synergy notifications.");
  }
}

export async function createNotification(
  userId: string,
  title: string,
  message: string,
) {
  try {
    const payload: NotificationItem = {
      notificationId: generateId("note"),
      userId,
      title,
      message,
      isRead: false,
      createdAt: new Date().toISOString(),
    };

    if (useMockData) {
      updateMockDb((database) => ({
        ...database,
        notifications: [payload, ...database.notifications],
      }));

      return payload;
    }

    await writeCollectionDocument(
      FIRESTORE_COLLECTIONS.notifications,
      payload.notificationId,
      payload,
    );
    return payload;
  } catch (error) {
    throw toUserFacingError(error, "Unable to create this notification.");
  }
}

export async function markNotificationRead(notificationId: string) {
  try {
    if (useMockData) {
      updateMockDb((database) => ({
        ...database,
        notifications: database.notifications.map((item) =>
          item.notificationId === notificationId
            ? { ...item, isRead: true }
            : item,
        ),
      }));

      return;
    }

    await patchCollectionDocument(FIRESTORE_COLLECTIONS.notifications, notificationId, {
      isRead: true,
    });
  } catch (error) {
    throw toUserFacingError(error, "Unable to update this notification.");
  }
}
