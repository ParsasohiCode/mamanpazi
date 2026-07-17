import { create } from "zustand";

type UiState = {
  isBootLoading: boolean;
  setBootLoading: (value: boolean) => void;
};

export const useUiStore = create<UiState>((set) => ({
  isBootLoading: true,
  setBootLoading: (value) => set({ isBootLoading: value }),
}));
