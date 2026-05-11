import Link from "next/link";
import { FilterPanel } from "@/components/product/FilterPanel";
import { ProductGrid } from "@/components/product/ProductGrid";
import { distinctOrigins, listProducts } from "@/lib/queries/products";
import type { RoastLevel } from "@/lib/types";

const VALID_ROASTS: RoastLevel[] = ["LIGHT", "MEDIUM", "MEDIUM_DARK", "DARK"];

type SearchParams = Promise<{
  roast?: string | string[];
  origin?: string | string[];
  min?: string;
  max?: string;
}>;

function asArray(v: string | string[] | undefined): string[] {
  if (v === undefined) return [];
  return Array.isArray(v) ? v : [v];
}

function asNonNegativeInt(v: string | undefined): number | undefined {
  if (!v) return undefined;
  const n = Number.parseInt(v, 10);
  return Number.isFinite(n) && n >= 0 ? n : undefined;
}

export const metadata = {
  title: "Shop the coffee",
  description:
    "Single-origin and small-batch coffees, roasted to order. Filter by roast level, origin, and price.",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;

  const selectedRoasts = asArray(sp.roast).filter((r): r is RoastLevel =>
    VALID_ROASTS.includes(r as RoastLevel),
  );
  const selectedOrigins = asArray(sp.origin);
  const minDollars = asNonNegativeInt(sp.min);
  const maxDollars = asNonNegativeInt(sp.max);

  const products = listProducts({
    roastLevels: selectedRoasts.length ? selectedRoasts : undefined,
    origins: selectedOrigins.length ? selectedOrigins : undefined,
    minPriceCents: minDollars !== undefined ? minDollars * 100 : undefined,
    maxPriceCents: maxDollars !== undefined ? maxDollars * 100 : undefined,
  });

  const origins = distinctOrigins();

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <header className="mb-12">
        <p className="text-xs uppercase tracking-[0.25em] text-espresso-soft">
          All coffees
        </p>
        <h1 className="mt-3 text-5xl">The full lineup</h1>
        <p className="mt-4 max-w-2xl text-lg text-espresso-soft">
          Six small-batch roasts in rotation. Filter by roast level, origin, or price.
        </p>
      </header>

      <div className="grid gap-10 md:grid-cols-[16rem_1fr]">
        <FilterPanel
          origins={origins}
          selectedRoasts={selectedRoasts}
          selectedOrigins={selectedOrigins}
          minPrice={sp.min}
          maxPrice={sp.max}
        />

        <div>
          <p className="mb-6 text-sm text-espresso-soft">
            {products.length} {products.length === 1 ? "coffee" : "coffees"}
          </p>

          {products.length === 0 ? (
            <div className="rounded-card bg-cream-deep p-12 text-center">
              <p className="font-display text-2xl">
                No coffees match those filters
              </p>
              <p className="mt-2 text-espresso-soft">
                Try loosening up — or start over.
              </p>
              <Link
                href="/products"
                className="mt-6 inline-block text-warm-brown underline underline-offset-4 hover:no-underline"
              >
                Clear filters
              </Link>
            </div>
          ) : (
            <ProductGrid products={products} />
          )}
        </div>
      </div>
    </div>
  );
}
