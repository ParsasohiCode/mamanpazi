"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, Heart } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/products";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { notify } from "@/lib/notify";
import { useAccountStore } from "@/stores/accountStore";
import { ProductVisual } from "./ProductVisual";
import { cn } from "@/lib/utils";

type Props = {
  product: Product;
  index?: number;
  reveal?: boolean;
  onQuickView: (product: Product) => void;
};

function discountPercent(price: number, compareAt?: number) {
  if (typeof compareAt !== "number" || compareAt <= price) return null;
  return Math.round(((compareAt - price) / compareAt) * 100);
}

/** Boxed shop card — warm 3D shell; title + price share one row (mobile & desktop). */
export function ProductCard({
  product,
  index = 0,
  reveal = false,
  onQuickView,
}: Props) {
  const { locale, t, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const name = product.name[locale];
  const onSale =
    typeof product.compareAtPrice === "number" &&
    product.compareAtPrice > product.price;
  const pct = discountPercent(product.price, product.compareAtPrice);
  const favorites = useAccountStore((s) => s.favorites);
  const toggleFavorite = useAccountStore((s) => s.toggleFavorite);
  const fav = favorites.includes(product.id);
  const animateIn = Boolean(reveal && !reduced);

  return (
    <motion.article
      initial={animateIn ? { opacity: 0, y: 14 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: animateIn ? Math.min(index * 0.03, 0.24) : 0,
        duration: animateIn ? 0.4 : 0,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={cn(
        "group/card flex h-full flex-col overflow-hidden rounded-xl sm:rounded-2xl",
        /* Warm shell — not pure white; layered shadow for light 3D lift */
        "border border-[color-mix(in_srgb,var(--limoo)_12%,transparent)]",
        "bg-[linear-gradient(165deg,color-mix(in_srgb,var(--peach)_55%,white)_0%,color-mix(in_srgb,var(--bg-cream)_88%,var(--apricot))_48%,color-mix(in_srgb,var(--bg-cream)_70%,#ffe8d0)_100%)]",
        "shadow-[0_1px_0_color-mix(in_srgb,#fff_70%,transparent)_inset,0_10px_28px_-8px_color-mix(in_srgb,var(--limoo)_22%,transparent),0_2px_6px_color-mix(in_srgb,var(--persimmon)_8%,transparent)]",
        "transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
        "hover:-translate-y-0.5 hover:shadow-[0_1px_0_color-mix(in_srgb,#fff_75%,transparent)_inset,0_16px_36px_-10px_color-mix(in_srgb,var(--limoo)_28%,transparent),0_4px_10px_color-mix(in_srgb,var(--persimmon)_12%,transparent)]",
      )}
    >
      <div className="relative overflow-hidden bg-[color-mix(in_srgb,var(--peach)_35%,var(--bg-cream))]">
        <Link
          href={`/shop/${product.slug}`}
          className="pressable block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-saffron"
        >
          <ProductVisual
            accent={product.accent}
            category={product.category}
            slug={product.slug}
            name={name}
            className="aspect-square transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:group-hover/card:scale-[1.03]"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        </Link>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(product.id);
            notify(
              fav ? "cart-remove" : "success",
              fav
                ? locale === "fa"
                  ? "از علاقه‌مندی‌ها حذف شد"
                  : "Removed from favorites"
                : locale === "fa"
                  ? "به علاقه‌مندی‌ها اضافه شد"
                  : "Saved to favorites",
            );
          }}
          className={cn(
            "touch-exempt pressable absolute top-2.5 z-10 hidden h-8 w-8 min-h-0 min-w-0 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--bg-cream)_92%,white)] text-bg-charcoal shadow-sm backdrop-blur-sm lg:flex",
            dir === "rtl" ? "left-2.5" : "right-2.5",
          )}
          aria-label={locale === "fa" ? "علاقه‌مندی" : "Favorite"}
        >
          <Heart
            className={cn(
              "h-3.5 w-3.5",
              fav ? "fill-sumac text-sumac" : "text-limoo/45",
            )}
            strokeWidth={1.75}
          />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onQuickView(product);
          }}
          className={cn(
            "touch-exempt pressable absolute bottom-2.5 z-20 hidden min-h-0 min-w-0 items-center gap-1 rounded-full bg-[color-mix(in_srgb,var(--bg-cream)_94%,white)] px-2.5 py-1.5 text-xs font-medium text-bg-charcoal shadow-warm backdrop-blur-sm lg:inline-flex",
            "pointer-events-none translate-y-1 opacity-0 transition-all duration-200 ease-out",
            "group-hover/card:pointer-events-auto group-hover/card:translate-y-0 group-hover/card:opacity-100",
            "focus-visible:pointer-events-auto focus-visible:translate-y-0 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron",
            dir === "rtl" ? "left-2.5" : "right-2.5",
          )}
          aria-label={`${t.shop.quickView}: ${name}`}
        >
          <Eye className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>{t.shop.quickView}</span>
        </button>
      </div>

      {/* Title + price side by side */}
      <div
        dir={dir}
        className="flex w-full flex-1 items-start justify-between gap-3 border-t border-[color-mix(in_srgb,var(--limoo)_10%,transparent)] bg-[color-mix(in_srgb,var(--peach)_22%,transparent)] px-2.5 py-2.5 sm:gap-4 sm:px-3.5 sm:py-3"
      >
        <Link
          href={`/shop/${product.slug}`}
          className={cn(
            "min-w-0 flex-1 line-clamp-2 text-[0.8125rem] font-medium leading-snug text-bg-charcoal transition-colors hover:text-saffron sm:text-[0.9375rem]",
            dir === "rtl" ? "text-right" : "text-left",
          )}
        >
          {name}
        </Link>

        <div
          className={cn(
            "flex shrink-0 flex-col gap-1 pt-0.5",
            dir === "rtl" ? "items-start" : "items-end",
          )}
        >
          {!product.inStock ? (
            <span className="text-[0.65rem] font-semibold whitespace-nowrap text-limoo/50 sm:text-xs">
              {t.shop.outOfStock}
            </span>
          ) : (
            <div className="flex items-center gap-1.5">
              {pct != null && pct > 0 ? (
                <span className="rounded-full bg-sumac px-1.5 py-0.5 text-[0.6rem] font-semibold tabular-nums leading-none text-bg-cream sm:text-micro">
                  %{pct}
                </span>
              ) : null}
              <div
                className={cn(
                  "flex flex-col",
                  dir === "rtl" ? "items-start text-left" : "items-end text-right",
                )}
              >
                {onSale ? (
                  <span className="text-[0.6rem] tabular-nums leading-none text-limoo/40 line-through sm:text-[0.65rem]">
                    {formatPrice(product.compareAtPrice!, locale)}
                  </span>
                ) : null}
                <span
                  className={cn(
                    "tabular-nums font-semibold leading-tight",
                    "text-[0.8125rem] sm:text-sm",
                    onSale ? "text-persimmon" : "text-bg-charcoal",
                  )}
                >
                  {formatPrice(product.price, locale)}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
