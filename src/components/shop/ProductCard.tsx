"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, Heart } from "lucide-react";
import type { Product } from "@/types";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { notify } from "@/lib/notify";
import { useAccountStore } from "@/stores/accountStore";
import { ProductVisual } from "./ProductVisual";
import { ProductPrice } from "./ProductPrice";
import { RatingStars } from "./RatingStars";
import { cn } from "@/lib/utils";

type Props = {
  product: Product;
  index?: number;
  /** Only true on the first catalog paint — avoids re-animating when Quick View opens. */
  reveal?: boolean;
  onQuickView: (product: Product) => void;
};

export function ProductCard({
  product,
  index = 0,
  reveal = false,
  onQuickView,
}: Props) {
  const { locale, t, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const name = product.name[locale];
  const short = product.short[locale];
  const onSale =
    typeof product.compareAtPrice === "number" &&
    product.compareAtPrice > product.price;
  const favorites = useAccountStore((s) => s.favorites);
  const toggleFavorite = useAccountStore((s) => s.toggleFavorite);
  const fav = favorites.includes(product.id);
  const animateIn = Boolean(reveal && !reduced);

  return (
    <motion.article
      initial={animateIn ? { opacity: 0, y: 20 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: animateIn ? Math.min(index * 0.035, 0.28) : 0,
        duration: animateIn ? 0.45 : 0,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group flex h-full flex-col"
    >
      <div className="relative">
        <Link
          href={`/shop/${product.slug}`}
          className="pressable block overflow-hidden rounded-2xl shadow-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
        >
          <ProductVisual
            accent={product.accent}
            category={product.category}
            slug={product.slug}
            name={name}
            className="aspect-[4/5] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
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
            "pressable absolute top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-bg-cream/92 text-bg-charcoal shadow-warm backdrop-blur-sm",
            dir === "rtl" ? "left-3" : "right-3",
          )}
          aria-label={locale === "fa" ? "علاقه‌مندی" : "Favorite"}
        >
          <Heart
            className={cn(
              "h-4 w-4",
              fav ? "fill-sumac text-sumac" : "text-limoo/50",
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
          className={[
            "pressable absolute bottom-3 z-10 flex items-center gap-1.5 rounded-full bg-bg-cream/92 px-3 py-2 text-xs font-medium text-bg-charcoal shadow-warm backdrop-blur-sm",
            "opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0",
            "focus-visible:opacity-100 focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron",
            dir === "rtl" ? "left-3" : "right-3",
          ].join(" ")}
          aria-label={`${t.shop.quickView}: ${name}`}
        >
          <Eye className="h-4 w-4" strokeWidth={1.75} />
          <span className="hidden sm:inline">{t.shop.quickView}</span>
        </button>

        <div
          className={`absolute top-3 z-10 flex flex-col gap-1.5 ${
            dir === "rtl" ? "right-3 items-end" : "left-3 items-start"
          }`}
        >
          {onSale ? (
            <span className="rounded-full bg-persimmon px-2.5 py-1 text-[10px] font-semibold tracking-wide text-bg-cream uppercase">
              {locale === "fa" ? "تخفیف" : "Sale"}
            </span>
          ) : null}
          {!product.inStock ? (
            <span className="rounded-full bg-bg-charcoal/85 px-2.5 py-1 text-[10px] tracking-wide text-bg-cream uppercase">
              {t.shop.outOfStock}
            </span>
          ) : null}
        </div>
      </div>

      <div
        className={`mt-4 flex flex-1 flex-col gap-2 ${
          dir === "rtl" ? "text-right" : "text-left"
        }`}
      >
        <Link
          href={`/shop/${product.slug}`}
          className="font-display text-lg leading-snug text-bg-charcoal transition-colors hover:text-saffron sm:text-xl"
        >
          {name}
        </Link>
        <p className="line-clamp-2 min-h-[2.5rem] text-sm leading-relaxed text-limoo/65">
          {short}
        </p>
        {product.rating ? (
          <RatingStars
            value={product.rating.average}
            count={product.rating.count}
            className={dir === "rtl" ? "justify-end" : "justify-start"}
          />
        ) : null}
        <div className="mt-auto pt-1">
          <ProductPrice
            price={product.price}
            compareAtPrice={product.compareAtPrice}
            locale={locale}
          />
        </div>
      </div>
    </motion.article>
  );
}
