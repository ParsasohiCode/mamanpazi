"use client";

import { BrandImage } from "@/components/ui/BrandImage";
import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { FOOD_IMAGES, LANDING_DISHES } from "@/lib/foodImages";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";

/** Static fallback equivalent — same photo chapters, no scroll-linked motion. */
export function HeroFallback() {
  const { t, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();

  return (
    <div>
      <section className="relative flex min-h-[100dvh] items-end overflow-hidden">
        <BrandImage
          src={FOOD_IMAGES.jeweledRice}
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(33,23,18,0.72) 0%, rgba(33,23,18,0.25) 50%, rgba(33,23,18,0.3) 100%)",
          }}
          aria-hidden
        />
        <div
          className={`relative z-10 px-6 pb-16 md:px-12 md:pb-20 ${
            dir === "rtl" ? "text-right" : "text-left"
          }`}
        >
          <p className="font-display text-5xl text-bg-cream md:text-7xl">
            {t.brand}
          </p>
          <p className="mt-4 max-w-md text-lg text-bg-cream/80">{t.tagline}</p>
          <div
            className={`mt-8 flex flex-wrap gap-3 ${
              dir === "rtl" ? "flex-row-reverse" : ""
            }`}
          >
            <Link
              href="/shop"
              className="inline-flex h-12 items-center rounded-full bg-saffron px-7 text-sm font-medium text-bg-charcoal"
            >
              {t.hero.primaryCta}
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center rounded-full border border-bg-cream/35 px-7 text-sm font-medium text-bg-cream"
            >
              {t.hero.secondaryCta}
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-16 sm:grid-cols-2 md:px-12">
        {LANDING_DISHES.map((dish, i) => {
          const copy = t.hero.moments[dish.momentKey];
          return (
            <motion.div
              key={dish.id}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 * i }}
              className="overflow-hidden"
            >
              <div className="relative h-48">
                <BrandImage
                  src={FOOD_IMAGES[dish.id]}
                  alt={copy.title}
                  fill
                  className="object-cover"
                  sizes="50vw"
                />
              </div>
              <div className={`p-4 ${dir === "rtl" ? "text-right" : "text-left"}`}>
                <h2 className="font-display text-xl text-bg-charcoal">
                  {copy.title}
                </h2>
                <p className="mt-1 text-sm text-limoo/70">{copy.body}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
