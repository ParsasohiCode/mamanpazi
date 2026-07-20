"use client";

import { formatPrice } from "@/lib/products";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { CartItem } from "@/stores/cartStore";
import { ProductVisual } from "@/components/shop/ProductVisual";
import { cn } from "@/lib/utils";

type Props = {
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  total: number;
  hasDelivery: boolean;
  qualifiesFreeShipping: boolean;
  /** Compact mobile strip — fewer lines, smaller thumbs. */
  compact?: boolean;
  className?: string;
};

export function CheckoutOrderSummary({
  items,
  subtotal,
  shippingCost,
  total,
  hasDelivery,
  qualifiesFreeShipping,
  compact = false,
  className,
}: Props) {
  const { t, locale, dir } = useLanguage();
  const itemCount = items.reduce((n, i) => n + i.quantity, 0);
  const displayTotal = hasDelivery ? total : subtotal;

  return (
    <aside
      className={cn(
        "box-border w-full max-w-full min-w-0 rounded-2xl border border-[color-mix(in_srgb,var(--limoo)_10%,transparent)]",
        "bg-[linear-gradient(165deg,color-mix(in_srgb,var(--peach)_40%,white),color-mix(in_srgb,var(--bg-cream)_94%,white))]",
        "shadow-[0_12px_32px_-14px_color-mix(in_srgb,var(--limoo)_18%,transparent)]",
        compact ? "p-3.5" : "p-5 md:p-6",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-baseline justify-between gap-3",
          dir === "rtl" && "flex-row-reverse",
        )}
      >
        <h2
          className={cn(
            "font-medium text-bg-charcoal",
            compact ? "text-base" : "text-lg sm:text-xl",
            dir === "rtl" ? "text-right" : "text-left",
          )}
        >
          {t.checkout.orderSummary}
        </h2>
        <span className="shrink-0 text-xs tabular-nums text-limoo/55">
          {itemCount} {locale === "fa" ? "قلم" : itemCount === 1 ? "item" : "items"}
        </span>
      </div>

      <ul className={cn(compact ? "mt-2.5 space-y-2" : "mt-4 space-y-3")}>
        {items.map((item) => (
          <li
            key={item.id}
            className={cn(
              "flex gap-2.5",
              dir === "rtl" && "flex-row-reverse text-right",
            )}
          >
            <ProductVisual
              accent={item.accent ?? "#E2A227"}
              category={item.category ?? ""}
              slug={item.slug}
              image={item.image}
              className={cn(
                "shrink-0 rounded-xl",
                compact ? "h-11 w-11" : "h-14 w-14",
              )}
            />
            <div className="min-w-0 flex-1">
              <p
                className={cn(
                  "truncate font-medium text-bg-charcoal",
                  compact ? "text-xs" : "text-sm",
                )}
              >
                {item.name[locale]}
              </p>
              <p className="text-[0.65rem] text-limoo/55 sm:text-xs">
                {item.variant ? `${item.variant} · ` : ""}×{item.quantity}
              </p>
            </div>
            <p
              className={cn(
                "shrink-0 tabular-nums text-bg-charcoal",
                compact ? "text-xs" : "text-sm",
              )}
            >
              {formatPrice(item.price * item.quantity, locale)}
            </p>
          </li>
        ))}
      </ul>

      <div
        className={cn(
          "space-y-1.5 border-t border-border/40 text-sm",
          compact ? "mt-3 pt-3" : "mt-5 space-y-2 pt-4",
        )}
      >
        <div
          className={cn(
            "flex justify-between tabular-nums",
            dir === "rtl" && "flex-row-reverse",
          )}
        >
          <span className="text-limoo/60">{t.cart.subtotal}</span>
          <span>{formatPrice(subtotal, locale)}</span>
        </div>
        <div
          className={cn(
            "flex justify-between tabular-nums",
            dir === "rtl" && "flex-row-reverse",
          )}
        >
          <span className="text-limoo/60">{t.checkout.shipping}</span>
          <span
            className={
              qualifiesFreeShipping && hasDelivery
                ? "font-medium text-pistachio"
                : ""
            }
          >
            {hasDelivery
              ? qualifiesFreeShipping
                ? t.checkout.shippingFree
                : formatPrice(shippingCost, locale)
              : t.checkout.shippingPending}
          </span>
        </div>
        {!hasDelivery && !compact ? (
          <p
            className={cn(
              "text-xs leading-snug",
              qualifiesFreeShipping ? "text-pistachio" : "text-limoo/55",
              dir === "rtl" ? "text-right" : "text-left",
            )}
          >
            {qualifiesFreeShipping
              ? t.cart.freeDeliveryUnlocked
              : t.cart.freeDeliveryThreshold}
          </p>
        ) : null}
        {!hasDelivery && compact && !qualifiesFreeShipping ? (
          <p
            className={cn(
              "text-[0.65rem] leading-snug text-limoo/55",
              dir === "rtl" ? "text-right" : "text-left",
            )}
          >
            {t.cart.freeDeliveryThreshold}
          </p>
        ) : null}
        <div
          className={cn(
            "flex justify-between pt-1.5 font-medium tabular-nums",
            compact ? "text-sm" : "pt-2 text-base",
            dir === "rtl" && "flex-row-reverse",
          )}
        >
          <span>{t.checkout.total}</span>
          <span className={cn("font-display", compact ? "text-lg" : "text-xl")}>
            {formatPrice(displayTotal, locale)}
          </span>
        </div>
      </div>
    </aside>
  );
}
