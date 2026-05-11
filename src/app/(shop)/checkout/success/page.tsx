import Link from "next/link";
import { ClearCartOnMount } from "@/components/cart/ClearCartOnMount";
import { ProductImage } from "@/components/product/ProductImage";
import { formatCadence, formatWeight } from "@/lib/format";
import { formatCents } from "@/lib/money";
import { getOrderById } from "@/lib/queries/orders";
import { getProductBySlug } from "@/lib/queries/products";

type SearchParams = Promise<{ id?: string }>;

export const metadata = {
  title: "Order confirmed",
};

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { id } = await searchParams;
  const order = id ? getOrderById(id) : undefined;

  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-espresso-soft">
          Order not found
        </p>
        <h1 className="mt-3 text-4xl">We can&apos;t find that order.</h1>
        <p className="mt-4 text-espresso-soft">
          The link may be old, or the order id is missing. If you just placed an
          order, head back to the shop and try again.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center rounded-card bg-warm-brown px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-warm-brown-deep"
        >
          Back to home
        </Link>
      </div>
    );
  }

  const hasSubscription = order.items.some((i) => i.isSubscription);
  const { shippingAddress } = order;

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <ClearCartOnMount />

      <p className="text-xs uppercase tracking-[0.25em] text-espresso-soft">
        Order confirmed
      </p>
      <h1 className="mt-3 text-5xl">Thanks — your coffee is on its way.</h1>
      <p className="mt-4 text-lg text-espresso-soft">
        We sent a (pretend) confirmation to{" "}
        <span className="text-espresso">{order.email}</span>. Order id{" "}
        <span className="font-mono text-sm text-espresso">{order.id}</span>.
      </p>

      {/* Items */}
      <section className="mt-12">
        <h2 className="text-xs uppercase tracking-[0.25em] text-espresso-soft">
          What&apos;s coming
        </h2>
        <ul className="mt-4 divide-y divide-espresso/10 rounded-card bg-cream-deep">
          {order.items.map((item) => {
            const product = getProductBySlug(item.productSlug);
            return (
              <li key={item.id} className="flex gap-4 p-4">
                <div className="h-20 w-16 shrink-0 overflow-hidden rounded-md bg-cream">
                  {product && (
                    <ProductImage product={product} className="h-full w-full" />
                  )}
                </div>
                <div className="flex flex-1 flex-col">
                  <p className="font-medium">{item.productName}</p>
                  <p className="text-sm text-espresso-soft">
                    {formatWeight(item.weightOz)} · qty {item.quantity}
                  </p>
                  {item.isSubscription && item.cadence && (
                    <p className="mt-1 text-xs uppercase tracking-wider text-warm-brown">
                      Subscription · {formatCadence(item.cadence).toLowerCase()}
                    </p>
                  )}
                </div>
                <p className="font-medium tabular-nums">
                  {formatCents(item.unitPriceCents * item.quantity)}
                </p>
              </li>
            );
          })}
        </ul>
        <div className="mt-4 flex items-baseline justify-between">
          <p className="text-xs uppercase tracking-widest text-espresso-soft">
            Total paid
          </p>
          <p className="font-display text-2xl">
            {formatCents(order.totalCents)}
          </p>
        </div>
      </section>

      {/* Shipping recap */}
      <section className="mt-12">
        <h2 className="text-xs uppercase tracking-[0.25em] text-espresso-soft">
          Shipping to
        </h2>
        <address className="mt-3 not-italic leading-relaxed">
          <span className="font-medium">{shippingAddress.name}</span>
          <br />
          {shippingAddress.line1}
          {shippingAddress.line2 && (
            <>
              <br />
              {shippingAddress.line2}
            </>
          )}
          <br />
          {shippingAddress.city}, {shippingAddress.state} {shippingAddress.zip}
          <br />
          {shippingAddress.country}
        </address>
      </section>

      {/* CTAs */}
      <div className="mt-14 flex flex-wrap gap-4">
        <Link
          href="/products"
          className="inline-flex items-center rounded-card bg-warm-brown px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-warm-brown-deep"
        >
          Browse more coffees
        </Link>
        {hasSubscription && (
          <Link
            href="/subscriptions"
            className="inline-flex items-center rounded-card border border-espresso/20 px-6 py-3 text-sm font-medium text-espresso transition-colors hover:border-warm-brown hover:text-warm-brown"
          >
            View your subscription
          </Link>
        )}
      </div>
    </div>
  );
}
