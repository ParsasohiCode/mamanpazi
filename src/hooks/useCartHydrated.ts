"use client";

import { useEffect, useState } from "react";
import { useCartStore } from "@/stores/cartStore";

/** Avoid cart badge / drawer SSR mismatches with zustand persist. */
export function useCartHydrated() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const unsub = useCartStore.persist.onFinishHydration(() => {
      setHydrated(true);
    });
    setHydrated(useCartStore.persist.hasHydrated());
    return unsub;
  }, []);

  return hydrated;
}
