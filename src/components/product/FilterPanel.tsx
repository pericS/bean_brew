import Link from "next/link";
import { MobileFilters } from "./MobileFilters";
import type { RoastLevel } from "@/lib/types";

const ROAST_OPTIONS: { value: RoastLevel; label: string }[] = [
  { value: "LIGHT", label: "Light" },
  { value: "MEDIUM", label: "Medium" },
  { value: "MEDIUM_DARK", label: "Medium-Dark" },
  { value: "DARK", label: "Dark" },
];

type Props = {
  origins: string[];
  selectedRoasts: RoastLevel[];
  selectedOrigins: string[];
  minPrice?: string;
  maxPrice?: string;
};

function buildHref(params: URLSearchParams): string {
  const qs = params.toString();
  return qs ? `/products?${qs}` : "/products";
}

function toggleHref(
  key: string,
  value: string,
  current: string[],
  others: Record<string, string[]>,
  prices: { min?: string; max?: string },
): string {
  const params = new URLSearchParams();
  for (const [k, vs] of Object.entries(others)) {
    vs.forEach((v) => params.append(k, v));
  }
  const next = current.includes(value)
    ? current.filter((v) => v !== value)
    : [...current, value];
  next.forEach((v) => params.append(key, v));
  if (prices.min) params.set("min", prices.min);
  if (prices.max) params.set("max", prices.max);
  return buildHref(params);
}

export function FilterPanel({
  origins,
  selectedRoasts,
  selectedOrigins,
  minPrice,
  maxPrice,
}: Props) {
  const hasActiveFilters =
    selectedRoasts.length > 0 ||
    selectedOrigins.length > 0 ||
    !!minPrice ||
    !!maxPrice;

  const filterContent = (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-widest text-espresso-soft">Roast</p>
        <ul className="mt-3 space-y-1.5">
          {ROAST_OPTIONS.map((r) => {
            const checked = selectedRoasts.includes(r.value);
            const href = toggleHref(
              "roast",
              r.value,
              selectedRoasts,
              { origin: selectedOrigins },
              { min: minPrice, max: maxPrice },
            );
            return (
              <li key={r.value}>
                <Link
                  href={href}
                  scroll={false}
                  className="flex items-center gap-3 rounded px-1 py-1 text-sm transition-colors hover:text-warm-brown"
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-4 w-4 items-center justify-center rounded border ${
                      checked
                        ? "border-warm-brown bg-warm-brown text-cream"
                        : "border-espresso/30 bg-cream"
                    }`}
                  >
                    {checked && (
                      <svg
                        viewBox="0 0 12 12"
                        className="h-3 w-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path d="M2 6.5 5 9.5 10 3" />
                      </svg>
                    )}
                  </span>
                  {r.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div>
        <p className="text-xs uppercase tracking-widest text-espresso-soft">Origin</p>
        <ul className="mt-3 space-y-1.5">
          {origins.map((o) => {
            const checked = selectedOrigins.includes(o);
            const href = toggleHref(
              "origin",
              o,
              selectedOrigins,
              { roast: selectedRoasts },
              { min: minPrice, max: maxPrice },
            );
            return (
              <li key={o}>
                <Link
                  href={href}
                  scroll={false}
                  className="flex items-center gap-3 rounded px-1 py-1 text-sm transition-colors hover:text-warm-brown"
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-4 w-4 items-center justify-center rounded border ${
                      checked
                        ? "border-warm-brown bg-warm-brown text-cream"
                        : "border-espresso/30 bg-cream"
                    }`}
                  >
                    {checked && (
                      <svg
                        viewBox="0 0 12 12"
                        className="h-3 w-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path d="M2 6.5 5 9.5 10 3" />
                      </svg>
                    )}
                  </span>
                  {o}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div>
        <p className="text-xs uppercase tracking-widest text-espresso-soft">Price (USD)</p>
        <form action="/products" method="get" className="mt-3 space-y-3">
          {selectedRoasts.map((r) => (
            <input key={`r-${r}`} type="hidden" name="roast" value={r} />
          ))}
          {selectedOrigins.map((o) => (
            <input key={`o-${o}`} type="hidden" name="origin" value={o} />
          ))}
          <div className="flex items-center gap-2">
            <input
              type="number"
              name="min"
              inputMode="numeric"
              min="0"
              placeholder="Min"
              defaultValue={minPrice ?? ""}
              aria-label="Minimum price in dollars"
              className="w-full rounded-md border border-espresso/20 bg-cream px-3 py-2 text-sm focus:border-warm-brown focus:outline-none"
            />
            <span className="text-espresso-soft">–</span>
            <input
              type="number"
              name="max"
              inputMode="numeric"
              min="0"
              placeholder="Max"
              defaultValue={maxPrice ?? ""}
              aria-label="Maximum price in dollars"
              className="w-full rounded-md border border-espresso/20 bg-cream px-3 py-2 text-sm focus:border-warm-brown focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="text-xs uppercase tracking-wider text-warm-brown underline-offset-4 hover:underline"
          >
            Apply price
          </button>
        </form>
      </div>

      {hasActiveFilters && (
        <Link
          href="/products"
          className="inline-block text-sm text-warm-brown underline-offset-4 hover:underline"
        >
          Clear all filters
        </Link>
      )}
    </div>
  );

  return (
    <>
      <MobileFilters hasActiveFilters={hasActiveFilters}>
        {filterContent}
      </MobileFilters>
      <aside className="hidden md:block">{filterContent}</aside>
    </>
  );
}
