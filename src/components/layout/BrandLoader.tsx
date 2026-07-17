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
    const ms = reduced ? 200 : 1400;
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
          transition={{ duration: reduced ? 0.15 : 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative text-center">
            <motion.div
              className="mx-auto mb-8 h-16 w-16 rounded-full border border-saffron/40"
              initial={reduced ? false : { scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                className="h-full w-full rounded-full bg-saffron/90"
                initial={reduced ? false : { scale: 0 }}
                animate={{ scale: [0.35, 0.55, 0.35] }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ transformOrigin: "center" }}
              />
            </motion.div>
            <motion.p
              className="font-display text-3xl text-bg-cream md:text-4xl"
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
            >
              {t.brand}
            </motion.p>
            <motion.p
              className="mt-3 text-xs tracking-[0.24em] text-saffron/80 uppercase"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
            >
              {t.common.loading}
            </motion.p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
