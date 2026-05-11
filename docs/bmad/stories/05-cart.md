# Story S5 — Cart

**Epic:** E3 Cart & mock checkout
**Phase:** 8
**Author:** SM (story) → Dev (implementation) → QA
**Status:** In progress

**PRD reference:** `docs/bmad/02-prd.md` §4 → S5
**Architecture reference:** `docs/bmad/03-architecture.md` §3, §4

---

## Goal

Build `/cart` as a Client page that reads the Zustand store. Wire the **live cart count** into the header by replacing the static "Cart" link with a `CartIcon` Client island. Handle the SSR/persist hydration boundary so we don't render a flash of "empty cart" before localStorage rehydrates.

## Files to create

- `src/lib/use-hydrated.ts` — tiny `useHydrated()` hook (`useEffect → setState(true)`). Used wherever a Client Component needs to wait for `persist` to rehydrate before reading `lines`.
- `src/components/cart/CartIcon.tsx` — Client. Reads `useCart(s => s.lines)`, computes count via `cartItemCount`, renders a `Link` with a count badge after hydration.
- `src/components/cart/CartLine.tsx` — Client. Displays one line: thumbnail (via `ProductImage` after looking up the product by slug from `products.json`), name + variant + subscription tag, `QuantityStepper`, line total, "Remove" button. The − button at qty 1 prompts `window.confirm()` and removes the line on confirm.
- `src/components/cart/CartSummary.tsx` — pure (no hooks). Receives `lines`, computes subtotal, shows shipping placeholder ("Free over $40"), estimated total, "Proceed to Checkout" button.
- `src/app/(shop)/cart/page.tsx` — Client. Three states: pre-hydration (skeleton/silent), empty cart, populated cart.

## Files to update

- `src/components/layout/Header.tsx` — replace the static `<Link href="/cart">Cart</Link>` with `<CartIcon />`.

## Tasks (in order)

1. Write `use-hydrated.ts`
2. Write `CartIcon.tsx` — pre-hydration shows just "Cart" with no count to avoid SSR/CSR mismatch
3. Update `Header.tsx` to embed `CartIcon`
4. Write `CartSummary.tsx` — no hooks, just math + UI; "Free over $40" copy is informational only (shipping is treated as 0 in the mock)
5. Write `CartLine.tsx` — uses `useCart(s => s.setQuantity)` and `useCart(s => s.removeLine)`; image via `getProductBySlug(line.productSlug)` (which bundles `products.json` into the cart's client chunk — acceptable cost at ~3 KB)
6. Write the cart page
7. `npm run lint`
8. Verify in browser

## Edge cases / decisions

- **Hydration boundary.** `persist` middleware reads localStorage on the client only. Without `useHydrated`, the header would SSR with no count → hydrate with the real count → React would warn. The hook keeps the initial client render identical to SSR; the count appears after the second render.
- **Why look up the product by slug** instead of snapshotting `roastLevel` / `origin` on the cart line: keeps the persisted shape minimal so future edits to the cart line don't invalidate users' stored carts. Bundle cost is small and the lookup is O(n) over 6 items.
- **Confirm-on-remove** uses native `window.confirm()`. A custom modal isn't worth building for one place.
- **Subscription rendering.** Each line shows its cadence ("Subscription · every 2 weeks") and the `unitPriceCents` already snapshots the discounted price, so no extra math at display time.
- **Shipping is informational only.** The mock charges $0 for shipping. The "Free over $40" string is brand copy; we don't compute it conditionally.
- **Stale slug.** If a line's `productSlug` no longer exists in `products.json` (catalog edited), we render the line with no thumbnail and a small "(item updated)" note rather than crashing.

## QA checklist (from PRD S5)

- [ ] `/cart` is a Client page; refreshes don't lose items (persist works)
- [ ] Each line shows: image, name, variant, unit price, quantity controls, line total
- [ ] − at qty 1 prompts a confirm and removes the line on confirm
- [ ] Subscription lines visually marked with cadence; show discounted unit price
- [ ] Order summary card on the side: subtotal, shipping line, estimated total
- [ ] "Continue shopping" → `/products`; "Proceed to Checkout" → `/checkout`
- [ ] Empty cart state with CTA back to `/products`
- [ ] Cart icon in header reflects live item count
- [ ] `npm run lint` clean
