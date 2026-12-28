# CLAUDE.md — RIDO

RIDO is a driver-favorable rideshare marketplace. First market: San Diego / UCSD. The wedge is
driver economics — RIDO's take is a fraction of Uber/Lyft's effective 35–50%. **The commission
logic is the most important code in this repo. Get it exactly right.**

## Ground truth

**Pre-launch.** The web app runs end to end — book, accept, start, complete, charge, pay out, rate —
proven against Stripe **test** keys. RIDO holds no CPUC permit and no commercial insurance, so
`RIDES_LIVE` stays unset in production and rides are refused server-side (ADR-0026).

What's built, what isn't, and what comes next live in `docs/roadmap.md` and nowhere else. If it
disagrees with the filesystem, **the filesystem wins** — fix it in the same commit that proves it
wrong. Read the rows for the area you're working in, not the whole file.

**Target stack:** Next.js (App Router) + TypeScript + Tailwind on Vercel · Supabase (Postgres +
RLS + Edge Functions, Deno) · Supabase Auth · Stripe (PaymentIntents for rider charging, Connect
for payouts, subscriptions for the future flat fee) · Mapbox.

## Where things live

| Path | What it holds | Read it when |
|---|---|---|
| `docs/README.md` | Canonical-source map: which file governs which fact | You're unsure what governs something |
| `docs/decisions/` | ADRs. A decision isn't real until it's one | Changing a rule, or asking "why is it this way" |
| `docs/business/` | Wedge, market sizing, monetization model | Pricing, positioning, marketing copy |
| `docs/architecture/` | Schema, ride-completion flow | Backend work |
| `docs/compliance/` | CPUC, insurance, Prop 22, driver vetting | Onboarding, fees, anything regulated |
| `docs/roadmap.md` | What's built, what isn't, build order | Deciding what to do next |
| `work/` | One folder per feature: brief, plan, result (ADR-0030) | Starting, resuming or shipping a feature |
| `brand/` | Design system, voice, Claude Design exports | Any UI or copy work |
| `apps/web/` | The Next.js app | — has its own CLAUDE.md |
| `packages/pricing/` | All money math. Pure, dependency-free | — has its own CLAUDE.md |
| `supabase/` | Migrations, RLS, Edge Functions | — has its own CLAUDE.md |
| `tools/` | Non-shipping tools. `npm run model` opens the pilot economics model — it *calls* `packages/pricing`, never its own math | Financial modelling |

Those paths are backticked deliberately. Claude Code inlines a bare `@path` into **every** session
at launch — imports don't save context, they spend it. Keep references backticked so they stay
pointers you follow on demand.

## Non-negotiable invariants

These live at the root — not in a nested file — because they must hold *before* the first line of
a new file is written, and the root CLAUDE.md is the only project memory that survives compaction.

**Money**

1. **Integer cents everywhere.** Database columns, application code, API payloads. Never a float.
   Never a variable holding dollars. Rates are basis points (`2000` = 20%).
2. **Snapshot commission onto the `rides` row at completion** — `commission_rate_bps`,
   `commission_cents`, `driver_payout_cents`. **Never recompute a historical ride from current
   tiers.** Recalculation destroys reconcilability and makes revenue unpredictable. The payout
   path inherits this: a driver is transferred exactly `driver_payout_cents`, copied — never
   recomputed, never netted for processing fees, which RIDO absorbs. (ADR-0015)
3. **Commission is bracketed (marginal), read from the `commission_tiers` table** — never
   hardcoded. Defaults: 20% / 12% / 8% across monthly per-driver fare bands $0–1,000 /
   $1,000–3,000 / >$3,000. Each band's rate applies only to fares inside it. (ADR-0002)
4. **Flat fee is $50/mo steady state, $0 during the launch pilot.** Commission still runs during
   the pilot. The turn-on is a per-driver state gated on a traction signal — **never a date
   in code.** (ADR-0003)
5. **All money math lives in `packages/pricing/` and nowhere else.** Components, route handlers,
   Edge Functions, SQL and the economics model *call* it. They never re-implement it.

**Compliance**

6. A driver may not accept rides unless `background_check_status = 'passed'` **and**
   `vehicle_inspection_status = 'passed'` **and** `status = 'active'`. Enforce in the **database**
   (check constraint + RLS) *and* the app. UI-only enforcement is a bug, not a shortcut.

**Boundaries**

7. **A vendor SDK is called from `apps/web/src/lib/<domain>/`, never from a component or route.**
   Supabase, Stripe, Mapbox alike. Components call our functions and receive our types — a
   component that cannot receive a vendor error cannot render one. A rule that must always hold
   is set *inside* the module, so callers can't forget it: that's why sign-in can't create an
   account. `src/lib/auth/` is the reference implementation. (ADR-0006)
8. **Some things don't ship untested.** All of `packages/pricing`, under both Node and Deno; pure
   logic in `apps/web/src/lib/`; anything enforcing a money or compliance invariant; and, once
   migrations exist, the RLS policies and the driver-activation constraint. A bug fix ships with
   the test that would have caught it. Component and end-to-end tests are deliberately deferred
   until the surfaces stop moving. (ADR-0007)

**Time and secrets**

9. Store `timestamptz` in UTC. Bucket months as `year_month` (`'2026-06'`) computed in
   `America/Los_Angeles`. Fixed once, documented, never re-derived per call site.
10. Supabase service-role keys and Stripe secrets are server-only. `NEXT_PUBLIC_*` is a promise
    that the value is safe to ship to a browser. Secrets live in `.env.local`, which is
    gitignored — **never** create or edit that file through GitHub's web UI, which doesn't
    honour `.gitignore`. A key that reaches a remote is rotated, not deleted.

## Guardrails — do not

- Hardcode a rate, a tier boundary, or the flat fee anywhere outside the `commission_tiers` seed,
  or a base/per-mile/per-minute/minimum fare outside the `fare_rate_cards` seed.
- Re-implement commission or fare math in SQL, an Edge Function, a component, or the economics
  model.
- Compute a rider's price from a competitor's. Our card is ours; the 15% is a calibration target
  re-checked by `npm run check:calibration`, never a live derivation. (ADR-0009)
- Store currency as a float, or let a driver go active without passing the compliance gate.
- Reintroduce the flat fee inside the pilot window.
- Import a vendor SDK into a component, a page, or a route handler. Wrap it in `src/lib/` first —
  `scripts/check-context.mjs` rule 7 now fails the build on this rather than trusting review.
- Price a ride from a distance or duration a client sent you. The server measures the trip;
  `measureRoute()` is the only source of those two numbers. (ADR-0010)
- Ship a change to money math, a compliance rule, or pure `lib/` logic without its test.
- Deduct anything from a driver's payout, or compute the payout amount from anything but the
  ride's snapshotted `driver_payout_cents`. Nothing in `src/lib/payouts/` does arithmetic on
  money, and nothing new should. (ADR-0015)
- Parse a Stripe webhook body before verifying its signature. The route reads `request.text()`;
  a body that has been through `.json()` can no longer be verified.
- Read `brand/exports/*.dc.html` into context — they're bundled artifacts, ~95% base64 fonts.
  Read the sibling `.md` handoff note instead.
- Introduce a colour, font, or radius that isn't in `brand/design-system.md`.
- Make the app look like Uber. Borrow the polish, not the design — the brand is anti-incumbent.

## Conventions

- TypeScript `strict: true`. No `any` in pricing, schema, or Stripe code.
- Server Components by default; `"use client"` needs a reason.
- Supabase types are generated into `apps/web/src/types/database.types.ts` and committed. Import
  them; never redeclare a table type by hand.
- Tests colocate with source: `commission.ts` → `commission.test.ts`.
- **Biome is the only lint/format toolchain.** `npm run lint` before pushing; `npm run lint:fix`
  applies what's mechanical. It runs in CI, so a formatting diff is a failed build, not a
  reviewer's problem.
- Conventional commits. One concern per PR.
- Every CLAUDE.md stays under 200 lines; every doc under ~200. Split rather than grow.

## How a feature gets built

`/rido-plan` → the founder edits or approves → `/rido-build` → `/rido-check` → `/rido-ship`. The
steps are in `.claude/skills/`, and each feature's files are in `work/<YYYY-MM-slug>/`. **Build nothing
on an unapproved plan**, and re-read it from disk first: it may have been edited. Small fixes skip
this. **Treat this repo as public** — no legal, insurance, investor or customer material in it.
(ADR-0030)

## When you change a rule

Write or supersede the ADR, update the doc, then change the code — in one PR, in that order.
Run `node scripts/check-context.mjs` before pushing; it fails on broken references, oversized
context files, pricing constants leaking outside their one home, vendor SDKs imported outside
`src/lib/` (rule 7), and rotted `path:line` citations (rule 8).

**Never cite a line number in a CLAUDE.md** — every one is at its budget, so the next trim reflows
every number below it. Name the section or the table row; rule 8 fails the build on the alternative.
