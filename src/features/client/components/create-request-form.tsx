"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { WASTE_TYPE_OPTIONS } from "@/constants/app";
import { createPickupRequest } from "@/services/pickup-service";
import type { AppUser } from "@/types";
import { getErrorMessage } from "@/utils/errors";
import type {
  PickupRequestSchema,
  PickupRequestSchemaInput,
} from "@/features/requests/schemas";
import { pickupRequestSchema } from "@/features/requests/schemas";

export function CreateRequestForm({ user }: { user: AppUser }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const form = useForm<
    PickupRequestSchemaInput,
    unknown,
    PickupRequestSchema
  >({
    resolver: zodResolver(pickupRequestSchema),
    defaultValues: {
      location: user.location,
      wasteType: "Waste Paper",
      estimatedWeight: 50,
      notes: "",
    },
  });

  async function onSubmit(values: PickupRequestSchema) {
    setError(null);

    try {
      const request = await createPickupRequest(user, values);
      router.replace(`/client/requests/${request.requestId}`);
    } catch (submitError) {
      setError(
        getErrorMessage(submitError, "Unable to create your pickup request."),
      );
    }
  }

  return (
    <form className="surface-panel space-y-5 p-6" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="space-y-1">
        <h3 className="text-xl font-semibold text-slate-900">Create pickup request</h3>
        <p className="page-copy">
          Submit structured collection details so the Synergy team can assign the right route quickly.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium text-slate-700">Pickup location</label>
          <Input {...form.register("location")} />
          {form.formState.errors.location ? (
            <p className="text-sm text-rose-600">{form.formState.errors.location.message}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Waste type</label>
          <Select {...form.register("wasteType")}>
            {WASTE_TYPE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">
            Estimated weight (kg)
          </label>
          <Input type="number" min="1" {...form.register("estimatedWeight")} />
          {form.formState.errors.estimatedWeight ? (
            <p className="text-sm text-rose-600">
              {form.formState.errors.estimatedWeight.message}
            </p>
          ) : null}
        </div>
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium text-slate-700">Collection notes</label>
          <Textarea
            placeholder="Describe the waste source, access notes, or timing considerations."
            {...form.register("notes")}
          />
          {form.formState.errors.notes ? (
            <p className="text-sm text-rose-600">{form.formState.errors.notes.message}</p>
          ) : null}
        </div>
      </div>
      {error ? <p className="text-sm text-rose-600">{error}</p> : null}
      <Button type="submit" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? "Submitting..." : "Submit request"}
      </Button>
    </form>
  );
}
