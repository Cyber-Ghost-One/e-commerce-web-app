"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "@/types";

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (item: CartItem, quantityToAdd?: number) => void;
  removeItem: (productId: number, color?: string, size?: string) => void;
  updateQuantity: (productId: number, quantity: number, color?: string, size?: string) => void;
  clearCart: () => void;
  subtotal: () => number;
  totalItems: () => number;
}

function sameVariant(a: CartItem, productId: number, color?: string, size?: string) {
  return a.productId === productId && a.color === color && a.size === size;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      addItem: (item, quantityToAdd = 1) => {
        set((state) => {
          const existing = state.items.find((i) =>
            sameVariant(i, item.productId, item.color, item.size),
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                sameVariant(i, item.productId, item.color, item.size)
                  ? { ...i, quantity: Math.min(i.quantity + quantityToAdd, item.stock) }
                  : i,
              ),
              isOpen: true,
            };
          }
          return {
            items: [...state.items, { ...item, quantity: Math.min(quantityToAdd, item.stock) }],
            isOpen: true,
          };
        });
      },
      removeItem: (productId, color, size) => {
        set((state) => ({
          items: state.items.filter((i) => !sameVariant(i, productId, color, size)),
        }));
      },
      updateQuantity: (productId, quantity, color, size) => {
        set((state) => ({
          items: state.items
            .map((i) =>
              sameVariant(i, productId, color, size)
                ? { ...i, quantity: Math.max(1, Math.min(quantity, i.stock)) }
                : i,
            )
            .filter((i) => i.quantity > 0),
        }));
      },
      clearCart: () => set({ items: [] }),
      subtotal: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      totalItems: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
    }),
    {
      name: "nimbus-cart-storage",
      partialize: (state) => ({ items: state.items }),
    },
  ),
);
