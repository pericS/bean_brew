"use client";

import Link from "next/link";
import { cartItemCount, useCart } from "@/lib/cart-store";
import { useHydrated } from "@/lib/use-hydrated";

export function CartIcon() {
  const lines = useCart((s) => s.lines);
  const hydrated = useHydrated();
  const count = hydrated ? cartItemCount(lines) : 0;
  return (
    <Link
      href="/cart"
      className="inline-flex items-center gap-2 transition-colors hover:text-warm-brown"
    >
      Cart
      {count > 0 && (
        <span
          aria-label={`${count} ${count === 1 ? "item" : "items"} in cart`}
          className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-warm-brown px-1.5 text-xs font-medium text-cream"
        >
          {count}
        </span>
      )}
    </Link>
  );
}
