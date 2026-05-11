import { ProductImage } from "@/components/product/ProductImage";
import { cartSubtotalCents, type CartLine } from "@/lib/cart-store";
import { formatCadence, formatWeight } from "@/lib/format";
import { formatCents } from "@/lib/money";
import { getProductBySlug } from "@/lib/queries/products";

const FREE_SHIPPING_THRESHOLD_CENTS = 4000;

type Props = {
  lines: CartLine[];
};

export function OrderRecap({ lines }: Props) {
  const subtotalCents = cartSubtotalCents(lines);
  const shippingCents = 0;
  const totalCents = subtotalCents + shippingCents;

  return (
    <aside className="rounded-card bg-cream-deep p-6 md:sticky md:top-6">
      <h2 className="font-display text-xl">Order recap</h2>
      <ul className="mt-5 space-y-4 text-sm">
        {lines.map((line) => {
          const product = getProductBySlug(line.productSlug);
          return (
            <li key={line.key} className="flex gap-3">
              <div className="h-20 w-16 shrink-0 overflow-hidden rounded-md bg-cream">
                {product && (
                  <ProductImage product={product} className="h-full w-full" />
                )}
              </div>
              <div className="flex flex-1 flex-col">
                <p className="font-medium">{line.productName}</p>
                <p className="text-xs text-espresso-soft">
                  {formatWeight(line.weightOz)} · qty {line.quantity}
                </p>
                {line.isSubscription && line.cadence && (
                  <p className="text-xs uppercase tracking-wider text-warm-brown">
                    Sub · {formatCadence(line.cadence).toLowerCase()}
                  </p>
                )}
              </div>
              <p className="font-medium tabular-nums">
                {formatCents(line.unitPriceCents * line.quantity)}
              </p>
            </li>
          );
        })}
      </ul>
      <dl className="mt-6 space-y-2 border-t border-espresso/10 pt-4 text-sm">
        <div className="flex justify-between">
          <dt className="text-espresso-soft">Subtotal</dt>
          <dd>{formatCents(subtotalCents)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-espresso-soft">Shipping</dt>
          <dd className="text-espresso-soft">
            {subtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS
              ? "Free"
              : "Free (mock)"}
          </dd>
        </div>
      </dl>
      <div className="mt-4 flex items-baseline justify-between border-t border-espresso/10 pt-4">
        <p className="text-xs uppercase tracking-widest text-espresso-soft">Total</p>
        <p className="font-display text-2xl">{formatCents(totalCents)}</p>
      </div>
    </aside>
  );
}
