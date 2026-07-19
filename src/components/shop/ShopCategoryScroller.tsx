"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { BrandImage } from "@/components/ui/BrandImage";
import { FOOD_IMAGES } from "@/lib/foodImages";
import { SHOP_CATEGORIES } from "@/lib/products";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useAdminStore } from "@/stores/adminStore";
import { cn } from "@/lib/utils";

type Props = {
  category: string;
  onSelect: (id: string) => void;
};

type ScrollerCategory = {
  id: string;
  en: string;
  fa: string;
  image: string;
};

/** Circular category browse — warm home-style chips, horizontal on mobile. */
export function ShopCategoryScroller({ category, onSelect }: Props) {
  const { t, locale, dir } = useLanguage();
  const adminCategories = useAdminStore((s) => s.categories);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [thumbRatio, setThumbRatio] = useState(1);
  const [canScrollMore, setCanScrollMore] = useState(false);
  const [canScrollBack, setCanScrollBack] = useState(false);

  const categories = useMemo((): ScrollerCategory[] => {
    const labels = new Map(
      SHOP_CATEGORIES.map((c) => [c.id, c] as const),
    );
    const allLabel = labels.get("all");
    const items: ScrollerCategory[] = [
      {
        id: "all",
        en: allLabel?.en ?? "All",
        fa: allLabel?.fa ?? "همه",
        image: FOOD_IMAGES.jeweledRice,
      },
    ];

    for (const cat of adminCategories) {
      if (cat.id === "all") continue;
      const known = labels.get(cat.id as (typeof SHOP_CATEGORIES)[number]["id"]);
      items.push({
        id: cat.id,
        en: known?.en ?? cat.name,
        fa: known?.fa ?? cat.name,
        image: cat.image || FOOD_IMAGES.herbKitchen,
      });
    }
    return items;
  }, [adminCategories]);

  const updateScroll = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const max = el.scrollWidth - el.clientWidth;
    if (max <= 2) {
      setProgress(0);
      setThumbRatio(1);
      setCanScrollMore(false);
      setCanScrollBack(false);
      return;
    }

    const scrolled = Math.min(max, Math.max(0, Math.abs(el.scrollLeft)));
    const p = scrolled / max;
    setProgress(p);
    setThumbRatio(Math.min(1, el.clientWidth / el.scrollWidth));
    setCanScrollMore(p < 0.96);
    setCanScrollBack(p > 0.04);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateScroll();
    el.addEventListener("scroll", updateScroll, { passive: true });
    const ro = new ResizeObserver(updateScroll);
    ro.observe(el);
    window.addEventListener("resize", updateScroll);
    return () => {
      el.removeEventListener("scroll", updateScroll);
      ro.disconnect();
      window.removeEventListener("resize", updateScroll);
    };
  }, [updateScroll, dir]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const active = el.querySelector<HTMLElement>(`[data-cat="${category}"]`);
    active?.scrollIntoView({
      inline: "nearest",
      block: "nearest",
      behavior: "smooth",
    });
    requestAnimationFrame(updateScroll);
  }, [category, updateScroll]);

  const thumbWidthPct = Math.max(18, thumbRatio * 100);
  const travel = 100 - thumbWidthPct;
  const thumbLeftPct =
    dir === "rtl" ? travel * (1 - progress) : travel * progress;

  return (
    <div className="min-w-0 w-full">
      <div
        ref={scrollerRef}
        className={cn(
          "-mx-1 flex gap-3.5 overflow-x-auto overscroll-x-contain px-1 pt-2.5 pb-1.5 [scrollbar-width:none] sm:gap-5 [&::-webkit-scrollbar]:hidden",
          "lg:gap-6 lg:overflow-visible lg:pt-1",
          dir === "rtl" && "flex-row-reverse",
        )}
        role="tablist"
        aria-label={t.shop.filterBy}
      >
        {categories.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              data-cat={cat.id}
              aria-selected={active}
              onClick={() => onSelect(cat.id)}
              className={cn(
                "pressable group flex w-[4.75rem] shrink-0 flex-col items-center gap-2 sm:w-[5.5rem] lg:w-auto lg:min-w-[5.75rem]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2 focus-visible:ring-offset-bg-cream",
              )}
            >
              <span
                className={cn(
                  "relative flex h-[4.75rem] w-[4.75rem] items-center justify-center rounded-full transition-all duration-300 sm:h-[5.5rem] sm:w-[5.5rem]",
                  "bg-[color-mix(in_srgb,var(--peach)_65%,white)]",
                  "shadow-[0_8px_20px_-8px_color-mix(in_srgb,var(--limoo)_20%,transparent)]",
                  active
                    ? "ring-2 ring-saffron ring-offset-2 ring-offset-bg-cream scale-[1.03]"
                    : "ring-1 ring-transparent group-hover:-translate-y-0.5 group-hover:ring-saffron/30",
                )}
              >
                <span className="relative h-[78%] w-[78%] overflow-hidden rounded-full">
                  <BrandImage
                    src={cat.image}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="88px"
                  />
                </span>
                {active ? (
                  <motion.span
                    layoutId="shop-cat-glow"
                    className="pointer-events-none absolute inset-0 rounded-full bg-saffron/10"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
              </span>
              <span
                className={cn(
                  "text-center text-[0.6875rem] font-medium leading-snug sm:text-xs",
                  active ? "text-bg-charcoal" : "text-limoo/65",
                )}
              >
                {locale === "fa" ? cat.fa : cat.en}
              </span>
            </button>
          );
        })}
      </div>

      {(canScrollMore || canScrollBack) && (
        <div
          className="relative mx-auto mt-3 h-1 w-14 overflow-hidden rounded-full bg-limoo/15 lg:hidden"
          aria-hidden
        >
          <motion.div
            className="absolute inset-y-0 rounded-full bg-saffron/70"
            initial={false}
            animate={{
              width: `${thumbWidthPct}%`,
              left: `${thumbLeftPct}%`,
            }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
          />
        </div>
      )}
    </div>
  );
}
