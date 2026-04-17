"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { useEffect } from "react";

import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { getHomePathForRole } from "@/lib/auth/route-access";
import type { UserRole } from "@/types";
import { useAuth } from "@/hooks/use-auth";

export function RoleGuard({
  allowedRoles,
  children,
}: {
  allowedRoles: UserRole[];
  children: ReactNode;
}) {
  const router = useRouter();
  const { currentUser, isInitialized, isLoading } = useAuth();

  useEffect(() => {
    if (!isInitialized || isLoading) {
      return;
    }

    if (!currentUser) {
      router.replace("/login");
      return;
    }

    if (!allowedRoles.includes(currentUser.role)) {
      router.replace(getHomePathForRole(currentUser.role));
    }
  }, [allowedRoles, currentUser, isInitialized, isLoading, router]);

  if (!isInitialized || isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <LoadingSpinner label="Preparing your Synergy workspace" />
      </div>
    );
  }

  if (!currentUser || !allowedRoles.includes(currentUser.role)) {
    return null;
  }

  return <>{children}</>;
}
