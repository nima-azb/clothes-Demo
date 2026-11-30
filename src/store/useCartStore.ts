"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Product } from "@/types/store";

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  addItem: (
    product: Product,
    colorLabel?: string,
    size?: string,
    qty?: number,
    openDrawer?: boolean
  ) => void;
  addBundle: (
    entries: Array<{ product: Product; colorLabel?: string; size?: string }>,
    discountPercent?: number
  ) => void;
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
      addItem: (product, colorLabel, size, qty = 1, openDrawer = true) =>
        set((state) => {
          const chosenColor = colorLabel || product.colors[0]?.label || "پیش‌فرض";
          const chosenSize = size || product.sizes[0] || "M";
          const key = `${product.id}__${chosenColor}__${chosenSize}`;
          const existing = state.items.find((i) => i.key === key);

          if (existing) {
            return {
              isOpen: openDrawer ? true : state.isOpen,
              items: state.items.map((i) =>
                i.key === key ? { ...i, quantity: i.quantity + qty } : i
              ),
            };
          }

          return {
            isOpen: openDrawer ? true : state.isOpen,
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
      addBundle: (entries, discountPercent = 10) =>
        set((state) => {
          let nextItems = [...state.items];
          const multiplier = Math.max(0, 1 - discountPercent / 100);

          for (const entry of entries) {
            const { product, colorLabel, size } = entry;
            const chosenColor = colorLabel || product.colors[0]?.label || "پیش‌فرض";
            const chosenSize = size || product.sizes[0] || "M";
            const discountedPrice = Math.round((product.price * multiplier) / 1000) * 1000;
            const key = `${product.id}__${chosenColor}__${chosenSize}__bundle`;
            const existingIndex = nextItems.findIndex((i) => i.key === key);

            if (existingIndex >= 0) {
              nextItems = nextItems.map((item, idx) =>
                idx === existingIndex
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              );
            } else {
              nextItems.push({
                key,
                productId: product.id,
                slug: product.slug,
                title: `${product.title} (پک استایل)`,
                imageSrc: product.imageSrc,
                price: discountedPrice,
                colorLabel: chosenColor,
                size: chosenSize,
                quantity: 1,
              });
            }
          }

          return {
            isOpen: state.isOpen,
            items: nextItems,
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
