# Story S6 — Mock checkout

**Epic:** E3 Cart & mock checkout
**Phase:** 9
**Author:** SM (story) → Dev (implementation) → QA
**Status:** In progress

**PRD reference:** `docs/bmad/02-prd.md` §4 → S6
**Architecture reference:** `docs/bmad/03-architecture.md` §6 (Server Actions inventory)

---

## Goal

Build `/checkout`: a form that posts to the `placeOrder` Server Action, which writes an `Order` (and any `Subscription` rows) into the in-memory store and redirects to `/checkout/success?id=…`. The page is a Client Component because the cart lives in Zustand; the form, validation, and redirect happen entirely server-side via the action.

## Files to create

- `src/lib/actions/place-order.ts` — `'use server'` action. Signature `(lines, prevState, formData) => Promise<PlaceOrderState>`. Validates inputs, builds an `Order` with denormalized `OrderItem[]`, calls `saveOrder`, calls `addSubscription` for each sub-flagged item, `revalidatePath('/subscriptions')`, then `redirect(...)` to the success page.
- `src/components/checkout/CheckoutForm.tsx` — `'use client'`. Wires `placeOrder.bind(null, lines)` into `useActionState`. Three fieldsets: Contact / Shipping / Payment placeholder. Field-level error display. Submit button shows pending state and the order total.
- `src/components/checkout/OrderRecap.tsx` — pure (no hooks). Displays each cart line (image, name, variant, qty, line total) + subtotal/shipping/total. Used in the checkout sidebar.
- `src/app/(shop)/checkout/page.tsx` — `'use client'`. Reads cart from Zustand, gates on `useHydrated`, runs an empty-cart guard via `useRouter().replace('/cart')`, renders `<CheckoutForm>` + `<OrderRecap>` side by side.

## Tasks (in order)

1. Write the Server Action — generate order id (`BB-{base36 timestamp}-{random}`), validate (email regex, required fields, 5-digit ZIP), construct `Order` + `Subscription[]`, write to store, revalidate, redirect
2. Write `OrderRecap.tsx` — clean compact summary (no qty controls, no remove)
3. Write `CheckoutForm.tsx` with `useActionState` + `.bind(null, lines)`. Native HTML validation (`required`, `type="email"`, `inputMode="numeric"` on card/zip), plus server-side errors echoed back per-field via `state.fieldErrors`
4. Write the page — `useHydrated` gate, empty-cart `useRouter().replace('/cart')` in `useEffect`, render the layout
5. `npm run lint`
6. Verify in browser: with an empty cart `/checkout` should redirect to `/cart`; with items, fill the form and submit → land on `/checkout/success?id=…`

## Edge cases / decisions

- **Why pass `lines` via `.bind`** instead of hidden `<input>`: avoids serialising a JSON blob into HTML, and React handles serialisation of bound args natively. Trade-off: bound args are sent as part of the action invocation payload, which is opaque (still POSTed). For our 1–10 small cart lines, this is fine.
- **Cart not cleared on the server.** Cart is client-only state; the success page in Phase 10 mounts a `<ClearCartOnMount>` to wipe it. Reasoning: keeping clear logic on the success path means a failed checkout (validation error, action throw) doesn't lose the user's cart.
- **Snapshot pricing.** `OrderItem.unitPriceCents` is taken from the cart line, which itself was snapshotted at add-to-cart time. The action doesn't re-look-up the catalog; for the demo we trust the client. Production would re-validate against the source-of-truth catalog.
- **ZIP validation** is deliberately US-only (`^\d{5}(-\d{4})?$`). Country is hardcoded `"US"` since the brand brief was US-only.
- **Payment fields are visual only.** We render `card`, `exp`, `cvc` inputs but the action ignores them. We do *not* store them anywhere. Comment in the form makes this explicit.
- **`redirect()` throws** a control-flow error inside the action; any code after won't execute. Order writes happen before `redirect()`.
- **No Zod** — validation is hand-written (PRD §10 / architecture §10). If the form grows past ~10 fields, revisit.
- **Empty-cart redirect** uses `router.replace`; we tolerate the dev-only HMR `dispatchAppRouterAction` warnings since this is a real navigation use case.

## QA checklist (from PRD S6)

- [ ] `/checkout` shows order summary recap + form
- [ ] Form sections present: Contact / Shipping / Payment placeholder
- [ ] HTML-native validation on required fields
- [ ] Submitting writes an `Order` (and any `Subscription` rows) to the store
- [ ] On success the user is redirected to `/checkout/success?id={orderId}`
- [ ] The cart is **not** cleared by the server
- [ ] Empty-cart guard: `/checkout` with empty cart redirects to `/cart`
- [ ] `npm run lint` clean
