"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { OrderRecap } from "@/components/checkout/OrderRecap";
import { useCart } from "@/lib/cart-store";
import { useHydrated } from "@/lib/use-hydrated";

export default function CheckoutPage() {
  const lines = useCart((s) => s.lines);
  const hydrated = useHydrated();
  const router = useRouter();

  useEffect(() => {
    if (hydrated && lines.length === 0) {
      router.replace("/cart");
    }
  }, [hydrated, lines.length, router]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <header className="mb-10">
        <p className="text-xs uppercase tracking-[0.25em] text-espresso-soft">
          Checkout
        </p>
        <h1 className="mt-3 text-5xl">Almost there.</h1>
      </header>

      {!hydrated ? (
        <p className="text-espresso-soft">Loading…</p>
      ) : lines.length === 0 ? (
        <p className="text-espresso-soft">
          Your cart is empty — taking you back to the cart…
        </p>
      ) : (
        <div className="grid gap-10 md:grid-cols-[1fr_22rem]">
          <CheckoutForm lines={lines} />
          <OrderRecap lines={lines} />
        </div>
      )}
    </div>
  );
}
