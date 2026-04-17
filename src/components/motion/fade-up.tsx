"use client";

import type { ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
  type Transition,
} from "framer-motion";

import { MOTION_DURATION, PREMIUM_EASE } from "@/constants/motion";
import { cn } from "@/utils/cn";

export function FadeUp({
  children,
  className,
  delay = 0,
  distance = 18,
  once = true,
  viewportAmount = 0.18,
  transition,
  ...props
}: HTMLMotionProps<"div"> & {
  children: ReactNode;
  delay?: number;
  distance?: number;
  once?: boolean;
  viewportAmount?: number;
  transition?: Transition;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: distance, scale: 0.985 }
      }
      whileInView={
        shouldReduceMotion
          ? { opacity: 1 }
          : { opacity: 1, y: 0, scale: 1 }
      }
      viewport={{ once, amount: viewportAmount }}
      transition={
        transition ?? {
          duration: MOTION_DURATION.slow,
          delay,
          ease: PREMIUM_EASE,
        }
      }
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
