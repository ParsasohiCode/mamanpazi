"use client";

import { BrandImage } from "@/components/ui/BrandImage";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { FOOD_IMAGES } from "@/lib/foodImages";
import { cn } from "@/lib/utils";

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
    <section ref={ref} className="mf-section overflow-x-clip">
      <div className="mf-section-inner">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className={dir === "rtl" ? "text-right" : "text-left"}
        >
          <h2 className="font-display text-[1.65rem] leading-tight text-bg-charcoal sm:text-4xl md:text-5xl">
            {t.testimonials.title}
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-limoo/75 sm:mt-4 sm:text-base">
            {t.testimonials.subtitle}
          </p>
        </motion.div>

        <div
          className={cn(
            "-mx-[var(--site-gutter)] mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-[var(--site-gutter)] pb-1 [scrollbar-width:none] sm:mt-14 sm:gap-0 [&::-webkit-scrollbar]:hidden",
            "md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0",
            dir === "rtl" && "flex-row-reverse md:flex-row",
          )}
        >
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
              className={cn(
                "w-[78vw] max-w-[17.5rem] shrink-0 snap-center sm:max-w-[20rem] md:w-auto md:max-w-none",
                dir === "rtl" ? "text-right" : "text-left",
              )}
            >
              <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-xl shadow-[0_12px_28px_-14px_color-mix(in_srgb,var(--limoo)_22%,transparent)] sm:mb-6 sm:rounded-2xl">
                <BrandImage
                  src={q.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 78vw, 33vw"
                  loading="lazy"
                />
              </div>
              <p className="font-display text-base leading-snug text-bg-charcoal text-balance sm:text-xl md:text-2xl">
                “{locale === "fa" ? q.fa : q.en}”
              </p>
              <footer className="mt-3 text-xs tracking-wide text-limoo/70 sm:mt-5 sm:text-sm">
                {locale === "fa" ? q.name.fa : q.name.en}
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
