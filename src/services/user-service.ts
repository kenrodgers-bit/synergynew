"use client";

import { where } from "firebase/firestore";

import { readMockDb, updateMockDb } from "@/lib/db/mock-db";
import { FIRESTORE_COLLECTIONS } from "@/lib/firebase/collections";
import { useMockData } from "@/lib/firebase/config";
import {
  getCollectionDocument,
  listCollectionDocuments,
  patchCollectionDocument,
} from "@/lib/firebase/query";
import type { AppUser, UpdateProfileInput } from "@/types";
import { toUserFacingError } from "@/utils/errors";

function sortUsers(users: AppUser[]) {
  return [...users].sort(
    (left, right) =>
      new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime(),
  );
}

export async function getAllUsers() {
  try {
    if (useMockData) {
      return sortUsers(readMockDb().users);
    }

    return sortUsers(
      await listCollectionDocuments<AppUser>(FIRESTORE_COLLECTIONS.users),
    );
  } catch (error) {
    throw toUserFacingError(error, "Unable to load Synergy users.");
  }
}

export async function getUserById(userId: string) {
  try {
    if (useMockData) {
      return readMockDb().users.find((user) => user.userId === userId) ?? null;
    }

    return getCollectionDocument<AppUser>(FIRESTORE_COLLECTIONS.users, userId);
  } catch (error) {
    throw toUserFacingError(error, "Unable to load this Synergy user.");
  }
}

export async function getCollectors() {
  try {
    if (useMockData) {
      return sortUsers(readMockDb().users.filter((user) => user.role === "collector"));
    }

    return sortUsers(
      await listCollectionDocuments<AppUser>(FIRESTORE_COLLECTIONS.users, [
        where("role", "==", "collector"),
      ]),
    );
  } catch (error) {
    throw toUserFacingError(error, "Unable to load Synergy collectors.");
  }
}

export async function updateUserProfile(userId: string, input: UpdateProfileInput) {
  try {
    if (useMockData) {
      let nextUser: AppUser | null = null;

      updateMockDb((database) => ({
        ...database,
        users: database.users.map((user) => {
          if (user.userId !== userId) {
            return user;
          }

          nextUser = {
            ...user,
            fullName: input.fullName,
            phone: input.phone,
            location: input.location,
            organizationName: input.organizationName,
          };

          return nextUser;
        }),
      }));

      return nextUser;
    }

    await patchCollectionDocument(FIRESTORE_COLLECTIONS.users, userId, {
      fullName: input.fullName,
      phone: input.phone,
      location: input.location,
      organizationName: input.organizationName,
    });

    return getUserById(userId);
  } catch (error) {
    throw toUserFacingError(error, "Unable to update this Synergy profile.");
  }
}
