"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px" });
  const reduced = usePrefersReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduced ? false : { opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function AboutPageContent() {
  const { t, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 80]);
  const heroOpacity = useTransform(
    scrollYProgress,
    [0, 0.85],
    [1, reduced ? 1 : 0.35],
  );

  const chapters = t.about.chapters;

  return (
    <div>
      <section
        ref={heroRef}
        className="relative flex min-h-[88dvh] items-end overflow-x-clip pt-site-header"
        style={{
          paddingInline: "var(--site-gutter)",
          paddingBottom: "clamp(3rem, 8vw, 5rem)",
        }}
      >
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="pointer-events-none absolute inset-0"
          aria-hidden
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(165deg, #211712 0%, #4A3B2A 42%, #9C3B2E 78%, #E2A227 120%)",
            }}
          />
          <div className="absolute inset-0 bg-grain opacity-30 mix-blend-overlay" />
        </motion.div>

        <div
          className={`relative z-10 mx-auto w-full max-w-4xl ${
            dir === "rtl" ? "text-right" : "text-left"
          }`}
        >
          <motion.p
            className="text-xs font-medium tracking-[0.22em] text-saffron uppercase"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {t.about.eyebrow}
          </motion.p>
          <motion.h1
            className="mt-4 font-display text-5xl leading-[1.08] text-bg-cream text-balance md:text-7xl"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {t.about.title}
          </motion.h1>
          <motion.p
            className="mt-6 max-w-xl text-lg leading-relaxed text-bg-cream/75"
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.75 }}
          >
            {t.about.lede}
          </motion.p>
        </div>
      </section>

      <section className="px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-3xl space-y-24 md:space-y-32">
          {chapters.map((chapter, i) => (
            <Reveal key={chapter.title} delay={0.04 * i}>
              <article className={dir === "rtl" ? "text-right" : "text-left"}>
                <p className="font-display text-5xl text-saffron/80 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-4 font-display text-3xl text-bg-charcoal md:text-4xl">
                  {chapter.title}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-limoo/75 md:text-lg">
                  {chapter.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-bg-charcoal px-6 py-24 text-bg-cream md:px-12 md:py-28">
        <Reveal className="mx-auto max-w-3xl">
          <blockquote
            className={`font-display text-3xl leading-snug text-balance md:text-4xl ${
              dir === "rtl" ? "text-right" : "text-left"
            }`}
          >
            “{t.about.quote}”
          </blockquote>
          <p
            className={`mt-6 text-sm tracking-wide text-saffron ${
              dir === "rtl" ? "text-right" : "text-left"
            }`}
          >
            — {t.about.quoteAttr}
          </p>
        </Reveal>
      </section>

      <section className="px-6 py-24 md:px-12 md:py-28">
        <Reveal
          className={`mx-auto max-w-3xl ${
            dir === "rtl" ? "text-right" : "text-left"
          }`}
        >
          <h2 className="font-display text-3xl text-bg-charcoal md:text-4xl">
            {t.about.ctaTitle}
          </h2>
          <p className="mt-4 max-w-xl text-limoo/70">{t.about.ctaBody}</p>
          <div
            className={`mt-8 flex flex-wrap gap-3 ${
              dir === "rtl" ? "flex-row-reverse" : ""
            }`}
          >
            <Link
              href="/shop"
              className="inline-flex h-12 items-center rounded-full bg-sumac px-6 text-sm text-bg-cream"
            >
              {t.cart.browseShop}
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center rounded-full border border-border/70 px-6 text-sm text-limoo"
            >
              {t.nav.contact}
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
