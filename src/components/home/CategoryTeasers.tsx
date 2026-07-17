"use client";

import Image from "next/image";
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
    <section ref={ref} className="relative px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className={dir === "rtl" ? "text-right" : "text-left"}
        >
          <h2 className="font-display text-4xl text-bg-charcoal md:text-5xl">
            {t.categories.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-limoo/75">
            {t.categories.subtitle}
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
                className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
              >
                <div className="relative mb-4 aspect-[4/5] overflow-hidden rounded-2xl shadow-warm transition-[box-shadow,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:shadow-lift">
                  <Image
                    src={cat.image}
                    alt={locale === "fa" ? cat.fa : cat.en}
                    fill
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div
                  className={`flex items-baseline justify-between gap-3 ${
                    dir === "rtl" ? "flex-row-reverse" : ""
                  }`}
                >
                  <h3 className="font-display text-xl text-bg-charcoal">
                    {locale === "fa" ? cat.fa : cat.en}
                  </h3>
                  <span className="text-sm text-saffron">{t.categories.cta}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
