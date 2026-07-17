"use client";

import { BrandImage } from "@/components/ui/BrandImage";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { FOOD_IMAGES } from "@/lib/foodImages";

const QUOTES = [
  {
    en: "The limoo smell alone — I was back in my grandmother's kitchen in Isfahan.",
    fa: "فقط بوی لیمو عمانی — برگشتم به آشپزخانه مادربزرگم در اصفهان.",
    name: { en: "Niloufar, Toronto", fa: "نیلوفر، تورنتو" },
    image: FOOD_IMAGES.herbKitchen,
  },
  {
    en: "Our Friday tahchin arrives still fragrant. Shipping that feels generous.",
    fa: "ته‌چین جمعه‌مان هنوز معطر می‌رسد. ارسالی که حس سخاوتمندانه دارد.",
    name: { en: "Arman, Vancouver", fa: "آرمان، ونکوور" },
    image: FOOD_IMAGES.saffronChicken,
  },
  {
    en: "Finally a spice drawer that looks like home, labeled so my kids can learn too.",
    fa: "بالاخره کشوی ادویه‌ای مثل خانه، با برچسب‌هایی که بچه‌ها هم یاد می‌گیرند.",
    name: { en: "Sara, Montreal", fa: "سارا، مونترال" },
    image: FOOD_IMAGES.jeweledRice,
  },
] as const;

export function Testimonials() {
  const { t, locale, dir } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = usePrefersReducedMotion();

  return (
    <section
      ref={ref}
      className="px-4 py-16 sm:px-6 sm:py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className={dir === "rtl" ? "text-right" : "text-left"}
        >
          <h2 className="font-display text-3xl text-bg-charcoal sm:text-4xl md:text-5xl">
            {t.testimonials.title}
          </h2>
          <p className="mt-3 max-w-xl text-sm text-limoo/75 sm:mt-4 sm:text-base">
            {t.testimonials.subtitle}
          </p>
        </motion.div>

        <div className="mt-10 grid gap-10 sm:mt-14 md:grid-cols-3 md:gap-8">
          {QUOTES.map((q, i) => (
            <motion.blockquote
              key={q.name.en}
              initial={reduced ? false : { opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{
                delay: reduced ? 0 : 0.1 * i,
                duration: 0.65,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={dir === "rtl" ? "text-right" : "text-left"}
            >
              <div className="relative mb-5 aspect-[16/10] overflow-hidden sm:mb-6">
                <BrandImage
                  src={q.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading="lazy"
                />
              </div>
              <p className="font-display text-lg leading-snug text-bg-charcoal text-balance sm:text-xl md:text-2xl">
                “{locale === "fa" ? q.fa : q.en}”
              </p>
              <footer className="mt-4 text-sm tracking-wide text-limoo/70 sm:mt-5">
                {locale === "fa" ? q.name.fa : q.name.en}
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
