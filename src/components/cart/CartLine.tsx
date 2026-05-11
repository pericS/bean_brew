"use client";

import Link from "next/link";
import { ProductImage } from "@/components/product/ProductImage";
import { useCart, type CartLine as CartLineData } from "@/lib/cart-store";
import { formatCadence, formatWeight } from "@/lib/format";
import { formatCents } from "@/lib/money";
import { getProductBySlug } from "@/lib/queries/products";

type Props = {
  line: CartLineData;
};

export function CartLine({ line }: Props) {
  const setQuantity = useCart((s) => s.setQuantity);
  const removeLine = useCart((s) => s.removeLine);
  const product = getProductBySlug(line.productSlug);
  const lineTotal = line.unitPriceCents * line.quantity;

  function handleQuantityChange(next: number) {
    setQuantity(line.key, Math.max(1, Math.min(10, next)));
  }

  function handleRemoveAttempt() {
    if (
      window.confirm(
        `Remove ${line.productName} (${formatWeight(line.weightOz)}) from your cart?`,
      )
    ) {
      removeLine(line.key);
    }
  }

  function handleDecrement() {
    if (line.quantity === 1) {
      handleRemoveAttempt();
    } else {
      setQuantity(line.key, line.quantity - 1);
    }
  }

  return (
    <article className="flex gap-5 border-b border-espresso/10 py-6">
      <Link
        href={`/products/${line.productSlug}`}
        className="block w-24 shrink-0 overflow-hidden rounded-card bg-cream-deep sm:w-32"
        aria-label={`View ${line.productName}`}
      >
        <div className="aspect-[4/5]">
          {product ? (
            <ProductImage product={product} className="h-full w-full" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs text-espresso-soft">
              (item updated)
            </div>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <Link
              href={`/products/${line.productSlug}`}
              className="font-display text-xl hover:text-warm-brown"
            >
              {line.productName}
            </Link>
            <p className="mt-1 text-sm text-espresso-soft">
              {formatWeight(line.weightOz)} · {formatCents(line.unitPriceCents)}
            </p>
            {line.isSubscription && line.cadence && (
              <p className="mt-1 text-xs uppercase tracking-wider text-warm-brown">
                Subscription · {formatCadence(line.cadence).toLowerCase()}
              </p>
            )}
          </div>
          <p className="font-display text-xl">{formatCents(lineTotal)}</p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="inline-flex items-center rounded-card border border-espresso/20 bg-cream">
            <button
              type="button"
              onClick={handleDecrement}
              aria-label={
                line.quantity === 1 ? "Remove item" : "Decrease quantity"
              }
              className="px-3 py-2 text-lg leading-none text-espresso transition-colors hover:text-warm-brown"
            >
              −
            </button>
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={10}
              value={line.quantity}
              onChange={(e) => {
                const n = Number.parseInt(e.target.value, 10);
                if (Number.isFinite(n)) handleQuantityChange(n);
              }}
              aria-label="Quantity"
              className="w-12 border-x border-espresso/10 bg-transparent py-2 text-center text-sm focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />
            <button
              type="button"
              onClick={() => handleQuantityChange(line.quantity + 1)}
              disabled={line.quantity >= 10}
              aria-label="Increase quantity"
              className="px-3 py-2 text-lg leading-none text-espresso transition-colors hover:text-warm-brown disabled:cursor-not-allowed disabled:text-espresso/30"
            >
              +
            </button>
          </div>
          <button
            type="button"
            onClick={handleRemoveAttempt}
            className="text-sm text-espresso-soft underline-offset-4 hover:text-warm-brown hover:underline"
          >
            Remove
          </button>
        </div>
      </div>
    </article>
  );
}

