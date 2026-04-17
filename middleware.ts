import { NextResponse, type NextRequest } from "next/server";

import {
  canAccessPath,
  getHomePathForRole,
  isPublicPath,
} from "@/lib/auth/route-access";
import type { UserRole } from "@/types";

function readRole(request: NextRequest): UserRole | null {
  const role = request.cookies.get("synergy_role")?.value;

  if (role === "admin" || role === "collector" || role === "client") {
    return role;
  }

  return null;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    /\.[a-zA-Z0-9]+$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  const isAuthenticated = request.cookies.get("synergy_auth")?.value === "1";
  const role = readRole(request);

  if (isPublicPath(pathname)) {
    if (
      isAuthenticated &&
      role &&
      ["/login", "/signup", "/forgot-password"].some((path) =>
        pathname.startsWith(path),
      )
    ) {
      return NextResponse.redirect(
        new URL(getHomePathForRole(role), request.url),
      );
    }

    return NextResponse.next();
  }

  if (!isAuthenticated || !role) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (!canAccessPath(role, pathname)) {
    return NextResponse.redirect(new URL(getHomePathForRole(role), request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
