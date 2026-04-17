"use client";

import { BellRing } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { useNotifications } from "@/hooks/use-notifications";
import { formatDateTime } from "@/utils/formatters";

export function NotificationsList({ userId }: { userId: string }) {
  const { data: items, error, isLoading, markAsRead, refresh } =
    useNotifications(userId);

  if (isLoading) {
    return <LoadingSpinner label="Loading notifications" />;
  }

  if (error) {
    return (
      <ErrorState
        title="Notifications unavailable"
        description={error}
        action={
          <Button variant="secondary" onClick={() => void refresh()}>
            Try again
          </Button>
        }
      />
    );
  }

  if (!items.length) {
    return (
      <EmptyState
        title="No notifications yet"
        description="Synergy will notify you here when a request is assigned, updated, or completed."
      />
    );
  }

  return (
    <div className="grid gap-4">
      {items.map((item) => (
        <button
          key={item.notificationId}
          type="button"
          onClick={() => void markAsRead(item.notificationId)}
          className={`surface-panel flex items-start gap-4 p-5 text-left ${
            item.isRead ? "opacity-75" : ""
          }`}
        >
          <div className="rounded-2xl bg-brand-soft p-3 text-brand-dark">
            <BellRing className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-base font-semibold text-slate-900">{item.title}</p>
              {!item.isRead ? (
                <span className="rounded-full bg-brand px-2.5 py-1 text-[11px] font-semibold text-white">
                  New
                </span>
              ) : null}
            </div>
            <p className="page-copy">{item.message}</p>
            <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
              {formatDateTime(item.createdAt)}
            </p>
          </div>
        </button>
      ))}
    </div>
  );
}
