"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import type { Product, ProductReview } from "@/types";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import seedReviews from "@/data/reviews.json";
import {
  averageFromReviews,
  getReviewsForProduct,
  submitProductReview,
} from "@/lib/reviews";
import { notifyAlert, notifyRatingSaved } from "@/lib/notify";
import { withRequest } from "@/stores/uiStore";
import { useAccountStore } from "@/stores/accountStore";
import { RatingStars } from "./RatingStars";
import { cn } from "@/lib/utils";

type Props = {
  product: Product;
};

export function ProductReviews({ product }: Props) {
  const { t, locale, dir } = useLanguage();
  const [reviews, setReviews] = useState<ProductReview[]>(() =>
    (seedReviews as ProductReview[]).filter((r) => r.productId === product.id),
  );
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [author, setAuthor] = useState("");
  const [body, setBody] = useState("");
  const profileName = useAccountStore((s) => s.profile.displayName);

  useEffect(() => {
    setReviews(getReviewsForProduct(product.id));
  }, [product.id]);

  useEffect(() => {
    if (profileName && !author) setAuthor(profileName);
  }, [profileName, author]);

  const live = useMemo(() => {
    const fromReviews = averageFromReviews(reviews);
    if (fromReviews.count > 0) return fromReviews;
    return product.rating ?? { average: 0, count: 0 };
  }, [reviews, product.rating]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!author.trim() || !body.trim()) {
      notifyAlert(
        locale === "fa"
          ? "نام و نظر را کامل کنید"
          : "Please add your name and review",
      );
      return;
    }
    await withRequest(
      t.common.working,
      async () => {
        const next = submitProductReview({
          productId: product.id,
          author: author.trim(),
          rating,
          body: body.trim(),
          locale,
        });
        setReviews((prev) => [next, ...prev]);
        setAuthor("");
        setBody("");
        setRating(5);
        notifyRatingSaved(
          locale === "fa" ? "نظر شما ثبت شد" : "Thanks for your rating",
        );
      },
      "dots",
      700,
    );
  }

  return (
    <section
      className={`mt-16 border-t border-border/40 pt-12 ${
        dir === "rtl" ? "text-right" : "text-left"
      }`}
    >
      <div
        className={`flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between ${
          dir === "rtl" ? "sm:flex-row-reverse" : ""
        }`}
      >
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-saffron uppercase">
            {locale === "fa" ? "نظرات" : "Reviews"}
          </p>
          <h2 className="mt-1 font-display text-3xl text-bg-charcoal">
            {locale === "fa" ? "از سفرهٔ دیگران" : "From other tables"}
          </h2>
        </div>
        {live.count > 0 ? (
          <RatingStars value={live.average} count={live.count} size="md" />
        ) : null}
      </div>

      <ul className="mt-8 space-y-5">
        {reviews.length === 0 ? (
          <li className="text-sm text-limoo/60">
            {locale === "fa"
              ? "هنوز نظری نیست — اولین باشید."
              : "No reviews yet — be the first."}
          </li>
        ) : (
          reviews.map((r, i) => (
            <motion.li
              key={r.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04, duration: 0.35 }}
              className="rounded-2xl bg-peach/35 px-4 py-4 sm:px-5"
            >
              <div
                className={`flex flex-wrap items-center gap-2 ${
                  dir === "rtl" ? "flex-row-reverse" : ""
                }`}
              >
                <RatingStars value={r.rating} showCount={false} />
                <span className="text-sm font-medium text-bg-charcoal">
                  {r.author[locale]}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-limoo/75">
                {r.body[locale]}
              </p>
            </motion.li>
          ))
        )}
      </ul>

      <form
        onSubmit={onSubmit}
        className="mt-10 rounded-2xl border border-saffron/20 bg-[color-mix(in_srgb,var(--bg-cream)_88%,white)] p-5 shadow-warm sm:p-6"
      >
        <h3 className="font-display text-xl text-bg-charcoal">
          {locale === "fa" ? "امتیاز بدهید" : "Rate this item"}
        </h3>
        <p className="mt-1 text-sm text-limoo/65">
          {locale === "fa"
            ? "نظر شما در انبار محلی ذخیره می‌شود (نسخهٔ آزمایشی)."
            : "Your review is saved to the local mock pantry."}
        </p>

        <div
          className={`mt-4 flex gap-1 ${dir === "rtl" ? "flex-row-reverse" : ""}`}
          role="radiogroup"
          aria-label={locale === "fa" ? "امتیاز" : "Rating"}
        >
          {[1, 2, 3, 4, 5].map((n) => {
            const active = n <= (hover || rating);
            return (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={rating === n}
                onMouseEnter={() => setHover(n)}
                onMouseLeave={() => setHover(0)}
                onClick={() => setRating(n)}
                className="pressable rounded-lg p-1.5"
              >
                <Star
                  className={cn(
                    "h-6 w-6 transition-colors",
                    active
                      ? "fill-saffron text-saffron"
                      : "fill-transparent text-limoo/30",
                  )}
                  strokeWidth={1.5}
                />
              </button>
            );
          })}
        </div>

        <label className="mt-4 block text-xs font-medium text-limoo/70">
          {locale === "fa" ? "نام" : "Name"}
          <input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-border/50 bg-bg-cream/80 px-3 text-sm text-bg-charcoal outline-none focus:ring-2 focus:ring-saffron"
            required
          />
        </label>
        <label className="mt-3 block text-xs font-medium text-limoo/70">
          {locale === "fa" ? "نظر" : "Review"}
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={3}
            className="mt-1.5 w-full resize-none rounded-xl border border-border/50 bg-bg-cream/80 px-3 py-2.5 text-sm text-bg-charcoal outline-none focus:ring-2 focus:ring-saffron"
            required
          />
        </label>
        <button
          type="submit"
          className="pressable mt-4 h-11 rounded-full bg-sumac px-6 text-sm font-medium text-bg-cream hover:bg-sumac/90"
        >
          {locale === "fa" ? "ارسال نظر" : "Submit review"}
        </button>
      </form>
    </section>
  );
}
