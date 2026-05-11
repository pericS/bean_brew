"use client";

import Link from "next/link";
import { CartLine } from "@/components/cart/CartLine";
import { CartSummary } from "@/components/cart/CartSummary";
import { useCart } from "@/lib/cart-store";
import { useHydrated } from "@/lib/use-hydrated";

export default function CartPage() {
  const lines = useCart((s) => s.lines);
  const hydrated = useHydrated();

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <header className="mb-10">
        <p className="text-xs uppercase tracking-[0.25em] text-espresso-soft">
          Cart
        </p>
        <h1 className="mt-3 text-5xl">Your basket</h1>
      </header>

      {!hydrated ? (
        <p className="text-espresso-soft">Loading your cart…</p>
      ) : lines.length === 0 ? (
        <EmptyCart />
      ) : (
        <div className="grid gap-10 md:grid-cols-[1fr_22rem]">
          <div>
            {lines.map((line) => (
              <CartLine key={line.key} line={line} />
            ))}
          </div>
          <CartSummary lines={lines} />
        </div>
      )}
    </div>
  );
}

function EmptyCart() {
  return (
    <div className="rounded-card bg-cream-deep p-12 text-center">
      <p className="font-display text-3xl">Nothing in here yet.</p>
      <p className="mt-3 text-espresso-soft">
        Pick up something small-batch from the shop.
      </p>
      <Link
        href="/products"
        className="mt-8 inline-flex items-center rounded-card bg-warm-brown px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-warm-brown-deep"
      >
        Shop the coffee
      </Link>
    </div>
  );
}
