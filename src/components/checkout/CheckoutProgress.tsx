"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { cn } from "@/lib/utils";

const STEP_KEYS = ["shipping", "delivery", "payment", "done"] as const;

type Props = {
  current: number;
};

export function CheckoutProgress({ current }: Props) {
  const { t, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();

  return (
    <ol
      className={cn(
        "flex items-center gap-2 md:gap-3",
        dir === "rtl" && "flex-row-reverse",
      )}
      aria-label={t.checkout.progressLabel}
    >
      {STEP_KEYS.map((key, i) => {
        const done = i < current;
        const active = i === current;
        const label = t.checkout.steps[key];

        return (
          <li
            key={key}
            className={cn(
              "flex items-center gap-2",
              dir === "rtl" && "flex-row-reverse",
              i < STEP_KEYS.length - 1 && "flex-1",
            )}
          >
            <div
              className={cn(
                "flex items-center gap-2",
                dir === "rtl" && "flex-row-reverse",
              )}
            >
              <motion.span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium tabular-nums",
                  done && "bg-pistachio text-bg-cream",
                  active && "bg-saffron text-bg-charcoal",
                  !done && !active && "bg-muted text-limoo/50",
                )}
                animate={
                  reduced
                    ? undefined
                    : active
                      ? { scale: [1, 1.08, 1] }
                      : { scale: 1 }
                }
                transition={{ duration: 0.45 }}
                aria-current={active ? "step" : undefined}
              >
                {done ? <Check className="h-3.5 w-3.5" strokeWidth={2.5} /> : i + 1}
              </motion.span>
              <span
                className={cn(
                  "hidden text-xs sm:inline",
                  active ? "text-bg-charcoal" : "text-limoo/50",
                )}
              >
                {label}
              </span>
            </div>
            {i < STEP_KEYS.length - 1 ? (
              <div className="mx-1 h-px flex-1 bg-border/50">
                <motion.div
                  className="h-full bg-saffron origin-left rtl:origin-right"
                  initial={false}
                  animate={{ scaleX: i < current ? 1 : 0 }}
                  transition={{ duration: reduced ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
