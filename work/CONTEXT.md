# work - how a RIDO feature gets built

The flow in one line: plan it, build it, check it, ship it.

| Stage | Job | Shortcut |
|---|---|---|
| `stages/01_plan/` | Agree what to build before any code | `/rido-plan` |
| `stages/02_build/` | Build one PR from the approved plan | `/rido-build` |
| `stages/03_check/` | Run every check, name what wasn't tested | `/rido-check` |
| `stages/04_ship/` | Commit, push, open the PR | `/rido-ship` |

Each stage's own `CONTEXT.md` holds its inputs, outputs and check. Plain words work as well as the
shortcuts: "plan the tipping feature", "ship it".

**The unit is a feature.** Each one is a folder in `features/`, named `YYYY-MM-short-name` and copied
from `_templates/feature/`. All four stages write into that folder, so several features can be open
at once and each keeps its own history.

**Status** is the `status:` line in the feature's `CONTEXT.md`: draft, approved, built, checked,
shipped. `features/_index.md` lists them all. It is generated, never edited by hand:
`python3 -I work/_tools/index.py work/features`.

## For the founder

You decide at two points: **after the plan** and **before the merge**. The plan is the cheapest place
to change your mind. Edit `plan.md` directly, or say what to change in chat. Nothing gets built until
you say yes.

## Rules here

- **One session per feature.** If you do switch, the folder carries the work: it's pushed as soon as
  it's planned, and stage 02 finds it before it reaches `main`.
- **Nothing private.** Treat this repo as public: no legal, insurance, investor or customer material.
- **These files are records, not rules.** A lasting decision goes in `docs/decisions/`.
- **Small fixes skip this.** No plan needed means no folder needed.

## Where this differs from standard ICM

The layout and scripts come from the official `icm-architect` skill in `.claude/skills/`. Three
defaults are broken on purpose (ADR-0030):

- **Rules stay in the root `CLAUDE.md`**, so money and compliance rules load every session.
- **No `_shared/` folder.** The reference material already has homes in `docs/` and `brand/`.
- **Stage 02 writes no `check.md`.** Stage 03 reruns its check in full and records the verdict.
