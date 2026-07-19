"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";
import { useMemo, useRef } from "react";
import { BrandImage } from "@/components/ui/BrandImage";
import { resolveProductImage } from "@/lib/foodImages";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { filterAndSortProducts, formatPrice } from "@/lib/products";
import { cn } from "@/lib/utils";

function discountPercent(price: number, compareAt?: number) {
  if (typeof compareAt !== "number" || compareAt <= price) return null;
  return Math.round(((compareAt - price) / compareAt) * 100);
}

export function PopularDishes() {
  const { t, locale, dir } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = usePrefersReducedMotion();

  const dishes = useMemo(
    () =>
      filterAndSortProducts({ category: "all", sort: "featured" }).slice(0, 4),
    [],
  );

  return (
    <section
      ref={ref}
      className="mf-section relative overflow-x-clip bg-[linear-gradient(180deg,color-mix(in_srgb,var(--bg-cream)_88%,white)_0%,color-mix(in_srgb,var(--peach)_35%,white)_48%,var(--bg-cream)_100%)]"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 88% 8%, color-mix(in srgb, var(--saffron) 20%, transparent), transparent 58%), radial-gradient(ellipse 55% 50% at 8% 92%, color-mix(in srgb, var(--apricot) 28%, transparent), transparent 55%), radial-gradient(ellipse 40% 35% at 50% 50%, color-mix(in srgb, var(--peach) 40%, transparent), transparent 70%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-grain opacity-[0.18] mix-blend-overlay"
        aria-hidden
      />

      <div className="relative mf-section-inner">
        <div
          dir={dir}
          className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4"
        >
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="text-start"
          >
            <p className="text-[0.6875rem] font-medium tracking-[0.2em] text-saffron uppercase">
              {t.popular.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-[1.65rem] leading-tight text-bg-charcoal text-balance sm:text-4xl">
              {t.popular.title}
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-limoo/70 sm:text-base">
              {t.popular.subtitle}
            </p>
          </motion.div>

          <Link
            href="/shop"
            className="pressable hidden min-h-11 shrink-0 items-center rounded-full border border-limoo/15 bg-bg-cream/80 px-5 text-sm font-medium text-bg-charcoal transition-colors hover:border-saffron/40 hover:bg-peach/40 sm:inline-flex"
          >
            {t.popular.viewAll}
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-10 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {dishes.map((product, i) => {
            const pct = discountPercent(
              product.price,
              product.compareAtPrice,
            );
            const onSale =
              typeof product.compareAtPrice === "number" &&
              product.compareAtPrice > product.price;
            const img = resolveProductImage(
              product.category,
              product.slug,
              product.image,
            );

            return (
              <motion.article
                key={product.id}
                initial={reduced ? false : { opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{
                  delay: reduced ? 0 : 0.07 * i,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="min-w-0"
              >
                <Link
                  href={`/shop/${product.slug}`}
                  className={cn(
                    "group flex h-full flex-col overflow-hidden rounded-xl sm:rounded-2xl",
                    "border border-[color-mix(in_srgb,var(--limoo)_10%,transparent)]",
                    "bg-[linear-gradient(180deg,color-mix(in_srgb,var(--peach)_40%,white),color-mix(in_srgb,var(--bg-cream)_92%,white))]",
                    "shadow-[0_10px_28px_-12px_color-mix(in_srgb,var(--limoo)_20%,transparent)]",
                    "transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    "hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-12px_color-mix(in_srgb,var(--limoo)_26%,transparent)]",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron",
                  )}
                >
                  <div className="relative mx-auto mt-3 aspect-square w-[78%] overflow-hidden rounded-full bg-peach/50 sm:mt-5 sm:w-[72%]">
                    <BrandImage
                      src={img}
                      alt=""
                      fill
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      sizes="(max-width: 640px) 40vw, (max-width: 1024px) 22vw, 18vw"
                      loading="lazy"
                    />
                  </div>

                  <div
                    dir={dir}
                    className={cn(
                      "flex flex-1 flex-col gap-1.5 px-2.5 pt-3 pb-3 sm:gap-2 sm:px-4 sm:pt-4 sm:pb-5",
                      dir === "rtl" ? "items-end text-right" : "items-start text-left",
                    )}
                  >
                    <h3 className="w-full line-clamp-2 text-[0.8125rem] font-medium leading-snug text-bg-charcoal sm:text-[0.9375rem]">
                      {product.name[locale]}
                    </h3>

                    <div dir="ltr" className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={cn(
                          "tabular-nums text-[0.8125rem] font-semibold sm:text-sm",
                          onSale ? "text-persimmon" : "text-bg-charcoal",
                        )}
                      >
                        {formatPrice(product.price, locale)}
                      </span>
                      {pct != null && pct > 0 ? (
                        <span className="rounded-full bg-sumac px-1.5 py-0.5 text-[0.6rem] font-semibold tabular-nums text-bg-cream">
                          %{pct}
                        </span>
                      ) : null}
                    </div>

                    {product.rating ? (
                      <p
                        className={cn(
                          "mt-auto flex items-center gap-1 text-[0.65rem] text-limoo/60 sm:text-xs",
                          dir === "rtl" && "flex-row-reverse",
                        )}
                      >
                        <Star
                          className="h-3 w-3 fill-saffron text-saffron sm:h-3.5 sm:w-3.5"
                          aria-hidden
                        />
                        <span className="tabular-nums font-medium text-bg-charcoal/80">
                          {product.rating.average.toFixed(1)}
                        </span>
                      </p>
                    ) : null}
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>

        <Link
          href="/shop"
          className="pressable mt-6 flex min-h-12 w-full items-center justify-center rounded-full bg-saffron text-sm font-medium text-bg-charcoal transition-colors hover:bg-saffron/90 sm:hidden"
        >
          {t.popular.viewAll}
        </Link>
      </div>
    </section>
  );
}
