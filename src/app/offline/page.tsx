"use client";

import Link from "next/link";
import { WifiOff } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function OfflinePage() {
  return (
    <main className="section-shell flex min-h-screen items-center justify-center py-12">
      <div className="surface-panel max-w-2xl p-8 text-center">
        <div className="mx-auto inline-flex rounded-full bg-brand-soft p-4 text-brand-dark">
          <WifiOff className="h-6 w-6" />
        </div>
        <h1 className="mt-6 text-3xl font-semibold text-slate-950">
          You are offline
        </h1>
        <p className="page-copy mx-auto mt-4 max-w-xl">
          Synergy can still show cached screens and documents, but live updates and Firebase actions will resume when the connection returns.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button onClick={() => window.location.reload()}>Try again</Button>
          <Link href="/">
            <Button variant="secondary">Go to home</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
