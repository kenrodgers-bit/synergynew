import type { AccountType, DemoCredential, PickupStatus } from "@/types";

export const APP_NAME = "Synergy";
export const APP_TAGLINE = "Turning Waste Into Value";
export const APP_DESCRIPTION =
  "Synergy is a modern recycling and sustainability company helping schools, offices, and homes turn waste paper into value through structured collection, tracking, and smart resource recovery.";

export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "254700123456";

export const DEMO_CREDENTIALS: DemoCredential[] = [
  {
    role: "admin",
    email: "admin@synergy.ke",
    password: "Synergy123!",
    label: "Grace Wanjiru",
  },
  {
    role: "collector",
    email: "collector@synergy.ke",
    password: "Synergy123!",
    label: "David Kiptoo",
  },
  {
    role: "client",
    email: "client@synergy.ke",
    password: "Synergy123!",
    label: "Ruth Njeri",
  },
];

export const ACCOUNT_TYPE_OPTIONS: { label: string; value: AccountType }[] = [
  { label: "School", value: "school" },
  { label: "Office", value: "office" },
  { label: "Home", value: "home" },
];

export const STATUS_FLOW: PickupStatus[] = [
  "Pending",
  "Assigned",
  "En Route",
  "Collected",
  "Completed",
  "Cancelled",
];

export const WASTE_TYPE_OPTIONS = [
  "Waste Paper",
  "Cardboard",
  "Books & Archives",
  "Shredded Documents",
  "Mixed Recyclables",
] as const;

export const LANDING_SECTORS = [
  {
    title: "Schools",
    description:
      "Scheduled campus collections, recycling clubs, and clear reporting for administrators.",
  },
  {
    title: "Offices",
    description:
      "Reliable collection windows, chain-of-custody notes, and sustainability reporting.",
  },
  {
    title: "Homes",
    description:
      "Simple home pickups with mobile-first booking and status tracking from request to collection.",
  },
];

export const LANDING_BENEFITS = [
  "Book pickup requests from any device in minutes.",
  "Track assignment, en route, and completed collection status live.",
  "See kilograms collected and operational performance in one place.",
  "Keep documents, records, and future exports organized from day one.",
];

export const ONBOARDING_STEPS = [
  {
    title: "Create your account",
    description:
      "Choose whether you are a school, office, or home and set up your location details.",
  },
  {
    title: "Request a pickup",
    description:
      "Submit your waste type, estimated weight, and collection notes with structured validation.",
  },
  {
    title: "Track recovery",
    description:
      "Watch assignments move to en route, collected, and completed while building sustainability records.",
  },
];
