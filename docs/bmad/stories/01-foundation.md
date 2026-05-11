# Story S1 — Foundation scaffold

**Epic:** E1 Storefront foundation
**Phase:** 4
**Author:** SM (story) → Dev (implementation) → QA
**Status:** In progress (mock-data pivot)

**PRD reference:** `docs/bmad/02-prd.md` §4 → S1
**Architecture reference:** `docs/bmad/03-architecture.md` §12 (concrete deliverables)

---

## Goal

Stand up the runnable skeleton: theme, fonts, brand shell, the static catalog JSON, the mock store, and the typed query/action seams. No database, no Docker, no Prisma — the pivot decided in Phase 4 conversation.

## Files to create

- `src/data/products.json` — 6 SKUs, two variants each, ≥3 featured
- `src/lib/types.ts` — `Product`, `ProductVariant`, `Order`, `OrderItem`, `Subscription`, `ShippingAddress`, `RoastLevel`, `SubscriptionCadence`
- `src/lib/money.ts` — `formatCents`, `withSubscriptionDiscount`, `SUBSCRIPTION_DISCOUNT`
- `src/lib/store.ts` — in-memory `Map<string, Order>` + `Subscription[]`, seeded with one demo subscription on module load
- `src/lib/queries/products.ts` — `listProducts`, `getProductBySlug`, `getFeaturedProducts`, `distinctOrigins`
- `src/lib/queries/orders.ts` — `getOrderById`
- `src/lib/queries/subscriptions.ts` — `listAllSubscriptions`
- `src/components/layout/Header.tsx`, `src/components/layout/Footer.tsx`

## Files to replace

- `src/app/layout.tsx` — brand shell, fonts, metadata
- `src/app/globals.css` — Tailwind v4 `@theme` brand tokens + base typography
- `src/app/page.tsx` — placeholder confirming the brand shell works (Phase 5 builds the real homepage)

## Tasks (in order)

1. Write `src/data/products.json` (6 products, 12 variants total, 3 featured)
2. Write `src/lib/types.ts` with the full domain model
3. Write `src/lib/money.ts` (`formatCents`, `withSubscriptionDiscount`, `SUBSCRIPTION_DISCOUNT = 0.1`)
4. Write `src/lib/store.ts` — module-scoped `Map`/`Array` + read/write helpers + module-load seed of one demo subscription pointing at the Huila 12oz variant
5. Write `src/lib/queries/products.ts` — imports `products.json`, types it as `Product[]`, exposes filter-able read functions
6. Write `src/lib/queries/orders.ts` — thin wrapper around `store.getOrderById`
7. Write `src/lib/queries/subscriptions.ts` — thin wrapper around `store.listSubscriptions`
8. Write `Header.tsx` (logo wordmark + nav: Shop / Subscriptions / Cart) and `Footer.tsx` (tagline + Subscribe CTA). The cart label is static text for this phase; Phase 8 wires the live count from Zustand
9. Replace `src/app/globals.css` with Tailwind v4 `@theme` brand tokens + base typography (already in place from earlier in the phase — verify)
10. Replace `src/app/layout.tsx` with brand shell (Fraunces + Inter via `next/font`, `<Header>` + `<main>` + `<Footer>`, real metadata)
11. Replace `src/app/page.tsx` with a minimal placeholder
12. Run `npm run dev` and visit `/`; confirm brand styling
13. Run `npm run lint` and confirm clean

## Edge cases / decisions

- **Image strategy this phase:** `products.json` references `/images/coffee/<slug>.jpg`. Those JPGs don't need to exist yet — Phase 5 (homepage) is the first place they're rendered. The `public/images/coffee/placeholder.svg` we already added is a safety net.
- **`metadataBase` warning:** set `metadataBase: new URL("http://localhost:3000")` to silence the dev warning; Vercel will override at deploy time.
- **`.env` is unused.** Pre-existing `DATABASE_URL` / `NEXTAUTH_*` keys are leftovers from an abandoned setup — the app does not read them.
- **Mock store is process-local.** Module top-level state is shared across requests within a single `next dev` process and across `next start` workers on a single machine. Multi-instance Vercel deploys would each get their own store — fine for the demo, flagged in architecture §10.
- **Why JSON over a TS data file:** explicit user request. The query layer casts to `Product[]` at the boundary so the rest of the app gets full type safety.

## QA checklist (from PRD S1, updated for the pivot)

- [ ] `src/data/products.json` exists with 6 products, 2 variants each, ≥3 featured
- [ ] `src/lib/types.ts` defines all six core types (`Product`, `ProductVariant`, `Order`, `OrderItem`, `Subscription`, `ShippingAddress`) plus the two enums
- [ ] `src/lib/store.ts` is seeded with one demo subscription on module load
- [ ] `src/lib/queries/{products,orders,subscriptions}.ts` exist and return typed data
- [ ] `npm run dev` boots; `GET /` returns 200
- [ ] Brand shell renders on `/`: header (wordmark + nav) + footer (tagline + Subscribe CTA)
- [ ] Page background is cream, body text is espresso, headlines in Fraunces, body in Inter
- [ ] `npm run lint` is clean
