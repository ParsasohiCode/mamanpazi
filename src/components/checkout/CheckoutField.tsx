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
  /** Ignored — floating label replaces placeholder. Kept for call-site compat. */
  placeholder?: string;
  dir?: "ltr" | "rtl";
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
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
  dir,
  inputMode,
  className,
}: Props) {
  const reduced = usePrefersReducedMotion();
  const hasError = Boolean(error);

  return (
    <motion.div
      className={cn("relative", className)}
      animate={
        hasError && !reduced
          ? { x: [0, -8, 8, -6, 6, -3, 3, 0] }
          : { x: 0 }
      }
      transition={{ duration: 0.45 }}
    >
      <div className="relative">
        <input
          id={id}
          type={type}
          autoComplete={autoComplete}
          placeholder=" "
          inputMode={inputMode}
          dir={dir}
          aria-invalid={hasError}
          className={cn(
            "peer h-12 w-full rounded-xl border bg-bg-cream px-3.5 pe-10 pt-4 pb-1.5 text-sm text-bg-charcoal outline-none transition-[border,box-shadow]",
            hasError
              ? "border-sumac focus:ring-2 focus:ring-sumac/30"
              : valid
                ? "border-pistachio/70 focus:ring-2 focus:ring-pistachio/25"
                : "border-border/70 focus:border-saffron focus:ring-2 focus:ring-saffron/25",
          )}
          {...registration}
        />
        <label
          htmlFor={id}
          className={cn(
            "pointer-events-none absolute start-3.5 z-[1] bg-bg-cream px-1 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
            "top-1/2 -translate-y-1/2 text-sm text-limoo/50",
            "peer-focus:top-0 peer-focus:text-[11px] peer-focus:font-medium",
            "peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-medium",
            hasError
              ? "peer-focus:text-sumac peer-[:not(:placeholder-shown)]:text-sumac"
              : valid
                ? "peer-focus:text-pistachio peer-[:not(:placeholder-shown)]:text-pistachio"
                : "peer-focus:text-saffron peer-[:not(:placeholder-shown)]:text-saffron",
          )}
        >
          {label}
        </label>
        <AnimatePresence>
          {valid && !hasError ? (
            <motion.span
              className="pointer-events-none absolute top-1/2 end-3 z-[1] -translate-y-1/2 text-pistachio"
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
