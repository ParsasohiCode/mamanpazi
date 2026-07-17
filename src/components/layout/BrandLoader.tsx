"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { useUiStore } from "@/stores/uiStore";

export function BrandLoader() {
  const { t } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const { isBootLoading, setBootLoading } = useUiStore();

  useEffect(() => {
    const ms = reduced ? 180 : 1600;
    const id = window.setTimeout(() => setBootLoading(false), ms);
    return () => window.clearTimeout(id);
  }, [reduced, setBootLoading]);

  return (
    <AnimatePresence>
      {isBootLoading ? (
        <motion.div
          key="boot"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-bg-charcoal"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.15 : 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative w-full max-w-xs px-6 text-center">
            <motion.div
              className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full border border-saffron/35"
              initial={reduced ? false : { scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55 }}
            >
              <motion.div
                className="h-9 w-9 rounded-full border-2 border-transparent border-t-saffron border-r-saffron/50"
                animate={reduced ? undefined : { rotate: 360 }}
                transition={
                  reduced
                    ? undefined
                    : { duration: 1, repeat: Infinity, ease: "linear" }
                }
              />
            </motion.div>
            <motion.p
              className="font-display text-3xl text-bg-cream md:text-4xl"
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.5 }}
            >
              {t.brand}
            </motion.p>
            <motion.p
              className="mt-3 text-xs tracking-[0.24em] text-saffron/80 uppercase"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.28 }}
            >
              {t.common.loading}
            </motion.p>
            <div className="mx-auto mt-8 h-1 w-40 overflow-hidden rounded-full bg-bg-cream/15">
              <motion.div
                className="h-full rounded-full bg-saffron"
                initial={{ width: "8%" }}
                animate={{ width: "100%" }}
                transition={{
                  duration: reduced ? 0.15 : 1.45,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
