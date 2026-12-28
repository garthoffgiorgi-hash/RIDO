# docs — canonical source map

**This table resolves every "which file governs this?" question.** If a fact isn't listed, it
doesn't have a home yet — give it one before writing it down twice.

Rule: the governing file is the **only** place a value is defined. Everywhere else links to it.

## Facts → their one home

| Fact | Governed by |
|---|---|
| Commission rates, tier bands, bracketed-vs-cliff | `decisions/0002-bracketed-per-ride-commission.md`; **runtime values** live in `supabase/seed/commission_tiers.sql` |
| How to reprice — change a rate, a band, or the flat fee | `business/changing-rates.md` |
| What a ride COSTS a rider; how to change a fare | `business/fare-pricing.md`; **runtime values** live in `supabase/seed/fare_rate_cards.sql` |
| Why RIDO quotes the fare, and what "15% under Uber" means | `decisions/0009-rido-quotes-the-fare.md` |
| Competitor rates we calibrate against (estimates only) | `business/competitor-pricing.md` |
| The marketing site's rates and the "~86%" figure | **derived** — `apps/web/src/lib/marketing/figures.ts`, generated from the seed. Never retyped |
| Flat fee amount, pilot waiver, fee turn-on trigger | `decisions/0003-pilot-fee-waiver.md` + `business/monetization.md` |
| Why hybrid (fee + commission) rather than pure subscription | `decisions/0001-hybrid-monetization.md` |
| Database schema, columns, constraints | `supabase/migrations/` — **the source of truth.** `architecture/data-model.md` is the human-readable summary; where they disagree the migrations win |
| Ride completion flow, snapshotting, the MTD trigger | `architecture/ride-completion.md` |
| Why completion is compare-and-swap, and where heavy computation may not run | `decisions/0008-completion-is-a-bounded-critical-section.md` |
| Supabase Auth dashboard config (email templates, SMTP, SMS, redirect allowlist) | `architecture/auth-setup.md` |
| Where money math lives and how it's shared across runtimes | `decisions/0005-monorepo-shaped-layout.md` |
| Why vendor SDKs are wrapped rather than called from components | `decisions/0006-vendor-sdks-behind-app-modules.md` |
| Why a client may name a place but never measure a trip | `decisions/0010-client-names-places-server-measures-trip.md` |
| Which Mapbox products, the two-token model | `architecture/maps.md` |
| What a completed ride records — addresses vs coordinates, actual vs routed | `decisions/0011-what-a-completed-ride-records.md` |
| Who may write a `rides` row, and what happens when a quoted price moves | `decisions/0012-rider-books-server-owns-the-write.md` |
| Who may accept a ride, the open-pool RLS policy, why no lock/CAS is needed | `decisions/0013-driver-accepts-one-row-one-update.md` |
| Why the app forwards the driver's JWT to `complete-ride` rather than re-orchestrating it, `started_at`/`duration_seconds` | `decisions/0014-app-calls-complete-ride.md` |
| A driver's online/offline state, declining a request, and which columns a driver may write about themselves | `decisions/0019-driver-controls-their-own-queue.md` |
| A driver's availability *history*, hours online, and which insurance period applied when | `architecture/data-model.md` (`driver_availability_log`) |
| How a driver gets paid: the ledger, per-ride transfers, Connect onboarding | `architecture/payouts.md` |
| Why a payout retry needs its own attempt claim, not just a stable idempotency key | `decisions/0016-payout-attempt-claim.md` |
| How a rider is charged: the hold, the capture, saved cards, cancellation fees | `architecture/rider-charging.md` |
| When a cancellation is chargeable and who keeps the fee (driver, 100% — provisional, see Q5) | `decisions/0018-late-cancellation-fee.md` |
| **Who absorbs card processing** (RIDO does, pilot-scoped), and why payouts are per-ride | `decisions/0015-connect-payouts-per-ride.md` |
| Why a realtime event is a notification and never a data channel; which surfaces subscribe | `decisions/0020-realtime-ride-status.md` |
| Why the open-pool board hears arrivals but structurally cannot hear removals | `decisions/0021-realtime-open-pool.md` |
| Rider identity, cross-party visibility during a live ride, and ratings | `decisions/0022-rider-identity-and-ratings.md` |
| Where a sign-in lands — the ride check, the tiebreak, why not `proxy.ts` or `/account` | `decisions/0023-post-login-landing.md` |
| Vercel setup, env vars by build-time vs runtime, CSP rollout plan | `architecture/deployment.md` |
| Why a scheduled sweep retries stuck money, and why `'failed'` never is | `decisions/0025-stuck-money-sweep.md` |
| Why `RIDES_LIVE` gates booking/accepting/going online before compliance is done | `decisions/0026-rides-live-kill-switch.md` |
| The $0.10 CA accessibility fee — itemised, snapshotted, never commissioned | `decisions/0024-access-for-all-fee.md` |
| Why the service worker only forwards requests, and when the install prompt shows | `decisions/0027-install-prompt-service-worker.md` |
| How the waitlist accepts a write from someone signed out | `decisions/0028-waitlist-anonymous-write.md` |
| Why ride coordinates are stored at booking, and why that sits behind a flag | `decisions/0029-store-ride-coordinates.md` |
| How a feature goes from idea to PR, and where its plan lives | `../work/CONTEXT.md`; why it's shaped this way is `decisions/0030-work-folder-and-staged-workflow.md` |
| What Mapbox costs (estimates only) | `business/mapbox-costs.md` |
| What must be tested before it ships, and what's deferred | `decisions/0007-testing-bar.md` |
| Market sizing, take-rate evidence, driver break-even, Empower | `business/market-viability.md` |
| The wedge, the mission, who it's for, the beachhead | `business/overview.md` |
| CPUC permit, insurance periods and amounts, Prop 22 | `compliance/ca-tnc.md` |
| Driver vetting requirements → product fields | `compliance/ca-tnc.md` (schema consequence: `architecture/data-model.md`) |
| Colour, type, spacing, radius, component specs, motion | `../brand/design-system.md` |
| Positioning, voice, message hierarchy, taglines | `../brand/brand-guide.md` |
| What's built vs. what isn't; build order | `roadmap.md` (**dated — check the date**) |
| Repo layout, where files go, where to start | root `../AGENTS.md` + `decisions/0004-repo-is-canonical.md` |
| Stack choice (Next/Supabase/Stripe/Mapbox) | root `../CLAUDE.md` — deliberately **not** duplicated here |

## Directory shape

```
docs/
├── README.md          ← you are here: the map
├── CLAUDE.md          ← how to write and change docs
├── business/          ← why this business works
├── architecture/      ← how the system is built
├── compliance/        ← what California requires
├── decisions/         ← ADRs: why it is the way it is
└── roadmap.md         ← what's built, what's next
```

## Open questions (not decisions — these are unresolved)

| # | Question | Blocks | Owner |
|---|---|---|---|
| 1 | Commercial TNC insurance quote — fixed monthly minimum or per-ride rate? | The entire financial model | Broker |
| 2 | Prop 22 earnings floor — who owes what, and how the two-week aggregate lands? ("drivers set fares" is resolved: they don't — ADR-0009) | Driver classification, payout design | CA attorney |
| 5 | Should RIDO keep a share of the cancellation fee as a platform fee? Today the driver keeps 100% (ADR-0018) — but RIDO absorbs Stripe's processing on every authorization, and this is the obvious place to recover it | Cancellation economics; whether `rides_commission_present_iff_completed` has to bend | Giorgi |
| 6 | What *is* "ride density", and what value of it turns the flat fee on? ADR-0003 gates the turn-on on it and deliberately never defined it — "never a date in code" cuts both ways, since an undefined signal is not a signal either. `driver_online_seconds()` now supplies the utilization denominator; the numerator and the threshold are a market call | Whether the pilot can ever end | Giorgi |

Answering one of these produces an ADR. Until then it stays here, visible.

**Answered and removed:** Question 3 — who absorbs Stripe's ~2.9% + $0.30 — is resolved by
`decisions/0015-connect-payouts-per-ride.md`: **RIDO absorbs it**, and a driver receives exactly
the `driver_payout_cents` they were shown. That is scoped to the pilot the way ADR-0003 scopes the
flat fee; whether it still holds at steady-state volume is a live business question, and
`business/monetization.md` still declines to publish a processing-adjusted figure. (Question 4 —
Supabase CLI import bundling — was answered by a real spike and removed; see
`decisions/0005-monorepo-shaped-layout.md`.)
