# RIDO — start here

A driver-favorable rideshare marketplace, starting in San Diego. This file says where things are and
where to go. It holds no rules: those are in `CLAUDE.md`, and they apply to every task here.

**Pre-launch.** Rides stay switched off in production until RIDO is permitted and insured (ADR-0026).

## Where to go

| If | Go to |
|---|---|
| Starting a feature, or anything bigger than a small edit | `work/stages/01_plan/CONTEXT.md` |
| The founder approved a plan | `work/stages/02_build/CONTEXT.md` |
| Something is built and needs verifying | `work/stages/03_check/CONTEXT.md` |
| It passed, and the founder asked to ship it | `work/stages/04_ship/CONTEXT.md` |
| Resuming a feature, or asked how one is going | `work/features/_index.md`, then that feature's own `CONTEXT.md`. Not listed? Step 1 of `work/stages/02_build/CONTEXT.md` finds it |
| Asked what's built or what's next | `docs/roadmap.md`: the rows for that area, not the whole file |
| Looking for which file governs a fact | `docs/README.md` |
| Changing a rule, or asking why it's this way | `docs/decisions/README.md` |
| Making a small fix | Straight to the folder below. Its own `CLAUDE.md` loads with it |

## Where things live

| Folder | What it holds |
|---|---|
| `apps/web/` | The Next.js app. Has its own `CLAUDE.md` |
| `packages/pricing/` | All money math, pure and dependency-free. Has its own `CLAUDE.md` |
| `supabase/` | Migrations, RLS, Edge Functions. Has its own `CLAUDE.md` |
| `docs/architecture/` | How the system is built: schema, rides, payments, maps |
| `docs/business/` | Why the business works: wedge, market, pricing, monetization |
| `docs/compliance/` | What California requires: CPUC, insurance, Prop 22, driver vetting |
| `docs/decisions/` | ADRs. A decision isn't real until it's one |
| `brand/` | Design system, voice, Claude Design exports. Read before any UI or copy |
| `work/` | How features get built, and one folder per feature |
| `tools/` | Non-shipping tools. `npm run model` opens the pilot economics model |
| `scripts/` | Repo checks and generators |
