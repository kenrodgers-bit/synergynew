import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Leaf, ShieldCheck, Smartphone } from "lucide-react";

import { APP_DESCRIPTION, APP_NAME, APP_TAGLINE, DEMO_CREDENTIALS } from "@/constants/app";
import { useMockData } from "@/lib/firebase/config";

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.12fr_0.88fr]">
      <section className="relative overflow-hidden bg-hero-orb px-6 py-10 text-white sm:px-8 lg:px-12 lg:py-14">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.18),transparent_28%),linear-gradient(180deg,rgba(0,0,0,0.05),rgba(0,0,0,0.18))]" />
        <div className="relative mx-auto flex h-full max-w-2xl flex-col justify-between">
          <div className="space-y-6">
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur"
            >
              <Leaf className="h-4 w-4" />
              {APP_NAME}
            </Link>
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.3em] text-white/70">
                {APP_TAGLINE}
              </p>
              <h1 className="max-w-xl text-balance text-4xl font-semibold leading-tight sm:text-5xl">
                Modern collection operations for schools, offices, and homes.
              </h1>
              <p className="max-w-xl text-base leading-7 text-white/80 sm:text-lg">
                {APP_DESCRIPTION}
              </p>
            </div>
          </div>
          <div className="mt-10 space-y-4 lg:mt-16">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                <Smartphone className="h-5 w-5 text-white/80" />
                <p className="mt-3 text-sm font-medium">Install-ready PWA</p>
              </div>
              <div className="rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                <ShieldCheck className="h-5 w-5 text-white/80" />
                <p className="mt-3 text-sm font-medium">Role-based access</p>
              </div>
              <div className="rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                <ArrowRight className="h-5 w-5 text-white/80" />
                <p className="mt-3 text-sm font-medium">Live request flow</p>
              </div>
            </div>
            {useMockData ? (
              <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur">
                <p className="text-sm font-semibold text-white">
                  Demo accounts in mock mode
                </p>
                <div className="mt-3 space-y-2 text-sm text-white/80">
                  {DEMO_CREDENTIALS.map((credential) => (
                    <p key={credential.email}>
                      {credential.role}: {credential.email} / {credential.password}
                    </p>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>
      <section className="flex items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
        <div className="w-full max-w-xl rounded-[32px] border border-white/80 bg-white/90 p-6 shadow-soft backdrop-blur xl:p-8">
          <div className="mb-6 space-y-2">
            <p className="text-sm uppercase tracking-[0.22em] text-brand">
              Synergy workspace
            </p>
            <h2 className="text-3xl font-semibold text-slate-950">{title}</h2>
            <p className="page-copy">{subtitle}</p>
          </div>
          {children}
        </div>
      </section>
    </div>
  );
}
