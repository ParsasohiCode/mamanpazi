"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Eye } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/products";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { ProductVisual } from "./ProductVisual";

type Props = {
  product: Product;
  index?: number;
  onQuickView: (product: Product) => void;
};

export function ProductCard({ product, index = 0, onQuickView }: Props) {
  const { locale, t, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const name = product.name[locale];
  const short = product.short[locale];

  return (
    <motion.article
      layout
      initial={reduced ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: reduced ? 0 : Math.min(index * 0.04, 0.32),
        duration: 0.55,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group"
    >
      <div className="relative">
        <Link
          href={`/shop/${product.slug}`}
          className="block overflow-hidden rounded-2xl shadow-warm transition-[box-shadow,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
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
          onClick={() => onQuickView(product)}
          className={cnQuickView(dir)}
          aria-label={`${t.shop.quickView}: ${name}`}
        >
          <Eye className="h-4 w-4" strokeWidth={1.75} />
          <span className="hidden sm:inline">{t.shop.quickView}</span>
        </button>

        {!product.inStock ? (
          <span className="absolute top-3 start-3 rounded-full bg-bg-charcoal/85 px-2.5 py-1 text-[10px] tracking-wide text-bg-cream uppercase">
            {t.shop.outOfStock}
          </span>
        ) : null}
      </div>

      <div className={`mt-4 ${dir === "rtl" ? "text-right" : "text-left"}`}>
        <Link
          href={`/shop/${product.slug}`}
          className="font-display text-xl text-bg-charcoal transition-colors hover:text-sumac"
        >
          {name}
        </Link>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-limoo/65">
          {short}
        </p>
        <p className="mt-2 text-sm font-medium tabular-nums text-bg-charcoal">
          {formatPrice(product.price, locale)}
        </p>
      </div>
    </motion.article>
  );
}

function cnQuickView(dir: "ltr" | "rtl") {
  return [
    "absolute bottom-3 z-10 flex items-center gap-1.5 rounded-full bg-bg-cream/92 px-3 py-2 text-xs font-medium text-bg-charcoal shadow-warm backdrop-blur-sm",
    "opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0",
    "focus-visible:opacity-100 focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron",
    dir === "rtl" ? "left-3" : "right-3",
  ].join(" ");
}
