import { create } from "zustand";

type UiState = {
  isBootLoading: boolean;
  setBootLoading: (value: boolean) => void;
  /** Simulated server / network work */
  isRequestLoading: boolean;
  requestLabel: string | null;
  requestVariant: "bar" | "circle" | "dots";
  startRequest: (
    label?: string,
    variant?: UiState["requestVariant"],
  ) => void;
  endRequest: () => void;
};

export const useUiStore = create<UiState>((set) => ({
  isBootLoading: true,
  setBootLoading: (value) => set({ isBootLoading: value }),
  isRequestLoading: false,
  requestLabel: null,
  requestVariant: "circle",
  startRequest: (label, variant = "circle") =>
    set({
      isRequestLoading: true,
      requestLabel: label ?? null,
      requestVariant: variant,
    }),
  endRequest: () =>
    set({
      isRequestLoading: false,
      requestLabel: null,
    }),
}));

/** Fake network latency for mock “server” actions. */
export async function mockServerWait(ms = 900) {
  await new Promise((r) => setTimeout(r, ms));
}

export async function withRequest<T>(
  label: string,
  fn: () => Promise<T> | T,
  variant: UiState["requestVariant"] = "circle",
  minMs = 700,
): Promise<T> {
  const { startRequest, endRequest } = useUiStore.getState();
  startRequest(label, variant);
  const started = Date.now();
  try {
    const result = await fn();
    const elapsed = Date.now() - started;
    if (elapsed < minMs) await mockServerWait(minMs - elapsed);
    return result;
  } finally {
    endRequest();
  }
}
