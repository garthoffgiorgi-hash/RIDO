# 04_ship - open the pull request

One job: put checked work in front of the founder to merge.

## Inputs
- Working (this run): `work/features/<feature>/result.md`
- Working (this run): `work/features/<feature>/check.md`, which must start with `pass`
- Working (this run): the diff
- Reference (every run): `../../../docs/roadmap.md`, only the rows this change makes wrong

Do NOT load: the brief, the research, or other features' folders.

## Process
1. If `check.md` is missing or starts with `fail`, stop and go back to 03.
2. Look through the diff for keys, customer details or private documents. Treat the repo as public.
3. Update the roadmap if what's built has changed, with the date it was verified.
4. Commit with a conventional message, on the branch this session was given. Ask before using any
   other branch.
5. Push. Open the PR only if the founder asked for one. Its description covers what changed, how it
   was checked, a "Not checked" section copied from `result.md`, and what the founder has to do.
6. Set the status to `shipped`, add the PR number to `result.md`, regenerate the index, and push.
7. Watch CI until it finishes, and fix what fails.
8. Tell the founder what to test by hand, and suggest a new session for the next feature.

## Outputs
- A pull request
- PR number -> `work/features/<feature>/result.md`

## Check
The founder reviews the PR and merges it, once CI is green.
