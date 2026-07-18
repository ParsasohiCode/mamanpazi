"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { cn } from "@/lib/utils";

type Props = {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  decreaseLabel: string;
  increaseLabel: string;
  className?: string;
  size?: "sm" | "md";
};

/** Qty stepper with a rolling digit animation when the count changes. */
export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  decreaseLabel,
  increaseLabel,
  className,
  size = "md",
}: Props) {
  const reduced = usePrefersReducedMotion();
  const prev = useRef(value);
  const direction = value >= prev.current ? 1 : -1;
  prev.current = value;

  const btn = size === "sm" ? "h-10 w-10" : "h-11 w-11";
  const digitW = size === "sm" ? "w-8" : "w-9";
  const digitH = size === "sm" ? "h-5" : "h-6";

  return (
    <div
      className={cn(
        "flex items-center rounded-full border border-border/60 bg-bg-cream",
        className,
      )}
    >
      <button
        type="button"
        className={cn(
          "pressable flex items-center justify-center text-limoo hover:text-bg-charcoal",
          btn,
        )}
        aria-label={decreaseLabel}
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>

      <span
        className={cn(
          "relative overflow-hidden text-center text-sm tabular-nums",
          digitW,
          digitH,
        )}
        aria-live="polite"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            className="absolute inset-0 flex items-center justify-center"
            initial={
              reduced ? false : { y: direction * 14, opacity: 0 }
            }
            animate={{ y: 0, opacity: 1 }}
            exit={
              reduced
                ? { opacity: 0 }
                : { y: direction * -14, opacity: 0 }
            }
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </span>

      <button
        type="button"
        className={cn(
          "pressable flex items-center justify-center text-limoo hover:text-bg-charcoal disabled:opacity-40",
          btn,
        )}
        aria-label={increaseLabel}
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
