"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";

/** Soft kitchen-bowl empty state — illustration, not an icon row. */
export function EmptyCartIllustration() {
  const reduced = usePrefersReducedMotion();

  return (
    <svg
      width="160"
      height="120"
      viewBox="0 0 160 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <ellipse cx="80" cy="98" rx="48" ry="8" fill="#4A3B2A" opacity="0.12" />
      <motion.path
        d="M28 52c0-18 23-32 52-32s52 14 52 32v8c0 4-4 8-12 10H40c-8-2-12-6-12-10v-8z"
        fill="#F1E6D3"
        stroke="#4A3B2A"
        strokeWidth="1.5"
        strokeOpacity="0.35"
        initial={reduced ? false : { y: 6, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.ellipse
        cx="80"
        cy="48"
        rx="46"
        ry="14"
        fill="#E2A227"
        fillOpacity="0.35"
        initial={reduced ? false : { scaleX: 0.85, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.55 }}
      />
      <motion.circle
        cx="62"
        cy="46"
        r="4"
        fill="#9C3B2E"
        initial={reduced ? false : { y: -8, opacity: 0 }}
        animate={{ y: 0, opacity: 0.85 }}
        transition={{ delay: 0.25 }}
      />
      <motion.circle
        cx="88"
        cy="44"
        r="3.5"
        fill="#7C8B5E"
        initial={reduced ? false : { y: -8, opacity: 0 }}
        animate={{ y: 0, opacity: 0.9 }}
        transition={{ delay: 0.32 }}
      />
      <motion.circle
        cx="74"
        cy="42"
        r="3"
        fill="#E2A227"
        initial={reduced ? false : { y: -8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.38 }}
      />
    </svg>
  );
}
