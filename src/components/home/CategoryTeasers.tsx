"use client";

import { BrandImage } from "@/components/ui/BrandImage";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { FOOD_IMAGES } from "@/lib/foodImages";

const CATEGORIES = [
  {
    id: "rice",
    href: "/shop?category=rice",
    image: FOOD_IMAGES.jeweledRice,
    en: "Rice & grains",
    fa: "برنج و غلات",
  },
  {
    id: "saffron",
    href: "/shop?category=saffron",
    image: FOOD_IMAGES.saffronChicken,
    en: "Saffron kitchen",
    fa: "آشپزخانه زعفران",
  },
  {
    id: "spices",
    href: "/shop?category=spices",
    image: FOOD_IMAGES.herbKitchen,
    en: "Spices & herbs",
    fa: "ادویه و گیاهان",
  },
  {
    id: "sweets",
    href: "/shop?category=sweets",
    image: FOOD_IMAGES.ghormehSabzi,
    en: "Homemade table",
    fa: "سفره خونگی",
  },
] as const;

export function CategoryTeasers() {
  const { t, locale, dir } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px" });
  const reduced = usePrefersReducedMotion();

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-limoo/[0.06] px-4 py-16 sm:px-6 sm:py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className={dir === "rtl" ? "text-right" : "text-left"}
        >
          <h2 className="font-display text-3xl text-bg-charcoal sm:text-4xl md:text-5xl">
            {t.categories.title}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-limoo/75 sm:mt-4 sm:text-base">
            {t.categories.subtitle}
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-2 gap-2 sm:mt-14 sm:gap-3 lg:grid-cols-4">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={reduced ? false : { opacity: 0, y: 36 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{
                delay: reduced ? 0 : 0.08 * i,
                duration: 0.65,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Link
                href={cat.href}
                className="group relative block aspect-[3/4] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
              >
                <BrandImage
                  src={cat.image}
                  alt={locale === "fa" ? cat.fa : cat.en}
                  fill
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(33,23,18,0.8) 0%, rgba(33,23,18,0.15) 55%, transparent 100%)",
                  }}
                  aria-hidden
                />
                <div
                  className={`absolute inset-x-0 bottom-0 p-3 sm:p-5 ${
                    dir === "rtl" ? "text-right" : "text-left"
                  }`}
                >
                  <h3 className="font-display text-base text-bg-cream sm:text-xl md:text-2xl">
                    {locale === "fa" ? cat.fa : cat.en}
                  </h3>
                  <span className="mt-1 inline-block text-xs text-saffron transition-colors group-hover:text-bg-cream sm:mt-2 sm:text-sm">
                    {t.categories.cta}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
