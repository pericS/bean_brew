import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductImage } from "@/components/product/ProductImage";
import { PdpInteractive } from "@/components/product/PdpInteractive";
import { formatRoastLevel } from "@/lib/format";
import { getProductBySlug } from "@/lib/queries/products";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Coffee not found" };
  return {
    title: product.name,
    description: product.shortBlurb,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Params;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <nav className="mb-10 text-xs uppercase tracking-widest text-espresso-soft">
        <Link href="/products" className="hover:text-warm-brown">
          ← All coffees
        </Link>
      </nav>

      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        {/* Image */}
        <div className="overflow-hidden rounded-card bg-cream-deep">
          <div className="aspect-[4/5]">
            <ProductImage product={product} className="h-full w-full" />
          </div>
        </div>

        {/* Info column */}
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-espresso-soft">
            {product.origin} · {formatRoastLevel(product.roastLevel)} roast
          </p>
          <h1 className="mt-3 text-5xl leading-tight md:text-6xl">
            {product.name}
          </h1>

          {product.tastingNotes.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {product.tastingNotes.map((note) => (
                <span
                  key={note}
                  className="rounded-full bg-cream-deep px-3 py-1 text-xs uppercase tracking-wider text-espresso-soft"
                >
                  {note}
                </span>
              ))}
            </div>
          )}

          <p className="mt-8 text-lg leading-relaxed text-espresso-soft">
            {product.description}
          </p>

          <div className="mt-10">
            <PdpInteractive product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
