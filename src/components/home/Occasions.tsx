"use client";

import { BrandImage } from "@/components/ui/BrandImage";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { FOOD_IMAGES, type FoodDishId } from "@/lib/foodImages";

const OCCASION_META: {
  image: FoodDishId;
  href: string;
}[] = [
  { image: "saffronChicken", href: "/shop?category=desserts" },
  { image: "ghormehSabzi", href: "/shop?category=dishes" },
  { image: "herbKitchen", href: "/shop?category=fresh-herbs" },
  { image: "jeweledRice", href: "/shop?category=syrup" },
];

export function Occasions() {
  const { t, dir } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = usePrefersReducedMotion();

  return (
    <section ref={ref} className="mf-section">
      <div className="mf-section-inner">
        <div className={dir === "rtl" ? "text-right" : "text-left"}>
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-[0.6875rem] font-medium tracking-[0.18em] text-saffron uppercase sm:text-xs sm:tracking-[0.28em]"
          >
            {t.occasions.eyebrow}
          </motion.p>
          <motion.h2
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.06, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 font-display text-[1.65rem] leading-tight text-bg-charcoal text-balance sm:mt-4 sm:text-4xl md:text-5xl"
          >
            {t.occasions.title}
          </motion.h2>
        </div>

        <div className="mt-8 grid gap-3 sm:mt-14 sm:gap-6 md:grid-cols-2">
          {t.occasions.items.map((item, i) => {
            const meta = OCCASION_META[i];
            return (
              <motion.article
                key={item.title}
                initial={reduced ? false : { opacity: 0, y: 36 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{
                  delay: reduced ? 0 : 0.08 * i,
                  duration: 0.7,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Link
                  href={meta.href}
                  className="group relative block overflow-hidden rounded-xl shadow-[0_14px_36px_-16px_color-mix(in_srgb,var(--limoo)_28%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron sm:rounded-2xl"
                >
                  <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[4/3] md:aspect-[16/11]">
                    <BrandImage
                      src={FOOD_IMAGES[meta.image]}
                      alt=""
                      fill
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(42,24,16,0.9) 0%, rgba(42,24,16,0.35) 52%, rgba(42,24,16,0.12) 100%)",
                      }}
                      aria-hidden
                    />
                    <div
                      className={`absolute inset-0 flex flex-col justify-end p-4 sm:p-6 md:p-8 ${
                        dir === "rtl" ? "text-right" : "text-left"
                      }`}
                    >
                      <h3 className="font-display text-[1.35rem] leading-tight text-bg-cream sm:text-3xl md:text-4xl">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-3 max-w-md text-xs leading-relaxed text-bg-cream/75 sm:mt-3 sm:line-clamp-none sm:text-sm md:text-base">
                        {item.body}
                      </p>
                      <span className="mt-3 inline-flex min-h-10 items-center text-sm font-medium text-saffron transition-colors group-hover:text-bg-cream sm:mt-5 sm:min-h-11">
                        {item.cta}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
