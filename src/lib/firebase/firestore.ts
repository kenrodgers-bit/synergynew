import { getFirestore, type Firestore } from "firebase/firestore";

import { getFirebaseApp } from "@/lib/firebase/config";

let firestoreInstance: Firestore | null | undefined;

export function getFirestoreClient() {
  if (firestoreInstance !== undefined) {
    return firestoreInstance;
  }

  const app = getFirebaseApp();
  firestoreInstance = app ? getFirestore(app) : null;
  return firestoreInstance;
}

export function requireFirestore() {
  const db = getFirestoreClient();

  if (!db) {
    throw new Error("Firestore is not configured.");
  }

  return db;
}
