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
  reveal?: boolean;
  onQuickView: (product: Product) => void;
};

/** Shop grid card — first photo only; gallery lives on the product page. */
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
      initial={animateIn ? { opacity: 0, y: 16 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: animateIn ? Math.min(index * 0.03, 0.24) : 0,
        duration: animateIn ? 0.4 : 0,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group/card flex h-full flex-col"
    >
      <div className="relative">
        <Link
          href={`/shop/${product.slug}`}
          className="pressable block overflow-hidden rounded-xl shadow-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron sm:rounded-2xl"
        >
          <ProductVisual
            accent={product.accent}
            category={product.category}
            slug={product.slug}
            name={name}
            className="aspect-square transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:aspect-[4/5] sm:group-hover/card:scale-[1.03]"
            sizes="(max-width: 640px) 33vw, (max-width: 1024px) 40vw, 280px"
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
            "touch-exempt pressable absolute top-1 z-10 flex h-6 w-6 min-h-0 min-w-0 items-center justify-center rounded-full bg-bg-cream/90 text-bg-charcoal shadow-sm backdrop-blur-sm sm:top-2.5 sm:h-8 sm:w-8",
            dir === "rtl" ? "left-1 sm:left-2.5" : "right-1 sm:right-2.5",
          )}
          aria-label={locale === "fa" ? "علاقه‌مندی" : "Favorite"}
        >
          <Heart
            className={cn(
              "h-3 w-3 sm:h-3.5 sm:w-3.5",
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
            "touch-exempt pressable absolute bottom-2.5 z-20 hidden min-h-0 min-w-0 items-center gap-1 rounded-full bg-bg-cream/95 px-2.5 py-1.5 text-xs font-medium text-bg-charcoal shadow-warm backdrop-blur-sm sm:inline-flex",
            "opacity-0 translate-y-1 pointer-events-none transition-all duration-200 ease-out",
            "group-hover/card:pointer-events-auto group-hover/card:translate-y-0 group-hover/card:opacity-100",
            "focus-visible:pointer-events-auto focus-visible:translate-y-0 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron",
            dir === "rtl" ? "left-2.5" : "right-2.5",
          )}
          aria-label={`${t.shop.quickView}: ${name}`}
        >
          <Eye className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>{t.shop.quickView}</span>
        </button>

        {onSale || !product.inStock ? (
          <div
            className={cn(
              "absolute top-1 z-10 flex flex-col gap-0.5 sm:top-2.5",
              dir === "rtl"
                ? "right-1 items-end sm:right-2.5"
                : "left-1 items-start sm:left-2.5",
            )}
          >
            {onSale ? (
              <span className="rounded-full bg-persimmon px-1.5 py-0.5 text-[0.5rem] font-semibold tracking-wide text-bg-cream uppercase sm:px-2 sm:text-micro">
                {locale === "fa" ? "تخفیف" : "Sale"}
              </span>
            ) : null}
            {!product.inStock ? (
              <span className="rounded-full bg-bg-charcoal/85 px-1.5 py-0.5 text-[0.5rem] tracking-wide text-bg-cream uppercase sm:px-2 sm:text-micro">
                {t.shop.outOfStock}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>

      <div
        className={cn(
          "mt-1.5 flex flex-1 flex-col gap-0.5 sm:mt-3 sm:gap-1",
          dir === "rtl" ? "text-right" : "text-left",
        )}
      >
        <Link
          href={`/shop/${product.slug}`}
          className="font-display text-[0.75rem] leading-tight text-bg-charcoal transition-colors hover:text-saffron sm:text-base lg:text-lg"
        >
          {name}
        </Link>
        <p className="line-clamp-2 hidden text-xs leading-relaxed text-limoo/65 sm:block">
          {short}
        </p>
        {product.rating ? (
          <RatingStars
            value={product.rating.average}
            count={product.rating.count}
            size="sm"
            className={cn("hidden sm:flex", dir === "rtl" && "justify-end")}
          />
        ) : null}

        <div className="mt-auto pt-0.5">
          <ProductPrice
            price={product.price}
            compareAtPrice={product.compareAtPrice}
            locale={locale}
            size="sm"
          />
        </div>
      </div>
    </motion.article>
  );
}
