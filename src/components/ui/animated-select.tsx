"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { cn } from "@/lib/utils";

export type SelectOption = { value: string; label: string };

type Props = {
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  label?: string;
  className?: string;
  align?: "start" | "end";
  /** Compact trigger for tight mobile toolbars */
  compact?: boolean;
  /** Stretch trigger to fill the parent width */
  fullWidth?: boolean;
};

export function AnimatedSelect({
  value,
  options,
  onChange,
  label,
  className,
  align = "end",
  compact = false,
  fullWidth = false,
}: Props) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const reduced = usePrefersReducedMotion();
  const selected = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    function onDoc(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className={cn(
        "relative max-w-full",
        fullWidth
          ? "flex w-full flex-col items-stretch gap-1.5"
          : "inline-flex items-center gap-2",
        compact && !fullWidth && "w-auto shrink-0",
        className,
      )}
    >
      {label ? (
        <span
          className={cn(
            "text-xs font-medium tracking-wide text-limoo/60",
            fullWidth
              ? "px-0.5"
              : compact
                ? "sr-only"
                : "hidden whitespace-nowrap sm:inline sm:text-sm sm:font-normal sm:tracking-normal sm:text-limoo/70",
          )}
        >
          {label}
        </span>
      ) : null}
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={label}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "pressable touch-manipulation inline-flex items-center justify-between gap-1.5",
          "rounded-full border border-border/50 bg-bg-cream",
          "text-sm font-medium text-bg-charcoal",
          "hover:border-saffron/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron",
          fullWidth && "h-11 w-full min-w-0 px-3.5 text-sm",
          !fullWidth &&
            compact &&
            "h-9 max-w-[9.5rem] min-w-0 px-3 text-xs sm:h-10 sm:max-w-none sm:min-w-[9.5rem] sm:px-3.5 sm:text-sm",
          !fullWidth && !compact && "h-10 min-w-[9.5rem] px-3.5 shadow-warm",
        )}
      >
        <span className="truncate">{selected?.label}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="shrink-0"
        >
          <ChevronDown className="h-3.5 w-3.5 text-saffron sm:h-4 sm:w-4" />
        </motion.span>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.ul
            id={listId}
            role="listbox"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "absolute top-[calc(100%+0.35rem)] z-50 overflow-hidden rounded-2xl",
              "border border-border/40 bg-bg-cream p-1.5 shadow-lift",
              fullWidth ? "inset-x-0 min-w-0" : "min-w-[11rem]",
              !fullWidth && (align === "end" ? "end-0" : "start-0"),
            )}
          >
            {options.map((opt, i) => {
              const active = opt.value === value;
              return (
                <motion.li
                  key={opt.value}
                  initial={reduced ? false : { opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reduced ? 0 : i * 0.03, duration: 0.2 }}
                >
                  <button
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={cn(
                      "pressable flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm text-start",
                      active
                        ? "bg-saffron/20 text-bg-charcoal"
                        : "text-limoo/80 hover:bg-saffron/10 hover:text-bg-charcoal",
                    )}
                  >
                    {opt.label}
                    {active ? (
                      <Check className="h-3.5 w-3.5 shrink-0 text-saffron" />
                    ) : null}
                  </button>
                </motion.li>
              );
            })}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
