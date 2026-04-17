import type { UserRole } from "@/types";

export const ROLE_HOME_PATHS: Record<UserRole, string> = {
  admin: "/admin",
  collector: "/collector",
  client: "/client",
};

export const PUBLIC_PATHS = [
  "/",
  "/login",
  "/signup",
  "/forgot-password",
  "/documents",
  "/offline",
  "/onboarding",
];

export function getRequiredRoleForPath(pathname: string): UserRole | null {
  if (pathname.startsWith("/admin")) {
    return "admin";
  }

  if (pathname.startsWith("/collector")) {
    return "collector";
  }

  if (pathname.startsWith("/client")) {
    return "client";
  }

  return null;
}

export function isPublicPath(pathname: string) {
  return PUBLIC_PATHS.some((path) =>
    path === "/" ? pathname === path : pathname.startsWith(path),
  );
}

export function getHomePathForRole(role?: UserRole | null) {
  return role ? ROLE_HOME_PATHS[role] : "/login";
}

export function canAccessPath(role: UserRole | null, pathname: string) {
  const requiredRole = getRequiredRoleForPath(pathname);

  if (!requiredRole) {
    return true;
  }

  return role === requiredRole;
}
