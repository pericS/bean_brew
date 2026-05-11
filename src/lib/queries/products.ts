import productsJson from "@/data/products.json";
import type { Product, RoastLevel } from "@/lib/types";

const products = productsJson as Product[];

export type ProductFilters = {
  roastLevels?: RoastLevel[];
  origins?: string[];
  minPriceCents?: number;
  maxPriceCents?: number;
};

function startingPriceCents(p: Product): number {
  return Math.min(...p.variants.map((v) => v.priceCents));
}

export function listProducts(filters: ProductFilters = {}): Product[] {
  return products.filter((p) => {
    if (filters.roastLevels?.length && !filters.roastLevels.includes(p.roastLevel)) {
      return false;
    }
    if (filters.origins?.length && !filters.origins.includes(p.origin)) {
      return false;
    }
    const start = startingPriceCents(p);
    if (filters.minPriceCents !== undefined && start < filters.minPriceCents) {
      return false;
    }
    if (filters.maxPriceCents !== undefined && start > filters.maxPriceCents) {
      return false;
    }
    return true;
  });
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function distinctOrigins(): string[] {
  return Array.from(new Set(products.map((p) => p.origin))).sort();
}
