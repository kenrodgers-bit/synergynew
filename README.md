# Synergy

Turning Waste Into Value

Synergy is a mobile-first, installable Progressive Web App for a Kenyan recycling and waste paper collection company. It supports three operational roles:

- `Client`: create pickup requests, track status, review collection history, manage profile, view notifications, download company documents.
- `Collector`: review assigned jobs, update pickup status, record actual weight and field notes, review completed jobs.
- `Admin`: monitor requests, assign collectors, manage users, review analytics, and prepare structured operational records for future exports.

The app is built to feel like a real mobile product on Android while remaining fully usable on tablets and desktop browsers.

## Stack

- Next.js 15 + React 19 + TypeScript
- Tailwind CSS
- Firebase Authentication + Cloud Firestore + optional Storage / Messaging placeholders
- React Hook Form + Zod
- Zustand
- Framer Motion
- Recharts
- Lucide React
- PWA manifest + service worker + offline page

## What’s Included

- Premium landing page for Synergy with hero, sectors served, benefits, install prompt, and downloadable document section
- Role-based route protection for `admin`, `collector`, and `client`
- Firebase-ready services with local mock fallback mode
- Demo-friendly mock seed data for users, requests, records, and notifications
- Installable PWA setup with:
  - `public/manifest.json`
  - `public/sw.js`
  - install prompt listener
  - offline fallback page
  - cached app shell and document downloads
- Downloadable company documents inside the app:
  - `Synergy_Collection_Record.docx`
  - `Synergy_Partnership_Agreement.docx`
  - `Synergy_Registration_Form.docx`
  - `Synergy_School_Proposal.docx`
- Admin analytics with request status, recovered kilograms, collector performance, and recent activity
- Export-friendly data tables for requests and users

## Project Structure

```text
src/
  app/
  components/
  constants/
  features/
    admin/
    auth/
    client/
    collector/
    notifications/
    requests/
  hooks/
  lib/
    auth/
    db/
    firebase/
  pwa/
  services/
  store/
  types/
  utils/
public/
  documents/
  icons/
firebase/
  firestore.rules.example
  storage.rules.example
```

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Copy the environment example:

```bash
cp .env.example .env.local
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

3. For preview mode without Firebase, keep:

```env
NEXT_PUBLIC_USE_MOCKS=true
```

4. Start the app:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Demo Credentials

When `NEXT_PUBLIC_USE_MOCKS=true`, you can log in with:

- `admin@synergy.ke` / `Synergy123!`
- `collector@synergy.ke` / `Synergy123!`
- `client@synergy.ke` / `Synergy123!`

## Environment Variables

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_USE_MOCKS=true
NEXT_PUBLIC_WHATSAPP_NUMBER=254700123456
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=
NEXT_PUBLIC_FIREBASE_VAPID_KEY=
```

## Firebase Setup

1. Create a Firebase project.
2. Enable Email/Password authentication.
3. Create a Firestore database in production or test mode.
4. Add the environment values from Firebase project settings into `.env.local`.
5. Set:

```env
NEXT_PUBLIC_USE_MOCKS=false
```

6. Restart the dev server.

### Suggested Firestore Collections

#### `users`

```ts
{
  userId: string;
  fullName: string;
  email: string;
  phone: string;
  role: "admin" | "collector" | "client";
  accountType: "school" | "office" | "home" | null;
  organizationName: string;
  location: string;
  createdAt: string;
}
```

#### `pickup_requests`

```ts
{
  requestId: string;
  clientId: string;
  clientName: string;
  accountType: "school" | "office" | "home";
  organizationName: string;
  phone: string;
  location: string;
  wasteType: string;
  estimatedWeight: number;
  actualWeight: number | null;
  status: "Pending" | "Assigned" | "En Route" | "Collected" | "Completed" | "Cancelled";
  assignedCollectorId: string | null;
  assignedCollectorName: string | null;
  notes: string;
  createdAt: string;
  updatedAt: string;
}
```

#### `collection_records`

```ts
{
  recordId: string;
  requestId: string;
  clientId: string;
  collectorId: string;
  actualWeight: number;
  notes: string;
  completedAt: string;
}
```

#### `notifications`

```ts
{
  notificationId: string;
  userId: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}
```

## Firebase Security Rules Guidance

Starter examples are included in:

- [firebase/firestore.rules.example](./firebase/firestore.rules.example)
- [firebase/storage.rules.example](./firebase/storage.rules.example)

Rule intent:

- Clients can only create and read their own pickup requests.
- Collectors can only read and update requests assigned to them.
- Admins have broader read/write control across operations.
- Users can only edit their own profile unless the admin overrides it.
- Notifications are scoped to the owning user.

## Running Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
```

## PWA Notes

Synergy includes:

- `public/manifest.json`
- `public/sw.js`
- install prompt support through `beforeinstallprompt`
- cached shell routes and documents
- offline page at `/offline`
- app icons in `public/icons/`

### Installing on Android

1. Open the deployed app in Chrome on Android.
2. Tap the browser install prompt or use the in-app “Install App” card.
3. Add Synergy to the home screen.
4. Launch it from the icon for a standalone app-style experience.

## Downloadable Documents

The following documents are bundled in the app and accessible from `/documents`:

- Collection Record
- Partnership Agreement
- Registration Form
- School Proposal

These live in `public/documents/` so they can be downloaded directly from both public and authenticated views.

## Mock Mode vs Firebase Mode

### Mock mode

- best for UI review and local demos
- seeds localStorage with requests, users, notifications, and records
- keeps the app usable before cloud setup

### Firebase mode

- uses Firebase Auth + Firestore
- keeps the same services and UI flow
- can be extended with Storage uploads, Messaging, and export workers later

## Deployment

The app is ready for deployment to platforms such as Vercel, Netlify, or Firebase Hosting.

Recommended production checklist:

1. Set `NEXT_PUBLIC_USE_MOCKS=false`
2. Add real Firebase environment variables
3. Apply Firestore security rules
4. Verify Authentication providers
5. Test install flow on Android
6. Review caching behavior after deployment

## Later APK Wrapping Guidance

Because Synergy is already a PWA, it is suitable for later Android packaging using:

- Trusted Web Activity (TWA)
- Capacitor
- Cordova / other wrapper approaches

For the smoothest path:

1. Keep the production site HTTPS-only.
2. Maintain stable manifest and icon files.
3. Keep navigation app-like and responsive.
4. Test offline and install behavior on Android before wrapping.

## Current Validation Status

Production build completed successfully with:

```bash
npm run build
```

## Future Extensions

- Excel and PDF export actions
- Firebase Cloud Messaging push notifications
- Admin-side scheduling calendar
- Geo-routing for collectors
- File uploads for signed collection receipts
- Server-side audit logs and reporting
