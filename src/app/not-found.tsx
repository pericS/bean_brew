import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-6 py-24 text-center">
      <p className="text-sm uppercase tracking-[0.2em] text-warm-brown">404</p>
      <h1 className="mt-4 font-display text-4xl text-espresso sm:text-5xl">
        We couldn&apos;t find that page.
      </h1>
      <p className="mt-4 text-espresso-soft">
        The link may be old, or the coffee already sold out. Try the shop.
      </p>
      <Link
        href="/products"
        className="mt-8 inline-flex rounded-full bg-warm-brown px-6 py-3 text-sm font-medium text-cream transition hover:bg-warm-brown-deep"
      >
        Browse coffees
      </Link>
    </section>
  );
}
