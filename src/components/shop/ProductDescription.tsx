"use client";

import { motion } from "framer-motion";
import type { Product } from "@/types";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { cn } from "@/lib/utils";

type Props = {
  product: Product;
};

/**
 * Long-form product story — sits between add-to-cart and reviews.
 * Color psychology: warm charcoal for trust, saffron for appetite cues,
 * softer limoo for sustained reading, peach tip for “reward” after scrolling.
 * Tuned for iPhone: 17px body, generous leading, text-pretty, safe gutters.
 */
export function ProductDescription({ product }: Props) {
  const { t, locale, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();

  const story = product.story;
  const hook = story?.hook[locale] ?? null;
  const body =
    story?.body[locale] ??
    product.description[locale] ??
    product.short[locale];
  const tip = story?.tip[locale] ?? null;
  const paragraphs = body.split(/\n\n+/).filter(Boolean);

  return (
    <motion.section
      aria-labelledby="product-story-heading"
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "relative mt-10 overflow-hidden sm:mt-12",
        /* Full-bleed wash on mobile without breaking iPhone safe edges */
        "-mx-[var(--site-gutter)] px-[var(--site-gutter)]",
        "py-8 sm:py-10",
        "bg-[linear-gradient(165deg,color-mix(in_srgb,var(--peach)_55%,var(--bg-cream))_0%,var(--bg-cream)_48%,color-mix(in_srgb,var(--apricot)_18%,var(--bg-cream))_100%)]",
        dir === "rtl" ? "text-right" : "text-left",
      )}
    >
      {/* Soft accent rail — appetite cue without a card */}
      <div
        className={cn(
          "pointer-events-none absolute top-8 bottom-8 w-0.5 rounded-full opacity-70 sm:top-10 sm:bottom-10",
          dir === "rtl" ? "right-[var(--site-gutter)]" : "left-[var(--site-gutter)]",
        )}
        style={{
          background: `linear-gradient(180deg, ${product.accent} 0%, color-mix(in srgb, ${product.accent} 15%, transparent) 100%)`,
        }}
        aria-hidden
      />

      <div
        className={cn(
          "relative mx-auto max-w-[40rem]",
          dir === "rtl" ? "pr-4 sm:pr-5" : "pl-4 sm:pl-5",
        )}
      >
        <p
          id="product-story-heading"
          className="text-[0.6875rem] font-medium tracking-[0.2em] text-saffron uppercase"
        >
          {t.shop.storyLabel}
        </p>

        {hook ? (
          <h2
            className={cn(
              "mt-3 font-display text-[1.35rem] leading-[1.35] text-bg-charcoal text-pretty sm:text-[1.65rem] sm:leading-[1.3]",
              /* First line carries appetite + emotion — slightly warmer than body */
              "selection:bg-saffron/25 selection:text-bg-charcoal",
            )}
          >
            {hook}
          </h2>
        ) : null}

        <div className="mt-5 space-y-4 sm:mt-6 sm:space-y-5">
          {paragraphs.map((para, i) => (
            <p
              key={i}
              className={cn(
                /* 17px on phones — readable without iOS zoom quirks; long leading keeps eyes moving */
                "text-[1.0625rem] leading-[1.75] text-pretty break-words sm:text-[1.125rem] sm:leading-[1.8]",
                i === 0
                  ? "text-limoo/90"
                  : "text-limoo/72",
                "selection:bg-sumac/15 selection:text-bg-charcoal",
              )}
            >
              {para}
            </p>
          ))}
        </div>

        {tip ? (
          <aside
            className={cn(
              "mt-7 sm:mt-8",
              "rounded-2xl px-4 py-4 sm:px-5 sm:py-5",
              "bg-bg-charcoal/[0.04] ring-1 ring-border/50",
              "backdrop-blur-[1px]",
            )}
          >
            <p className="text-[0.6875rem] font-medium tracking-[0.16em] text-sumac uppercase">
              {t.shop.kitchenTip}
            </p>
            <p
              className={cn(
                "mt-2 text-[0.9375rem] leading-[1.65] text-bg-charcoal/88 text-pretty break-words sm:text-base sm:leading-[1.7]",
                "selection:bg-saffron/20",
              )}
            >
              {tip}
            </p>
          </aside>
        ) : null}
      </div>
    </motion.section>
  );
}
