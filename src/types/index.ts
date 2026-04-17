import type { LucideIcon } from "lucide-react";

export type UserRole = "admin" | "collector" | "client";
export type AccountType = "school" | "office" | "home";
export type PickupStatus =
  | "Pending"
  | "Assigned"
  | "En Route"
  | "Collected"
  | "Completed"
  | "Cancelled";
export type WasteType =
  | "Waste Paper"
  | "Cardboard"
  | "Books & Archives"
  | "Shredded Documents"
  | "Mixed Recyclables";

export interface AppUser {
  userId: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  accountType: AccountType | null;
  organizationName: string;
  location: string;
  createdAt: string;
}

export interface PickupRequest {
  requestId: string;
  clientId: string;
  clientName: string;
  accountType: AccountType;
  organizationName: string;
  phone: string;
  location: string;
  wasteType: WasteType;
  estimatedWeight: number;
  actualWeight: number | null;
  status: PickupStatus;
  assignedCollectorId: string | null;
  assignedCollectorName: string | null;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface CollectionRecord {
  recordId: string;
  requestId: string;
  clientId: string;
  collectorId: string;
  actualWeight: number;
  notes: string;
  completedAt: string;
}

export interface NotificationItem {
  notificationId: string;
  userId: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface MockAuthAccount {
  userId: string;
  email: string;
  password: string;
}

export interface MockDatabase {
  users: AppUser[];
  pickupRequests: PickupRequest[];
  collectionRecords: CollectionRecord[];
  notifications: NotificationItem[];
  authAccounts: MockAuthAccount[];
}

export interface CreatePickupRequestInput {
  location: string;
  wasteType: WasteType;
  estimatedWeight: number;
  notes: string;
}

export interface UpdatePickupStatusInput {
  requestId: string;
  status: PickupStatus;
  actualWeight?: number | null;
  notes?: string;
}

export interface AssignCollectorInput {
  requestId: string;
  collectorId: string;
  collectorName: string;
}

export interface UpdateProfileInput {
  fullName: string;
  phone: string;
  location: string;
  organizationName: string;
}

export interface SignupInput extends UpdateProfileInput {
  email: string;
  password: string;
  accountType: AccountType;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RequestFilters {
  query: string;
  status: PickupStatus | "All";
  accountType: AccountType | "All";
  collectorId: string | "All";
  dateRange: "All" | "Today" | "7 Days" | "30 Days";
}

export interface CollectorPerformance {
  collectorId: string;
  collectorName: string;
  completedJobs: number;
  totalWeight: number;
  inProgressJobs: number;
}

export interface RecentActivityItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  role: UserRole;
}

export interface AnalyticsSummary {
  totalRequests: number;
  totalCompletedPickups: number;
  totalKilogramsCollected: number;
  pendingRequests: number;
  activeClients: number;
  collectorPerformance: CollectorPerformance[];
  recentActivity: RecentActivityItem[];
  statusBreakdown: { status: PickupStatus; value: number }[];
  monthlyVolume: { month: string; kilograms: number }[];
}

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface DemoCredential {
  role: UserRole;
  email: string;
  password: string;
  label: string;
}

export interface DocumentResource {
  id: string;
  title: string;
  description: string;
  href: string;
  filename: string;
  category: "Operations" | "Partnerships" | "School Outreach" | "Registration";
}
