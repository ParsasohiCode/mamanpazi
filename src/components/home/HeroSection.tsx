"use client";

import { BrandImage } from "@/components/ui/BrandImage";
import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarHeart, ShoppingBag } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { FOOD_IMAGES } from "@/lib/foodImages";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const { t, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();

  return (
    <section
      className="relative overflow-x-clip pt-site-header"
      aria-label={t.brand}
    >
      {/* Warm peach atmosphere — FOODEAT / Savoria inspired */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(165deg, color-mix(in srgb, var(--peach) 55%, white) 0%, var(--bg-cream) 42%, color-mix(in srgb, var(--apricot) 18%, var(--bg-cream)) 100%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at 85% 20%, color-mix(in srgb, var(--saffron) 22%, transparent), transparent 42%), radial-gradient(ellipse at 10% 90%, color-mix(in srgb, var(--sumac) 10%, transparent), transparent 40%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-grain opacity-20 mix-blend-overlay"
        aria-hidden
      />

      <div
        className={cn(
          "relative z-10 mx-auto grid max-w-[var(--site-max)] items-center gap-6 pb-9 pt-5 sm:gap-10 sm:pb-14 sm:pt-8 lg:grid-cols-2 lg:gap-12 lg:pb-16 lg:pt-10",
          dir === "rtl" && "lg:[direction:rtl]",
        )}
        style={{ paddingInline: "var(--site-gutter)" }}
      >
        <div
          className={cn(
            "order-2 flex flex-col lg:order-1",
            dir === "rtl" ? "items-end text-right" : "items-start text-left",
          )}
        >
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[1.4rem] leading-none text-saffron sm:text-3xl lg:text-4xl"
          >
            {t.brand}
          </motion.p>

          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2.5 max-w-xl font-display text-[1.55rem] leading-[1.15] text-bg-charcoal text-balance sm:mt-4 sm:text-4xl sm:leading-[1.12] lg:text-5xl"
          >
            {t.hero.headline}
          </motion.h1>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 max-w-md text-sm leading-relaxed text-limoo/75 sm:mt-5 sm:text-base"
          >
            {t.tagline}
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "mt-6 flex w-full flex-col gap-2.5 sm:mt-8 sm:w-auto sm:flex-row sm:gap-3",
              dir === "rtl" && "sm:flex-row-reverse",
            )}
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
              className="pressable inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-limoo/20 bg-bg-cream/60 px-7 text-sm font-medium text-bg-charcoal backdrop-blur-sm transition-colors hover:border-saffron/35 hover:bg-peach/50 sm:w-auto"
            >
              <CalendarHeart className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden />
              {t.hero.secondaryCta}
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 relative mx-auto w-full max-w-[15.5rem] sm:max-w-[22rem] lg:order-2 lg:max-w-none"
        >
          <div
            className="pointer-events-none absolute -inset-4 rounded-full opacity-70 sm:-inset-8"
            style={{
              background:
                "radial-gradient(circle, color-mix(in srgb, var(--saffron) 28%, transparent) 0%, transparent 68%)",
            }}
            aria-hidden
          />
          <motion.div
            className="relative aspect-square overflow-hidden rounded-full border-[6px] border-[color-mix(in_srgb,var(--bg-cream)_85%,white)] shadow-[0_24px_50px_-18px_color-mix(in_srgb,var(--limoo)_35%,transparent)]"
            animate={
              reduced
                ? undefined
                : { y: [0, -8, 0] }
            }
            transition={
              reduced
                ? undefined
                : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <BrandImage
              src={FOOD_IMAGES.jeweledRice}
              alt=""
              fill
              priority
              quality={88}
              className="object-cover"
              sizes="(max-width: 1024px) 70vw, 40vw"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
