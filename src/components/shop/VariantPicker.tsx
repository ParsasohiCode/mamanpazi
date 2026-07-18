"use client";

import type { ProductVariant } from "@/types";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

type Props = {
  variants: ProductVariant[];
  value: string;
  onChange: (variantId: string) => void;
  className?: string;
};

/**
 * Size picker — unavailable options stay visible but disabled,
 * so shoppers see e.g. 100g sold out while 200g is orderable.
 */
export function VariantPicker({
  variants,
  value,
  onChange,
  className,
}: Props) {
  const { t, locale, dir } = useLanguage();

  if (variants.length === 0) return null;

  return (
    <div className={className}>
      <p className="mb-2 text-xs font-medium tracking-wide text-limoo/60 uppercase">
        {t.shop.variant}
      </p>
      <div
        className={cn(
          "flex flex-wrap gap-2",
          dir === "rtl" && "flex-row-reverse justify-end",
        )}
        role="listbox"
        aria-label={t.shop.variant}
      >
        {variants.map((v) => {
          const selected = value === v.id || value === v.label;
          const unavailable = !v.inStock;
          return (
            <button
              key={v.id}
              type="button"
              role="option"
              aria-selected={selected}
              aria-disabled={unavailable}
              disabled={unavailable}
              onClick={() => {
                if (!unavailable) onChange(v.id);
              }}
              className={cn(
                "pressable relative min-h-11 rounded-full px-3.5 text-sm transition-colors",
                selected && !unavailable
                  ? "bg-bg-charcoal text-bg-cream"
                  : unavailable
                    ? "cursor-not-allowed bg-muted/60 text-limoo/40 line-through decoration-limoo/30"
                    : "bg-muted text-limoo hover:bg-limoo/15",
              )}
            >
              <span className="flex flex-col items-center leading-tight">
                <span>{v.label}</span>
                {unavailable ? (
                  <span className="mt-0.5 text-[10px] font-medium tracking-wide no-underline uppercase text-sumac/70">
                    {locale === "fa" ? "ناموجود" : "Sold out"}
                  </span>
                ) : null}
              </span>
            </button>
          );
        })}
      </div>
      {variants.some((v) => !v.inStock) && variants.some((v) => v.inStock) ? (
        <p className="mt-2 text-xs text-limoo/55">
          {locale === "fa"
            ? "بعضی اندازه‌ها فعلاً موجود نیستند — اندازهٔ موجود را انتخاب کنید."
            : "Some sizes are sold out — pick an available size to order."}
        </p>
      ) : null}
    </div>
  );
}
