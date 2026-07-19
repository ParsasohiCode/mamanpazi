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
  const heroY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 48]);

  const chapters = t.about.chapters;

  return (
    <div className="relative overflow-x-clip">
      <section
        ref={heroRef}
        className="relative flex min-h-[70svh] items-end overflow-x-clip pt-site-header sm:min-h-[78svh]"
        style={{
          paddingInline: "var(--site-gutter)",
          paddingBottom: "clamp(2.5rem, 7vw, 4.5rem)",
        }}
      >
        <motion.div
          style={{ y: heroY }}
          className="pointer-events-none absolute inset-0"
          aria-hidden
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(165deg, color-mix(in srgb, var(--peach) 55%, white) 0%, var(--bg-cream) 45%, color-mix(in srgb, var(--apricot) 16%, var(--bg-cream)) 100%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-50"
            style={{
              background:
                "radial-gradient(ellipse at 85% 15%, color-mix(in srgb, var(--saffron) 22%, transparent), transparent 45%), radial-gradient(ellipse at 10% 80%, color-mix(in srgb, var(--sumac) 10%, transparent), transparent 40%)",
            }}
          />
          <div className="absolute inset-0 bg-grain opacity-20 mix-blend-overlay" />
        </motion.div>

        <div
          className={`relative z-10 mx-auto w-full max-w-4xl ${
            dir === "rtl" ? "text-right" : "text-left"
          }`}
        >
          <motion.p
            className="text-[0.6875rem] font-medium tracking-[0.2em] text-saffron uppercase"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {t.about.eyebrow}
          </motion.p>
          <motion.h1
            className="mt-3 font-display text-4xl leading-[1.1] text-bg-charcoal text-balance sm:text-5xl md:text-6xl"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {t.about.title}
          </motion.h1>
          <motion.p
            className="mt-5 max-w-xl text-base leading-relaxed text-limoo/75 sm:text-lg"
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.75 }}
          >
            {t.about.lede}
          </motion.p>
        </div>
      </section>

      <section
        className="relative py-[clamp(3rem,8vw,5rem)]"
        style={{ paddingInline: "var(--site-gutter)" }}
      >
        <div className="mx-auto max-w-3xl space-y-16 sm:space-y-20 md:space-y-24">
          {chapters.map((chapter, i) => (
            <Reveal key={chapter.title} delay={0.04 * i}>
              <article
                className={`rounded-2xl border border-[color-mix(in_srgb,var(--limoo)_10%,transparent)] bg-[linear-gradient(165deg,color-mix(in_srgb,var(--peach)_35%,white),color-mix(in_srgb,var(--bg-cream)_90%,white))] p-5 shadow-[0_12px_32px_-16px_color-mix(in_srgb,var(--limoo)_18%,transparent)] sm:p-7 md:p-8 ${
                  dir === "rtl" ? "text-right" : "text-left"
                }`}
              >
                <p className="text-sm font-medium tabular-nums tracking-wide text-saffron">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-3 font-display text-2xl text-bg-charcoal sm:text-3xl md:text-4xl">
                  {chapter.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-limoo/75 sm:text-base md:text-lg">
                  {chapter.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-x-clip bg-sumac px-6 py-16 text-bg-cream sm:py-20 md:px-12 md:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse at 20% 0%, color-mix(in srgb, var(--saffron) 50%, transparent), transparent 50%)",
          }}
          aria-hidden
        />
        <Reveal className="relative mx-auto max-w-3xl">
          <blockquote
            className={`font-display text-2xl leading-snug text-balance sm:text-3xl md:text-4xl ${
              dir === "rtl" ? "text-right" : "text-left"
            }`}
          >
            “{t.about.quote}”
          </blockquote>
          <p
            className={`mt-5 text-sm tracking-wide text-peach ${
              dir === "rtl" ? "text-right" : "text-left"
            }`}
          >
            — {t.about.quoteAttr}
          </p>
        </Reveal>
      </section>

      <section
        className="relative py-[clamp(3rem,8vw,5rem)]"
        style={{ paddingInline: "var(--site-gutter)" }}
      >
        <Reveal
          className={`mx-auto max-w-3xl ${
            dir === "rtl" ? "text-right" : "text-left"
          }`}
        >
          <h2 className="font-display text-3xl text-bg-charcoal md:text-4xl">
            {t.about.ctaTitle}
          </h2>
          <p className="mt-4 max-w-xl text-sm text-limoo/70 sm:text-base">
            {t.about.ctaBody}
          </p>
          <div
            className={`mt-8 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-3 ${
              dir === "rtl" ? "sm:flex-row-reverse" : ""
            }`}
          >
            <Link
              href="/shop"
              className="pressable inline-flex min-h-12 w-full items-center justify-center rounded-full bg-saffron px-6 text-sm font-medium text-bg-charcoal transition-colors hover:bg-saffron/90 sm:w-auto"
            >
              {t.cart.browseShop}
            </Link>
            <Link
              href="/contact"
              className="pressable inline-flex min-h-12 w-full items-center justify-center rounded-full border border-limoo/20 bg-bg-cream/70 px-6 text-sm font-medium text-bg-charcoal transition-colors hover:border-saffron/35 hover:bg-peach/40 sm:w-auto"
            >
              {t.nav.contact}
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
