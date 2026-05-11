import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-espresso/10 bg-cream-deep">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-12 md:grid-cols-2">
        <div>
          <p className="font-display text-2xl">Roasted small. Shipped fresh.</p>
          <p className="mt-2 text-sm text-espresso-soft">
            Bean &amp; Brew — single origins and small-batch blends, roasted to order.
          </p>
        </div>
        <div className="md:justify-self-end">
          <Link
            href="/subscriptions"
            className="inline-flex items-center rounded-card bg-warm-brown px-5 py-3 text-sm font-medium text-cream transition-colors hover:bg-warm-brown-deep"
          >
            Subscribe &amp; Save 10%
          </Link>
        </div>
      </div>
      <div className="border-t border-espresso/10">
        <div className="mx-auto max-w-6xl px-6 py-4 text-xs text-espresso-soft">
          © {new Date().getFullYear()} Bean &amp; Brew. Roasted with intent.
        </div>
      </div>
    </footer>
  );
}
