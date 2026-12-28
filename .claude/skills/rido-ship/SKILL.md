---
name: rido-ship
description: Commit, push and open the pull request for a checked RIDO change. Use only when the founder asks to ship it or to open the PR.
---

# Ship

**Reads** `work/<feature>/03-result.md` and the diff. If there's no result yet, run `rido-check`.

**Does**

1. Look through the diff for keys, customer details or private documents. Treat the repo as public.
2. Update `docs/roadmap.md` if what's built has changed, with the date it was verified.
3. Commit with a conventional message, on the branch this session was given. Ask before using any
   other branch.
4. Push. Open the PR only if the founder asked for one. The description covers what changed, how it
   was checked, a **Not checked** section copied from the result, and what the founder has to do.
5. Watch CI until it finishes, and fix what fails.
6. Tell the founder what to test by hand, and suggest a new session for the next feature.

**Leaves** a pull request. The founder merges it.
