# Story S7 — Order success

**Epic:** E3 Cart & mock checkout
**Phase:** 10
**Author:** SM (story) → Dev (implementation) → QA
**Status:** In progress

**PRD reference:** `docs/bmad/02-prd.md` §4 → S7

---

## Goal

Build `/checkout/success` — Server Component that loads the order from the in-memory store via `searchParams.id`, renders a friendly confirmation, and mounts a tiny Client island that clears the Zustand cart on first render. Two graceful paths: order found → confirmation; order missing → friendly fallback with a CTA back home.

## Files to create

- `src/components/cart/ClearCartOnMount.tsx` — `'use client'`, runs `useCart.clear()` once on mount via `useEffect`. Renders `null`. Calling Zustand's `clear` is a store-action call, not a React setState — should not trip the `react-hooks/set-state-in-effect` rule that bit us in Phase 8.
- `src/app/(shop)/checkout/success/page.tsx` — Server Component, `await searchParams`, calls `getOrderById`, renders the success UI or the fallback. Mounts `<ClearCartOnMount />` only on the success path so a stray visit to `/checkout/success?id=bogus` doesn't wipe the user's cart.

## Tasks (in order)

1. Write `ClearCartOnMount.tsx`
2. Write the success page — read `searchParams.id`, look up the order, branch into success or fallback
3. `npm run lint` — verify the `clear()`-in-effect call doesn't trip the rule (Zustand actions aren't React setState)
4. Verify in browser by completing a Phase 9 checkout end-to-end

## Edge cases / decisions

- **Why clear on the success page** instead of inside the Server Action: a server-side `redirect` runs synchronously and we have no way to mutate client state from the server. Doing the clear on the client, gated on a successfully-loaded order, also means a failed checkout (validation error) keeps the cart intact.
- **Subscription CTA conditional.** "View your subscription" link only renders if `order.items.some(i => i.isSubscription)`. Otherwise just the "Browse more coffees" CTA.
- **No order id / unknown id** → render an inline "We can't find that order" panel with a CTA back to `/`. Don't `notFound()` — the user just paid (in their head); a 404 page is jarring.
- **Address is rendered in a `<address>` element** for semantics.
- **Order items display** reuses `ProductImage` + `getProductBySlug` (lookup by snapshotted slug). If a product later changes name/price, the order still shows what was bought.

## QA checklist (from PRD S7)

- [ ] `/checkout/success?id={orderId}` renders the order summary
- [ ] Friendly headline, order id, list of items, shipping address recap shown
- [ ] Cart is cleared on mount when an order id is valid
- [ ] Missing or invalid id → friendly fallback (not a 500, not a hard 404)
- [ ] "Browse more coffees" CTA → `/products`
- [ ] If any item was a subscription, "View your subscription" CTA → `/subscriptions`
- [ ] `npm run lint` clean
