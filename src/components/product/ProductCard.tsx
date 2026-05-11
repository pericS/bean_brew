import Link from "next/link";
import { ProductImage } from "./ProductImage";
import { formatCents } from "@/lib/money";
import type { Product, RoastLevel } from "@/lib/types";

const ROAST_LABELS: Record<RoastLevel, string> = {
  LIGHT: "Light",
  MEDIUM: "Medium",
  MEDIUM_DARK: "Medium-Dark",
  DARK: "Dark",
};

type Props = {
  product: Product;
};

export function ProductCard({ product }: Props) {
  const startingPrice = Math.min(...product.variants.map((v) => v.priceCents));
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block overflow-hidden rounded-card bg-cream-deep transition-shadow hover:shadow-md focus-visible:shadow-md focus-visible:outline-2 focus-visible:outline-warm-brown"
    >
      <div className="aspect-[4/5] overflow-hidden">
        <ProductImage
          product={product}
          className="h-full w-full transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className="space-y-2 p-5">
        <p className="text-xs uppercase tracking-widest text-espresso-soft">
          {product.origin}
        </p>
        <h3 className="font-display text-xl">{product.name}</h3>
        <p className="text-sm text-espresso-soft">{product.shortBlurb}</p>
        <div className="flex items-center justify-between pt-3">
          <span className="text-xs uppercase tracking-wider text-warm-brown">
            {ROAST_LABELS[product.roastLevel]} roast
          </span>
          <span className="text-sm font-medium">
            From {formatCents(startingPrice)}
          </span>
        </div>
      </div>
    </Link>
  );
}
