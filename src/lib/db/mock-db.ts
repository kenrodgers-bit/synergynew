import { subDays } from "date-fns";

import { SESSION_STORAGE_KEY } from "@/lib/auth/session";
import type {
  AppUser,
  CollectionRecord,
  MockDatabase,
  NotificationItem,
  PickupRequest,
} from "@/types";

const MOCK_DB_KEY = "synergy:mock-db";
export const MOCK_DB_UPDATED_EVENT = "synergy:mock-db-updated";

const now = new Date();

function isoDaysAgo(days: number, hour = 9) {
  const date = subDays(now, days);
  date.setHours(hour, 15, 0, 0);
  return date.toISOString();
}

const initialUsers: AppUser[] = [
  {
    userId: "admin-1",
    fullName: "Grace Wanjiru",
    email: "admin@synergy.ke",
    phone: "+254711000001",
    role: "admin",
    accountType: null,
    organizationName: "Synergy HQ",
    location: "Westlands, Nairobi",
    createdAt: isoDaysAgo(90, 8),
  },
  {
    userId: "collector-1",
    fullName: "David Kiptoo",
    email: "collector@synergy.ke",
    phone: "+254711000002",
    role: "collector",
    accountType: null,
    organizationName: "Synergy Field Team",
    location: "South B, Nairobi",
    createdAt: isoDaysAgo(60, 9),
  },
  {
    userId: "collector-2",
    fullName: "Asha Mwangi",
    email: "asha@synergy.ke",
    phone: "+254711000003",
    role: "collector",
    accountType: null,
    organizationName: "Synergy Field Team",
    location: "Embakasi, Nairobi",
    createdAt: isoDaysAgo(45, 10),
  },
  {
    userId: "client-1",
    fullName: "Ruth Njeri",
    email: "client@synergy.ke",
    phone: "+254711000101",
    role: "client",
    accountType: "school",
    organizationName: "Greenfields Academy",
    location: "Thika Road, Nairobi",
    createdAt: isoDaysAgo(40, 11),
  },
  {
    userId: "client-2",
    fullName: "Kevin Mutiso",
    email: "kevin@synergy.ke",
    phone: "+254711000102",
    role: "client",
    accountType: "office",
    organizationName: "Mwangaza Offices",
    location: "Upper Hill, Nairobi",
    createdAt: isoDaysAgo(32, 8),
  },
  {
    userId: "client-3",
    fullName: "Mary Atieno",
    email: "mary@synergy.ke",
    phone: "+254711000103",
    role: "client",
    accountType: "home",
    organizationName: "Atieno Residence",
    location: "Kileleshwa, Nairobi",
    createdAt: isoDaysAgo(21, 14),
  },
];

const initialPickupRequests: PickupRequest[] = [
  {
    requestId: "req-1001",
    clientId: "client-1",
    clientName: "Ruth Njeri",
    accountType: "school",
    organizationName: "Greenfields Academy",
    phone: "+254711000101",
    location: "Thika Road, Nairobi",
    wasteType: "Waste Paper",
    estimatedWeight: 260,
    actualWeight: null,
    status: "Pending",
    assignedCollectorId: null,
    assignedCollectorName: null,
    notes: "Quarterly exam paper archives and old exercise books.",
    createdAt: isoDaysAgo(1, 9),
    updatedAt: isoDaysAgo(1, 9),
  },
  {
    requestId: "req-1002",
    clientId: "client-3",
    clientName: "Mary Atieno",
    accountType: "home",
    organizationName: "Atieno Residence",
    phone: "+254711000103",
    location: "Kileleshwa, Nairobi",
    wasteType: "Waste Paper",
    estimatedWeight: 45,
    actualWeight: null,
    status: "Assigned",
    assignedCollectorId: "collector-1",
    assignedCollectorName: "David Kiptoo",
    notes: "Weekend home office clean-up.",
    createdAt: isoDaysAgo(2, 12),
    updatedAt: isoDaysAgo(1, 11),
  },
  {
    requestId: "req-1003",
    clientId: "client-2",
    clientName: "Kevin Mutiso",
    accountType: "office",
    organizationName: "Mwangaza Offices",
    phone: "+254711000102",
    location: "Upper Hill, Nairobi",
    wasteType: "Shredded Documents",
    estimatedWeight: 180,
    actualWeight: null,
    status: "En Route",
    assignedCollectorId: "collector-2",
    assignedCollectorName: "Asha Mwangi",
    notes: "Monthly secure disposal batch.",
    createdAt: isoDaysAgo(3, 8),
    updatedAt: isoDaysAgo(0, 8),
  },
  {
    requestId: "req-1004",
    clientId: "client-1",
    clientName: "Ruth Njeri",
    accountType: "school",
    organizationName: "Greenfields Academy",
    phone: "+254711000101",
    location: "Thika Road, Nairobi",
    wasteType: "Books & Archives",
    estimatedWeight: 340,
    actualWeight: 352,
    status: "Collected",
    assignedCollectorId: "collector-2",
    assignedCollectorName: "Asha Mwangi",
    notes: "Collected from library storage block. Awaiting warehouse closeout.",
    createdAt: isoDaysAgo(5, 10),
    updatedAt: isoDaysAgo(0, 13),
  },
  {
    requestId: "req-1005",
    clientId: "client-2",
    clientName: "Kevin Mutiso",
    accountType: "office",
    organizationName: "Mwangaza Offices",
    phone: "+254711000102",
    location: "Upper Hill, Nairobi",
    wasteType: "Cardboard",
    estimatedWeight: 510,
    actualWeight: 498,
    status: "Completed",
    assignedCollectorId: "collector-1",
    assignedCollectorName: "David Kiptoo",
    notes: "Packaging recovery from operations wing.",
    createdAt: isoDaysAgo(10, 8),
    updatedAt: isoDaysAgo(7, 15),
  },
  {
    requestId: "req-1006",
    clientId: "client-3",
    clientName: "Mary Atieno",
    accountType: "home",
    organizationName: "Atieno Residence",
    phone: "+254711000103",
    location: "Kileleshwa, Nairobi",
    wasteType: "Mixed Recyclables",
    estimatedWeight: 36,
    actualWeight: 40,
    status: "Completed",
    assignedCollectorId: "collector-2",
    assignedCollectorName: "Asha Mwangi",
    notes: "Sorted household paper with cardboard inserts.",
    createdAt: isoDaysAgo(12, 14),
    updatedAt: isoDaysAgo(11, 16),
  },
  {
    requestId: "req-1007",
    clientId: "client-2",
    clientName: "Kevin Mutiso",
    accountType: "office",
    organizationName: "Mwangaza Offices",
    phone: "+254711000102",
    location: "Upper Hill, Nairobi",
    wasteType: "Waste Paper",
    estimatedWeight: 120,
    actualWeight: null,
    status: "Cancelled",
    assignedCollectorId: null,
    assignedCollectorName: null,
    notes: "Pickup postponed after office refurbishment.",
    createdAt: isoDaysAgo(15, 11),
    updatedAt: isoDaysAgo(15, 15),
  },
  {
    requestId: "req-1008",
    clientId: "client-1",
    clientName: "Ruth Njeri",
    accountType: "school",
    organizationName: "Greenfields Academy",
    phone: "+254711000101",
    location: "Thika Road, Nairobi",
    wasteType: "Cardboard",
    estimatedWeight: 90,
    actualWeight: 94,
    status: "Completed",
    assignedCollectorId: "collector-1",
    assignedCollectorName: "David Kiptoo",
    notes: "Sports day packaging and stationery disposal.",
    createdAt: isoDaysAgo(20, 9),
    updatedAt: isoDaysAgo(19, 14),
  },
];

const initialCollectionRecords: CollectionRecord[] = [
  {
    recordId: "rec-3001",
    requestId: "req-1005",
    clientId: "client-2",
    collectorId: "collector-1",
    actualWeight: 498,
    notes: "Loaded and signed off at office dock.",
    completedAt: isoDaysAgo(7, 15),
  },
  {
    recordId: "rec-3002",
    requestId: "req-1006",
    clientId: "client-3",
    collectorId: "collector-2",
    actualWeight: 40,
    notes: "Collection completed at residence gate.",
    completedAt: isoDaysAgo(11, 16),
  },
  {
    recordId: "rec-3003",
    requestId: "req-1008",
    clientId: "client-1",
    collectorId: "collector-1",
    actualWeight: 94,
    notes: "Offloaded at Synergy sorting centre.",
    completedAt: isoDaysAgo(19, 14),
  },
];

const initialNotifications: NotificationItem[] = [
  {
    notificationId: "note-1",
    userId: "client-1",
    title: "Request received",
    message: "Your Greenfields Academy pickup request is pending review by Synergy.",
    isRead: false,
    createdAt: isoDaysAgo(1, 9),
  },
  {
    notificationId: "note-2",
    userId: "collector-1",
    title: "New assignment",
    message: "You have been assigned the Atieno Residence pickup for tomorrow morning.",
    isRead: false,
    createdAt: isoDaysAgo(1, 11),
  },
  {
    notificationId: "note-3",
    userId: "admin-1",
    title: "Collection completed",
    message: "Mwangaza Offices was marked complete with 498 kg recovered.",
    isRead: true,
    createdAt: isoDaysAgo(7, 15),
  },
  {
    notificationId: "note-4",
    userId: "client-2",
    title: "Collection complete",
    message: "Your office collection has been completed and recorded by Synergy.",
    isRead: false,
    createdAt: isoDaysAgo(7, 16),
  },
];

const initialDb: MockDatabase = {
  users: initialUsers,
  pickupRequests: initialPickupRequests,
  collectionRecords: initialCollectionRecords,
  notifications: initialNotifications,
  authAccounts: [
    { userId: "admin-1", email: "admin@synergy.ke", password: "Synergy123!" },
    {
      userId: "collector-1",
      email: "collector@synergy.ke",
      password: "Synergy123!",
    },
    { userId: "collector-2", email: "asha@synergy.ke", password: "Synergy123!" },
    { userId: "client-1", email: "client@synergy.ke", password: "Synergy123!" },
    { userId: "client-2", email: "kevin@synergy.ke", password: "Synergy123!" },
    { userId: "client-3", email: "mary@synergy.ke", password: "Synergy123!" },
  ],
};

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function generateId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}${Date.now()
    .toString(36)
    .slice(-4)}`;
}

export function getInitialMockDb() {
  return clone(initialDb);
}

export function readMockDb(): MockDatabase {
  if (typeof window === "undefined") {
    return getInitialMockDb();
  }

  const stored = window.localStorage.getItem(MOCK_DB_KEY);
  if (!stored) {
    const seeded = getInitialMockDb();
    window.localStorage.setItem(MOCK_DB_KEY, JSON.stringify(seeded));
    return seeded;
  }

  try {
    return JSON.parse(stored) as MockDatabase;
  } catch {
    const seeded = getInitialMockDb();
    window.localStorage.setItem(MOCK_DB_KEY, JSON.stringify(seeded));
    return seeded;
  }
}

export function writeMockDb(value: MockDatabase) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(MOCK_DB_KEY, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent(MOCK_DB_UPDATED_EVENT));
}

export function updateMockDb(
  updater: (database: MockDatabase) => MockDatabase,
): MockDatabase {
  const next = updater(readMockDb());
  writeMockDb(next);
  return next;
}

export function subscribeToMockDbChanges(callback: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  const listener = () => callback();
  window.addEventListener(MOCK_DB_UPDATED_EVENT, listener);
  window.addEventListener("storage", listener);

  return () => {
    window.removeEventListener(MOCK_DB_UPDATED_EVENT, listener);
    window.removeEventListener("storage", listener);
  };
}

export function getMockSessionUser() {
  if (typeof window === "undefined") {
    return null;
  }

  const userId = window.localStorage.getItem(SESSION_STORAGE_KEY);
  if (!userId) {
    return null;
  }

  return readMockDb().users.find((user) => user.userId === userId) ?? null;
}

export function resetMockDb() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(MOCK_DB_KEY, JSON.stringify(getInitialMockDb()));
  window.localStorage.removeItem(SESSION_STORAGE_KEY);
  window.dispatchEvent(new CustomEvent(MOCK_DB_UPDATED_EVENT));
}
