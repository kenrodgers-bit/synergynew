"use client";

import type { ButtonHTMLAttributes } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { motion, useReducedMotion } from "framer-motion";

import { MOTION_DURATION, PREMIUM_EASE } from "@/constants/motion";
import { cn } from "@/utils/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-[background-color,border-color,color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 focus-visible:ring-offset-2 focus-visible:ring-offset-[hsl(var(--background))] disabled:pointer-events-none disabled:opacity-50 will-change-transform",
  {
    variants: {
      variant: {
        primary:
          "bg-[linear-gradient(135deg,#16A34A_0%,#14532D_100%)] text-white shadow-[0_18px_42px_-22px_rgba(20,83,45,0.42)] hover:shadow-[0_22px_50px_-24px_rgba(20,83,45,0.5)]",
        secondary:
          "border border-[#E5E7EB] bg-white/[0.94] text-[#1E293B] shadow-[0_14px_34px_-26px_rgba(15,23,42,0.16)] hover:border-brand/25 hover:text-brand-dark hover:shadow-[0_18px_40px_-28px_rgba(15,23,42,0.18)]",
        ghost:
          "bg-transparent text-[#64748B] hover:bg-brand-soft/72 hover:text-brand-dark hover:shadow-[0_16px_34px_-30px_rgba(20,83,45,0.2)]",
        dark: "bg-[#0F172A] text-white shadow-[0_20px_42px_-24px_rgba(15,23,42,0.48)] hover:bg-[#1E293B] hover:shadow-[0_22px_46px_-24px_rgba(15,23,42,0.52)]",
      },
      size: {
        sm: "h-10 px-[18px]",
        md: "h-11 px-[22px]",
        lg: "h-12 px-[26px] text-[15px]",
        icon: "h-11 w-11 rounded-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type ButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  | "onAnimationStart"
  | "onAnimationEnd"
  | "onAnimationIteration"
  | "onDrag"
  | "onDragStart"
  | "onDragEnd"
  | "onDragEnter"
  | "onDragLeave"
  | "onDragOver"
  | "onDragExit"
  | "onDrop"
> &
  VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ButtonProps) {
  const shouldReduceMotion = useReducedMotion();
  const isDisabled = Boolean(props.disabled);

  return (
    <motion.button
      type={type}
      whileHover={
        shouldReduceMotion || isDisabled ? undefined : { scale: 1.015, y: -1 }
      }
      whileTap={
        shouldReduceMotion || isDisabled ? undefined : { scale: 0.985, y: 0 }
      }
      transition={{ duration: MOTION_DURATION.fast, ease: PREMIUM_EASE }}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
