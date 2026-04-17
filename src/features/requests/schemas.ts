import { z } from "zod";

export const pickupRequestSchema = z.object({
  location: z.string().min(3, "Enter a valid pickup location."),
  wasteType: z.enum([
    "Waste Paper",
    "Cardboard",
    "Books & Archives",
    "Shredded Documents",
    "Mixed Recyclables",
  ]),
  estimatedWeight: z.coerce
    .number()
    .positive("Estimated weight must be greater than zero."),
  notes: z.string().min(6, "Add a short collection note."),
});

export const assignCollectorSchema = z.object({
  collectorId: z.string().min(1, "Select a collector."),
});

export const updatePickupStatusSchema = z.object({
  status: z.enum([
    "Assigned",
    "En Route",
    "Collected",
    "Completed",
    "Cancelled",
  ]),
  actualWeight: z.coerce.number().optional().nullable(),
  notes: z.string().min(3, "Add a short update note."),
});

export type PickupRequestSchemaInput = z.input<typeof pickupRequestSchema>;
export type PickupRequestSchema = z.output<typeof pickupRequestSchema>;
export type AssignCollectorSchema = z.infer<typeof assignCollectorSchema>;
export type UpdatePickupStatusSchemaInput = z.input<
  typeof updatePickupStatusSchema
>;
export type UpdatePickupStatusSchema = z.output<typeof updatePickupStatusSchema>;
