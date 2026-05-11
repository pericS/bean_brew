<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

---

# Bean & Brew — Project Conventions

## Stack

| Concern | Choice |
|---|---|
| Framework | **Next.js 16.2.6** (App Router, `src/app/`) |
| Runtime | **React 19.2.4** |
| Language | TypeScript 5 |
| Styling | **Tailwind v4** (CSS-first, no `tailwind.config.ts`) |
| Client state | **Zustand** (with `persist` middleware for cart) |
| Catalog data | **Static JSON** at `src/data/products.json` (no database) |
| Orders / subs | **In-memory mock store** at `src/lib/store.ts` (lost on server restart — demo only) |
| Deployment | Vercel |
| Linting | ESLint 9 (flat config, `eslint.config.mjs`) |

## Next.js 16 gotchas (must honor)

These differ from older Next.js conventions in training data. Always confirm by reading the relevant file in `node_modules/next/dist/docs/` before writing version-sensitive code.

- **Dynamic route params are Promises.** `params: Promise<{ slug: string }>` — must `await params` before destructuring.
- **`searchParams` are Promises** in Server Components — same rule.
- **Server Components by default.** Add `'use client'` only where you need state, effects, browser APIs, or event handlers.
- **Mutations via Server Actions** (`'use server'`). After writes, call `revalidatePath()` / `revalidateTag()`. Always re-validate auth/authz inside the action body — actions are reachable via direct POST.
- **Tailwind v4 has no JS config.** Theme tokens live in `src/app/globals.css` inside `@theme { … }`. Do not create `tailwind.config.ts`.
- **ESLint 9 flat config** — extend via `eslint.config.mjs`, not `.eslintrc.*`.

## BMAD workflow

This project is built with the **BMAD method** (Breakthrough Method of Agile AI-Driven Development), compressed for a small demo:

1. **Analyst → PM → Architect** produce three planning docs up front
2. **SM → Dev → QA** cycles per feature, one phase at a time

All BMAD artifacts live in `docs/bmad/`:

```
docs/bmad/
├── 01-project-brief.md       (Analyst)
├── 02-prd.md                 (PM)
├── 03-architecture.md        (Architect)
└── stories/
    ├── 01-foundation.md
    ├── 02-homepage.md
    └── …
```

**Working agreement:** one phase at a time, each ending in a runnable, user-reviewable state. No parallel feature work.

## Brand & visual tokens

Bean & Brew should feel **artisanal, warm, minimal, premium-but-approachable, small-batch**.

| Token | Value (intent) |
|---|---|
| `--color-cream` | Soft beige page background (`#F6F0E4`-ish) |
| `--color-cream-deep` | Slightly warmer card / section background |
| `--color-espresso` | Near-black brown for body text (`#2A1B12`-ish) |
| `--color-warm-brown` | Accent / buttons / links (`#8B5E3C`-ish) |
| `--color-warm-brown-deep` | Hover / pressed |
| `--font-display` | **Fraunces** (serif, editorial headlines) |
| `--font-body` | **Inter** (clean sans for body & UI) |

**UI conventions:**
- Cards: `rounded-2xl`, soft shadow, generous padding
- Sections: editorial spacing, large imagery, asymmetric layouts welcome
- Mobile-first; never sacrifice touch targets
- Buttons: warm-brown solid for primary, espresso outline for secondary

## Folder layout (target)

```
src/
  app/
    (shop)/
      page.tsx                      # home
      products/page.tsx
      products/[slug]/page.tsx
      cart/page.tsx
      checkout/page.tsx
      checkout/success/page.tsx
      subscriptions/page.tsx
    layout.tsx                      # brand shell
    globals.css                     # @theme tokens + base
  components/                       # presentation building blocks
  data/
    products.json                   # static catalog (single source of truth)
  lib/
    types.ts                        # Product, Order, Subscription, ShippingAddress, …
    money.ts                        # formatCents, withSubscriptionDiscount
    cart-store.ts                   # Zustand store (persist)
    store.ts                        # in-memory orders + subscriptions (mock)
    actions/                        # Server Actions
    queries/                        # Server-side reads from products.json + store
docs/bmad/                          # planning artifacts
```

## Commands

```bash
npm run dev                 # next dev
npm run lint                # eslint
npm run build               # next build
npm run start               # next start (after build)
```

No database, no Docker. Edit `src/data/products.json` to change the catalog. Orders + subscriptions live in process memory and reset on `npm run dev` restart.
