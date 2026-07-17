"use client";

import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/products";

type Props = {
  price: number;
  compareAtPrice?: number;
  locale: "en" | "fa";
  className?: string;
  size?: "sm" | "md" | "lg";
};

const SIZE = {
  sm: { sale: "text-sm", strike: "text-xs", normal: "text-sm" },
  md: { sale: "text-base", strike: "text-sm", normal: "text-base" },
  lg: { sale: "text-2xl", strike: "text-base", normal: "text-2xl" },
} as const;

export function ProductPrice({
  price,
  compareAtPrice,
  locale,
  className,
  size = "md",
}: Props) {
  const onSale =
    typeof compareAtPrice === "number" && compareAtPrice > price;
  const s = SIZE[size];

  return (
    <div
      className={cn(
        "flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 tabular-nums",
        className,
      )}
    >
      {onSale ? (
        <>
          <span className={cn("font-semibold text-persimmon", s.sale)}>
            {formatPrice(price, locale)}
          </span>
          <span
            className={cn(
              "text-limoo/40 line-through decoration-persimmon/60 decoration-1",
              s.strike,
            )}
          >
            {formatPrice(compareAtPrice, locale)}
          </span>
        </>
      ) : (
        <span className={cn("font-medium text-bg-charcoal", s.normal)}>
          {formatPrice(price, locale)}
        </span>
      )}
    </div>
  );
}
