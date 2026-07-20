"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { useMemo } from "react";
import { formatPrice, products } from "@/lib/products";
import { getDefaultVariant } from "@/lib/variants";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { notify } from "@/lib/notify";
import { useCartStore } from "@/stores/cartStore";
import { useAdminStore } from "@/stores/adminStore";
import { ProductVisual } from "@/components/shop/ProductVisual";
import { cn } from "@/lib/utils";

const MAX_SUGGESTIONS = 8;

/** Tease products not yet in the cart — mobile checkout upsell. */
export function CheckoutMissedItems() {
  const { t, locale, dir } = useLanguage();
  const items = useCartStore((s) => s.items);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const catalog = useAdminStore((s) => s.products);
  const source = catalog.length > 0 ? catalog : products;

  const suggestions = useMemo(() => {
    const inCartIds = new Set(
      items.map((i) => i.id.split(":")[0]).filter(Boolean),
    );
    return source
      .filter((p) => p.inStock !== false && !inCartIds.has(p.id))
      .sort((a, b) => Number(b.featured) - Number(a.featured))
      .slice(0, MAX_SUGGESTIONS);
  }, [items, source]);

  if (suggestions.length === 0) return null;

  function handleAdd(productId: string) {
    const product = source.find((p) => p.id === productId);
    if (!product) return;
    const selected = getDefaultVariant(product);
    if (!selected.inStock) return;
    addItem(
      {
        id: `${product.id}:${selected.id}`,
        slug: product.slug,
        name: product.name,
        price: selected.price,
        image: product.image,
        variant: selected.label,
        accent: product.accent,
        category: product.category,
      },
      1,
    );
    notify("cart-add", product.name[locale], {
      description: t.shop.addedToCart,
      action: { label: t.cart.viewCart, onClick: () => openCart() },
    });
  }

  return (
    <section
      className={cn(
        "box-border w-full max-w-full min-w-0 rounded-2xl border border-dashed border-saffron/35 bg-saffron/[0.06] p-4",
        dir === "rtl" ? "text-right" : "text-left",
      )}
      aria-labelledby="checkout-missed-heading"
    >
      <p className="text-[0.65rem] font-medium tracking-[0.16em] text-saffron uppercase">
        {t.checkout.missedEyebrow}
      </p>
      <h2
        id="checkout-missed-heading"
        className="mt-1 font-display text-xl text-bg-charcoal"
      >
        {t.checkout.missedTitle}
      </h2>
      <p className="mt-1 text-xs leading-relaxed text-limoo/65">
        {t.checkout.missedBody}
      </p>

      <div className="-mx-4 mt-4 min-w-0 overflow-x-auto overscroll-x-contain px-4 pb-1 [scrollbar-gutter:stable] [scrollbar-width:thin] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-saffron/45 [&::-webkit-scrollbar-track]:bg-transparent">
        <ul className="flex w-max min-w-full touch-pan-x gap-2.5 snap-x snap-mandatory">
          {suggestions.map((product) => (
            <li
              key={product.id}
              className="w-[9.5rem] shrink-0 snap-start rounded-xl border border-[color-mix(in_srgb,var(--limoo)_10%,transparent)] bg-bg-cream/90 p-2 shadow-sm"
            >
              <Link
                href={`/shop/${product.slug}`}
                className="touch-exempt block"
              >
                <ProductVisual
                  accent={product.accent}
                  category={product.category}
                  slug={product.slug}
                  image={product.image}
                  name={product.name[locale]}
                  className="aspect-square rounded-lg"
                  sizes="152px"
                />
                <p className="mt-2 line-clamp-2 text-[0.7rem] font-medium leading-snug text-bg-charcoal">
                  {product.name[locale]}
                </p>
                <p className="mt-0.5 text-xs font-semibold tabular-nums text-bg-charcoal">
                  {formatPrice(product.price, locale)}
                </p>
              </Link>
              <button
                type="button"
                onClick={() => handleAdd(product.id)}
                className="touch-exempt pressable mt-2 flex h-9 w-full min-h-9 min-w-0 items-center justify-center gap-1 rounded-full bg-saffron text-[0.7rem] font-medium text-bg-charcoal transition-colors hover:bg-saffron/90"
              >
                <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                {t.checkout.missedAdd}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
