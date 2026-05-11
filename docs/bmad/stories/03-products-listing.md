# Story S3 — Products listing with filters

**Epic:** E2 Catalog & product detail
**Phase:** 6
**Author:** SM (story) → Dev (implementation) → QA
**Status:** In progress

**PRD reference:** `docs/bmad/02-prd.md` §4 → S3
**Architecture reference:** `docs/bmad/03-architecture.md` §3, §4, §7

---

## Goal

Build `/products` — list every coffee, with shareable URL-driven filters for roast, origin, and price range. Server Component for the page; one Client Component (`FilterPanel`) to toggle filters and update the URL.

## Files to create

- `src/app/(shop)/products/page.tsx` — Server Component, awaits `searchParams`, calls `listProducts(filters)`, renders `<FilterPanel>` + `<ProductGrid>` (or empty state)
- `src/components/product/FilterPanel.tsx` — **Server Component**. Roast + origin toggles are precomputed `<Link>`s (each links to the URL with that filter toggled on/off). Price is a tiny `<form action="/products" method="get">` with hidden inputs for the current roast/origin selections.
- `src/components/product/MobileFilters.tsx` — tiny Client Component (`'use client'`) that wraps the filter content in a collapsible button on mobile only. The only client JS in the filter UX.

## Files to move

- `src/app/page.tsx` → `src/app/(shop)/page.tsx` — adopt the route group from architecture §3 now that more shop routes are landing. Route group `(shop)` doesn't affect URLs, so `/` continues to work; subsequent phases (cart, checkout, success, subscriptions) will all live under `(shop)/` for consistency.

## Tasks (in order)

1. `mkdir src/app/(shop)/` and move home page into it
2. Write `FilterPanel.tsx` (Client) — `'use client'`, `useRouter` + `usePathname` + `useSearchParams` + `useTransition`; handlers for multi-select checkbox toggles and number-input blur; "Clear filters" button when any filter is active
3. Write `products/page.tsx` — parse `searchParams` (Next.js 16: `await searchParams`), validate roast values against the `RoastLevel` union, convert dollars → cents, call `listProducts(...)`, render
4. Run `npm run lint`
5. Verify in browser: `/products`, then `/products?roast=LIGHT`, then `/products?roast=LIGHT&roast=DARK&origin=Yirgacheffe%2C%20Ethiopia`, then a filter combo that returns zero results

## Edge cases / decisions

- **Filter state is the URL.** No client-side filter state. The Server Component receives the parsed URL params from the page and renders precomputed `<Link>`s — no `useRouter` / `useSearchParams` / `useTransition` anywhere.
- **Why no `useRouter`:** an earlier Client-Component version of `FilterPanel` triggered `Internal Next.js error: Router action dispatched before initialization` from `next/navigation`'s pushState patch during HMR. Moving to server-rendered `<Link>`s sidesteps the issue entirely and keeps the page's JS payload tiny.
- **Price form** posts back to `/products` via plain GET. Hidden inputs preserve the current roast/origin selections so applying a price doesn't blow them away. User submits via the "Apply price" button or by pressing Enter.
- **Mobile disclosure** is the only client-side state — a single `useState(open)` in `MobileFilters.tsx`. Desktop shows the panel always-open in an `<aside>`.
- **Empty state** mirrors the architecture: a friendly card with a "Clear filters" link back to bare `/products`.
- **Result count** is shown above the grid (`N coffees`).
- **Validation:** unknown roast values in the URL are silently dropped (filtered against `VALID_ROASTS`). Negative or non-numeric prices are dropped.

## QA checklist (from PRD S3)

- [ ] `/products` lists every product as a card (image, name, origin, roast, starting price, "View")
- [ ] Filter panel exposes Roast (multi), Origin (multi), Price (min/max)
- [ ] Filters encoded in URL via `searchParams`; back/forward works; sharing the URL reproduces the filter state
- [ ] Empty state when filters exclude everything; "Clear filters" link visible
- [ ] Page is a Server Component; filtering happens in `lib/queries/products.ts`
- [ ] Mobile: filter panel collapses behind a "Filters" button; desktop: sidebar
- [ ] `npm run lint` clean
