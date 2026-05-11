# 02 — Product Requirements Document (PRD)

**Author role:** PM
**Phase:** 2
**Status:** Draft for review
**Source brief:** `docs/bmad/01-project-brief.md`

---

## 1. Goals & non-goals

### Goals (this demo must achieve)
1. Communicate the Bean & Brew brand within 5 seconds of landing
2. Let a visitor complete a (mocked) purchase end-to-end in under 60 seconds
3. Demonstrate the **Subscribe & Save** loop without real billing
4. Ship a codebase a future engineer can extend toward production without rewriting the foundation

### Non-goals (deferred — see §6)
- Real payments, real tax, real shipping rates, real fulfillment
- User accounts / login / order history per user
- Admin UI for managing products
- Reviews, ratings, blog, marketing pages, multi-currency, i18n
- Email sending (transactional or marketing)

---

## 2. Personas (recap from brief)

- **Considered Home Brewer** — primary; cares about origin, roast, tasting notes
- **Gift Buyer** — secondary; needs the site to feel curated so they don't have to be an expert

---

## 3. Epics overview

| Epic | Name | Stories | Phases |
|---|---|---|---|
| E1 | Storefront foundation | S1, S2 | 4, 5 |
| E2 | Catalog & product detail | S3, S4 | 6, 7 |
| E3 | Cart & mock checkout | S5, S6, S7 | 8, 9, 10 |
| E4 | Subscriptions | S8 | 11 |

Phases align 1:1 with the build plan in the approved plan file. Each story = one phase = one user-reviewable checkpoint.

---

## 4. Stories

> **Acceptance criteria style:** each AC is independently checkable in the running app. The Dev phase isn't done until every AC for the story is green.

### E1 — Storefront foundation

#### S1 — Foundation scaffold (Phase 4)

**As a** developer joining this project
**I want** a runnable skeleton with brand styling, database, and navigation in place
**So that** every subsequent feature can be built without re-litigating setup

**Acceptance criteria:**
- `src/data/products.json` exists with 6 coffee products (each with two variants, ≥3 marked `featured`)
- `src/lib/types.ts` defines `Product`, `ProductVariant`, `Order`, `OrderItem`, `Subscription`, `ShippingAddress`, `RoastLevel`, `SubscriptionCadence`
- `src/lib/store.ts` exposes the in-memory order/subscription store and is seeded with one demo subscription on module load
- `src/lib/queries/{products,orders,subscriptions}.ts` exist and return typed data
- `npm run dev` boots the app; `/` returns 200
- The brand shell renders on every route: header with logo + nav (Shop / Subscriptions / Cart-with-count) and footer with the brand tagline
- Page background is cream, body text is espresso, primary buttons are warm-brown — visually matches the tokens in `AGENTS.md`
- Headlines render in Fraunces, body in Inter (both via `next/font/google`)
- `npm run lint` is clean

#### S2 — Homepage (Phase 5)

**As a** first-time visitor
**I want** to immediately understand who Bean & Brew is and see their best coffees
**So that** I feel I've landed somewhere intentional and can start exploring

**Acceptance criteria:**
- Hero section: editorial headline, 1–2 sentences of brand story, primary CTA "Shop the coffee" → `/products`
- Featured coffees section: grid of products where `featured = true`, each card shows image, name, origin, roast level, price, "View" link to PDP
- Editorial section: "Our roasting story" — short copy + supporting image, asymmetric layout
- Footer call-out promoting Subscribe & Save → `/subscriptions`
- Layout is responsive: single column ≤640px, multi-column ≥768px
- All product data on this page is read via a Server Component from `src/lib/queries/products.ts` (which sources `src/data/products.json`) — no hard-coded products in the UI

### E2 — Catalog & product detail

#### S3 — Products listing with filters (Phase 6)

**As a** shopper
**I want** to browse all coffees and narrow down by what matters to me
**So that** I can find a coffee that fits my taste and budget

**Acceptance criteria:**
- `/products` lists every product as a card (image, name, origin, roast, starting price, "View")
- Filter panel exposes: **Roast level** (multi-select: Light/Medium/Medium-Dark/Dark), **Origin** (multi-select from distinct origins in the catalog), **Price range** (min/max in dollars)
- Filters are encoded in the URL via `searchParams` so a filtered view is shareable and browser back/forward works
- Empty state is friendly when filters exclude everything: "No coffees match those filters" + "Clear filters" link
- The page is a Server Component; filtering happens in `src/lib/queries/products.ts` before render
- Mobile: filter panel collapses behind a "Filters" button; desktop: sidebar

#### S4 — Product detail page (Phase 7)

**As a** shopper interested in a specific coffee
**I want** to see everything that matters about it and add it to my cart
**So that** I can buy it confidently in one or two clicks

**Acceptance criteria:**
- Route: `/products/[slug]` — `params` is awaited (Next.js 16 convention)
- Layout: large image left, info column right (stacks on mobile)
- Info column shows: name, origin, roast level, tasting notes (chip list), full description, price (updates with selected variant)
- **Size selector**: radio-style toggle for 12oz / 2lb (or whatever variants exist for that product); selection updates displayed price
- **Quantity stepper**: 1 minimum, 10 maximum, +/– buttons + numeric input
- **Subscribe & Save toggle**: when on, shows the 10% discounted price next to the regular price, and shows a cadence selector (Weekly / Every 2 weeks / Monthly)
- **Add to Cart** button: warm-brown primary, disabled if no variant selected; on click, adds the line to the Zustand cart store and shows a transient confirmation (toast or inline)
- 404 if slug doesn't exist

### E3 — Cart & mock checkout

#### S5 — Cart (Phase 8)

**As a** shopper who's added items
**I want** to review and adjust my cart before paying
**So that** I'm in control of what I'm buying

**Acceptance criteria:**
- `/cart` is a Client page (reads Zustand store via `persist` middleware so refreshes don't lose items)
- Each line shows: product image (small), name, variant (size), unit price, quantity controls (+/–, with –1 at 1 removing the line after a confirm), line total
- Subscription lines are visually marked ("Subscription · every 2 weeks") and show the discounted unit price
- Order summary card on the side: subtotal, shipping ("Calculated at checkout — free over $40"), estimated total
- "Continue shopping" link → `/products`; "Proceed to Checkout" button → `/checkout`
- Empty cart state: friendly copy + CTA back to `/products`
- Cart icon in header reflects total item count and updates live as items are added/removed

#### S6 — Mock checkout (Phase 9)

**As a** shopper ready to buy
**I want** a quick form to provide my details and "pay"
**So that** the flow feels like a real store

**Acceptance criteria:**
- `/checkout` shows: order summary recap + form
- Form sections: Contact (email), Shipping (full name, address line 1, address line 2 optional, city, state, zip), Payment placeholder (card number, exp, CVC — visually present, not validated for real, not stored in clear text in DB)
- HTML-native validation on required fields; type="email" / inputmode="numeric" where appropriate
- Submit handler is a **Server Action** that:
  - Validates inputs on the server
  - Calls `store.saveOrder()` with an `Order` (including denormalized `OrderItem[]`) into the in-memory store
  - For each item with subscription on, also calls `store.addSubscription()`
  - `revalidatePath("/subscriptions")` then `redirect()`s to `/checkout/success?id={orderId}`
- The cart is **not** cleared by the server (it's client state); the success page handles clearing
- Empty-cart guard: visiting `/checkout` with an empty cart redirects to `/cart`

#### S7 — Order success (Phase 10)

**As a** customer who just paid
**I want** a friendly confirmation that the order went through
**So that** I trust the experience

**Acceptance criteria:**
- `/checkout/success?id={orderId}` is a Server Component that loads the order by id from the in-memory store via `src/lib/queries/orders.ts`
- Shows: friendly headline ("Thanks — your coffee is on its way"), order id, summary of what was bought, shipping address recap
- If `id` is missing/invalid: shows a graceful "We can't find that order" message + CTA back to `/`
- A small Client Component on the page clears the Zustand cart store on mount (only when an order id is present and valid)
- "Browse more coffees" CTA → `/products`; if any item was a subscription, also show a "View your subscription" CTA → `/subscriptions`

### E4 — Subscriptions

#### S8 — Subscriptions page (Phase 11)

**As a** subscriber (or curious shopper)
**I want** a page that explains the program and shows my active subscriptions
**So that** the loop feels real and complete

**Acceptance criteria:**
- `/subscriptions` has two sections:
  1. **What is Subscribe & Save** — short editorial copy explaining cadence options, the 10% discount, and "no commitment" framing; CTA → `/products`
  2. **Active subscriptions** — lists every `Subscription` from the in-memory store (since there's no auth, this shows all subscriptions for the demo) with product name, variant, cadence, and customer email
- Empty state for the active list: "No subscriptions yet — start one from any coffee page"
- The store module seeds 1 demo subscription on module load so the list isn't empty after a fresh server start

---

## 5. MVP cut (what ships in this build)

Everything in §4 (S1–S8). Nothing else.

---

## 6. Deferred (not in this build)

Captured here so we don't accidentally drift into them, and so a future engineer knows where to start.

| Area | Deferred item | Why deferred |
|---|---|---|
| Payments | Real Stripe (or other) integration | Demo is mocked; no real money |
| Payments | Apple Pay / Google Pay / wallets | Same |
| Auth | Customer accounts, password/email login, social login | Out of demo scope; cart is client-side |
| Auth | Order history per user | Requires accounts |
| Subscriptions | Real recurring billing | Requires payments + accounts |
| Subscriptions | Pause / skip / cancel from a portal | Requires accounts |
| Catalog | Reviews & ratings | Out of scope |
| Catalog | Search | Catalog is small; filters cover it |
| Catalog | Product variants beyond weight (grind type) | Adds modeling complexity; revisit when real catalog lands |
| Content | Blog, brewing guides, origin story pages | Out of scope; can layer onto the editorial layout later |
| Data layer | Real database (Postgres / Prisma) | Demo uses static `products.json` + in-memory store; swap is a contained refactor in `lib/queries` and `lib/store.ts` |
| Ops | Admin UI for product CRUD | Edit `src/data/products.json` directly for now |
| Ops | Real shipping rates (USPS/UPS API) | Mocked: "free over $40" copy only |
| Ops | Real tax (Stripe Tax / TaxJar) | Mocked: not shown in the demo |
| Ops | Transactional email (order confirm, shipping) | Out of scope; success page is the confirmation |
| Ops | Inventory tracking / stock-out handling | Demo has effectively infinite stock |
| Quality | Automated tests (unit/integration/e2e) | Manual QA per story for the demo; revisit if production-bound |
| i18n | Multi-language, multi-currency | US-only assumption |

---

## 7. Open questions for the user

None blocking — defaults from the approved plan apply (no auth, Zustand persisted cart, mocked subscriptions with 10% off, ~6–8 seed SKUs, local placeholder imagery, 12oz + 2lb sizes).

If anything in §4 acceptance criteria is wrong, flag it now — every later phase consumes this PRD.

---

## 8. Handoff to Architect

The Architect agent (Phase 3) will turn these stories into:
- Concrete TypeScript types (`Product`, `ProductVariant`, `Order`, `OrderItem`, `Subscription`, `ShippingAddress`) and the JSON shape for the catalog
- The folder layout under `src/`
- State boundaries (what's a Server Component vs Client; what lives in Zustand)
- Theme tokens in `globals.css`
- The mock-store contract (`src/lib/store.ts`) for orders + subscriptions

Once that's approved, we enter the SM→Dev→QA cycles starting with Phase 4 (S1).
