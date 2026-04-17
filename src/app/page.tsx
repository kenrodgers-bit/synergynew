"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Leaf,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Truck,
} from "lucide-react";

import { FadeUp } from "@/components/motion/fade-up";
import { DocumentDownloadList } from "@/components/shared/document-download-list";
import { InstallPromptCard } from "@/components/shared/install-prompt-card";
import {
  APP_DESCRIPTION,
  APP_NAME,
  APP_TAGLINE,
  LANDING_BENEFITS,
  LANDING_SECTORS,
} from "@/constants/app";
import { MOTION_DURATION, PREMIUM_EASE } from "@/constants/motion";
import { buildWhatsAppLink } from "@/utils/whatsapp";

const previewCards = [
  {
    title: "Client view",
    kicker: "Fast requests",
    lines: ["Create pickup", "Track status", "See total kg"],
  },
  {
    title: "Collector view",
    kicker: "Field operations",
    lines: ["Assigned routes", "Update status", "Add collection notes"],
  },
  {
    title: "Admin view",
    kicker: "Operational control",
    lines: ["Assign teams", "Monitor analytics", "Prepare records"],
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      <section className="relative min-h-screen overflow-hidden bg-[#0F172A] text-white">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(22,163,74,0.34),transparent_26%),radial-gradient(circle_at_78%_12%,rgba(14,165,233,0.14),transparent_18%),radial-gradient(circle_at_82%_18%,rgba(245,158,11,0.16),transparent_10%),linear-gradient(180deg,#0F172A_0%,#14532D_48%,#F8FAFC_100%)]" />
        <div className="section-shell relative flex min-h-screen flex-col">
          <header className="flex items-center justify-between py-5 sm:py-6">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white/12 p-3 text-white backdrop-blur">
                <Leaf className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-xl font-semibold">{APP_NAME}</p>
                <p className="text-xs uppercase tracking-[0.22em] text-white/60">
                  {APP_TAGLINE}
                </p>
              </div>
            </div>
            <nav className="hidden items-center gap-6 text-sm text-white/72 md:flex">
              <Link href="/documents">Documents</Link>
              <Link href="/onboarding">How it works</Link>
              <Link href="/login">Login</Link>
            </nav>
          </header>
          <div className="grid flex-1 items-center gap-12 py-8 lg:grid-cols-[0.94fr_1.06fr]">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: MOTION_DURATION.slow, ease: PREMIUM_EASE }}
              className="max-w-2xl space-y-7 pb-12"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/10 px-4 py-2 text-sm text-white/75 backdrop-blur">
                <Sparkles className="h-4 w-4" />
                Mobile-first recycling operations platform
              </div>
              <div className="space-y-5">
                <h1 className="max-w-xl text-balance text-5xl font-semibold leading-[0.97] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
                  Turning waste paper into measurable value.
                </h1>
                <p className="max-w-xl text-lg leading-8 text-white/76">
                  {APP_DESCRIPTION}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/signup"
                  className="interactive-surface inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-dark shadow-[0_18px_42px_-24px_rgba(15,23,42,0.32)] hover:-translate-y-0.5 hover:shadow-[0_22px_52px_-26px_rgba(15,23,42,0.38)]"
                >
                  Request Pickup
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/signup"
                  className="interactive-surface inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/14"
                >
                  Get Started
                </Link>
                <Link
                  href="#install"
                  className="interactive-surface inline-flex items-center justify-center gap-2 rounded-full border border-white/18 bg-transparent px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  <Download className="h-4 w-4" />
                  Install App
                </Link>
              </div>
              <div className="grid max-w-2xl gap-3 pt-3 sm:grid-cols-3">
                <div className="rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                  <p className="text-3xl font-semibold">3 roles</p>
                  <p className="mt-2 text-sm text-white/70">Admin, collector, client</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                  <p className="text-3xl font-semibold">PWA</p>
                  <p className="mt-2 text-sm text-white/70">Installable and offline-friendly</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                  <p className="text-3xl font-semibold">Live</p>
                  <p className="mt-2 text-sm text-white/70">Tracked pickup workflow</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.985, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: MOTION_DURATION.slow, ease: PREMIUM_EASE }}
              className="relative"
            >
              <div className="absolute -left-10 top-10 hidden h-40 w-40 rounded-full bg-[#16A34A]/20 blur-3xl lg:block" />
              <div className="absolute -right-8 top-32 hidden h-48 w-48 rounded-full bg-[#0EA5E9]/14 blur-3xl lg:block" />
              <div className="rounded-[34px] border border-white/10 bg-white/10 p-4 shadow-soft backdrop-blur-md sm:p-6">
                <div className="grid gap-4 xl:grid-cols-[0.72fr_0.28fr]">
                  <div className="rounded-[28px] bg-white p-5 text-slate-900 shadow-card">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm uppercase tracking-[0.2em] text-brand-dark">
                          Live operations
                        </p>
                        <h2 className="mt-2 text-2xl font-semibold">Synergy mobile app</h2>
                      </div>
                      <div className="rounded-2xl bg-brand-soft p-3 text-brand-dark">
                        <Smartphone className="h-5 w-5" />
                      </div>
                    </div>
                    <div className="mt-6 grid gap-4 md:grid-cols-2">
                      {previewCards.map((card, index) => (
                        <motion.div
                          key={card.title}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: 0.12 + index * 0.06,
                            duration: MOTION_DURATION.medium,
                            ease: PREMIUM_EASE,
                          }}
                          className="interactive-surface rounded-[26px] border border-slate-100 bg-slate-50 p-4 hover:-translate-y-1 hover:shadow-[0_24px_50px_-34px_rgba(15,23,42,0.18)]"
                        >
                          <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                            {card.kicker}
                          </p>
                          <p className="mt-2 text-lg font-semibold">{card.title}</p>
                          <div className="mt-4 space-y-2">
                            {card.lines.map((line) => (
                              <div
                                key={line}
                                className="flex items-center gap-2 rounded-full bg-white px-3 py-2 text-sm text-slate-600"
                              >
                                <span className="h-2 w-2 rounded-full bg-brand" />
                                {line}
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="rounded-[28px] border border-white/10 bg-[#16A34A]/12 p-4 text-white">
                      <Truck className="h-5 w-5" />
                      <p className="mt-4 text-xl font-semibold">Structured collection flow</p>
                      <p className="mt-2 text-sm text-white/72">
                        Pending to completed, with live weight and notes.
                      </p>
                    </div>
                    <div className="rounded-[28px] border border-white/10 bg-white/10 p-4 text-white">
                      <ShieldCheck className="h-5 w-5" />
                      <p className="mt-4 text-xl font-semibold">Role-aware access</p>
                      <p className="mt-2 text-sm text-white/72">
                        One system for clients, collectors, and operations admins.
                      </p>
                    </div>
                    <div className="rounded-[28px] border border-white/10 bg-white/10 p-4 text-white">
                      <MessageCircle className="h-5 w-5" />
                      <p className="mt-4 text-xl font-semibold">WhatsApp support</p>
                      <p className="mt-2 text-sm text-white/72">
                        Quick contact channel for field coordination and follow-up.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <FadeUp className="section-shell grid gap-10 py-16 lg:grid-cols-[0.5fr_0.5fr] lg:py-20">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.22em] text-brand-dark">What Synergy solves</p>
          <h2 className="max-w-lg text-4xl font-semibold text-slate-950">
            A premium sustainability-tech workspace for waste collection teams.
          </h2>
          <p className="page-copy max-w-xl">
            Synergy brings pickup requests, field execution, records, notifications, and admin analytics into one installable experience built for Kenyan operations.
          </p>
        </div>
        <div className="grid gap-3">
          {LANDING_BENEFITS.map((benefit, index) => (
            <FadeUp key={benefit} delay={index * 0.04}>
              <div className="surface-panel interactive-surface flex items-center gap-3 p-5 hover:shadow-[0_28px_64px_-36px_rgba(15,23,42,0.16)]">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft text-brand-dark">
                  <Leaf className="h-4 w-4" />
                </span>
                <p className="text-sm font-medium text-slate-700">{benefit}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </FadeUp>

      <FadeUp className="section-shell py-4 pb-16 lg:pb-20">
        <div className="grid gap-4 md:grid-cols-3">
          {LANDING_SECTORS.map((sector, index) => (
            <FadeUp key={sector.title} delay={index * 0.05}>
              <div className="surface-panel interactive-surface p-6 hover:shadow-[0_30px_68px_-36px_rgba(15,23,42,0.16)]">
                <p className="text-sm uppercase tracking-[0.22em] text-brand-dark">{sector.title}</p>
                <h3 className="mt-4 text-2xl font-semibold text-slate-900">
                  {sector.title} pickup operations
                </h3>
                <p className="page-copy mt-3">{sector.description}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </FadeUp>

      <FadeUp id="install" className="section-shell py-4 pb-16 lg:pb-20">
        <InstallPromptCard />
      </FadeUp>

      <FadeUp className="section-shell pb-16 lg:pb-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.22em] text-brand-dark">In-app resources</p>
            <h2 className="text-4xl font-semibold text-slate-950">
              Download business documents inside the app
            </h2>
            <p className="page-copy max-w-2xl">
              Synergy includes downloadable company files for registration, partnership conversations, school outreach, and collection record keeping.
            </p>
          </div>
          <Link
            href="/documents"
            className="interactive-surface inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:border-brand/30 hover:text-brand-dark hover:shadow-[0_18px_40px_-28px_rgba(15,23,42,0.14)]"
          >
            Open document centre
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <DocumentDownloadList />
      </FadeUp>

      <footer className="border-t border-slate-100 bg-white/70 py-10 backdrop-blur">
        <div className="section-shell flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2">
            <p className="font-display text-2xl font-semibold text-slate-950">
              {APP_NAME}
            </p>
            <p className="page-copy max-w-xl">{APP_DESCRIPTION}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/signup"
              className="interactive-surface inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#16A34A_0%,#14532D_100%)] px-5 py-3 text-sm font-semibold text-white shadow-card hover:-translate-y-0.5 hover:shadow-[0_20px_46px_-26px_rgba(20,83,45,0.36)]"
            >
              Get Started
            </Link>
            <Link
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noreferrer"
              className="interactive-surface inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:border-brand/30 hover:text-brand-dark hover:shadow-[0_18px_38px_-28px_rgba(15,23,42,0.12)]"
            >
              Contact on WhatsApp
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
