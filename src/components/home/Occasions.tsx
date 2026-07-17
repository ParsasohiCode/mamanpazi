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
  { image: "saffronChicken", href: "/shop?category=saffron" },
  { image: "ghormehSabzi", href: "/contact" },
  { image: "herbKitchen", href: "/shop?category=spices" },
  { image: "jeweledRice", href: "/shop" },
];

export function Occasions() {
  const { t, dir } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = usePrefersReducedMotion();

  return (
    <section
      ref={ref}
      className="safe-px px-4 py-16 sm:px-6 sm:py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className={dir === "rtl" ? "text-right" : "text-left"}>
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs font-medium tracking-[0.22em] text-saffron uppercase sm:tracking-[0.28em]"
          >
            {t.occasions.eyebrow}
          </motion.p>
          <motion.h2
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.06, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 font-display text-3xl text-bg-charcoal text-balance sm:text-4xl md:text-5xl"
          >
            {t.occasions.title}
          </motion.h2>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-6 md:grid-cols-2">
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
                  className="group relative block overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                >
                  <div className="relative aspect-[5/4] overflow-hidden sm:aspect-[4/3] md:aspect-[16/11]">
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
                          "linear-gradient(to top, rgba(33,23,18,0.85) 0%, rgba(33,23,18,0.25) 55%, rgba(33,23,18,0.15) 100%)",
                      }}
                      aria-hidden
                    />
                    <div
                      className={`absolute inset-0 flex flex-col justify-end p-5 sm:p-6 md:p-8 ${
                        dir === "rtl" ? "text-right" : "text-left"
                      }`}
                    >
                      <h3 className="font-display text-2xl text-bg-cream sm:text-3xl md:text-4xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-bg-cream/75 sm:mt-3 md:text-base">
                        {item.body}
                      </p>
                      <span className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-saffron transition-colors group-hover:text-bg-cream sm:mt-5">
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
