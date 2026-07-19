"use client";

import { BrandImage } from "@/components/ui/BrandImage";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import {
  useLiteScrollEffects,
  usePrefersReducedMotion,
} from "@/lib/motion/reducedMotion";
import { FOOD_IMAGES } from "@/lib/foodImages";

export function MadeWithLove() {
  const { t, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const lite = useLiteScrollEffects();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-10% 0px" });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    [lite ? "0%" : "-8%", lite ? "0%" : "8%"],
  );

  return (
    <>
      <section
        ref={sectionRef}
        className="relative min-h-[58svh] overflow-x-clip sm:min-h-[80svh] lg:min-h-[85dvh]"
      >
        <motion.div className="absolute inset-0" style={{ y: imageY }}>
          <div className="absolute inset-0 scale-110">
            <BrandImage
              src={FOOD_IMAGES.herbKitchen}
              alt=""
              fill
              className="object-cover"
              sizes="100vw"
              loading="lazy"
            />
          </div>
        </motion.div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(33,23,18,0.9) 0%, rgba(33,23,18,0.5) 48%, rgba(33,23,18,0.55) 100%)",
          }}
          aria-hidden
        />

        <div
          className={`relative z-10 mx-auto flex min-h-[58svh] w-full max-w-[var(--site-max)] flex-col justify-end py-10 sm:min-h-[80svh] sm:py-[clamp(3rem,8vw,6rem)] lg:min-h-[85dvh] ${
            dir === "rtl" ? "items-end text-right" : "items-start text-left"
          }`}
          style={{ paddingInline: "var(--site-gutter)" }}
        >
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="text-[0.6875rem] font-medium tracking-[0.18em] text-saffron uppercase sm:text-caption sm:tracking-[0.22em]"
          >
            {t.promise.eyebrow}
          </motion.p>
          <motion.h2
            initial={reduced ? false : { opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.08, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 max-w-[18ch] font-display text-[2rem] leading-[1.1] text-bg-cream text-balance sm:mt-4 sm:max-w-none sm:text-[clamp(2.25rem,8vw,5.5rem)] sm:leading-[1.08]"
          >
            {t.promise.title}
          </motion.h2>
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.16, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 max-w-xl text-sm leading-relaxed text-bg-cream/75 sm:mt-5 sm:text-base"
          >
            {t.promise.body}
          </motion.p>
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.24, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 w-full sm:mt-10 sm:w-auto"
          >
            <Link
              href="/shop"
              className="touch-manipulation inline-flex h-12 w-full items-center justify-center rounded-full bg-saffron px-7 text-sm font-medium text-bg-charcoal transition-colors duration-200 hover:bg-saffron/90 sm:w-auto"
            >
              {t.promise.cta}
            </Link>
          </motion.div>
        </div>
      </section>

      <PlanYourTable />
    </>
  );
}

function PlanYourTable() {
  const { t, dir } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px" });
  const reduced = usePrefersReducedMotion();

  return (
    <section
      ref={ref}
      className="relative overflow-x-clip bg-sumac text-bg-cream"
      style={{ paddingInline: "var(--site-gutter)" }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 20% 0%, color-mix(in srgb, var(--saffron) 55%, transparent), transparent 50%), radial-gradient(ellipse at 90% 100%, color-mix(in srgb, var(--bg-charcoal) 25%, transparent), transparent 45%)",
        }}
        aria-hidden
      />

      <div
        className={`relative mx-auto max-w-3xl py-10 sm:py-16 ${
          dir === "rtl" ? "text-right" : "text-left"
        }`}
      >
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-[0.6875rem] font-medium tracking-[0.18em] text-peach uppercase sm:tracking-[0.2em]"
        >
          {t.planCta.eyebrow}
        </motion.p>
        <motion.h2
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ delay: 0.06, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 font-display text-[1.65rem] leading-tight text-bg-cream sm:text-4xl"
        >
          {t.planCta.title}
        </motion.h2>
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ delay: 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 max-w-xl text-sm leading-relaxed text-bg-cream/80 sm:mt-5 sm:text-base"
        >
          {t.planCta.body}
        </motion.p>
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ delay: 0.2, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className={`mt-7 flex w-full flex-col gap-2.5 sm:mt-9 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-3 ${
            dir === "rtl" ? "sm:flex-row-reverse" : ""
          }`}
        >
          <Link
            href="/contact"
            className="pressable inline-flex min-h-12 w-full items-center justify-center rounded-full bg-bg-cream px-7 text-sm font-medium text-bg-charcoal transition-colors hover:bg-peach sm:w-auto"
          >
            {t.planCta.primary}
          </Link>
          <Link
            href="/shop"
            className="pressable inline-flex min-h-12 w-full items-center justify-center rounded-full border border-bg-cream/40 px-7 text-sm font-medium text-bg-cream transition-colors hover:bg-bg-cream/10 sm:w-auto"
          >
            {t.planCta.secondary}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
