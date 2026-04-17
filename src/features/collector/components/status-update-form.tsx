"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { updatePickupStatus } from "@/services/pickup-service";
import type { AppUser, PickupRequest } from "@/types";
import { getErrorMessage } from "@/utils/errors";
import type {
  UpdatePickupStatusSchema,
  UpdatePickupStatusSchemaInput,
} from "@/features/requests/schemas";
import { updatePickupStatusSchema } from "@/features/requests/schemas";

export function StatusUpdateForm({
  user,
  request,
}: {
  user: AppUser;
  request: PickupRequest;
}) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const defaultStatus =
    request.status === "Pending"
      ? "Assigned"
      : request.status === "Completed"
        ? "Completed"
        : request.status;
  const form = useForm<
    UpdatePickupStatusSchemaInput,
    unknown,
    UpdatePickupStatusSchema
  >({
    resolver: zodResolver(updatePickupStatusSchema),
    defaultValues: {
      status: defaultStatus,
      actualWeight: request.actualWeight ?? undefined,
      notes: request.notes,
    },
  });

  async function onSubmit(values: UpdatePickupStatusSchema) {
    setError(null);

    try {
      await updatePickupStatus(user, {
        requestId: request.requestId,
        status: values.status,
        actualWeight: values.actualWeight,
        notes: values.notes,
      });
      router.replace(`/collector/pickups/${request.requestId}`);
    } catch (submitError) {
      setError(
        getErrorMessage(submitError, "Unable to update the pickup status."),
      );
    }
  }

  return (
    <form className="surface-panel space-y-5 p-6" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="space-y-1">
        <h3 className="text-xl font-semibold text-slate-900">Update pickup status</h3>
        <p className="page-copy">
          Record field progress, actual recovered weight, and any collection notes for the operations team.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Status</label>
          <Select {...form.register("status")}>
            {["Assigned", "En Route", "Collected", "Completed", "Cancelled"].map(
              (status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ),
            )}
          </Select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Actual weight (kg)</label>
          <Input type="number" min="0" step="0.1" {...form.register("actualWeight")} />
        </div>
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium text-slate-700">Field notes</label>
          <Textarea {...form.register("notes")} />
          {form.formState.errors.notes ? (
            <p className="text-sm text-rose-600">{form.formState.errors.notes.message}</p>
          ) : null}
        </div>
      </div>
      {error ? <p className="text-sm text-rose-600">{error}</p> : null}
      <Button type="submit" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? "Saving..." : "Save update"}
      </Button>
    </form>
  );
}
