import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ONBOARDING_STEPS } from "@/constants/app";

export default function OnboardingPage() {
  return (
    <main className="section-shell py-8 sm:py-10">
      <div className="max-w-3xl space-y-4">
        <p className="text-sm uppercase tracking-[0.22em] text-brand">
          Get started
        </p>
        <h1 className="text-4xl font-semibold text-slate-950">
          How Synergy works from first signup to completed collection
        </h1>
        <p className="page-copy max-w-2xl">
          The Synergy app is designed for fast mobile booking, structured field operations, and clear sustainability reporting across schools, offices, and homes.
        </p>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {ONBOARDING_STEPS.map((step, index) => (
          <div key={step.title} className="surface-panel p-6">
            <span className="inline-flex rounded-full bg-brand-soft px-3 py-1 text-sm font-semibold text-brand-dark">
              0{index + 1}
            </span>
            <h2 className="mt-4 text-xl font-semibold text-slate-900">
              {step.title}
            </h2>
            <p className="page-copy mt-3">{step.description}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 flex gap-3">
        <Link href="/signup">
          <Button>
            Create account
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
        <Link href="/">
          <Button variant="secondary">Back home</Button>
        </Link>
      </div>
    </main>
  );
}
