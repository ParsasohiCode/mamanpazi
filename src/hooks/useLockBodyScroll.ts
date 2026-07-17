"use client";

import { useLenis } from "lenis/react";
import { useEffect } from "react";

/** Locks document scroll and pauses Lenis while overlays are open. */
export function useLockBodyScroll(locked: boolean) {
  const lenis = useLenis();

  useEffect(() => {
    if (!locked) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      document.body.style.overflow = prev;
      lenis?.start();
    };
  }, [locked, lenis]);
}
