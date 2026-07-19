"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";

/** First-visit language picker — bilingual copy so either choice is clear. */
export function LanguageGate() {
  const { needsLocaleChoice, chooseLocale, t } = useLanguage();
  const reduced = usePrefersReducedMotion();
  useLockBodyScroll(needsLocaleChoice);

  return (
    <AnimatePresence>
      {needsLocaleChoice ? (
        <motion.div
          key="lang-gate"
          className="fixed inset-0 z-[110] flex items-end justify-center bg-bg-charcoal/55 p-4 backdrop-blur-md sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.12 : 0.35 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lang-gate-title"
          onWheel={(e) => e.preventDefault()}
          onTouchMove={(e) => {
            const target = e.target as HTMLElement;
            if (!target.closest("[data-scroll-lock-allow]")) e.preventDefault();
          }}
        >
          <motion.div
            data-scroll-lock-allow
            className="iphone-tint w-full max-w-md overflow-hidden rounded-3xl p-6 shadow-lift sm:p-8"
            initial={reduced ? false : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }
            }
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-xs font-medium tracking-[0.22em] text-saffron uppercase">
              Welcome · خوش آمدید
            </p>
            <h2
              id="lang-gate-title"
              className="mt-3 font-display text-3xl text-bg-charcoal text-balance"
            >
              Choose your language
            </h2>
            <p
              className="mt-1 font-display text-2xl text-bg-charcoal/80"
              dir="rtl"
            >
              زبان را انتخاب کنید
            </p>
            <p className="mt-4 text-sm leading-relaxed text-limoo/75">
              {t.languageGate.body}
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => chooseLocale("en")}
                className="touch-manipulation flex min-h-14 flex-col items-start justify-center rounded-2xl bg-bg-charcoal px-5 py-3 text-left text-bg-cream transition-transform active:scale-[0.98] hover:bg-limoo"
              >
                <span className="font-display text-xl">English</span>
                <span className="mt-0.5 text-xs text-bg-cream/65">
                  Browse in English
                </span>
              </button>
              <button
                type="button"
                onClick={() => chooseLocale("fa")}
                className="touch-manipulation flex min-h-14 flex-col items-end justify-center rounded-2xl bg-saffron px-5 py-3 text-right text-bg-charcoal transition-transform active:scale-[0.98] hover:bg-saffron/90"
                dir="rtl"
              >
                <span className="font-display text-xl">فارسی</span>
                <span className="mt-0.5 text-xs text-bg-charcoal/65">
                  مشاهده به فارسی
                </span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
