"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface TryOnState {
  isOpen: boolean;
  selectedIds: string[];
  uploadedPhoto: string | null;
  apiKey: string;
  isGenerating: boolean;
  hasGeneratedLook: boolean;
  open: () => void;
  close: () => void;
  addProduct: (productId: string) => void;
  removeProduct: (productId: string) => void;
  clearAll: () => void;
  setUploadedPhoto: (dataUrl: string | null) => void;
  setApiKey: (key: string) => void;
  generateDemoLook: () => void;
}

export const useTryOnStore = create<TryOnState>()(
  persist(
    (set) => ({
      isOpen: false,
      selectedIds: [],
      uploadedPhoto: null,
      apiKey: "",
      isGenerating: false,
      hasGeneratedLook: false,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      addProduct: (productId) =>
        set((state) => ({
          isOpen: true,
          hasGeneratedLook: false,
          selectedIds: state.selectedIds.includes(productId)
            ? state.selectedIds
            : [...state.selectedIds.slice(-3), productId],
        })),
      removeProduct: (productId) =>
        set((state) => ({
          hasGeneratedLook: false,
          selectedIds: state.selectedIds.filter((id) => id !== productId),
        })),
      clearAll: () =>
        set({
          selectedIds: [],
          hasGeneratedLook: false,
        }),
      setUploadedPhoto: (dataUrl) =>
        set({ uploadedPhoto: dataUrl, hasGeneratedLook: false }),
      setApiKey: (key) => set({ apiKey: key }),
      generateDemoLook: () => {
        set({ isGenerating: true });
        window.setTimeout(() => {
          set({ isGenerating: false, hasGeneratedLook: true });
        }, 1200);
      },
    }),
    {
      name: "store-tryon-v1",
      partialize: (state) => ({
        selectedIds: state.selectedIds,
        apiKey: state.apiKey,
      }),
    }
  )
);
