"use client";

import { where } from "firebase/firestore";

import { generateId, readMockDb, updateMockDb } from "@/lib/db/mock-db";
import { FIRESTORE_COLLECTIONS } from "@/lib/firebase/collections";
import { useMockData } from "@/lib/firebase/config";
import {
  getCollectionDocument,
  listCollectionDocuments,
  patchCollectionDocument,
  writeCollectionDocument,
} from "@/lib/firebase/query";
import type {
  AppUser,
  AssignCollectorInput,
  CollectionRecord,
  CreatePickupRequestInput,
  PickupRequest,
  UpdatePickupStatusInput,
  UserRole,
} from "@/types";
import { toUserFacingError } from "@/utils/errors";
import { createNotification } from "@/services/notification-service";

function sortRequests(requests: PickupRequest[]) {
  return [...requests].sort(
    (left, right) =>
      new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime(),
  );
}

async function notifySettled(tasks: Promise<unknown>[]) {
  await Promise.allSettled(tasks);
}

export async function getAllPickupRequests() {
  try {
    if (useMockData) {
      return sortRequests(readMockDb().pickupRequests);
    }

    return sortRequests(
      await listCollectionDocuments<PickupRequest>(
        FIRESTORE_COLLECTIONS.pickupRequests,
      ),
    );
  } catch (error) {
    throw toUserFacingError(error, "Unable to load Synergy pickup requests.");
  }
}

export async function listPickupRequests(role?: UserRole, userId?: string) {
  try {
    if (!role || !userId || role === "admin") {
      return getAllPickupRequests();
    }

    if (useMockData) {
      const requests = readMockDb().pickupRequests;
      const filtered =
        role === "client"
          ? requests.filter((request) => request.clientId === userId)
          : requests.filter((request) => request.assignedCollectorId === userId);

      return sortRequests(filtered);
    }

    const constraints =
      role === "client"
        ? [where("clientId", "==", userId)]
        : [where("assignedCollectorId", "==", userId)];

    return sortRequests(
      await listCollectionDocuments<PickupRequest>(
        FIRESTORE_COLLECTIONS.pickupRequests,
        constraints,
      ),
    );
  } catch (error) {
    throw toUserFacingError(error, "Unable to load pickup requests.");
  }
}

export async function getPickupRequestById(requestId: string) {
  try {
    if (useMockData) {
      return (
        readMockDb().pickupRequests.find((request) => request.requestId === requestId) ??
        null
      );
    }

    return getCollectionDocument<PickupRequest>(
      FIRESTORE_COLLECTIONS.pickupRequests,
      requestId,
    );
  } catch (error) {
    throw toUserFacingError(error, "Unable to load this pickup request.");
  }
}

export async function createPickupRequest(
  client: AppUser,
  input: CreatePickupRequestInput,
) {
  try {
    const timestamp = new Date().toISOString();
    const payload: PickupRequest = {
      requestId: generateId("req"),
      clientId: client.userId,
      clientName: client.fullName,
      accountType: client.accountType ?? "home",
      organizationName: client.organizationName,
      phone: client.phone,
      location: input.location,
      wasteType: input.wasteType,
      estimatedWeight: input.estimatedWeight,
      actualWeight: null,
      status: "Pending",
      assignedCollectorId: null,
      assignedCollectorName: null,
      notes: input.notes,
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    if (useMockData) {
      updateMockDb((database) => ({
        ...database,
        pickupRequests: [payload, ...database.pickupRequests],
      }));
    } else {
      await writeCollectionDocument(
        FIRESTORE_COLLECTIONS.pickupRequests,
        payload.requestId,
        payload,
      );
    }

    await notifySettled([
      createNotification(
        "admin-1",
        "New pickup request",
        `${client.organizationName} submitted a new ${payload.wasteType.toLowerCase()} request.`,
      ),
    ]);

    return payload;
  } catch (error) {
    throw toUserFacingError(error, "Unable to create this pickup request.");
  }
}

export async function assignCollectorToRequest(input: AssignCollectorInput) {
  try {
    const request = await getPickupRequestById(input.requestId);

    if (!request) {
      throw new Error("Pickup request not found.");
    }

    const nextRequest: PickupRequest = {
      ...request,
      status: "Assigned",
      assignedCollectorId: input.collectorId,
      assignedCollectorName: input.collectorName,
      updatedAt: new Date().toISOString(),
    };

    if (useMockData) {
      updateMockDb((database) => ({
        ...database,
        pickupRequests: database.pickupRequests.map((item) =>
          item.requestId === input.requestId ? nextRequest : item,
        ),
      }));
    } else {
      await patchCollectionDocument(FIRESTORE_COLLECTIONS.pickupRequests, input.requestId, {
        status: "Assigned",
        assignedCollectorId: input.collectorId,
        assignedCollectorName: input.collectorName,
        updatedAt: nextRequest.updatedAt,
      });
    }

    await notifySettled([
      createNotification(
        input.collectorId,
        "Pickup assigned",
        `You have been assigned ${request.organizationName} in ${request.location}.`,
      ),
      createNotification(
        request.clientId,
        "Collector assigned",
        `${input.collectorName} has been assigned to your Synergy pickup request.`,
      ),
    ]);

    return nextRequest;
  } catch (error) {
    throw toUserFacingError(error, "Unable to assign this pickup request.");
  }
}

export async function updatePickupStatus(
  collector: AppUser,
  input: UpdatePickupStatusInput,
) {
  try {
    const request = await getPickupRequestById(input.requestId);

    if (!request) {
      throw new Error("Pickup request not found.");
    }

    const nextRequest: PickupRequest = {
      ...request,
      status: input.status,
      actualWeight:
        input.actualWeight !== undefined ? input.actualWeight : request.actualWeight,
      notes: input.notes ?? request.notes,
      updatedAt: new Date().toISOString(),
    };

    const nextRecord: CollectionRecord | null =
      input.status === "Completed" && nextRequest.actualWeight
        ? {
            recordId: `rec-${nextRequest.requestId}`,
            requestId: nextRequest.requestId,
            clientId: nextRequest.clientId,
            collectorId: collector.userId,
            actualWeight: nextRequest.actualWeight,
            notes: nextRequest.notes,
            completedAt: nextRequest.updatedAt,
          }
        : null;

    if (useMockData) {
      updateMockDb((database) => {
        const existingRecord = database.collectionRecords.find(
          (record) => record.requestId === nextRequest.requestId,
        );

        return {
          ...database,
          pickupRequests: database.pickupRequests.map((item) =>
            item.requestId === input.requestId ? nextRequest : item,
          ),
          collectionRecords:
            nextRecord && !existingRecord
              ? [nextRecord, ...database.collectionRecords]
              : database.collectionRecords.map((record) =>
                  record.requestId === nextRequest.requestId && nextRecord
                    ? nextRecord
                    : record,
                ),
        };
      });
    } else {
      await patchCollectionDocument(FIRESTORE_COLLECTIONS.pickupRequests, input.requestId, {
        status: nextRequest.status,
        actualWeight: nextRequest.actualWeight,
        notes: nextRequest.notes,
        updatedAt: nextRequest.updatedAt,
      });

      if (nextRecord) {
        await writeCollectionDocument(
          FIRESTORE_COLLECTIONS.collectionRecords,
          nextRecord.recordId,
          nextRecord,
        );
      }
    }

    await notifySettled([
      createNotification(
        nextRequest.clientId,
        `Pickup ${nextRequest.status}`,
        `Your request at ${nextRequest.organizationName} is now marked ${nextRequest.status}.`,
      ),
      createNotification(
        "admin-1",
        `Status updated to ${nextRequest.status}`,
        `${collector.fullName} updated ${nextRequest.organizationName} to ${nextRequest.status}.`,
      ),
    ]);

    return nextRequest;
  } catch (error) {
    throw toUserFacingError(error, "Unable to update this pickup request.");
  }
}
