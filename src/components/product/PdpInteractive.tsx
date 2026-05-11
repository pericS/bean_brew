"use client";

import { useEffect, useRef, useState } from "react";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { useCart } from "@/lib/cart-store";
import { formatCadence, formatWeight } from "@/lib/format";
import { formatCents, withSubscriptionDiscount } from "@/lib/money";
import type { Product, SubscriptionCadence } from "@/lib/types";

const CADENCES: SubscriptionCadence[] = ["WEEKLY", "BIWEEKLY", "MONTHLY"];

type Props = {
  product: Product;
};

export function PdpInteractive({ product }: Props) {
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const [qty, setQty] = useState(1);
  const [subscribe, setSubscribe] = useState(false);
  const [cadence, setCadence] = useState<SubscriptionCadence>("BIWEEKLY");
  const [flashed, setFlashed] = useState(false);
  const flashTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (flashTimeout.current) clearTimeout(flashTimeout.current);
    };
  }, []);

  const variant =
    product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const regularPriceCents = variant.priceCents;
  const unitPriceCents = subscribe
    ? withSubscriptionDiscount(regularPriceCents)
    : regularPriceCents;
  const lineTotalCents = unitPriceCents * qty;

  const addLine = useCart((s) => s.addLine);

  function handleAdd() {
    addLine({
      productId: product.id,
      productSlug: product.slug,
      productName: product.name,
      variantId: variant.id,
      variantSku: variant.sku,
      weightOz: variant.weightOz,
      unitPriceCents,
      isSubscription: subscribe,
      cadence: subscribe ? cadence : undefined,
      quantity: qty,
    });
    setFlashed(true);
    if (flashTimeout.current) clearTimeout(flashTimeout.current);
    flashTimeout.current = setTimeout(() => setFlashed(false), 2400);
  }

  return (
    <div className="space-y-8">
      {/* Variant picker */}
      <fieldset>
        <legend className="text-xs uppercase tracking-widest text-espresso-soft">
          Size
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {product.variants.map((v) => {
            const selected = v.id === variantId;
            return (
              <label
                key={v.id}
                className={`cursor-pointer rounded-card border px-5 py-3 text-sm transition-colors ${
                  selected
                    ? "border-warm-brown bg-warm-brown text-cream"
                    : "border-espresso/20 bg-cream hover:border-warm-brown"
                }`}
              >
                <input
                  type="radio"
                  name="variant"
                  value={v.id}
                  checked={selected}
                  onChange={() => setVariantId(v.id)}
                  className="sr-only"
                />
                <span className="font-medium">{formatWeight(v.weightOz)}</span>
                <span className={`ml-3 ${selected ? "opacity-80" : "text-espresso-soft"}`}>
                  {formatCents(v.priceCents)}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Subscribe & save */}
      <div className="rounded-card border border-espresso/15 bg-cream-deep/60 p-5">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={subscribe}
            onChange={(e) => setSubscribe(e.target.checked)}
            className="mt-1 h-4 w-4 accent-warm-brown"
          />
          <div className="flex-1">
            <p className="font-medium">Subscribe &amp; save 10%</p>
            <p className="mt-1 text-sm text-espresso-soft">
              Fresh coffee on a cadence. Pause or cancel any time.
            </p>
          </div>
        </label>
        {subscribe && (
          <fieldset className="mt-4 border-t border-espresso/10 pt-4">
            <legend className="text-xs uppercase tracking-widest text-espresso-soft">
              Delivery cadence
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {CADENCES.map((c) => {
                const selected = c === cadence;
                return (
                  <label
                    key={c}
                    className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs transition-colors ${
                      selected
                        ? "border-warm-brown bg-warm-brown text-cream"
                        : "border-espresso/20 bg-cream hover:border-warm-brown"
                    }`}
                  >
                    <input
                      type="radio"
                      name="cadence"
                      value={c}
                      checked={selected}
                      onChange={() => setCadence(c)}
                      className="sr-only"
                    />
                    {formatCadence(c)}
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}
      </div>

      {/* Quantity */}
      <div className="flex items-center gap-6">
        <p className="text-xs uppercase tracking-widest text-espresso-soft">
          Quantity
        </p>
        <QuantityStepper value={qty} onChange={setQty} />
      </div>

      {/* Total + Add */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-t border-espresso/10 pt-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-espresso-soft">Total</p>
          <p className="mt-1 flex items-baseline gap-3">
            <span className="font-display text-3xl">{formatCents(lineTotalCents)}</span>
            {subscribe && (
              <span className="text-sm text-espresso-soft line-through">
                {formatCents(regularPriceCents * qty)}
              </span>
            )}
          </p>
        </div>
        <div className="flex items-center gap-4">
          {flashed && (
            <span
              role="status"
              className="text-sm text-warm-brown"
              aria-live="polite"
            >
              Added to cart ✓
            </span>
          )}
          <button
            type="button"
            onClick={handleAdd}
            className="rounded-card bg-warm-brown px-7 py-4 text-sm font-medium text-cream transition-colors hover:bg-warm-brown-deep"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}

