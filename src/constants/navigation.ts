import {
  Bell,
  BookOpenText,
  ChartColumnBig,
  ClipboardList,
  Home,
  PackageCheck,
  Settings,
  Truck,
  UserCog,
  Users,
} from "lucide-react";

import type { NavItem, UserRole } from "@/types";

export const ROLE_NAVIGATION: Record<UserRole, NavItem[]> = {
  client: [
    { label: "Dashboard", href: "/client", icon: Home },
    { label: "New Request", href: "/client/requests/new", icon: ClipboardList },
    { label: "History", href: "/client/history", icon: PackageCheck },
    { label: "Notifications", href: "/client/notifications", icon: Bell },
    { label: "Settings", href: "/client/settings", icon: Settings },
  ],
  collector: [
    { label: "Dashboard", href: "/collector", icon: Home },
    { label: "Assigned", href: "/collector/pickups", icon: Truck },
    { label: "Completed", href: "/collector/completed", icon: PackageCheck },
    { label: "Documents", href: "/documents", icon: BookOpenText },
    { label: "Settings", href: "/collector/settings", icon: Settings },
  ],
  admin: [
    { label: "Dashboard", href: "/admin", icon: Home },
    { label: "Requests", href: "/admin/requests", icon: ClipboardList },
    { label: "Users", href: "/admin/users", icon: Users },
    { label: "Analytics", href: "/admin/analytics", icon: ChartColumnBig },
    { label: "Settings", href: "/admin/settings", icon: UserCog },
  ],
};
