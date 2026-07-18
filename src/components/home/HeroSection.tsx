"use client";

import { BrandImage } from "@/components/ui/BrandImage";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { FOOD_IMAGES } from "@/lib/foodImages";

export function HeroSection() {
  const { t, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", reduced ? "0%" : "18%"],
  );
  const imageScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, reduced ? 1 : 1.08],
  );
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.55],
    [1, reduced ? 1 : 0],
  );
  const contentY = useTransform(
    scrollYProgress,
    [0, 0.55],
    [0, reduced ? 0 : 36],
  );

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] min-h-[32.5rem] overflow-x-clip lg:min-h-[100dvh]"
      aria-label={t.brand}
    >
      <motion.div
        className="absolute inset-0"
        style={{ y: imageY, scale: imageScale }}
      >
        <BrandImage
          src={FOOD_IMAGES.jeweledRice}
          alt=""
          fill
          priority
          quality={85}
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(33,23,18,0.82) 0%, rgba(33,23,18,0.28) 42%, rgba(33,23,18,0.4) 100%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-grain opacity-25 mix-blend-overlay"
        aria-hidden
      />

      <motion.div
        style={{
          opacity: contentOpacity,
          y: contentY,
          paddingInline: "var(--site-gutter)",
        }}
        className={`relative z-10 flex min-h-[inherit] flex-col justify-end pb-24 pt-site-header sm:pb-28 ${
          dir === "rtl" ? "items-end text-right" : "items-start text-left"
        }`}
      >
        <div className="w-full max-w-2xl">
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-display leading-[1.05] text-bg-cream"
            style={{ fontSize: "var(--text-display)" }}
          >
            {t.brand}
          </motion.p>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 max-w-lg leading-relaxed text-bg-cream/80"
            style={{ fontSize: "var(--text-body)" }}
          >
            {t.tagline}
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className={`mt-7 flex w-full flex-col gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center ${
              dir === "rtl" ? "sm:flex-row-reverse" : ""
            }`}
          >
            <Link
              href="/shop"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-saffron px-7 text-sm font-medium text-bg-charcoal transition-colors duration-200 hover:bg-saffron/90 active:bg-saffron/80 sm:w-auto"
            >
              {t.hero.primaryCta}
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-bg-cream/35 bg-bg-cream/10 px-7 text-sm font-medium text-bg-cream backdrop-blur-sm transition-colors duration-200 hover:bg-bg-cream/20 active:bg-bg-cream/25 sm:w-auto"
            >
              {t.hero.secondaryCta}
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
