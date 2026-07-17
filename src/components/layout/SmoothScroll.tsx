"use client";

import type { ReactNode } from "react";

/**
 * Native document scroll — Lenis was fighting sticky sections and
 * freezing wheel/trackpad input mid-page on every route.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
