# 01 — Project Brief

**Author role:** Analyst
**Phase:** 1
**Status:** Draft for review

---

## 1. Client snapshot

**Bean & Brew** is a specialty coffee roaster currently selling through local farmers' markets and wholesale to cafés. The founders are non-technical but design-literate, and they have a clear vision: a simple, beautiful online shop that reflects their artisanal brand and lets them sell coffee beans direct to consumers without ceding their identity to a generic marketplace.

## 2. Problem

The current channel mix (markets + wholesale) caps reach to people who already know the brand and who happen to be physically nearby. There is no way for a customer who tried a Bean & Brew espresso at a café to find the bag online and reorder it, no way to gift a bag, and no recurring revenue from regulars. Meanwhile, the alternative — listing on a generic marketplace — would dilute the small-batch, founder-led story that is the brand's actual differentiator.

## 3. Vision

A small, premium, on-brand storefront where:
- The first impression communicates **craft** before it communicates "store"
- A visitor can go from landing → product → cart → confirmation in well under a minute
- Returning customers can subscribe and let the coffee show up on a cadence

The shop should feel less like Amazon and more like a printed catalog from a roaster you trust.

## 4. Target persona

**Primary: "The Considered Home Brewer"**

- 28–45, lives in a city or college town, owns at least one piece of "real" brewing gear (V60, Aeropress, espresso machine, or a decent burr grinder)
- Cares about origin, roast date, and tasting notes; reads the back of the bag
- Buys coffee 1–2× per month; spends $18–$28 per bag
- Discovered Bean & Brew at a café or market; the founder story matters to them
- Shops on phone for browsing, desktop for serious orders
- Cynical about generic e-commerce; will bounce from a site that feels like Shopify-out-of-the-box

**Secondary: "The Gift Buyer"**
A non-coffee-nerd buying a thoughtful gift for a coffee-nerd in their life. Needs the site to make them feel they're picking something good without having to learn the vocabulary. Buys 12oz, single bag, often around holidays.

## 5. Differentiators

- **Small-batch & transparent** — every SKU shows origin, roast level, and tasting notes; nothing hidden behind marketing copy
- **Founder-led story** — the homepage opens with the brand story, not a banner ad
- **Editorial visual language** — large imagery, generous whitespace, serif display type; closer to a print magazine than a web store
- **Subscribe & Save** — a low-friction way for regulars to get fresh coffee on a cadence (10% off)

## 6. Demo scope

This build is a **working demo** intended to:
- Validate the end-to-end shopping flow
- Showcase the brand's visual direction in a live, interactive form
- Serve as the technical foundation for a future production launch

**Explicitly out of scope for the demo:**
- Real payment processing (checkout is mocked)
- Real shipping rates / fulfillment integrations
- Customer accounts and login
- Real subscription billing engine (subscriptions write a row but don't charge)
- Admin UI, reviews, blog, multi-currency, tax engine

These are documented in the PRD's "Deferred" section and can be built on top of the demo's data model and component library without throwing work away.

## 7. Success criteria for the demo

A first-time visitor on a fresh browser can, in **under 60 seconds**:

1. Land on `/` and immediately understand who Bean & Brew is and what they sell
2. Reach a product, choose a size and quantity, optionally toggle Subscribe & Save
3. Complete the mocked checkout flow and land on a friendly confirmation page

Plus:
- The site looks intentional on both mobile and desktop
- The brand voice (artisanal, warm, minimal) is felt, not just stated
- A reviewer can run `docker compose up -d db && npm run db:migrate && npm run db:seed && npm run dev` and have a working site within a few minutes

## 8. Constraints & assumptions

- **Tech stack is fixed** (see `AGENTS.md`): Next.js 16 App Router + TS + Tailwind v4 + Zustand + Prisma + Postgres + Docker + Vercel
- **No external assets yet** — placeholder imagery in `public/images/coffee/` until the founders supply real photography
- **No auth** in the demo; cart is client-side (Zustand + localStorage)
- **Single currency, USD; single market, US shipping assumed** for copy purposes only
- The build is **strictly phased** — one feature per phase, user reviews before the next phase starts

## 9. Risks & open questions (carried into PRD)

- **Imagery quality.** Placeholder coffee photos may look generic and undercut the "premium" feel. Mitigation: pick a small, consistent set; treat them with the same crops/aspect ratios; lean on typography and layout to carry the brand.
- **Subscription mechanics in a mocked world.** "Subscribe & Save" needs to feel real even though it doesn't charge. Mitigation: write actual `Subscription` rows tied to product variants and surface them on `/subscriptions` so the loop is visible.
- **Filter UX on a small catalog.** With ~6–8 SKUs, aggressive filters may leave the grid empty. Mitigation: keep filter labels conservative and always show a clear "clear filters" affordance.

## 10. Handoff to PM

The PM agent (Phase 2) will turn this brief into a PRD: epics, prioritized stories with acceptance criteria, an explicit MVP cut, and a Deferred list. Stack/architectural decisions stay with the Architect (Phase 3).
