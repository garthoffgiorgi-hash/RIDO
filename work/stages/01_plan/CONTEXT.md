# 01_plan - agree what to build

One job: turn a goal into a plan the founder can approve or change.

## Inputs
- Working (this run): the founder's request, in their own words
- Reference (every run): `../../../docs/roadmap.md`, only the rows for this area
- Reference (every run): `../../../docs/README.md`, to find the docs that govern this; then only those
- Reference (every run): `../../_templates/feature/`
- Reference (if there is UI or copy): `../../../brand/design-system.md`, `../../../brand/brand-guide.md`
- Reference (for code): the nested `CLAUDE.md` of each folder the change touches

Do NOT load: other features' folders, every ADR, `brand/exports/`, or app code beyond what the plan
has to name.

## Process
1. Copy `work/_templates/feature/` to `work/features/<YYYY-MM-short-name>/`.
2. Write `brief.md`. Keep the founder's own words for the goal.
3. Research what the plan depends on. Verify vendor behaviour, prices and rules at the source, and
   say which claims could not be verified.
4. Ask only questions whose answer would change the plan. Record the answers in the brief.
5. Write `plan.md`: PRs in merge order, files to read, rules touched, model and effort, and what the
   founder has to do by hand.
6. Regenerate the index: `python3 -I work/_tools/index.py work/features`.
7. Summarise the plan in chat, name the file, and stop. Write no feature code.

## Outputs
- `CONTEXT.md` (status `draft`), `brief.md`, `plan.md` -> `work/features/<feature>/`

## Check
The founder reads `plan.md`, edits it if needed, and says yes. Only then does the status become
`approved`, with the date.
