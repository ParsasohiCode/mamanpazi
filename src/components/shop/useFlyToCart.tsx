"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";

type FlyState = {
  id: number;
  accent: string;
  from: DOMRect;
  to: DOMRect;
};

/**
 * Animates a product chip from the viewer toward #cart-icon.
 * Call `flyToCart(sourceEl, accent)` — resolves when the chip arrives.
 */
export function useFlyToCart() {
  const reduced = usePrefersReducedMotion();
  const [flights, setFlights] = useState<FlyState[]>([]);

  const flyToCart = useCallback(
    (source: HTMLElement | null, accent: string) => {
      return new Promise<void>((resolve) => {
        if (reduced || !source) {
          resolve();
          return;
        }

        const cart = document.getElementById("cart-icon");
        if (!cart) {
          resolve();
          return;
        }

        const from = source.getBoundingClientRect();
        const to = cart.getBoundingClientRect();
        const id = Date.now() + Math.random();

        setFlights((prev) => [...prev, { id, accent, from, to }]);

        window.setTimeout(() => {
          setFlights((prev) => prev.filter((f) => f.id !== id));
          resolve();
        }, 720);
      });
    },
    [reduced],
  );

  const overlay = (
    <AnimatePresence>
      {flights.map((f) => {
        const startX = f.from.left + f.from.width / 2 - 28;
        const startY = f.from.top + f.from.height / 2 - 28;
        const endX = f.to.left + f.to.width / 2 - 14;
        const endY = f.to.top + f.to.height / 2 - 14;

        return (
          <motion.div
            key={f.id}
            className="pointer-events-none fixed z-[90] h-14 w-14 overflow-hidden rounded-2xl shadow-lift"
            style={{
              left: startX,
              top: startY,
              background: `linear-gradient(145deg, ${f.accent}, color-mix(in srgb, ${f.accent} 40%, #F1E6D3))`,
            }}
            initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            animate={{
              opacity: [1, 1, 0.85],
              scale: [1, 0.55, 0.28],
              x: endX - startX,
              y: endY - startY,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="h-full w-full bg-grain opacity-40 mix-blend-overlay" />
          </motion.div>
        );
      })}
    </AnimatePresence>
  );

  return { flyToCart, overlay };
}
