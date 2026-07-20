"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import type { Product } from "@/types";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useAccountStore } from "@/stores/accountStore";
import { useAdminStore } from "@/stores/adminStore";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { notify } from "@/lib/notify";
import { cn } from "@/lib/utils";
import {
  findVariant,
  getDefaultVariant,
  getProductVariants,
} from "@/lib/variants";
import { getCategoryLabel } from "@/lib/products";
import { AddToCartControl } from "./AddToCartControl";
import { ProductDescription } from "./ProductDescription";
import { ProductImageCarousel } from "./ProductImageCarousel";
import { ProductPrice } from "./ProductPrice";
import { ProductReviews } from "./ProductReviews";
import { RatingStars } from "./RatingStars";
import { VariantPicker } from "./VariantPicker";
import { useFlyToCart } from "./useFlyToCart";

export function ProductDetailClient({ product }: { product: Product }) {
  const { locale, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const liveProduct =
    useAdminStore((s) => s.products.find((p) => p.slug === product.slug)) ??
    product;
  const trackView = useAccountStore((s) => s.trackView);
  const favorites = useAccountStore((s) => s.favorites);
  const toggleFavorite = useAccountStore((s) => s.toggleFavorite);
  const fav = favorites.includes(liveProduct.id);

  const variants = useMemo(
    () => getProductVariants(liveProduct),
    [liveProduct],
  );
  const [variantId, setVariantId] = useState(
    () => getDefaultVariant(liveProduct).id,
  );
  const viewerRef = useRef<HTMLDivElement>(null);
  const { flyToCart, overlay } = useFlyToCart();

  const selected =
    findVariant(liveProduct, variantId) ?? getDefaultVariant(liveProduct);

  useEffect(() => {
    setVariantId(getDefaultVariant(liveProduct).id);
  }, [liveProduct.id, liveProduct.variants]);

  useEffect(() => {
    trackView(liveProduct.id);
  }, [liveProduct.id, trackView]);

  function handleFavorite() {
    toggleFavorite(liveProduct.id);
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
  }

  return (
    <>
      {overlay}
      <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-14">
        <motion.div
          ref={viewerRef}
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-square overflow-hidden rounded-2xl bg-[color-mix(in_srgb,var(--peach)_40%,var(--bg-cream))] shadow-[0_16px_40px_-16px_color-mix(in_srgb,var(--limoo)_28%,transparent)] ring-1 ring-[color-mix(in_srgb,var(--limoo)_10%,transparent)] sm:rounded-3xl"
        >
          <ProductImageCarousel
            accent={liveProduct.accent}
            category={liveProduct.category}
            slug={liveProduct.slug}
            images={liveProduct.images}
            image={liveProduct.image}
            name={liveProduct.name[locale]}
            className="h-full w-full"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <button
            type="button"
            onClick={handleFavorite}
            className={cn(
              "touch-exempt pressable absolute top-2.5 z-10 flex h-9 w-9 min-h-0 min-w-0 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--bg-cream)_92%,white)] text-bg-charcoal shadow-sm backdrop-blur-sm sm:h-10 sm:w-10",
              dir === "rtl" ? "left-2.5" : "right-2.5",
            )}
            aria-label={locale === "fa" ? "علاقه‌مندی" : "Favorite"}
          >
            <Heart
              className={cn(
                "h-4 w-4 sm:h-[1.125rem] sm:w-[1.125rem]",
                fav ? "fill-sumac text-sumac" : "text-limoo/50",
              )}
              strokeWidth={1.75}
            />
          </button>
        </motion.div>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className={dir === "rtl" ? "text-right" : "text-left"}
        >
          <p className="text-[0.6875rem] font-medium tracking-[0.18em] text-saffron uppercase">
            {getCategoryLabel(liveProduct.category, locale)}
          </p>
          <h1 className="mt-2 text-3xl font-medium leading-tight text-bg-charcoal text-balance sm:text-4xl md:text-5xl">
            {liveProduct.name[locale]}
          </h1>
          {liveProduct.rating ? (
            <div className="mt-3">
              <RatingStars
                value={liveProduct.rating.average}
                count={liveProduct.rating.count}
                size="md"
                className={dir === "rtl" ? "justify-end" : "justify-start"}
              />
            </div>
          ) : null}
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-limoo/75 text-pretty sm:text-base">
            {liveProduct.short[locale]}
          </p>

          <ProductPrice
            price={selected.price}
            compareAtPrice={selected.compareAtPrice}
            locale={locale}
            size="lg"
            className="mt-5"
          />

          <VariantPicker
            variants={variants}
            value={variantId}
            onChange={setVariantId}
            className="mt-8"
          />

          <AddToCartControl
            className="mt-8"
            inStock={selected.inStock}
            item={{
              id: `${liveProduct.id}:${selected.id}`,
              slug: liveProduct.slug,
              name: liveProduct.name,
              price: selected.price,
              image: liveProduct.image,
              variant: selected.label,
              accent: liveProduct.accent,
              category: liveProduct.category,
            }}
            onAdd={() => {
              void flyToCart(viewerRef.current, liveProduct.accent);
            }}
          />
        </motion.div>
      </div>

      <ProductDescription product={liveProduct} />
      <ProductReviews product={liveProduct} />
    </>
  );
}
