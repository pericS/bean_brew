# Bean & Brew

An artisanal coffee storefront — a working demo of a small-batch e-commerce experience built with Next.js 16, Tailwind v4, and Zustand. Full user journey: browse single-origin coffees, configure grind and quantity, manage a persistent cart, check out, and start a subscription.

Built with the [BMAD method](docs/bmad/) — planning artifacts (project brief, PRD, architecture, per-feature stories) live in `docs/bmad/`.

## Stack

- **Next.js 16.2.6** (App Router, Turbopack, Server Actions)
- **React 19.2.4**
- **TypeScript 5** (strict mode)
- **Tailwind v4** — CSS-first theme tokens in `src/app/globals.css` (no `tailwind.config.ts`)
- **Zustand 5** for client cart state, with `persist` middleware → `localStorage`
- **Static JSON catalog** at `src/data/products.json`
- **In-memory mock store** at `src/lib/store.ts` for orders + subscriptions

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Other commands:

```bash
npm run lint       # ESLint 9 flat config
npm run build      # production build
npm run start      # serve the production build locally
```

## Project layout

```
src/
  app/             # Next.js App Router routes
    (shop)/        # all storefront pages live under this route group
    layout.tsx     # brand shell (header, footer, fonts, root metadata)
    globals.css    # Tailwind v4 @theme tokens
    robots.ts      # crawler directives
    not-found.tsx  # branded 404
    error.tsx      # branded error boundary
    icon.svg       # favicon
  components/      # presentation building blocks
  data/products.json
  lib/
    types.ts       # Product, Order, Subscription, ShippingAddress…
    money.ts       # formatCents, subscription discount helpers
    cart-store.ts  # Zustand store
    store.ts       # in-memory orders + subscriptions
    actions/       # Server Actions
    queries/       # server-side reads
docs/bmad/         # planning artifacts
```

## Deployment

Deployed to Vercel via Git integration on the `main` branch. Pushes to `main` trigger production deploys; pushes to other branches get preview deploys.

`vercel.json` pins the deployment to a single region (`iad1`) and the default Node runtime. This is intentional — see the limitations note below.

`metadataBase` resolves from `VERCEL_PROJECT_PRODUCTION_URL` in production and falls back to `http://localhost:3000` locally. No user-configured environment variables are required for deploy.

## Known demo limitations

This is a working demo, not a production system. The following are deliberately deferred — see `docs/bmad/02-prd.md` §6 for the full deferred list and `docs/bmad/03-architecture.md` §9 for the production-swap path.

- **No persistent database.** Orders and subscriptions live in `src/lib/store.ts` as module-scoped JavaScript objects. They survive across requests within a single server process but **reset on cold start** and **are not shared across serverless instances**. On Vercel this means: an order placed in one invocation may not be retrievable from another, and the success page may show "not found" after a cold start. The single-region pin in `vercel.json` mitigates but does not eliminate this. The production swap (Postgres + Prisma) is a contained refactor of `src/lib/store.ts` per the architecture doc.
- **No real payments.** Checkout is a mocked Server Action — no Stripe, no money moves.
- **No authentication or user accounts.** The cart is client-side only (Zustand + `localStorage`).
- **No email, no real subscription billing, no admin UI, no search, no reviews, no blog.** All deferred.
- **Demo is not indexed by search engines.** `robots.ts` returns `Disallow: /`.

## License

Private demo project.
