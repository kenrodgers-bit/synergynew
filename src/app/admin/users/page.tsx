"use client";

import { useState } from "react";

import { AppShell } from "@/components/layouts/app-shell";
import { RoleGuard } from "@/components/guards/role-guard";
import { DataTable } from "@/components/shared/data-table";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { SearchBar } from "@/components/shared/search-bar";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useUsers } from "@/hooks/use-users";
import { formatDateOnly } from "@/utils/formatters";

export default function AdminUsersPage() {
  const { currentUser } = useAuth();
  const { data: users, error, isLoading, refresh } = useUsers(
    currentUser?.role === "admin",
  );
  const [query, setQuery] = useState("");

  const filtered = users.filter((user) => {
    const normalized = query.trim().toLowerCase();
    return (
      !normalized ||
      user.fullName.toLowerCase().includes(normalized) ||
      user.email.toLowerCase().includes(normalized) ||
      user.role.toLowerCase().includes(normalized) ||
      user.organizationName.toLowerCase().includes(normalized)
    );
  });

  return (
    <RoleGuard allowedRoles={["admin"]}>
      <AppShell
        role="admin"
        title="Users management"
        description="Review clients, collectors, and admin accounts in one searchable operational directory."
      >
        <div className="space-y-5">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search users by name, email, role, or organization"
          />
          {currentUser?.role !== "admin" || isLoading ? (
            <LoadingSpinner label="Loading users" />
          ) : error ? (
            <ErrorState
              title="Users unavailable"
              description={error}
              action={
                <Button variant="secondary" onClick={() => void refresh()}>
                  Try again
                </Button>
              }
            />
          ) : (
            <DataTable
              rows={filtered}
              emptyTitle="No users found"
              emptyDescription="Try a different search term to find a user."
              mobileCard={(user) => (
                <div className="surface-panel p-5">
                  <p className="text-base font-semibold text-slate-900">{user.fullName}</p>
                  <p className="mt-1 text-sm text-slate-500">{user.email}</p>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
                    <span className="rounded-full bg-brand-soft px-3 py-1 text-brand-dark">
                      {user.role}
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1">
                      {user.organizationName}
                    </span>
                  </div>
                </div>
              )}
              columns={[
                {
                  key: "name",
                  header: "Name",
                  cell: (user) => (
                    <div>
                      <p className="font-semibold text-slate-900">{user.fullName}</p>
                      <p className="text-xs text-slate-500">{user.email}</p>
                    </div>
                  ),
                },
                {
                  key: "role",
                  header: "Role",
                  cell: (user) => user.role,
                },
                {
                  key: "organization",
                  header: "Organization",
                  cell: (user) => user.organizationName,
                },
                {
                  key: "location",
                  header: "Location",
                  cell: (user) => user.location,
                },
                {
                  key: "created",
                  header: "Created",
                  cell: (user) => formatDateOnly(user.createdAt),
                },
              ]}
            />
          )}
        </div>
      </AppShell>
    </RoleGuard>
  );
}
