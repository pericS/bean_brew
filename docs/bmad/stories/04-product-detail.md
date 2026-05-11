# Story S4 — Product detail page

**Epic:** E2 Catalog & product detail
**Phase:** 7
**Author:** SM (story) → Dev (implementation) → QA
**Status:** In progress

**PRD reference:** `docs/bmad/02-prd.md` §4 → S4
**Architecture reference:** `docs/bmad/03-architecture.md` §3, §4, §7

---

## Goal

Build `/products/[slug]`: large-image-left / info-right layout, with a small Client island for variant + qty + subscribe + Add to Cart. Introduce the **Zustand cart store** that the rest of the app will consume from Phase 8 onward.

## Files to create

- `src/lib/cart-store.ts` — Zustand store with `persist` middleware (localStorage). Exposes `useCart` hook and `CartLine` type.
- `src/lib/format.ts` — small label helpers (`formatWeight`, `formatRoastLevel`, `formatCadence`) shared by PDP + Cart + Subscriptions.
- `src/components/ui/QuantityStepper.tsx` — reusable Client component (`−` / number input / `+`, clamped 1..max).
- `src/components/product/PdpInteractive.tsx` — Client island that holds variant selection, qty, subscribe toggle, cadence, computed price, and the Add-to-Cart action.
- `src/app/(shop)/products/[slug]/page.tsx` — Server Component, awaits `params`, calls `getProductBySlug`, returns `notFound()` on miss; renders product image + info + the Client island. Exports `generateMetadata`.

## Tasks (in order)

1. Write `cart-store.ts` — `CartLine` type, `useCart` store with `addLine`, `removeLine`, `setQuantity`, `clear`, `itemCount`, `subtotalCents`. Use `persist` middleware with key `beanandbrew-cart-v1`. Lines are keyed by `${variantId}:${isSubscription ? cadence : 'one'}` so the same variant added once as subscription and once as one-time becomes two distinct lines.
2. Write `format.ts` — `formatWeight(oz)` (32 → "2 lb"), `formatRoastLevel(rl)`, `formatCadence(c)`.
3. Write `QuantityStepper.tsx` — controlled component with `value`, `onChange`, `min=1`, `max=10`. `−` disabled at min, `+` disabled at max.
4. Write `PdpInteractive.tsx` — `'use client'`, takes `product: Product`, defaults to first variant. Computes `unitPriceCents` from selected variant; halves the displayed price next to a strikethrough when subscribe is on, using `withSubscriptionDiscount` from `lib/money.ts`. Renders the variant picker (radio chips), Subscribe toggle (+ cadence radios when on), QuantityStepper, total price, Add-to-Cart button, and an inline "Added to cart" flash that auto-dismisses.
5. Write the page — Server Component, awaits `params`, `notFound()` on missing slug, renders the SSR shell: image (using `ProductImage`), origin (small caps) + name (display) + tasting-notes chips + description, then `<PdpInteractive product={product} />`. Add `export async function generateMetadata({ params })` returning title + description (uses `shortBlurb`).
6. `npm run lint`
7. Verify in browser: `/products/yirgacheffe-geleta`, `/products/huila-reserve`, `/products/does-not-exist` (→ 404), then add an item to cart, hard-refresh `/products/...`, see no client errors. Open localStorage → confirm `beanandbrew-cart-v1` entry.

## Edge cases / decisions

- **Cart store on the server:** Zustand stores have no server access to localStorage. Selecting only the `addLine` action (a stable function reference) avoids any hydration mismatch in this phase. Phase 8 (Cart page) will need to handle the hydration boundary explicitly when reading state — that's out of scope here.
- **Line keys** must distinguish "Yirgacheffe 12 oz one-time" from "Yirgacheffe 12 oz biweekly subscription" — same variant, different cart line. The composite key handles this.
- **Snapshot pricing.** `unitPriceCents` is captured at add-time (after subscription discount if applicable). If we later change `products.json`, existing carts keep their prices.
- **No toast library.** Inline "Added to cart" message under the button, dismissed via `setTimeout`. The architecture's `Toast.tsx` is deferred; not worth a primitive for one usage.
- **404 path:** `getProductBySlug` returns `undefined` for unknown slugs → `notFound()` triggers Next's default not-found UI. A custom `not-found.tsx` is deferred.
- **Variant default.** First variant in the product's `variants` array. The seed orders 12oz → 32oz, so the cheaper option is selected by default.

## QA checklist (from PRD S4)

- [ ] Route `/products/[slug]` works; `params` is awaited (Next.js 16 convention)
- [ ] Layout: large image left, info column right (stacks on mobile)
- [ ] Info column: name, origin, roast level, tasting notes (chip list), full description, price
- [ ] Size selector toggles between variants and updates the displayed price
- [ ] Quantity stepper bounds: 1..10
- [ ] Subscribe & Save toggle shows discounted price next to the regular price; cadence selector appears
- [ ] Add to Cart pushes a line into Zustand and shows an inline confirmation
- [ ] 404 for unknown slugs
- [ ] `npm run lint` clean
