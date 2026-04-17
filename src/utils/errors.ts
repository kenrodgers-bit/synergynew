import { FirebaseError } from "firebase/app";

const FIREBASE_ERROR_MESSAGES: Record<string, string> = {
  "auth/email-already-in-use": "An account with that email already exists.",
  "auth/invalid-credential": "Invalid email or password.",
  "auth/invalid-email": "Enter a valid email address.",
  "auth/network-request-failed":
    "We could not reach Firebase. Check your connection and try again.",
  "auth/too-many-requests":
    "Too many attempts were made. Please wait a moment and try again.",
  "auth/user-disabled": "This Synergy account has been disabled.",
  "auth/user-not-found": "No Synergy account was found with that email.",
  "auth/wrong-password": "Invalid email or password.",
  "permission-denied":
    "You do not have permission to access this Synergy data.",
  unavailable:
    "Synergy could not reach Firebase right now. Please try again shortly.",
  "failed-precondition":
    "Firebase still needs additional setup before this action can run.",
  "not-found": "The requested Synergy record could not be found.",
};

export function toUserFacingError(
  error: unknown,
  fallbackMessage = "Something went wrong.",
) {
  if (error instanceof FirebaseError) {
    return new Error(FIREBASE_ERROR_MESSAGES[error.code] ?? fallbackMessage);
  }

  if (error instanceof Error) {
    return new Error(error.message || fallbackMessage);
  }

  return new Error(fallbackMessage);
}

export function getErrorMessage(
  error: unknown,
  fallbackMessage = "Something went wrong.",
) {
  return toUserFacingError(error, fallbackMessage).message;
}
