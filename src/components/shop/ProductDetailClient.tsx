"use client";

import { useEffect, useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "@/types";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useCartStore } from "@/stores/cartStore";
import { useAccountStore } from "@/stores/accountStore";
import { useAdminStore } from "@/stores/adminStore";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { notify } from "@/lib/notify";
import { ProductViewer } from "@/components/three/product/ProductViewer";
import { ProductPrice } from "./ProductPrice";
import { ProductReviews } from "./ProductReviews";
import { RatingStars } from "./RatingStars";
import { useFlyToCart } from "./useFlyToCart";

export function ProductDetailClient({ product }: { product: Product }) {
  const { t, locale, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const liveProduct =
    useAdminStore((s) => s.products.find((p) => p.slug === product.slug)) ??
    product;
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const trackView = useAccountStore((s) => s.trackView);
  const [variant, setVariant] = useState(liveProduct.variants[0] ?? "");
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const viewerRef = useRef<HTMLDivElement>(null);
  const { flyToCart, overlay } = useFlyToCart();

  useEffect(() => {
    setVariant(liveProduct.variants[0] ?? "");
  }, [liveProduct.id, liveProduct.variants]);

  useEffect(() => {
    trackView(liveProduct.id);
  }, [liveProduct.id, trackView]);

  async function handleAdd() {
    if (!liveProduct.inStock || adding) return;
    setAdding(true);

    await flyToCart(viewerRef.current, liveProduct.accent);

    addItem(
      {
        id: `${liveProduct.id}:${variant}`,
        slug: liveProduct.slug,
        name: liveProduct.name,
        price: liveProduct.price,
        image: liveProduct.image,
        variant,
        accent: liveProduct.accent,
        category: liveProduct.category,
      },
      qty,
    );

    notify("cart-add", liveProduct.name[locale], {
      description: t.shop.addedToCart,
      action: { label: t.cart.viewCart, onClick: () => openCart() },
    });
    setAdding(false);
  }

  return (
    <>
      {overlay}
      <div
        className={`mt-8 grid gap-10 md:grid-cols-2 md:gap-14 ${
          dir === "rtl" ? "md:[&>*:first-child]:order-2" : ""
        }`}
      >
        <motion.div
          ref={viewerRef}
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="aspect-square overflow-hidden rounded-3xl shadow-warm ring-1 ring-border/30"
        >
          <ProductViewer
            category={liveProduct.category}
            slug={liveProduct.slug}
            accent={liveProduct.accent}
            name={liveProduct.name[locale]}
            className="h-full w-full"
          />
        </motion.div>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className={dir === "rtl" ? "text-right" : "text-left"}
        >
          <p className="text-[11px] tracking-[0.18em] text-saffron uppercase">
            {liveProduct.category}
          </p>
          <h1 className="mt-2 font-display text-4xl text-bg-charcoal md:text-5xl">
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
          <p className="mt-4 text-base leading-relaxed text-limoo/75">
            {liveProduct.description[locale]}
          </p>
          <ProductPrice
            price={liveProduct.price}
            compareAtPrice={liveProduct.compareAtPrice}
            locale={locale}
            size="lg"
            className="mt-5"
          />

          {liveProduct.variants.length > 0 ? (
            <div className="mt-8">
              <p className="mb-2 text-xs font-medium tracking-wide text-limoo/60 uppercase">
                {t.shop.variant}
              </p>
              <div
                className={`flex flex-wrap gap-2 ${
                  dir === "rtl" ? "flex-row-reverse justify-end" : ""
                }`}
              >
                {liveProduct.variants.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVariant(v)}
                    className={`pressable rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                      variant === v
                        ? "bg-bg-charcoal text-bg-cream"
                        : "bg-muted text-limoo hover:bg-limoo/15"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div
            className={`mt-8 flex items-center gap-4 ${
              dir === "rtl" ? "flex-row-reverse" : ""
            }`}
          >
            <div className="flex items-center rounded-full border border-border/60">
              <button
                type="button"
                className="pressable flex h-11 w-11 items-center justify-center"
                aria-label={t.cart.decrease}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-8 text-center tabular-nums">{qty}</span>
              <button
                type="button"
                className="pressable flex h-11 w-11 items-center justify-center"
                aria-label={t.cart.increase}
                onClick={() => setQty((q) => q + 1)}
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
            <motion.button
              type="button"
              disabled={!liveProduct.inStock || adding}
              onClick={handleAdd}
              whileTap={
                reduced || !liveProduct.inStock ? undefined : { scale: 0.97 }
              }
              className="pressable h-11 flex-1 rounded-full bg-sumac text-sm font-medium text-bg-cream transition-colors hover:bg-sumac/90 disabled:opacity-40"
            >
              {liveProduct.inStock ? t.shop.addToCart : t.shop.outOfStock}
            </motion.button>
          </div>
        </motion.div>
      </div>

      <ProductReviews product={liveProduct} />
    </>
  );
}
