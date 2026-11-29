"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Product } from "@/types/store";

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  addItem: (product: Product, colorLabel?: string, size?: string, qty?: number) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      openBag: () => set({ isOpen: true }),
      closeBag: () => set({ isOpen: false }),
      addItem: (product, colorLabel, size, qty = 1) =>
        set((state) => {
          const chosenColor = colorLabel || product.colors[0]?.label || "پیش‌فرض";
          const chosenSize = size || product.sizes[0] || "M";
          const key = `${product.id}__${chosenColor}__${chosenSize}`;
          const existing = state.items.find((i) => i.key === key);

          if (existing) {
            return {
              isOpen: true,
              items: state.items.map((i) =>
                i.key === key ? { ...i, quantity: i.quantity + qty } : i
              ),
            };
          }

          return {
            isOpen: true,
            items: [
              ...state.items,
              {
                key,
                productId: product.id,
                slug: product.slug,
                title: product.title,
                imageSrc: product.imageSrc,
                price: product.price,
                colorLabel: chosenColor,
                size: chosenSize,
                quantity: qty,
              },
            ],
          };
        }),
      removeItem: (key) =>
        set((state) => ({
          items: state.items.filter((i) => i.key !== key),
        })),
      updateQuantity: (key, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((i) => i.key !== key)
              : state.items.map((i) =>
                  i.key === key ? { ...i, quantity } : i
                ),
        })),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: "store-cart-v1",
      partialize: (state) => ({ items: state.items }),
    }
  )
);
