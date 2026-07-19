"use client";

import { useEffect } from "react";

/**
 * Locks document scroll while overlays are open.
 * Sets overflow on both html + body and blocks wheel/touchmove —
 * body-only overflow is ignored on many mobile browsers.
 */
export function useLockBodyScroll(locked: boolean) {
  useEffect(() => {
    if (!locked) return;

    const { body, documentElement: html } = document;
    const prev = {
      bodyOverflow: body.style.overflow,
      bodyTouch: body.style.touchAction,
      bodyOverscroll: body.style.overscrollBehavior,
      htmlOverflow: html.style.overflow,
      htmlTouch: html.style.touchAction,
      htmlOverscroll: html.style.overscrollBehavior,
      paddingRight: body.style.paddingRight,
    };

    const scrollbar = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    html.style.touchAction = "none";
    html.style.overscrollBehavior = "none";
    body.style.overflow = "hidden";
    body.style.touchAction = "none";
    body.style.overscrollBehavior = "none";
    if (scrollbar > 0) {
      body.style.paddingRight = `${scrollbar}px`;
    }

    const block = (e: Event) => {
      const target = e.target as HTMLElement | null;
      // Allow scrolling inside the language gate / dialog panels themselves
      if (target?.closest?.("[data-scroll-lock-allow]")) return;
      e.preventDefault();
    };

    window.addEventListener("wheel", block, { passive: false });
    window.addEventListener("touchmove", block, { passive: false });

    return () => {
      html.style.overflow = prev.htmlOverflow;
      html.style.touchAction = prev.htmlTouch;
      html.style.overscrollBehavior = prev.htmlOverscroll;
      body.style.overflow = prev.bodyOverflow;
      body.style.touchAction = prev.bodyTouch;
      body.style.overscrollBehavior = prev.bodyOverscroll;
      body.style.paddingRight = prev.paddingRight;
      window.removeEventListener("wheel", block);
      window.removeEventListener("touchmove", block);
    };
  }, [locked]);
}
