import type { AppUser, UserRole } from "@/types";

export const SESSION_STORAGE_KEY = "synergy:session:userId";
export const SESSION_ROLE_KEY = "synergy:session:role";

const SESSION_COOKIE = "synergy_auth";
const ROLE_COOKIE = "synergy_role";

function setCookie(name: string, value: string, maxAgeSeconds = 60 * 60 * 24 * 14) {
  if (typeof document === "undefined") {
    return;
  }

  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAgeSeconds}; SameSite=Lax`;
}

function clearCookie(name: string) {
  if (typeof document === "undefined") {
    return;
  }

  document.cookie = `${name}=; path=/; max-age=0; SameSite=Lax`;
}

export function persistSession(user: AppUser) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(SESSION_STORAGE_KEY, user.userId);
    window.localStorage.setItem(SESSION_ROLE_KEY, user.role);
  }

  setCookie(SESSION_COOKIE, "1");
  setCookie(ROLE_COOKIE, user.role);
}

export function clearPersistedSession() {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
    window.localStorage.removeItem(SESSION_ROLE_KEY);
  }

  clearCookie(SESSION_COOKIE);
  clearCookie(ROLE_COOKIE);
}

export function getStoredSessionUserId() {
  if (typeof window === "undefined") {
    return null;
  }

  return window.localStorage.getItem(SESSION_STORAGE_KEY);
}

export function getStoredRole(): UserRole | null {
  if (typeof window === "undefined") {
    return null;
  }

  const role = window.localStorage.getItem(SESSION_ROLE_KEY);

  if (role === "admin" || role === "collector" || role === "client") {
    return role;
  }

  return null;
}
