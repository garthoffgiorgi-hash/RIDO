# Brief — Use the official ICM structure

**Started:** 2026-12-28

## What we want

> "Before we merge PR 67 I actually would rather have you install the ICM architecture directly from
> the official repo instead of inferring from the paper."

The structure in PR #67 was worked out from the paper. This replaces it with the one the paper's
author publishes, so RIDO matches a method that other people use and maintain.

## Done looks like

- The official `icm-architect` skill is in the repo, unmodified. **Done.**
- The feature workflow uses its layout, file names and templates.
- Its link checker and its "walk test" both pass.
- Every place RIDO differs from the official defaults is written down, with the reason.
- No money, compliance or security rule is lost, or loads less often than it does today.

## Not in this

- Moving any app, database, pricing or brand code. The official method doesn't ask for that.
- A map of the codebase, or a folder for making videos. Both are covered at the end of the plan.

## Questions answered

| Question | Answer |
|---|---|
| Is this the official source? | Yes. Same GitHub owner as the repo linked in the paper, and its licence names the paper's lead author. It is a newer, separate repo from the one in the paper |
| Is it safe to install? | All 25 files were read or scanned. Plain text and four small Python scripts that make no network calls. One, `viz.py`, writes a web page that loads two public libraries when opened; this plan doesn't use it |
| Does installing it restructure anything? | No. It is a set of instructions. It proposes a layout and requires approval before moving files |
