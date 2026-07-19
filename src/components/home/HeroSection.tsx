"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { CalendarHeart, ShoppingBag } from "lucide-react";
import { BrandImage } from "@/components/ui/BrandImage";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";

const HERO_SLIDES = [
  {
    src: "/images/food/5972971930509839877.jpg",
    alt: "Homemade Persian feast",
  },
  {
    src: "/images/food/herb-kitchen.png",
    alt: "Persian herb kitchen pantry",
  },
  {
    src: "/images/food/5972947535095598519.jpg",
    alt: "Assorted Persian dolmeh",
  },
] as const;

const AUTO_MS = 5200;

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? "100%" : "-100%",
    opacity: 0.55,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? "-28%" : "28%",
    opacity: 0,
  }),
};

/** Full-bleed home hero — photos are the section background; copy sits on top. */
export function HeroSection() {
  const { t, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [slideDir, setSlideDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const len = HERO_SLIDES.length;
  const slide = HERO_SLIDES[index]!;

  const go = useCallback(
    (next: number, direction?: number) => {
      const normalized = ((next % len) + len) % len;
      if (normalized === index) return;
      let d = direction;
      if (d == null) {
        const fwd = (normalized - index + len) % len;
        const bwd = (index - normalized + len) % len;
        d = fwd <= bwd ? 1 : -1;
      }
      setSlideDir(d);
      setIndex(normalized);
    },
    [index, len],
  );

  useEffect(() => {
    if (reduced || paused || len < 2) return;
    const id = window.setInterval(() => go(index + 1, 1), AUTO_MS);
    return () => window.clearInterval(id);
  }, [go, index, len, paused, reduced]);

  function onTouchStart(e: React.TouchEvent) {
    touchX.current = e.touches[0]?.clientX ?? null;
    setPaused(true);
  }

  function onTouchEnd(e: React.TouchEvent) {
    if (touchX.current == null) {
      setPaused(false);
      return;
    }
    const end = e.changedTouches[0]?.clientX ?? touchX.current;
    const delta = end - touchX.current;
    touchX.current = null;
    setPaused(false);
    if (Math.abs(delta) < 44) return;
    // RTL: swipe left advances feels natural as next
    const forward = dir === "rtl" ? delta > 0 : delta < 0;
    go(index + (forward ? 1 : -1), forward ? 1 : -1);
  }

  return (
    <section
      className="relative isolate min-h-[100svh] min-h-[36rem] overflow-hidden"
      aria-label={t.brand}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Full-bleed photo track */}
      <div
        className="absolute inset-0 bg-bg-charcoal"
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured dishes"
      >
        <AnimatePresence initial={false} custom={slideDir}>
          <motion.div
            key={slide.src}
            custom={slideDir}
            variants={reduced ? undefined : slideVariants}
            initial={reduced ? { opacity: 0 } : "enter"}
            animate={reduced ? { opacity: 1 } : "center"}
            exit={reduced ? { opacity: 0 } : "exit"}
            transition={
              reduced
                ? { duration: 0.2 }
                : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
            }
            className="absolute inset-0"
          >
            <BrandImage
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index === 0}
              quality={90}
              className="object-cover object-center"
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Readability scrim — heavier behind the copy */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            dir === "rtl"
              ? "linear-gradient(255deg, color-mix(in srgb, var(--bg-charcoal) 72%, transparent) 0%, color-mix(in srgb, var(--bg-charcoal) 42%, transparent) 42%, color-mix(in srgb, var(--bg-charcoal) 18%, transparent) 68%, color-mix(in srgb, var(--bg-charcoal) 35%, transparent) 100%), linear-gradient(to top, color-mix(in srgb, var(--bg-charcoal) 55%, transparent) 0%, transparent 42%)"
              : "linear-gradient(105deg, color-mix(in srgb, var(--bg-charcoal) 72%, transparent) 0%, color-mix(in srgb, var(--bg-charcoal) 42%, transparent) 42%, color-mix(in srgb, var(--bg-charcoal) 18%, transparent) 68%, color-mix(in srgb, var(--bg-charcoal) 35%, transparent) 100%), linear-gradient(to top, color-mix(in srgb, var(--bg-charcoal) 55%, transparent) 0%, transparent 42%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-grain opacity-25 mix-blend-overlay"
        aria-hidden
      />

      {/* Copy + CTAs */}
      <div
        className="relative z-10 flex min-h-[100svh] min-h-[36rem] flex-col justify-end pb-12 pt-site-header sm:justify-center sm:pb-16 sm:pt-[calc(var(--site-header-offset)+1.5rem)] lg:pb-20"
        style={{ paddingInline: "var(--site-gutter)" }}
      >
        <div
          dir={dir}
          className="mx-auto flex w-full max-w-[var(--site-max)] flex-col items-start text-start"
        >
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2.5 sm:gap-3"
          >
            <BrandLogo href={false} size={48} priority alt="" />
            <p className="font-display text-[1.55rem] leading-none text-saffron sm:text-4xl lg:text-5xl">
              {t.brand}
            </p>
          </motion.div>

          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 max-w-xl font-display text-[1.65rem] leading-[1.12] text-bg-cream text-balance sm:mt-4 sm:text-4xl sm:leading-[1.1] lg:text-5xl"
          >
            {t.hero.headline}
          </motion.h1>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 max-w-md text-sm leading-relaxed text-bg-cream/80 sm:mt-4 sm:text-base"
          >
            {t.tagline}
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 flex w-full flex-col gap-2.5 sm:mt-8 sm:w-auto sm:flex-row sm:gap-3"
          >
            <Link
              href="/shop"
              className="pressable inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-saffron px-7 text-sm font-medium text-bg-charcoal transition-colors hover:bg-saffron/90 sm:w-auto"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden />
              {t.hero.primaryCta}
            </Link>
            <Link
              href="/contact"
              className="pressable inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-bg-cream/35 bg-bg-cream/10 px-7 text-sm font-medium text-bg-cream backdrop-blur-sm transition-colors hover:border-saffron/50 hover:bg-bg-cream/18 sm:w-auto"
            >
              <CalendarHeart className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden />
              {t.hero.secondaryCta}
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
