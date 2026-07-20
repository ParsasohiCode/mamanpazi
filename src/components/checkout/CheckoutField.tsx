"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import {
  type FieldError,
  type UseFormRegisterReturn,
} from "react-hook-form";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { cn } from "@/lib/utils";

type Props = {
  id: string;
  label: string;
  error?: FieldError;
  registration: UseFormRegisterReturn;
  valid?: boolean;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  dir?: "ltr" | "rtl";
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  maxLength?: number;
  className?: string;
};

export function CheckoutField({
  id,
  label,
  error,
  registration,
  valid,
  type = "text",
  autoComplete,
  placeholder,
  dir,
  inputMode,
  maxLength,
  className,
}: Props) {
  const reduced = usePrefersReducedMotion();
  const hasError = Boolean(error);

  return (
    <motion.div
      className={cn("relative min-w-0 max-w-full", className)}
      animate={
        hasError && !reduced
          ? { x: [0, -8, 8, -6, 6, -3, 3, 0] }
          : { x: 0 }
      }
      transition={{ duration: 0.45 }}
    >
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-medium tracking-wide text-limoo/65"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={type}
          autoComplete={autoComplete}
          placeholder={placeholder}
          inputMode={inputMode}
          dir={dir}
          aria-invalid={hasError}
          className={cn(
            "box-border min-h-[var(--touch)] w-full max-w-full rounded-xl border bg-bg-cream pr-3.5 text-base text-bg-charcoal outline-none transition-[border,box-shadow]",
            /* Physical left padding so the check never overlaps LTR/RTL values */
            valid && !hasError ? "pl-10" : "pl-3.5",
            hasError
              ? "border-sumac focus:ring-2 focus:ring-sumac/30"
              : valid
                ? "border-pistachio/70 focus:ring-2 focus:ring-pistachio/25"
                : "border-border/70 focus:border-saffron focus:ring-2 focus:ring-saffron/25",
          )}
          {...registration}
          maxLength={maxLength}
        />
        <AnimatePresence>
          {valid && !hasError ? (
            <motion.span
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-pistachio"
              initial={reduced ? false : { scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 22 }}
            >
              <Check className="h-4 w-4" strokeWidth={2.5} />
            </motion.span>
          ) : null}
        </AnimatePresence>
      </div>
      <AnimatePresence>
        {hasError ? (
          <motion.p
            className="mt-1 text-xs text-sumac"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="alert"
          >
            {error?.message}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
