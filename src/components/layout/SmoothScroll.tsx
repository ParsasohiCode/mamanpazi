"use client";

import { ReactLenis } from "lenis/react";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import type { ReactNode } from "react";
import { useSyncExternalStore } from "react";

function subscribeCoarse(onStoreChange: () => void) {
  const mq = window.matchMedia("(pointer: coarse)");
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function useCoarsePointer() {
  return useSyncExternalStore(
    subscribeCoarse,
    () => window.matchMedia("(pointer: coarse)").matches,
    () => false,
  );
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion();
  const coarse = useCoarsePointer();

  return (
    <ReactLenis
      root
      options={{
        // Slightly snappier on touch devices — same smooth scroll, less lag
        lerp: reduced ? 1 : coarse ? 0.14 : 0.08,
        duration: reduced ? 0 : coarse ? 0.9 : 1.15,
        smoothWheel: !reduced,
        syncTouch: false,
      }}
    >
      {children}
    </ReactLenis>
  );
}
