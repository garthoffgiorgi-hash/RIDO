# work — one folder per feature

Each feature gets a folder here with three short files, so the plan survives the chat it was made
in and any new session can pick the work up. The reasoning is ADR-0030.

| File | Answers | Written by | You (the founder) |
|---|---|---|---|
| `01-brief.md` | What do we want, and what does done look like? | `/rido-plan` | Correct it |
| `02-plan.md` | How will we build it, in how many PRs? | `/rido-plan` | **Edit it, then approve it** |
| `03-result.md` | What shipped, and what was never tested? | `/rido-check`, `/rido-ship` | Read it, then do the phone test |

## The loop

1. **`/rido-plan`** — writes the brief and the plan, then stops.
2. **You edit or approve.** Change the file directly, or say what to change in chat. This is the
   cheapest moment to change your mind.
3. **`/rido-build`** — builds what the plan on disk says, one PR at a time.
4. **`/rido-check`** — runs every check and records what could not be tested.
5. **`/rido-ship`** — commits, pushes, and opens the PR. You merge.

Plain words work too: "plan the tipping feature", "check it", "ship it".

## Rules

- **Name folders `YYYY-MM-short-name`**, copied from `work/_template/`.
- **Start a new session for each feature.** Point it at the folder and it has what it needs.
- **Nothing private in here.** Treat this repo as public: no legal, insurance or investor documents,
  no customer details, no keys.
- **These files are records, not rules.** A lasting decision goes in `docs/decisions/`.
- **Skip the folder for small fixes.** If it doesn't need a plan, it doesn't need this.
