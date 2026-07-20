"use client";

import { BrandImage } from "@/components/ui/BrandImage";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { FOOD_IMAGES } from "@/lib/foodImages";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  {
    id: "dishes",
    href: "/shop?category=dishes",
    image: FOOD_IMAGES.ghormehSabzi,
    en: "Dishes",
    fa: "غذاها",
  },
  {
    id: "fresh-herbs",
    href: "/shop?category=fresh-herbs",
    image: FOOD_IMAGES.herbKitchen,
    en: "Fresh herbs",
    fa: "سبزیجات تازه",
  },
  {
    id: "desserts",
    href: "/shop?category=desserts",
    image: FOOD_IMAGES.saffronChicken,
    en: "Desserts",
    fa: "دسرها",
  },
  {
    id: "jam",
    href: "/shop?category=jam",
    image: "/images/food/5970818348008279689.jpg",
    en: "Jam",
    fa: "مربا",
  },
  {
    id: "pickles-torshi",
    href: "/shop?category=pickles-torshi",
    image: FOOD_IMAGES.herbKitchen,
    en: "Pickles / Torshi",
    fa: "ترشی",
  },
  {
    id: "syrup",
    href: "/shop?category=syrup",
    image: FOOD_IMAGES.jeweledRice,
    en: "Syrup",
    fa: "شربت",
  },
] as const;

/** Circular category browse — 2×2 on mobile, row on desktop. */
export function CategoryTeasers() {
  const { t, locale, dir } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = usePrefersReducedMotion();

  return (
    <section
      ref={ref}
      className="mf-section relative overflow-x-clip border-y border-[color-mix(in_srgb,var(--limoo)_8%,transparent)] bg-[color-mix(in_srgb,var(--peach)_42%,var(--bg-cream))]"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 60% at 12% 20%, color-mix(in srgb, var(--apricot) 32%, transparent), transparent 55%), radial-gradient(ellipse 50% 45% at 92% 85%, color-mix(in srgb, var(--saffron) 16%, transparent), transparent 50%), linear-gradient(165deg, color-mix(in srgb, white 35%, transparent), transparent 45%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-grain opacity-[0.22] mix-blend-overlay"
        aria-hidden
      />

      <div className="relative mf-section-inner">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className={dir === "rtl" ? "text-right" : "text-left"}
        >
          <h2 className="font-display text-[1.65rem] leading-tight text-bg-charcoal sm:text-4xl">
            {t.categories.title}
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-limoo/70 sm:mt-3 sm:text-base">
            {t.categories.subtitle}
          </p>
        </motion.div>

        <div className="mt-7 grid grid-cols-2 gap-x-3 gap-y-6 sm:mt-10 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-6 lg:gap-y-0 lg:gap-5">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{
                delay: reduced ? 0 : 0.06 * i,
                duration: 0.55,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="min-w-0"
            >
              <Link
                href={cat.href}
                className={cn(
                  "group flex w-full flex-col items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2 focus-visible:ring-offset-[color-mix(in_srgb,var(--peach)_42%,var(--bg-cream))]",
                )}
              >
                <span className="relative flex h-[5.5rem] w-[5.5rem] items-center justify-center rounded-full bg-[linear-gradient(165deg,color-mix(in_srgb,var(--peach)_50%,white),color-mix(in_srgb,var(--bg-cream)_80%,white))] shadow-[0_12px_28px_-10px_color-mix(in_srgb,var(--limoo)_24%,transparent)] ring-1 ring-[color-mix(in_srgb,var(--limoo)_8%,transparent)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-active:scale-[0.97] sm:h-[6.75rem] sm:w-[6.75rem] lg:h-36 lg:w-36">
                  <span className="relative h-[78%] w-[78%] overflow-hidden rounded-full">
                    <BrandImage
                      src={cat.image}
                      alt=""
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="144px"
                      loading="lazy"
                    />
                  </span>
                </span>
                <span className="mt-2.5 line-clamp-2 text-center text-[0.75rem] font-medium leading-snug text-bg-charcoal sm:mt-3.5 sm:text-sm">
                  {locale === "fa" ? cat.fa : cat.en}
                </span>
                <span className="mt-0.5 text-[0.65rem] text-saffron sm:text-xs">
                  {t.categories.cta}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
