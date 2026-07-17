"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";

export function ServicesIntro() {
  const { t, dir } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px" });
  const reduced = usePrefersReducedMotion();

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-bg-charcoal px-4 py-16 text-bg-cream sm:px-6 sm:py-24 md:px-12 md:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 20% 0%, color-mix(in srgb, var(--saffron) 35%, transparent), transparent 50%), radial-gradient(ellipse at 90% 100%, color-mix(in srgb, var(--sumac) 40%, transparent), transparent 45%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-grain opacity-20 mix-blend-overlay"
        aria-hidden
      />

      <div
        className={`relative mx-auto max-w-4xl ${
          dir === "rtl" ? "text-right" : "text-left"
        }`}
      >
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs font-medium tracking-[0.22em] text-saffron uppercase sm:tracking-[0.28em]"
        >
          {t.services.eyebrow}
        </motion.p>
        <motion.h2
          initial={reduced ? false : { opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ delay: 0.06, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 font-display text-3xl leading-[1.1] text-balance sm:mt-5 sm:text-4xl md:text-6xl"
        >
          {t.services.title}
        </motion.h2>
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ delay: 0.14, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 max-w-2xl text-sm leading-relaxed text-bg-cream/70 sm:mt-6 sm:text-base md:text-lg"
        >
          {t.services.body}
        </motion.p>
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ delay: 0.22, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 sm:mt-10"
        >
          <Link
            href="/shop"
            className="touch-manipulation inline-flex h-12 w-full items-center justify-center rounded-full bg-saffron px-7 text-sm font-medium text-bg-charcoal transition-colors duration-200 hover:bg-saffron/90 sm:w-auto"
          >
            {t.services.cta}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
