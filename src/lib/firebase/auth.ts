import {
  browserLocalPersistence,
  getAuth,
  setPersistence,
  type Auth,
} from "firebase/auth";

import { getFirebaseApp } from "@/lib/firebase/config";

let authInstance: Auth | null | undefined;

export function getFirebaseAuthClient() {
  if (authInstance !== undefined) {
    return authInstance;
  }

  const app = getFirebaseApp();
  authInstance = app ? getAuth(app) : null;

  if (authInstance) {
    void setPersistence(authInstance, browserLocalPersistence).catch(
      () => undefined,
    );
  }

  return authInstance;
}

export function requireFirebaseAuth() {
  const auth = getFirebaseAuthClient();

  if (!auth) {
    throw new Error("Firebase authentication is not configured.");
  }

  return auth;
}
