"use client";

import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import {
  clearPersistedSession,
  getStoredSessionUserId,
  persistSession,
} from "@/lib/auth/session";
import {
  getMockSessionUser,
  readMockDb,
  subscribeToMockDbChanges,
  updateMockDb,
} from "@/lib/db/mock-db";
import { requireFirebaseAuth, getFirebaseAuthClient } from "@/lib/firebase/auth";
import { FIRESTORE_COLLECTIONS } from "@/lib/firebase/collections";
import { useMockData } from "@/lib/firebase/config";
import { writeCollectionDocument } from "@/lib/firebase/query";
import type { AppUser, LoginInput, SignupInput } from "@/types";
import { getErrorMessage, toUserFacingError } from "@/utils/errors";

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

async function resolveUserProfile(userId: string) {
  const { getUserById } = await import("@/services/user-service");
  const profile = await getUserById(userId);

  if (!profile) {
    clearPersistedSession();
    throw new Error("Unable to load your Synergy user profile.");
  }

  persistSession(profile);
  return profile;
}

export async function loadCurrentUser() {
  try {
    if (useMockData) {
      return getMockSessionUser();
    }

    const auth = getFirebaseAuthClient();
    if (!auth?.currentUser) {
      return null;
    }

    return await resolveUserProfile(auth.currentUser.uid);
  } catch (error) {
    throw toUserFacingError(error, "Unable to restore your Synergy session.");
  }
}

interface AuthSessionObserver {
  onError?: (message: string | null) => void;
  onLoadingChange?: (value: boolean) => void;
  onUserResolved: (user: AppUser | null) => void;
}

export function subscribeToAuthSession(observer: AuthSessionObserver) {
  async function emitMockSession() {
    observer.onLoadingChange?.(true);

    try {
      observer.onUserResolved(await getMockSessionUser());
      observer.onError?.(null);
    } catch (error) {
      observer.onUserResolved(null);
      observer.onError?.(
        getErrorMessage(error, "Unable to load your mock Synergy session."),
      );
    } finally {
      observer.onLoadingChange?.(false);
    }
  }

  if (useMockData) {
    void emitMockSession();
    return subscribeToMockDbChanges(() => {
      void emitMockSession();
    });
  }

  const auth = getFirebaseAuthClient();

  if (!auth) {
    observer.onUserResolved(null);
    observer.onError?.("Firebase authentication is not configured.");
    observer.onLoadingChange?.(false);
    return () => undefined;
  }

  return onAuthStateChanged(
    auth,
    async (user) => {
      observer.onLoadingChange?.(true);

      try {
        if (!user) {
          clearPersistedSession();
          observer.onUserResolved(null);
          observer.onError?.(null);
          return;
        }

        observer.onUserResolved(await resolveUserProfile(user.uid));
        observer.onError?.(null);
      } catch (error) {
        observer.onUserResolved(null);
        observer.onError?.(
          getErrorMessage(error, "Unable to restore your Synergy session."),
        );
      } finally {
        observer.onLoadingChange?.(false);
      }
    },
    (error) => {
      observer.onUserResolved(null);
      observer.onError?.(
        getErrorMessage(error, "Unable to observe your Synergy session."),
      );
      observer.onLoadingChange?.(false);
    },
  );
}

export async function signInUser(values: LoginInput) {
  try {
    if (useMockData) {
      const database = readMockDb();
      const email = normalizeEmail(values.email);
      const account = database.authAccounts.find(
        (item) => normalizeEmail(item.email) === email,
      );

      if (!account || account.password !== values.password) {
        throw new Error("Invalid email or password.");
      }

      const user =
        database.users.find((item) => item.userId === account.userId) ?? null;

      if (!user) {
        throw new Error("Unable to find your Synergy profile.");
      }

      persistSession(user);
      return user;
    }

    const auth = requireFirebaseAuth();
    const credential = await signInWithEmailAndPassword(
      auth,
      values.email,
      values.password,
    );

    return await resolveUserProfile(credential.user.uid);
  } catch (error) {
    throw toUserFacingError(error, "Unable to sign in right now.");
  }
}

export async function signUpUser(values: SignupInput) {
  try {
    if (useMockData) {
      const email = normalizeEmail(values.email);
      const existing = readMockDb().authAccounts.find(
        (account) => normalizeEmail(account.email) === email,
      );

      if (existing) {
        throw new Error("An account with that email already exists.");
      }

      const userId = `client-${Math.random().toString(36).slice(2, 8)}`;
      const user: AppUser = {
        userId,
        fullName: values.fullName,
        email,
        phone: values.phone,
        role: "client",
        accountType: values.accountType,
        organizationName: values.organizationName,
        location: values.location,
        createdAt: new Date().toISOString(),
      };

      updateMockDb((database) => ({
        ...database,
        users: [...database.users, user],
        authAccounts: [
          ...database.authAccounts,
          { userId, email, password: values.password },
        ],
        notifications: [
          {
            notificationId: `note-${Date.now()}`,
            userId,
            title: "Welcome to Synergy",
            message:
              "Your account is ready. You can now request pickups and track progress from your dashboard.",
            isRead: false,
            createdAt: new Date().toISOString(),
          },
          ...database.notifications,
        ],
      }));

      persistSession(user);
      return user;
    }

    const auth = requireFirebaseAuth();
    const credential = await createUserWithEmailAndPassword(
      auth,
      values.email,
      values.password,
    );

    const user: AppUser = {
      userId: credential.user.uid,
      fullName: values.fullName,
      email: normalizeEmail(values.email),
      phone: values.phone,
      role: "client",
      accountType: values.accountType,
      organizationName: values.organizationName,
      location: values.location,
      createdAt: new Date().toISOString(),
    };

    await writeCollectionDocument(
      FIRESTORE_COLLECTIONS.users,
      user.userId,
      user,
    );
    persistSession(user);
    return user;
  } catch (error) {
    throw toUserFacingError(error, "Unable to create your account right now.");
  }
}

export async function sendResetPasswordEmail(email: string) {
  try {
    if (useMockData) {
      const existing = readMockDb().authAccounts.find(
        (account) => normalizeEmail(account.email) === normalizeEmail(email),
      );

      if (!existing) {
        throw new Error("No Synergy account was found with that email.");
      }

      return;
    }

    const auth = requireFirebaseAuth();
    await sendPasswordResetEmail(auth, email);
  } catch (error) {
    throw toUserFacingError(
      error,
      "Unable to send reset instructions right now.",
    );
  }
}

export async function signOutUser() {
  try {
    clearPersistedSession();

    if (!useMockData) {
      const auth = getFirebaseAuthClient();

      if (auth) {
        await signOut(auth);
      }
    }
  } catch (error) {
    throw toUserFacingError(error, "Unable to sign out right now.");
  }
}

export function hasStoredSession() {
  return Boolean(getStoredSessionUserId());
}
