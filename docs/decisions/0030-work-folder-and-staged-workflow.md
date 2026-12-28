# ADR-0030 — Features run through four stages on the official ICM layout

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

*Interpretable Context Methodology* (Van Clief & McDermott, arXiv 2603.16021) addresses exactly this:
one agent, reading the right files at each stage, with every stage's output a plain file a person can
edit before the next stage reads it. A first version here was inferred from the paper. The founder
asked for the published method instead, `github.com/RinDig/icm-architect`, by the paper's lead
author. The paper reports practitioner experience, mostly from content production, and says it ran no
controlled comparison, so this is adopted as good practice rather than proven gain.

## Decision

**The official `icm-architect` skill is installed unmodified** in `.claude/skills/`, pinned at commit
8bc2f56. It is vendor content: never edited here, only replaced whole.

**The unit of work is a feature**, so two of its forms nest: a *Record library*
(`work/features/<YYYY-MM-name>/`, each stamped from `work/_templates/feature/`) whose records each run
a four-stage *Pipeline* (`work/stages/01_plan` to `04_ship`). Each stage's `CONTEXT.md` states what it
reads, what not to load, what it writes, and one check.

**The plan is a real gate.** Nothing is built until the founder's yes sets the feature's status to
`approved`. The build stage re-reads the plan from disk, because the founder may have edited it.

**`AGENTS.md` is the entry file.** It routes and holds no rules, under 60 lines. The `/rido-*` skills
are shortcuts that point at the stages, so each step has one home.

**Three official defaults are broken on purpose:**

- *The root `CLAUDE.md` is more than a pointer.* It loads `AGENTS.md`, then holds the invariants. A
  money or compliance rule that loads only on demand can be missed. And 54 files cite those rules
  where they are, 14 of them applied migrations that must never be edited.
- *No `_shared/` folder.* `docs/` and `brand/` already are the stable reference, one home per fact.
- *Stage 02 writes no `check.md`.* Stage 03 reruns its check in full and records the verdict.

**A `work/` file is a record, never a source.** Anything that outlives the feature lands in an ADR or
its governing doc, per ADR-0004. After merge a feature's folder is frozen, not maintained.

**Nothing private goes in `work/`.** Assume the repo is public.

**Small fixes skip all of this.** If the change needs no plan, it needs no folder.

## Consequences

- The product code doesn't move. The method's stages suit a sequence that repeats on new input;
  `apps/`, `packages/` and `supabase/` are the product, not the sequence.
- `npm run check:work` runs the official link checker and fails if `work/features/_index.md` is stale.
  It runs in CI.
- `scripts/check-context.mjs` stops resolving paths inside `work/features/` only: a plan names files
  that don't exist yet, and a frozen record will name files later renamed. The stages, templates and
  `AGENTS.md` stay fully checked.
- Project status leaves the root `CLAUDE.md`, where it was loaded into every session and duplicated
  `docs/roadmap.md`. The roadmap is its one home.
- A web feature can still exceed the method's 8,000 tokens per step: `apps/web/CLAUDE.md` alone is
  about 5,000. Accepted for now.
- **Not enforced by a tool.** Whether a plan was really approved, and whether a result is honest about
  what went untested, still depends on the people and agents following it.
