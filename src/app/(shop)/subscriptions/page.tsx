import Link from "next/link";
import { ProductImage } from "@/components/product/ProductImage";
import { formatCadence, formatWeight } from "@/lib/format";
import { getProductBySlug } from "@/lib/queries/products";
import { listAllSubscriptions } from "@/lib/queries/subscriptions";

export const metadata = {
  title: "Subscribe & Save",
  description:
    "Fresh coffee on a cadence — weekly, biweekly, or monthly. 10% off, no commitment.",
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const CADENCE_BLURBS: { label: string; copy: string }[] = [
  {
    label: "Weekly",
    copy: "For households brewing every morning. The bag never gets old.",
  },
  {
    label: "Every 2 weeks",
    copy: "Our most popular cadence. Right for two people who care about freshness.",
  },
  {
    label: "Every month",
    copy: "Lighter routines, gift accounts, or pairing with a stash of beans.",
  },
];

export default function SubscriptionsPage() {
  const subscriptions = listAllSubscriptions();

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      {/* Explainer */}
      <section>
        <p className="text-xs uppercase tracking-[0.25em] text-espresso-soft">
          Subscribe &amp; Save
        </p>
        <h1 className="mt-3 text-5xl leading-tight md:text-6xl">
          Coffee, automatically. Ten percent off.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-espresso-soft">
          Pick a coffee, pick a cadence, and we&apos;ll roast it fresh and ship it
          on the day you&apos;d expect to be running out. Pause, swap, or cancel any
          time. No commitment.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {CADENCE_BLURBS.map((c) => (
            <div key={c.label} className="rounded-card bg-cream-deep p-6">
              <p className="text-xs uppercase tracking-widest text-warm-brown">
                {c.label}
              </p>
              <p className="mt-3 text-sm text-espresso-soft">{c.copy}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/products"
            className="inline-flex items-center rounded-card bg-warm-brown px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-warm-brown-deep"
          >
            Pick a coffee to subscribe
          </Link>
        </div>
      </section>

      {/* Active subscriptions */}
      <section className="mt-24 border-t border-espresso/10 pt-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-espresso-soft">
              Active subscriptions
            </p>
            <h2 className="mt-3 text-4xl">Currently shipping</h2>
            <p className="mt-2 text-sm text-espresso-soft">
              Demo data · everyone&apos;s subscriptions are visible since there is
              no login.
            </p>
          </div>
          <p className="text-sm text-espresso-soft">
            {subscriptions.length}{" "}
            {subscriptions.length === 1 ? "subscription" : "subscriptions"}
          </p>
        </div>

        {subscriptions.length === 0 ? (
          <div className="mt-10 rounded-card bg-cream-deep p-12 text-center">
            <p className="font-display text-2xl">No subscriptions yet.</p>
            <p className="mt-2 text-espresso-soft">
              Start one from any coffee page.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-block text-warm-brown underline underline-offset-4"
            >
              Browse coffees →
            </Link>
          </div>
        ) : (
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {subscriptions.map((sub) => {
              const product = getProductBySlug(sub.productSlug);
              return (
                <li
                  key={sub.id}
                  className="flex gap-5 rounded-card bg-cream-deep p-5"
                >
                  <Link
                    href={`/products/${sub.productSlug}`}
                    className="block h-24 w-20 shrink-0 overflow-hidden rounded-md bg-cream"
                    aria-label={`View ${sub.productName}`}
                  >
                    {product && (
                      <ProductImage product={product} className="h-full w-full" />
                    )}
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <Link
                      href={`/products/${sub.productSlug}`}
                      className="font-display text-xl hover:text-warm-brown"
                    >
                      {sub.productName}
                    </Link>
                    <p className="mt-1 text-sm text-espresso-soft">
                      {formatWeight(sub.weightOz)} ·{" "}
                      <span className="text-warm-brown">
                        {formatCadence(sub.cadence)}
                      </span>
                    </p>
                    <p className="mt-3 text-xs uppercase tracking-wider text-espresso-soft">
                      {sub.customerEmail}
                    </p>
                    <p className="mt-1 text-xs text-espresso-soft">
                      Started {dateFormatter.format(new Date(sub.createdAt))}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
