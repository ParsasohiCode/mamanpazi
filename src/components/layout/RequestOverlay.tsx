"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { useUiStore } from "@/stores/uiStore";

export function RequestOverlay() {
  const { t } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const isRequestLoading = useUiStore((s) => s.isRequestLoading);
  const label = useUiStore((s) => s.requestLabel);
  const variant = useUiStore((s) => s.requestVariant);

  return (
    <AnimatePresence>
      {isRequestLoading ? (
        <motion.div
          key="request"
          className="pointer-events-auto fixed inset-0 z-[95] flex items-center justify-center bg-bg-charcoal/40 backdrop-blur-[3px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.1 : 0.25 }}
          role="status"
          aria-live="polite"
          aria-busy="true"
        >
          <motion.div
            className="iphone-tint mx-4 flex min-w-[12rem] flex-col items-center gap-4 rounded-3xl px-8 py-7 shadow-lift"
            initial={reduced ? false : { opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
          >
            {variant === "bar" ? <LoadingBar /> : null}
            {variant === "circle" ? <LoadingCircle reduced={reduced} /> : null}
            {variant === "dots" ? <LoadingDots /> : null}
            <p className="text-center text-sm font-medium text-bg-charcoal">
              {label ?? t.common.working}
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function LoadingCircle({ reduced }: { reduced: boolean }) {
  return (
    <div className="relative h-12 w-12">
      <motion.span
        className="absolute inset-0 rounded-full border-2 border-saffron/25"
        aria-hidden
      />
      <motion.span
        className="absolute inset-0 rounded-full border-2 border-transparent border-t-saffron border-r-saffron/60"
        animate={reduced ? undefined : { rotate: 360 }}
        transition={
          reduced
            ? undefined
            : { duration: 0.9, repeat: Infinity, ease: "linear" }
        }
        aria-hidden
      />
    </div>
  );
}

function LoadingBar() {
  return (
    <div className="h-1.5 w-40 overflow-hidden rounded-full bg-limoo/15">
      <motion.div
        className="h-full w-1/3 rounded-full bg-saffron"
        animate={{ x: ["-100%", "300%"] }}
        transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function LoadingDots() {
  return (
    <div className="flex items-center gap-1.5" aria-hidden>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-2.5 w-2.5 rounded-full bg-saffron"
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.85, 1, 0.85] }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            delay: i * 0.15,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
