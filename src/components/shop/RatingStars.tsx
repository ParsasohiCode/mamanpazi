"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  value: number;
  count?: number;
  size?: "sm" | "md";
  className?: string;
  showCount?: boolean;
};

export function RatingStars({
  value,
  count,
  size = "sm",
  className,
  showCount = true,
}: Props) {
  const star = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";
  return (
    <div
      dir="ltr"
      className={cn("inline-flex items-center gap-1.5 tabular-nums", className)}
      aria-label={`Rated ${value.toFixed(1)} out of 5${count != null ? `, ${count} reviews` : ""}`}
    >
      <span className="inline-flex items-center gap-0.5" aria-hidden>
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i + 1 <= Math.round(value);
          return (
            <Star
              key={i}
              className={cn(
                star,
                filled
                  ? "fill-saffron text-saffron"
                  : "fill-transparent text-limoo/25",
              )}
              strokeWidth={1.5}
            />
          );
        })}
      </span>
      <span className="text-xs font-medium text-bg-charcoal">
        {value.toFixed(1)}
      </span>
      {showCount && count != null ? (
        <span className="text-xs text-limoo/55">({count})</span>
      ) : null}
    </div>
  );
}
