---
name: rido-build
description: Build a RIDO feature from its approved plan in work/. Use once the founder has approved a plan, or asks to start or continue building a planned feature.
---

# Build

**Reads**

| File | Which part |
|---|---|
| `work/<feature>/02-plan.md` | All of it, **from disk**: the founder may have edited it |
| Files in the plan's "Read before building" table | The sections named there |
| The nested `CLAUDE.md` of each folder being changed | All of it |

**Does**

1. Check the plan's status. If the founder has said yes, set it to `Approved` with the date. If they
   haven't, stop and ask.
2. Take one PR from the plan. One concern each.
3. If a rule changes, write the ADR and its index row first, then the doc, then the code.
4. Put the decision in a pure function with its test beside it, then wire it to the thin layer that
   talks to the vendor, the database or the screen.
5. Record anything that differs from the plan under "Changes from the plan". If it changes what was
   approved, ask first.

**Leaves** working code, its tests, and updated docs. Go to `rido-check` next.
