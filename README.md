# RIDO

A driver-favorable rideshare marketplace. Riders request rides, drivers fulfill them, RIDO takes
a far smaller cut than the incumbents — so drivers keep more and riders pay less at the same time.
First market: San Diego / UCSD.

**Status: pre-launch.** The web app is built and works end to end in test mode. RIDO is not yet
permitted or insured to carry passengers, so ride booking stays switched off until it is. See
`docs/roadmap.md` for what's built and what's next.

## Where to look

| I want… | Go to |
|---|---|
| Where everything is, and where to start | `AGENTS.md` |
| The rules Claude Code works under | `CLAUDE.md` (and the `CLAUDE.md` in each subdirectory) |
| Which file governs which fact | `docs/README.md` |
| Why something is the way it is | `docs/decisions/` |
| The design system and voice | `brand/design-system.md`, `brand/brand-guide.md` |
| What to build next | `docs/roadmap.md` |
| How a feature gets planned, built and shipped | `work/CONTEXT.md` |

## Layout

```
AGENTS.md            the entry file: a directory map and where to go. Loaded every session.
CLAUDE.md            the rules. Loads AGENTS.md first.
apps/web/            the Next.js app
packages/pricing/    all money math — pure, dependency-free, shared across runtimes
supabase/            migrations, RLS, Edge Functions
brand/               design system, voice, Claude Design exports
docs/                decisions, business, architecture, compliance
tools/               non-shipping tools (pilot economics model)
scripts/             repo maintenance (context drift guard)
work/                the four build stages, and one folder per feature
.claude/             shortcuts to the stages, path-scoped rules, the icm-architect skill
```

Layout rationale, including why `packages/` exists before a second app does:
`docs/decisions/0005-monorepo-shaped-layout.md`.

## Working on it

```bash
npm install
npm run dev              # apps/web
npm test                 # all workspaces
npm run test:pricing:deno # the money math, under the Edge Function's runtime
npm run check:context    # catches broken references and drifted context files
```

## The three tools, and what each is for

- **Claude Code** reads this repo. `CLAUDE.md` files are its operating manual. It writes code.
- **Claude Design** consumes `brand/design-system.md` at the org level and produces `.dc.html`
  exports into `brand/exports/`. It is a workshop — it never commits.
- **The Obsidian vault** is where thinking happens. It is upstream of this repo and never
  authoritative. A decision becomes real when it lands in `docs/` as an ADR (ADR-0004).

## Open questions gating the plan

The commercial TNC insurance quote and the Prop 22 earnings floor. Both are tracked with owners in
`docs/README.md`.
