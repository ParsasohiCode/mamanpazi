"use client";

import { formatPrice } from "@/lib/products";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

export const CHECKOUT_FORM_ID = "checkout-step-form";

type Props = {
  total: number;
  /** Show Back when step > 0 */
  showBack: boolean;
  onBack?: () => void;
  /** Submit label: Continue or Place order */
  submitLabel: string;
};

/** Mobile-only sticky cost + form actions (safe-area aware). */
export function CheckoutStickyBar({
  total,
  showBack,
  onBack,
  submitLabel,
}: Props) {
  const { t, locale, dir } = useLanguage();

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 lg:hidden",
        "border-t border-[color-mix(in_srgb,var(--limoo)_12%,transparent)]",
        "bg-[color-mix(in_srgb,var(--bg-cream)_92%,white)]/95 backdrop-blur-md",
        "px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]",
        "shadow-[0_-8px_28px_-12px_color-mix(in_srgb,var(--limoo)_28%,transparent)]",
      )}
    >
      <div className="mx-auto w-full max-w-[var(--site-max)]">
        <div
          className={cn(
            "mb-2.5 flex items-baseline justify-between gap-3",
            dir === "rtl" && "flex-row-reverse",
          )}
        >
          <span className="text-xs text-limoo/60">{t.checkout.total}</span>
          <span className="font-display text-xl tabular-nums text-bg-charcoal">
            {formatPrice(total, locale)}
          </span>
        </div>

        <div
          className={cn(
            "flex gap-2.5",
            dir === "rtl" && "flex-row-reverse",
          )}
        >
          {showBack ? (
            <button
              type="button"
              onClick={onBack}
              className="pressable h-12 min-w-0 flex-1 rounded-full border border-border/70 text-sm text-limoo transition-colors hover:bg-muted"
            >
              {t.checkout.back}
            </button>
          ) : null}
          <button
            type="submit"
            form={CHECKOUT_FORM_ID}
            className={cn(
              "pressable h-12 min-w-0 rounded-full bg-sumac text-sm font-medium text-bg-cream transition-colors hover:bg-sumac/90",
              showBack ? "flex-[1.4]" : "w-full",
            )}
          >
            {submitLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
