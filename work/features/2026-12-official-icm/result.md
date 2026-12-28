# Result — Use the official ICM structure

## What shipped

- PR #67: the official `icm-architect` skill, and RIDO's feature workflow reshaped onto its layout.
  `AGENTS.md` is the entry file, `work/stages/` holds the four steps, and `work/features/` holds one
  folder per feature.

## Checked

- Every command in stage 03 passes. The list is in `check.md`.
- Each new check fails when it should: a missing input path, a stale or missing index, an entry file
  over 60 lines, any import other than `AGENTS.md`, and a broken path in a stage. Nine cases, plus
  three that must pass and do.
- All 10 invariants are still in the root `CLAUDE.md`, word for word.
- The official walk test, done by hand in the session that built this: every destination is one hop
  from `AGENTS.md`, every stage has inputs, a "do not load" list, outputs and exactly one check, and
  status can be read from files alone.
- What a stage loads before any code: about 2,700 to 5,600 tokens, under the official 8,000. A web
  feature adds about 5,000 more for `apps/web/CLAUDE.md`, and goes over.

## Not checked

- A brand-new session finding its way from `AGENTS.md`. The walk test was done by a session that
  already knew the answers. The next feature is the real test.
- `/rido-check` and `/rido-ship` as typed commands. Their steps were followed by hand here.
- The roadmap against the live Supabase, Stripe or Vercel projects.

## Still open

- PR 2 from the plan, splitting the build history out of `docs/roadmap.md`. Optional, not started.
- Confirm the waitlist migration (`20260914120000`) has been pushed to the live database. Until it is,
  waitlist sign-ups fail.
- A code comment in `apps/web/src/lib/maps/server.ts` still says booking never geocodes. It does now,
  behind a flag (ADR-0029). Left alone to keep app code out of this PR.
