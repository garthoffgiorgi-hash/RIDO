# ADR-0030 — Each feature carries its own brief, plan and result on disk

**Status:** Accepted
**Date:** 2026-12-28

## Context

Sixty-six PRs shipped, most of them through the same loop — goal, research, questions, an approved
plan, build, check, PR — and that loop was written down nowhere. Two costs came due.

**Plans were lost.** Apart from the August restructure proposal, no plan was ever committed. They
lived in chats and on disposable cloud machines, so "what did we agree to build, and what did we
leave out?" has no answer beyond the diff and its PR description.

**Sessions ran long because the context lived in them.** Work continued in one conversation, since
starting a new one meant losing the thread. That session passed 780,000 tokens before being
summarized automatically, and a summary drops detail. PR #66 shipped a map nobody had seen running,
and its description didn't say so: there was no step whose job was to ask.

The prompt for this was *Interpretable Context Methodology* (Van Clief & McDermott, arXiv
2603.16021): one agent, reading the right files at each stage, with every stage's output a plain
file a person can edit before the next stage reads it. Measured against it, this repo's rules,
routing and reference docs were already strong. **Stage instructions and per-feature working files
were missing entirely.** The paper reports practitioner experience, mostly from content production,
and says it ran no controlled comparison — so this adopts the two ideas that answer a cost we
actually paid, not the whole method.

## Decision

**One folder per feature: `work/<YYYY-MM-slug>/`**, copied from `work/_template/`, holding a brief,
a plan and a result. The plan is a real gate: nothing is built until its status line says approved,
and the build step re-reads it from disk, because the founder may have edited it.

**Four stages, each a skill in `.claude/skills/`:** `rido-plan`, `rido-build`, `rido-check`,
`rido-ship`. Each states what it reads, what it does, and what it leaves behind.

**One session per feature.** The folder is what lets a new session start cold.

**A `work/` file is a record, never a source.** It may not be the only home of a rule: anything that
outlives the feature lands in an ADR or its governing doc, per ADR-0004. After merge it is frozen,
not maintained.

**Nothing private goes in `work/`.** Assume the repo is public. Legal, insurance, investor and
personal material belongs in a separate private place.

**Small fixes skip all of this.** If the change needs no plan, it needs no folder.

## Consequences

- `scripts/check-context.mjs` stops resolving file paths and line citations inside `work/`. A plan
  names files that don't exist yet, and a frozen record will name files later renamed. Size budgets
  and ADR references still apply there.
- The code layout doesn't change. Numbered stage folders suit a pipeline that runs repeatedly on new
  input; `apps/`, `packages/` and `supabase/` are the product, not a pipeline.
- Project status leaves the root `CLAUDE.md`, where it was loaded into every session and duplicated
  `docs/roadmap.md`. The roadmap is its one home.
- Cost: every planned feature adds three short files to its diff.
- **Not enforced by a tool.** Whether a plan was approved, and whether a result is honest about what
  went untested, still depends on the people and agents following it.
