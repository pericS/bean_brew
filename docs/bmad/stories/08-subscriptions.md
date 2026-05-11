# Story S8 — Subscriptions

**Epic:** E4 Subscriptions
**Phase:** 11
**Author:** SM (story) → Dev (implementation) → QA
**Status:** In progress

**PRD reference:** `docs/bmad/02-prd.md` §4 → S8

---

## Goal

Build `/subscriptions` — a Server Component with two sections: an editorial explainer of "Subscribe & Save", and a list of all `Subscription` rows from the in-memory store. No auth means we list everything (per PRD). The store is already seeded in `lib/store.ts` with one demo subscription so the list is never empty after a fresh boot.

## Files to create

- `src/app/(shop)/subscriptions/page.tsx` — Server Component, calls `listAllSubscriptions()`, renders the explainer + the list (or empty state).

## Tasks (in order)

1. Write the page — explainer section (cadence options, 10% off, no commitment, CTA to `/products`) + active-subscriptions list section (compact cards: thumbnail + product name + variant + cadence + email + start date)
2. `npm run lint`
3. Verify in browser: `/subscriptions` shows the seeded demo subscription. Walk through Phase 9 checkout with Subscribe-&-Save toggled on a PDP, complete checkout, return to `/subscriptions` — the new row should be there (since the in-memory store survives across requests within a single dev process).

## Edge cases / decisions

- **Seeded subscription always visible.** A clean reload of `npm run dev` resets the store, but the seed runs on module import so the demo subscription reappears.
- **Empty state** is rendered when the store has zero rows (only possible if we ever change the seed). Friendly copy + CTA back to `/products`.
- **No edit / pause / cancel UI.** PRD-deferred (subscription portal requires accounts).
- **Date format:** `Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' })` for "May 11, 2026" style.

## QA checklist (from PRD S8)

- [ ] `/subscriptions` shows two sections: explainer + active subscriptions
- [ ] Active list renders product name, variant, cadence, customer email, start date
- [ ] Empty state renders friendly copy when no subscriptions exist
- [ ] Seeded demo subscription shows on a fresh server boot
- [ ] Submitting a checkout with Subscribe & Save toggled adds a new row to the list
- [ ] `npm run lint` clean
