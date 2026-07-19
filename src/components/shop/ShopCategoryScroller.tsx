"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { SHOP_CATEGORIES } from "@/lib/products";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

type Props = {
  category: string;
  onSelect: (id: string) => void;
};

/** Horizontal category scroller — progress stepper + edge fade (mobile). */
export function ShopCategoryScroller({ category, onSelect }: Props) {
  const { t, locale, dir } = useLanguage();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [thumbRatio, setThumbRatio] = useState(1);
  const [canScrollMore, setCanScrollMore] = useState(false);
  const [canScrollBack, setCanScrollBack] = useState(false);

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

  const fadeMask = (() => {
    if (!canScrollMore && !canScrollBack) return undefined;
    const toEnd = dir === "rtl" ? "to left" : "to right";
    if (canScrollMore && canScrollBack) {
      return `linear-gradient(${toEnd}, transparent 0%, black 10%, black 72%, transparent 100%)`;
    }
    if (canScrollMore) {
      return `linear-gradient(${toEnd}, black 0%, black 68%, transparent 100%)`;
    }
    return `linear-gradient(${toEnd}, transparent 0%, black 12%, black 100%)`;
  })();

  const thumbWidthPct = Math.max(18, thumbRatio * 100);
  const travel = 100 - thumbWidthPct;
  const thumbLeftPct =
    dir === "rtl" ? travel * (1 - progress) : travel * progress;

  return (
    <div className="min-w-0 w-full">
      <div
        className="relative min-w-0"
        style={
          fadeMask
            ? { WebkitMaskImage: fadeMask, maskImage: fadeMask }
            : undefined
        }
      >
        <div
          ref={scrollerRef}
          className={cn(
            "-mx-1 flex gap-1.5 overflow-x-auto overscroll-x-contain px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            dir === "rtl" && "flex-row-reverse",
          )}
          role="tablist"
          aria-label={t.shop.filterBy}
        >
          {SHOP_CATEGORIES.map((cat) => {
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
                  "pressable relative shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-xs transition-colors sm:min-h-[var(--touch)] sm:px-3.5 sm:text-sm",
                  active
                    ? "text-bg-charcoal"
                    : "text-limoo/65 hover:text-bg-charcoal active:text-bg-charcoal",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="shop-cat-pill"
                    className="absolute inset-0 rounded-full bg-saffron/25"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative z-10">
                  {locale === "fa" ? cat.fa : cat.en}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        className="relative mx-auto mt-2.5 h-1 w-14 overflow-hidden rounded-full bg-limoo/15 lg:hidden"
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
    </div>
  );
}
