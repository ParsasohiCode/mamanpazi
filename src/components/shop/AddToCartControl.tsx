"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Trash2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { notify } from "@/lib/notify";
import { useCartHydrated } from "@/hooks/useCartHydrated";
import {
  useCartStore,
  type CartItem,
} from "@/stores/cartStore";
import { cn } from "@/lib/utils";
import { QuantityStepper } from "./QuantityStepper";

type CartLine = Omit<CartItem, "quantity">;

type Props = {
  item: CartLine;
  inStock: boolean;
  size?: "sm" | "md";
  className?: string;
  /** Optional side effect on first add (e.g. fly-to-cart) — must not block the UI. */
  onAdd?: () => void;
};

/**
 * Idle: full-width Add button.
 * In cart: quantity stepper + delete, synced to the cart store.
 */
export function AddToCartControl({
  item,
  inStock,
  size = "md",
  className,
  onAdd,
}: Props) {
  const { t, locale, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const hydrated = useCartHydrated();

  const quantity = useCartStore(
    (s) => s.items.find((i) => i.id === item.id)?.quantity ?? 0,
  );
  const addItem = useCartStore((s) => s.addItem);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const openCart = useCartStore((s) => s.openCart);

  const inCart = hydrated && quantity > 0;
  const stepperSize = size === "sm" ? "sm" : "md";
  const btnH = size === "sm" ? "h-11" : "h-11";
  const trashBtn = size === "sm" ? "h-10 w-10" : "h-11 w-11";

  function handleAdd() {
    if (!inStock) return;
    addItem(item, 1);
    onAdd?.();
    notify("cart-add", item.name[locale], {
      description: t.shop.addedToCart,
      action: { label: t.cart.viewCart, onClick: () => openCart() },
    });
  }

  function handleQuantity(next: number) {
    if (next <= 0) {
      handleRemove();
      return;
    }
    setQuantity(item.id, next);
  }

  function handleRemove() {
    removeItem(item.id);
    notify("cart-remove", item.name[locale], {
      description: t.cart.removed,
    });
  }

  return (
    <div
      className={cn(
        "relative flex min-h-11 w-full items-center",
        dir === "rtl" && "flex-row-reverse",
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {!inCart ? (
          <motion.button
            key="add"
            type="button"
            disabled={!inStock}
            onClick={handleAdd}
            whileTap={
              reduced || !inStock ? undefined : { scale: 0.97 }
            }
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "pressable w-full rounded-full bg-saffron text-sm font-medium text-bg-charcoal transition-colors hover:bg-saffron/90 disabled:cursor-not-allowed disabled:opacity-40",
              btnH,
            )}
          >
            {inStock ? t.shop.addToCart : t.shop.outOfStock}
          </motion.button>
        ) : (
          <motion.div
            key="qty"
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "flex w-full items-center gap-2",
              dir === "rtl" && "flex-row-reverse",
            )}
          >
            <QuantityStepper
              value={quantity}
              onChange={handleQuantity}
              min={0}
              size={stepperSize}
              decreaseLabel={t.cart.decrease}
              increaseLabel={t.cart.increase}
              className="flex-1 justify-between"
            />
            <button
              type="button"
              onClick={handleRemove}
              className={cn(
                "pressable flex shrink-0 items-center justify-center rounded-full text-sumac/85 transition-colors hover:bg-sumac/10",
                trashBtn,
              )}
              aria-label={t.cart.remove}
            >
              <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
