"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SubscriptionCadence } from "./types";

export type CartLine = {
  key: string;
  productId: string;
  productSlug: string;
  productName: string;
  variantId: string;
  variantSku: string;
  weightOz: number;
  unitPriceCents: number;
  isSubscription: boolean;
  cadence?: SubscriptionCadence;
  quantity: number;
};

type AddLineInput = Omit<CartLine, "key" | "quantity"> & { quantity?: number };

type CartState = {
  lines: CartLine[];
  addLine: (input: AddLineInput) => void;
  removeLine: (key: string) => void;
  setQuantity: (key: string, quantity: number) => void;
  clear: () => void;
};

const MAX_PER_LINE = 10;

function makeKey(
  variantId: string,
  isSubscription: boolean,
  cadence?: SubscriptionCadence,
): string {
  return isSubscription ? `${variantId}:sub:${cadence ?? "BIWEEKLY"}` : `${variantId}:one`;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],

      addLine: (input) => {
        const qty = Math.max(1, Math.min(MAX_PER_LINE, input.quantity ?? 1));
        const key = makeKey(input.variantId, input.isSubscription, input.cadence);
        set((state) => {
          const existing = state.lines.find((l) => l.key === key);
          if (existing) {
            return {
              lines: state.lines.map((l) =>
                l.key === key
                  ? { ...l, quantity: Math.min(MAX_PER_LINE, l.quantity + qty) }
                  : l,
              ),
            };
          }
          const line: CartLine = {
            key,
            productId: input.productId,
            productSlug: input.productSlug,
            productName: input.productName,
            variantId: input.variantId,
            variantSku: input.variantSku,
            weightOz: input.weightOz,
            unitPriceCents: input.unitPriceCents,
            isSubscription: input.isSubscription,
            cadence: input.cadence,
            quantity: qty,
          };
          return { lines: [...state.lines, line] };
        });
      },

      removeLine: (key) =>
        set((state) => ({ lines: state.lines.filter((l) => l.key !== key) })),

      setQuantity: (key, quantity) =>
        set((state) => ({
          lines: state.lines.map((l) =>
            l.key === key
              ? {
                  ...l,
                  quantity: Math.max(1, Math.min(MAX_PER_LINE, quantity)),
                }
              : l,
          ),
        })),

      clear: () => set({ lines: [] }),
    }),
    {
      name: "beanandbrew-cart-v1",
      partialize: (state) => ({ lines: state.lines }),
    },
  ),
);

export function cartItemCount(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.quantity, 0);
}

export function cartSubtotalCents(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.unitPriceCents * l.quantity, 0);
}
