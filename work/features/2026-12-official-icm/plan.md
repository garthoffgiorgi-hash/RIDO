# Plan — Use the official ICM structure

## In short

RIDO's repeating unit of work is **a feature**, and each one goes through the same four steps. In the
official method that is a **Record library** (one folder per feature) where each record runs a
four-stage **Pipeline**. The product code stays where it is. Only the files PR #67 added get
reshaped, plus the top of the root `CLAUDE.md`. The main trade-off is one deliberate exception: our
money and compliance rules keep loading in every session, which the official defaults would not do.

## Target layout

```
AGENTS.md                   NEW. The entry file: what this is, where things live, where to go
CLAUDE.md                   First line loads AGENTS.md. The rules stay here
work/
├─ CONTEXT.md               the pipeline in one screen
├─ stages/
│  ├─ 01_plan/CONTEXT.md    each: inputs, process, outputs, one check
│  ├─ 02_build/CONTEXT.md
│  ├─ 03_check/CONTEXT.md
│  └─ 04_ship/CONTEXT.md
├─ _templates/feature/      CONTEXT.md (status line), brief.md, plan.md, result.md
├─ _tools/                  links.py, index.py: official scripts, unmodified
└─ features/
   ├─ _index.md             generated: one line per feature, with its status
   └─ 2026-12-official-icm/
```

## What moves

| Now | Becomes | Why |
|---|---|---|
| `CLAUDE.md`: "Ground truth", "Where things live", "How a feature gets built" | `AGENTS.md`, under 60 lines | The official entry file only routes |
| `CLAUDE.md`: invariants, guardrails, conventions | **Stay in `CLAUDE.md`** | 54 files cite these rules by name or number. 14 are database migrations, which must never be edited |
| `work/README.md` | `work/CONTEXT.md` | Official name for this file |
| `work/_template/` | `work/_templates/feature/` | Official name, plus a status line per feature |
| The steps inside the four `rido-*` skills | `work/stages/*/CONTEXT.md` | One home per step. `/rido-plan` and the others stay as shortcuts that point there |
| `work/2026-12-official-icm/` | `work/features/2026-12-official-icm/` | The first record |
| ADR-0030 | Rewritten in place | It was never merged, so nothing depends on it |

Nothing outside the repo can point at the `work/` files or ADR-0030, because they were never merged.

## What the official version adds that mine lacked

- A **"Do NOT load"** list in every step, which keeps sessions short.
- **One named check per step**, with a pass or fail written to disk when a person isn't the one checking.
- A **status line per feature** and a generated index, so "where are we?" is answered from files.
- A **link checker** and a **walk test**: can a session with no memory find its way?

## Where RIDO differs on purpose

| Official default | RIDO | Reason |
|---|---|---|
| `CLAUDE.md` is a one-line pointer | It also holds the rules | A money or compliance rule that loads only on demand can be missed |
| Entry files load no more than about 800 tokens | About 1,400 more, for those rules | Same |
| A step loads under about 8,000 tokens | A web feature can go over | `apps/web/CLAUDE.md` alone is about 5,000. PR 2 helps |

## PRs

| # | What it does | Files | Tests |
|---|---|---|---|
| 1 | Reshapes PR #67 before it merges | The table above, `docs/README.md`, `README.md`, `scripts/check-context.mjs`, CI | Link checker and index check run in CI; both proven to fail on a broken link and a stale index; walk test |
| 2 | Splits the build history out of the roadmap | `docs/roadmap.md`, one new doc | Drift check |

PR 2 is separate and optional. The roadmap alone is about 8,200 tokens, more than the official limit
for a whole step.

## Read before building

| File | Section | Why |
|---|---|---|
| `.claude/skills/icm-architect/SKILL.md` | Invariants, Restructure mode, walk test | The method |
| `.claude/skills/icm-architect/references/core.md` | Contract format, Naming | Exact file shapes |
| `.claude/skills/icm-architect/references/forms.md` | 1 Pipeline, 2 Record library | The two forms used |

## Rules this touches

Repo layout (ADR-0004, ADR-0005) and the feature workflow (ADR-0030). The drift checker's ban on
loading files from a `CLAUDE.md` gets one exception: the line that loads `AGENTS.md`. No money,
compliance or login rule changes.

## Model and effort

The current model at medium effort. It is documentation and one script, with no money code.

## What the founder has to do

- [x] Edit or approve this plan
- [ ] Merge PR #67, now that this is built

## Not now, and why

- **A map of the codebase.** The official method offers one (`map/`), but says to skip it when the
  existing docs already answer "what is this?" and "what else would change?". Ours mostly do.
- **A pipeline for the weekly videos.** A strong fit, but the method says not to build a pipeline
  before the process has repeated. Make two or three by hand first, then use this same skill in a
  separate private repo.

## Changes from the plan

- The status line moved from this file to `CONTEXT.md`, so a feature's status has one home.
- The two official checks run through one small wrapper, `scripts/check-work.mjs`, so they work the
  same here and in CI.
- A third difference from the official defaults: stage 02 writes no `check.md`, because stage 03
  reruns its check in full.
