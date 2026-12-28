# 02_build - build one approved PR

One job: turn one row of the plan's PR table into working code with tests.

## Inputs
- Working (this run): `work/features/<feature>/plan.md`, read from disk because the founder may have edited it
- Working (this run): `work/features/<feature>/CONTEXT.md`, for the status
- Reference (this feature): the files in the plan's "Read before building" table, at the sections named
- Reference (for code): the nested `CLAUDE.md` of each folder being changed

Do NOT load: other features' folders, the whole roadmap, or docs the plan didn't name.

## Process
1. If the status isn't `approved`, stop and ask. If the founder has just said yes, record it with the
   date.
2. Take one PR from the plan. One concern each.
3. If a rule changes, write the ADR and its index row first, then the doc, then the code.
4. Put the decision in a pure function with its test beside it. Then wire it to the thin layer that
   talks to the vendor, the database or the screen.
5. List anything that differs from the plan under "Changes from the plan". If it changes what was
   approved, ask first.
6. Set the status to `built` and regenerate the index.

## Outputs
- Code, tests and updated docs -> their own folders
- Differences from the plan -> `work/features/<feature>/plan.md`

## Check
`npm test` passes. A failure stops here; don't move to 03 with a red test.
