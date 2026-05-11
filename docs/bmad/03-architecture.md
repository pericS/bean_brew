# 03 — Architecture

**Author role:** Architect
**Phase:** 3
**Status:** Updated for mock-data pivot
**Inputs:** `docs/bmad/01-project-brief.md`, `docs/bmad/02-prd.md`
**Stack reference:** `AGENTS.md` (root)

---

## 1. Architectural intent

A small, **server-first** Next.js 16 App Router application with a **fully mocked data layer**: the product catalog is a static JSON file checked into the repo, and orders + subscriptions live in an in-memory store that resets when the dev server restarts. There is no database, no ORM, and no Docker. Catalog reads are Server Components reading the JSON; mutations are Server Actions writing to the in-memory store. The cart is the only piece of meaningful client state and lives in **Zustand** with the `persist` middleware so refreshes don't lose it.

This shape was chosen because:
- The deliverable is a working demo, not a production launch — there is no need for durability beyond a single dev session
- It minimises moving parts: no DB to provision, no migrations, no driver versions, no `.env` connection strings
- It still exercises the full Next.js 16 idiom (Server Components, Server Actions, `revalidatePath`) so the architecture is real, not a toy
- Replacing the mock layer with Prisma + Postgres later is a contained refactor: the `lib/queries/` and `lib/actions/` modules are the only seams that need to change

---

## 2. Data layer

### 2a. Catalog — `src/data/products.json`

Single source of truth for products. Imported via `resolveJsonModule` (already enabled in `tsconfig.json`) and cast to `Product[]` at the query-module boundary. Product `id` and slug are the same string for simplicity (no DB sequence to allocate); variant `id` and `sku` likewise.

```json
[
  {
    "id": "yirgacheffe-geleta",
    "slug": "yirgacheffe-geleta",
    "name": "Yirgacheffe Geleta",
    "shortBlurb": "Bright, floral, washed Ethiopia from the Geleta cooperative.",
    "description": "…",
    "origin": "Yirgacheffe, Ethiopia",
    "roastLevel": "LIGHT",
    "tastingNotes": ["blueberry", "jasmine", "honey"],
    "imagePath": "/images/coffee/yirgacheffe-geleta.jpg",
    "featured": true,
    "variants": [
      { "id": "YRG-12", "sku": "YRG-12", "weightOz": 12, "priceCents": 2200 },
      { "id": "YRG-32", "sku": "YRG-32", "weightOz": 32, "priceCents": 5400 }
    ]
  }
]
```

### 2b. Domain types — `src/lib/types.ts`

```ts
export type RoastLevel = "LIGHT" | "MEDIUM" | "MEDIUM_DARK" | "DARK";
export type SubscriptionCadence = "WEEKLY" | "BIWEEKLY" | "MONTHLY";

export type ProductVariant = {
  id: string;
  sku: string;
  weightOz: number;
  priceCents: number;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortBlurb: string;
  origin: string;
  roastLevel: RoastLevel;
  tastingNotes: string[];
  imagePath: string;
  featured: boolean;
  variants: ProductVariant[];
};

export type ShippingAddress = {
  name: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
};

// Snapshotted: order items capture product/variant data so they survive
// catalog changes (the equivalent of unitPriceCents in a relational schema).
export type OrderItem = {
  id: string;
  productId: string;
  productSlug: string;
  productName: string;
  variantId: string;
  weightOz: number;
  quantity: number;
  unitPriceCents: number;
  isSubscription: boolean;
  cadence?: SubscriptionCadence;
};

export type Order = {
  id: string;
  email: string;
  shippingAddress: ShippingAddress;
  items: OrderItem[];
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
  createdAt: string;            // ISO 8601
};

export type Subscription = {
  id: string;
  productId: string;
  productSlug: string;
  productName: string;
  variantId: string;
  weightOz: number;
  customerEmail: string;
  cadence: SubscriptionCadence;
  createdAt: string;
};
```

### 2c. Mock store — `src/lib/store.ts`

A module-scoped, process-local store. Survives across requests within a single `next dev` process; resets on restart. Seeded with one demo subscription on module load so `/subscriptions` is never empty on a cold boot.

```ts
const orders = new Map<string, Order>();
const subscriptions: Subscription[] = [/* one demo sub seeded here */];

export function saveOrder(order: Order): void;
export function getOrderById(id: string): Order | undefined;
export function addSubscription(sub: Subscription): void;
export function listSubscriptions(): Subscription[];
```

**Why this shape:** matches the *intent* of a relational store (lookups by id, append-style writes) so the eventual swap to Prisma is mechanical. We do not pretend it's durable — the seed comment, the AGENTS.md note, and the missing `.env` reference all signal "demo only".

### 2d. Notes & decisions

- Money is stored as integer cents — never `Float` for currency.
- `OrderItem` carries denormalized snapshots (`productName`, `weightOz`, `unitPriceCents`) so old orders survive any future catalog edit.
- `Order.shippingAddress` is a structured `ShippingAddress` object — JSON-friendly and matches the choice the user approved during the Prisma version of this doc.
- No auth, no soft-deletes, no pagination — out of scope.

---

## 3. Folder layout

```
src/
  app/
    (shop)/
      page.tsx                      # S2 — Home
      products/page.tsx             # S3 — Listing with filters
      products/[slug]/page.tsx      # S4 — PDP
      cart/page.tsx                 # S5 — Cart (Client)
      checkout/page.tsx             # S6 — Checkout form
      checkout/success/page.tsx     # S7 — Order success
      subscriptions/page.tsx        # S8 — Subscriptions
    layout.tsx                      # Root: brand shell, fonts, metadata
    globals.css                     # Tailwind v4 @theme tokens + base styles
    favicon.ico
  components/
    layout/      Header.tsx, Footer.tsx
    ui/          Button.tsx, Card.tsx, Tag.tsx, QuantityStepper.tsx, Toast.tsx
    product/     ProductCard.tsx, ProductGrid.tsx, FilterPanel.tsx,
                 VariantPicker.tsx, SubscribeToggle.tsx, AddToCartButton.tsx
    cart/        CartLine.tsx, CartSummary.tsx, CartIcon.tsx, ClearCartOnMount.tsx
    checkout/    CheckoutForm.tsx
  data/
    products.json                   # static catalog
  lib/
    types.ts                        # all domain types
    money.ts                        # formatCents, withSubscriptionDiscount
    cart-store.ts                   # Zustand store with persist middleware
    store.ts                        # in-memory orders + subscriptions (mock)
    actions/
      place-order.ts                # 'use server' — S6
    queries/
      products.ts                   # listProducts(filters), getProductBySlug, getFeaturedProducts, distinctOrigins
      orders.ts                     # getOrderById
      subscriptions.ts              # listAllSubscriptions
docs/bmad/                          # planning artifacts
```

**Why this layout:**
- `app/(shop)/...` route group keeps storefront pages organised without affecting URLs.
- `components/` is split by **domain** (`layout`, `product`, `cart`, `checkout`) plus a small `ui/` for reusable primitives.
- `lib/queries/` and `lib/actions/` are the only modules that touch the data layer — when we eventually swap to a real DB, this is where the change lands.

---

## 4. State boundaries

| Concern | Where it lives | Why |
|---|---|---|
| Catalog reads (home, listing, PDP) | **Server Components** → `lib/queries/products.ts` → `products.json` | Idiomatic Next.js 16; no client fetching needed |
| Filter state on `/products` | **URL `searchParams`** (Server Component reads them) | Shareable, back/forward works, no client store |
| Cart contents | **Zustand** with `persist` (localStorage) | Survives refresh; no auth so server cart adds complexity for no benefit |
| Cart line count in header | Reads Zustand store; Header is a Client Component | Live updates on add/remove |
| PDP variant selection, qty, subscribe toggle | **Local Client component state** (`useState`) | Ephemeral; only matters until "Add to Cart" |
| Checkout form submission | **Server Action** via `useActionState` + native `<form action={...}>` | Progressive enhancement; server-side validation |
| Order writes | Server Action → `store.saveOrder()` (in-memory) | Survives across requests within a single dev process |
| Subscription writes | Same Server Action calls `store.addSubscription()` for any sub-flagged item | Single mutation handles both |
| `revalidatePath` | After `placeOrder` (revalidates `/subscriptions`) | Keeps the subscriptions list fresh without manual refresh |

**Server-Action security note:** the absence of auth doesn't excuse skipping validation. Actions are reachable via direct POST; every action validates inputs (email format, required fields, qty bounds, variant existence) before calling the store.

---

## 5. Theme tokens (Tailwind v4)

All tokens live in `src/app/globals.css`. **No `tailwind.config.ts`** — that file is gone in Tailwind v4.

Wire `next/font` variables via the convention `--font-fraunces` / `--font-inter`, then alias them inside `@theme inline {}` to `--font-display` / `--font-body` so the Tailwind utilities (`font-display`, `font-body`) work without recursion. Brand palette tokens (`--color-cream`, `--color-espresso`, …) auto-generate `bg-*`, `text-*`, `border-*` utilities.

---

## 6. Server Actions inventory

| Action | File | Triggered from | Writes | Post-write |
|---|---|---|---|---|
| `placeOrder` | `lib/actions/place-order.ts` | `<form>` on `/checkout` | One `Order` (with denormalized `OrderItem[]`) into `store`. For each sub-flagged item, also one `Subscription`. | `revalidatePath("/subscriptions")` then `redirect("/checkout/success?id=…")` |

One action; no transactions needed (in-memory writes are synchronous and atomic at the JS level).

---

## 7. Routing plan

| Route | File | Type | Notes |
|---|---|---|---|
| `/` | `app/(shop)/page.tsx` | Server | Home |
| `/products` | `app/(shop)/products/page.tsx` | Server | Reads `searchParams` for filters |
| `/products/[slug]` | `app/(shop)/products/[slug]/page.tsx` | Server | `await params`; renders PDP shell + Client interactive island |
| `/cart` | `app/(shop)/cart/page.tsx` | **Client** | Reads Zustand store |
| `/checkout` | `app/(shop)/checkout/page.tsx` | Server (renders Client form) | Empty-cart guard via Client redirect on mount |
| `/checkout/success` | `app/(shop)/checkout/success/page.tsx` | Server | `searchParams.id` (awaited); loads order from store |
| `/subscriptions` | `app/(shop)/subscriptions/page.tsx` | Server | Reads `store.listSubscriptions()` |

**404s:** PDP returns `notFound()` when the slug doesn't resolve. Default Next.js `not-found.tsx` is fine for the demo.

---

## 8. Image strategy

- Local images under `public/images/coffee/` and `public/images/editorial/`
- Reference via Next.js `<Image>` with explicit `width`/`height` (or `fill` + a sized parent)
- **No `next.config.ts` `remotePatterns` setup** because everything is local
- Aspect ratio for product hero/cards: 4:5 portrait
- Real photos drop in by replacing files at the same paths; no schema or code changes

---

## 9. No database, no Docker

This was the right call for a demo:
- Catalog is static and small — JSON wins on simplicity, version-control diffs, and zero ops
- Orders + subs are exercised but not persisted; the in-memory store demonstrates the loop without any provisioning
- The `.env` file in the repo (with leftover `DATABASE_URL` / `NEXTAUTH_*` keys) is **unused by this app** and can be ignored or cleaned up later

When we eventually move to production:
1. Swap `src/lib/store.ts` for a Prisma-backed module
2. Swap `src/data/products.json` for a `Product`-table query in `src/lib/queries/products.ts`
3. Add Prisma + Postgres + Docker + migration tooling
4. The rest of the app (UI, Server Actions, Zustand, routing) does not change

---

## 10. Open architectural decisions (called out, not deferred)

1. **Subscribe & Save without going through checkout.** PRD S4 implies subscribing happens via the cart → checkout flow (toggle adds a flagged line; `placeOrder` writes the `Subscription`). A standalone "subscribe directly" action is **not** in MVP.
2. **No Zod / no input-validation library yet.** Server Actions validate manually (string presence, length, regex for email, qty range). If validation grows, add Zod later.
3. **No automated tests in MVP.** Manual QA per story per PRD §6.
4. **In-memory store is single-process.** Fine for `next dev` and for `next build && next start` on a single machine. Multiple Vercel serverless instances would each have their own store — for the demo that's acceptable; flag if Vercel deployment is exercised.

---

## 11. Cross-cutting concerns

- **Accessibility:** semantic HTML, real `<button>` elements, `<label for>` on form inputs, focus-visible rings, contrast verified for cream/espresso/warm-brown.
- **SEO:** root `metadata` export with title template `"%s — Bean & Brew"`; PDP exports `generateMetadata` with product name + short blurb.
- **Performance:** Server Components by default → minimal client JS; `next/font` self-hosted Google Fonts; local images.
- **Error handling:** invalid order id on success page → friendly fallback; missing slug → `notFound()`; Server Action validation failures → return error state to `useActionState`.

---

## 12. Phase 4 concrete deliverables

When the Foundation story (S1) starts, this architecture translates to:

1. `npm install zustand` (already done; Prisma/tsx removed)
2. Create files: `src/data/products.json`, `src/lib/types.ts`, `src/lib/money.ts`, `src/lib/store.ts`, `src/lib/queries/{products,orders,subscriptions}.ts`, `src/components/layout/Header.tsx`, `src/components/layout/Footer.tsx`
3. Replace: `src/app/layout.tsx` (brand shell + fonts), `src/app/globals.css` (theme tokens + base), `src/app/page.tsx` (placeholder until Phase 5)
4. Run: `npm run dev` → confirm `/` renders the brand shell; `npm run lint` clean

---

## 13. Handoff to SM

The SM agent (Phase 4 onward) turns each PRD story into a dev-ready story file under `docs/bmad/stories/NN-*.md` with: file-level touch list, sequenced tasks, edge cases, and a QA checklist drawn from the PRD's acceptance criteria. Architecture decisions in this doc are inputs — they do not get re-litigated at the story level.
