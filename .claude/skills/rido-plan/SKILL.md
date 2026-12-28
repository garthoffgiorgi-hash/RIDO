---
name: rido-plan
description: Plan a RIDO feature before any code is written. Use when starting a new feature, or any change that needs more than a small edit. Writes a brief and a plan into work/, then stops for the founder's approval.
---

# Plan

**Reads**

| File | Which part |
|---|---|
| `docs/roadmap.md` | The rows for this area, not the whole file |
| `docs/README.md` | The fact map, to find the governing docs; then read only those |
| The nested `CLAUDE.md` of each folder the change touches | All of it |
| `brand/design-system.md`, `brand/brand-guide.md` | Only if there is UI or copy |

**Does**

1. Copy `work/_template/` to `work/<YYYY-MM-slug>/`.
2. Write the brief. Keep the founder's own words for the goal.
3. Research what the plan depends on. Verify vendor behaviour, prices and rules at the source, and
   say which claims could not be verified.
4. Ask only questions whose answer would change the plan. Record the answers in the brief.
5. Write the plan: PRs in merge order, the files to read, the rules touched, the model and effort to
   use, and everything the founder has to do by hand.
6. Give a short summary in chat, name the plan file, and **stop**.

**Leaves** `01-brief.md` and `02-plan.md`, with the plan's status at `Draft`.

**Don't** write feature code here. Don't put anything private in `work/`; treat the repo as public.
