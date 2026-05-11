import Link from "next/link";
import { cartSubtotalCents, type CartLine } from "@/lib/cart-store";
import { formatCents } from "@/lib/money";

const FREE_SHIPPING_THRESHOLD_CENTS = 4000;

type Props = {
  lines: CartLine[];
};

export function CartSummary({ lines }: Props) {
  const subtotalCents = cartSubtotalCents(lines);
  const shippingCents = 0;
  const totalCents = subtotalCents + shippingCents;
  const aboveFreeThreshold = subtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS;

  return (
    <aside className="rounded-card bg-cream-deep p-6 md:sticky md:top-6">
      <h2 className="font-display text-xl">Order summary</h2>
      <dl className="mt-6 space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-espresso-soft">Subtotal</dt>
          <dd className="font-medium">{formatCents(subtotalCents)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-espresso-soft">Shipping</dt>
          <dd className="text-espresso-soft">
            {aboveFreeThreshold
              ? "Free"
              : "Calculated at checkout · free over $40"}
          </dd>
        </div>
      </dl>
      <div className="mt-6 flex items-baseline justify-between border-t border-espresso/10 pt-4">
        <p className="text-xs uppercase tracking-widest text-espresso-soft">
          Estimated total
        </p>
        <p className="font-display text-2xl">{formatCents(totalCents)}</p>
      </div>
      <Link
        href="/checkout"
        className="mt-6 inline-flex w-full items-center justify-center rounded-card bg-warm-brown px-5 py-4 text-sm font-medium text-cream transition-colors hover:bg-warm-brown-deep"
      >
        Proceed to checkout
      </Link>
      <Link
        href="/products"
        className="mt-3 inline-block text-sm text-espresso-soft underline-offset-4 hover:text-warm-brown hover:underline"
      >
        Continue shopping
      </Link>
    </aside>
  );
}
