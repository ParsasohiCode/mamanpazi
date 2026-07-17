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
};

export function AnimatedSelect({
  value,
  options,
  onChange,
  label,
  className,
  align = "end",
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
    <div ref={rootRef} className={cn("relative inline-flex items-center gap-2", className)}>
      {label ? (
        <span className="text-sm text-limoo/70 whitespace-nowrap">{label}</span>
      ) : null}
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "pressable touch-manipulation inline-flex h-10 min-w-[9.5rem] items-center justify-between gap-2",
          "rounded-full border border-white/50 bg-[color-mix(in_srgb,var(--bg-cream)_80%,white)]",
          "px-3.5 text-sm font-medium text-bg-charcoal shadow-warm backdrop-blur-md",
          "hover:border-saffron/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron",
        )}
      >
        <span className="truncate">{selected?.label}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          <ChevronDown className="h-4 w-4 text-saffron" />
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
              "absolute top-[calc(100%+0.4rem)] z-40 min-w-[12rem] overflow-hidden rounded-2xl",
              "border border-white/45 bg-[color-mix(in_srgb,var(--bg-cream)_92%,white)] p-1.5 shadow-lift backdrop-blur-xl",
              align === "end" ? "end-0" : "start-0",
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
