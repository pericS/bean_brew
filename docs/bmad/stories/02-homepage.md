# Story S2 — Homepage

**Epic:** E1 Storefront foundation
**Phase:** 5
**Author:** SM (story) → Dev (implementation) → QA
**Status:** In progress

**PRD reference:** `docs/bmad/02-prd.md` §4 → S2

---

## Goal

Replace the Phase-4 placeholder homepage with the real one: hero, featured-coffees grid (Server Component reading `getFeaturedProducts()`), editorial "Roasted with intent" section. Mobile-first responsive. The footer's Subscribe CTA is already in place from Phase 4.

## Files to create

- `src/components/product/ProductImage.tsx` — inline SVG illustration of a coffee bag, color-tinted by `roastLevel` (no JPGs needed; ships forever-fresh in lieu of real photography)
- `src/components/product/ProductCard.tsx` — image + name + origin + roast + starting price + link to PDP
- `src/components/product/ProductGrid.tsx` — responsive grid wrapper (`grid-cols-1 sm:grid-cols-2 md:grid-cols-3`)

## Files to replace

- `src/app/page.tsx` — the real homepage

## Tasks (in order)

1. Write `ProductImage.tsx` — accepts a `Product`, returns an SVG of a coffee bag whose body color reflects the roast level; the bag label panel shows the product name in display type
2. Write `ProductCard.tsx` — wraps `ProductImage` in a `Link` to `/products/[slug]`; under it: origin (small caps), name (display), roast chip + starting price row
3. Write `ProductGrid.tsx` — accepts `products: Product[]`, renders the responsive grid
4. Replace `src/app/page.tsx`:
   - Hero (editorial headline, brand-story sentences, primary CTA "Shop the coffee" → `/products`, secondary link to `/subscriptions`)
   - "This week's featured coffees" section using `getFeaturedProducts()` + `ProductGrid`
   - "Roasted with intent" editorial section — asymmetric two-column layout with copy on one side and a brand-styled panel on the other
5. Run `npm run lint`
6. Verify in browser at `/`

## Edge cases / decisions

- **No JPGs.** Per the architecture's image strategy, real photos drop in later by replacing files at `public/images/coffee/*.jpg`. For Phase 5 we render an inline SVG bag instead, tinted by roast level — the homepage looks intentional without a placeholder gallery, and the swap to real photos later is contained to `ProductImage.tsx`.
- **`startingPriceCents`** is computed inline as `Math.min(...variants.map(v => v.priceCents))`. Not worth a helper module yet.
- **Roast-level label** lives as a `Record<RoastLevel, string>` inside `ProductCard.tsx` for now; promotes to `lib/labels.ts` if the PDP also needs it (Phase 7).

## QA checklist (from PRD S2)

- [ ] Hero section: editorial headline, 1–2 sentences of brand story, primary CTA → `/products`
- [ ] Featured coffees grid renders only products where `featured = true` (3 products, per the seed)
- [ ] Each card shows image (inline SVG), name, origin, roast level, price, links to PDP
- [ ] Editorial "Roasted with intent" section present, asymmetric layout
- [ ] Footer's Subscribe & Save CTA present (carried over from Phase 4)
- [ ] Single column ≤640px; multi-column ≥768px
- [ ] All product data comes from `src/lib/queries/products.ts` (no hard-coded products)
- [ ] `npm run lint` clean
