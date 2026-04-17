import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  updateDoc,
  type DocumentData,
  type QueryConstraint,
} from "firebase/firestore";

import { requireFirestore } from "@/lib/firebase/firestore";

export async function listCollectionDocuments<T>(
  collectionName: string,
  constraints: QueryConstraint[] = [],
) {
  const firestore = requireFirestore();
  const collectionRef = collection(firestore, collectionName);
  const collectionQuery =
    constraints.length > 0 ? query(collectionRef, ...constraints) : collectionRef;
  const snapshot = await getDocs(collectionQuery);

  return snapshot.docs.map((item) => item.data() as T);
}

export async function getCollectionDocument<T>(
  collectionName: string,
  documentId: string,
) {
  const firestore = requireFirestore();
  const snapshot = await getDoc(doc(firestore, collectionName, documentId));

  return snapshot.exists() ? (snapshot.data() as T) : null;
}

export async function writeCollectionDocument<T extends DocumentData>(
  collectionName: string,
  documentId: string,
  payload: T,
) {
  const firestore = requireFirestore();
  await setDoc(doc(firestore, collectionName, documentId), payload);
}

export async function patchCollectionDocument<T extends DocumentData>(
  collectionName: string,
  documentId: string,
  payload: T,
) {
  const firestore = requireFirestore();
  await updateDoc(doc(firestore, collectionName, documentId), payload);
}
