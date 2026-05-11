import Link from "next/link";
import { ProductGrid } from "@/components/product/ProductGrid";
import { getFeaturedProducts } from "@/lib/queries/products";

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <>
      {/* Hero */}
      <section className="border-b border-espresso/10">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[1.2fr_1fr] md:py-28">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-espresso-soft">
              Specialty coffee · Small batch
            </p>
            <h1 className="mt-5 text-5xl leading-[1.05] md:text-6xl lg:text-7xl">
              Coffee, roasted the way it was meant to be drunk.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-espresso-soft">
              Single origins and small-batch blends from farms we know by name.
              Roasted to order, shipped within forty-eight hours, and never sat on a shelf.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center rounded-card bg-warm-brown px-7 py-4 text-sm font-medium text-cream transition-colors hover:bg-warm-brown-deep"
              >
                Shop the coffee
              </Link>
              <Link
                href="/subscriptions"
                className="inline-flex items-center text-sm font-medium text-espresso underline-offset-4 hover:text-warm-brown hover:underline"
              >
                Or subscribe &amp; save 10% →
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-cream-deep">
            <div className="absolute inset-0 flex flex-col justify-between p-8">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-espresso-soft">
                  This week
                </p>
                <p className="mt-2 font-display text-3xl leading-tight">
                  Yirgacheffe Geleta
                </p>
                <p className="mt-1 text-sm text-espresso-soft">
                  Light roast · Ethiopia
                </p>
              </div>
              <div className="flex items-end justify-between">
                <p className="max-w-[14rem] text-sm italic text-espresso-soft">
                  &ldquo;Floral on the nose, juicy on the palate, finishing clean and tea-like.&rdquo;
                </p>
                <Link
                  href="/products/yirgacheffe-geleta"
                  className="text-sm font-medium text-warm-brown underline-offset-4 hover:underline"
                >
                  Read more →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured coffees */}
      <section className="border-b border-espresso/10">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-espresso-soft">
                On the bench
              </p>
              <h2 className="mt-3 text-4xl">This week&apos;s featured coffees</h2>
            </div>
            <Link
              href="/products"
              className="text-sm font-medium text-warm-brown underline-offset-4 hover:underline"
            >
              View all coffees →
            </Link>
          </div>
          <div className="mt-12">
            <ProductGrid products={featured} />
          </div>
        </div>
      </section>

      {/* Editorial — Roasted with intent */}
      <section>
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2">
          <div className="aspect-[4/5] overflow-hidden rounded-card bg-espresso text-cream md:aspect-auto md:h-[28rem]">
            <div className="flex h-full flex-col justify-between p-10">
              <p className="text-xs uppercase tracking-[0.25em] opacity-60">
                Our process
              </p>
              <div>
                <p className="font-display text-5xl leading-tight">
                  Twelve-pound batches.
                  <br />
                  No exceptions.
                </p>
                <p className="mt-6 max-w-sm text-sm opacity-75">
                  Every bag we ship was roasted, weighed, and labelled by hand within
                  the past forty-eight hours. We taste every batch before it leaves.
                </p>
              </div>
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-espresso-soft">
              Roasted with intent
            </p>
            <h2 className="mt-3 text-4xl">
              Coffee that tastes like the moment it was made.
            </h2>
            <p className="mt-6 text-lg text-espresso-soft">
              We started Bean &amp; Brew because the best coffee we&apos;d ever had came
              from people who knew exactly where their beans grew, who roasted in
              quantities small enough to taste-correct every batch, and who shipped
              the bag the same week.
            </p>
            <p className="mt-4 text-lg text-espresso-soft">
              That&apos;s still the whole idea. Single origins, small batches, and
              coffee that hasn&apos;t been sitting in a warehouse since spring.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
