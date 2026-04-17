"use client";

import type { PropsWithChildren } from "react";

import { AuthBootstrap } from "@/components/providers/auth-bootstrap";
import { PwaInstallListener } from "@/pwa/install-listener";
import { MobileShellBehavior } from "@/pwa/mobile-shell-behavior";
import { ServiceWorkerRegister } from "@/pwa/service-worker-register";

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <>
      <AuthBootstrap />
      <PwaInstallListener />
      <MobileShellBehavior />
      <ServiceWorkerRegister />
      {children}
    </>
  );
}
