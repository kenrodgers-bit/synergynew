"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { useCollectors } from "@/hooks/use-users";
import { assignCollectorToRequest } from "@/services/pickup-service";
import type { PickupRequest } from "@/types";
import { getErrorMessage } from "@/utils/errors";
import type { AssignCollectorSchema } from "@/features/requests/schemas";
import { assignCollectorSchema } from "@/features/requests/schemas";

export function AssignCollectorForm({ request }: { request: PickupRequest }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const {
    data: collectors,
    error: collectorsError,
    isLoading: isLoadingCollectors,
    refresh,
  } = useCollectors();
  const form = useForm<AssignCollectorSchema>({
    resolver: zodResolver(assignCollectorSchema),
    defaultValues: {
      collectorId: request.assignedCollectorId ?? "",
    },
  });

  async function onSubmit(values: AssignCollectorSchema) {
    setError(null);

    try {
      const collector = collectors.find((item) => item.userId === values.collectorId);
      if (!collector) {
        throw new Error("Select a collector before assigning.");
      }

      await assignCollectorToRequest({
        requestId: request.requestId,
        collectorId: collector.userId,
        collectorName: collector.fullName,
      });
      router.replace("/admin/requests");
    } catch (submitError) {
      setError(getErrorMessage(submitError, "Unable to assign this request."));
    }
  }

  if (isLoadingCollectors) {
    return <LoadingSpinner label="Loading available collectors" />;
  }

  if (collectorsError) {
    return (
      <ErrorState
        title="Collectors unavailable"
        description={collectorsError}
        action={
          <Button variant="secondary" onClick={() => void refresh()}>
            Try again
          </Button>
        }
      />
    );
  }

  return (
    <form className="surface-panel space-y-5 p-6" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="space-y-1">
        <h3 className="text-xl font-semibold text-slate-900">Assign collector</h3>
        <p className="page-copy">
          Match this pickup with an available field collector and notify both the collector and client immediately.
        </p>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700">Available collectors</label>
        <Select {...form.register("collectorId")}>
          <option value="">Choose a collector</option>
          {collectors.map((collector) => (
            <option key={collector.userId} value={collector.userId}>
              {collector.fullName} · {collector.location}
            </option>
          ))}
        </Select>
        {form.formState.errors.collectorId ? (
          <p className="text-sm text-rose-600">
            {form.formState.errors.collectorId.message}
          </p>
        ) : null}
      </div>
      {error ? <p className="text-sm text-rose-600">{error}</p> : null}
      <Button type="submit" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? "Assigning..." : "Assign collector"}
      </Button>
    </form>
  );
}
