"use client";

import { useEffect, useState } from "react";

type PersistApi = {
  hasHydrated: () => boolean;
  onFinishHydration: (cb: () => void) => () => void;
};

/** Wait for one or more Zustand persist stores before rendering auth/cart UI. */
export function usePersistHydrated(persists: PersistApi[]) {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const unsubs = persists.map((p) =>
      p.onFinishHydration(() => {
        if (persists.every((x) => x.hasHydrated())) setHydrated(true);
      }),
    );
    if (persists.every((p) => p.hasHydrated())) setHydrated(true);
    return () => unsubs.forEach((u) => u());
    // eslint-disable-next-line react-hooks/exhaustive-deps -- persist APIs are stable
  }, []);

  return hydrated;
}
