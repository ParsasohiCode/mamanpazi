"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { cn } from "@/lib/utils";

type Props = {
  Icon: LucideIcon;
  active: boolean;
  delay?: number;
  className?: string;
};

/** Soft looped motion for home comfort icons — respects reduced motion. */
export function AnimatedComfortIcon({
  Icon,
  active,
  delay = 0,
  className,
}: Props) {
  const reduced = usePrefersReducedMotion();
  const animate = active && !reduced;

  return (
    <motion.span
      className={cn(
        "relative inline-flex h-14 w-14 items-center justify-center rounded-full sm:h-16 sm:w-16",
        "bg-[color-mix(in_srgb,var(--peach)_70%,white)] text-sumac",
        "shadow-[0_1px_0_color-mix(in_srgb,#fff_80%,transparent)_inset,0_8px_20px_-6px_color-mix(in_srgb,var(--limoo)_18%,transparent)]",
        className,
      )}
      animate={
        animate
          ? {
              y: [0, -5, 0],
              rotate: [0, -4, 4, 0],
            }
          : { y: 0, rotate: 0 }
      }
      transition={
        animate
          ? {
              duration: 3.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay,
            }
          : undefined
      }
    >
      <motion.span
        className="absolute inset-1 rounded-full border border-saffron/25"
        animate={
          animate
            ? { scale: [1, 1.08, 1], opacity: [0.55, 0.2, 0.55] }
            : undefined
        }
        transition={
          animate
            ? {
                duration: 2.6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: delay + 0.15,
              }
            : undefined
        }
        aria-hidden
      />
      <Icon
        className="relative z-10 h-[1.35rem] w-[1.35rem] sm:h-6 sm:w-6"
        strokeWidth={1.75}
        aria-hidden
      />
    </motion.span>
  );
}
