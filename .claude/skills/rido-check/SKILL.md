---
name: rido-check
description: Verify a RIDO change before it ships. Use after building, or when asked to check, test or verify work in this repo. Runs every check and records what could not be tested.
---

# Check

**Reads** the diff, and `work/<feature>/01-brief.md` for what done looks like.

**Does**

1. Run the checks. All must pass:

   ```bash
   npm test
   npm run test:functions
   npm run lint
   npm run check:context
   npm run check:tiers
   npm run check:calibration
   (cd apps/web && npx tsc --noEmit)
   npm run build
   ```

   CI also runs the Deno and pgTAP suites. If a tool for those is missing here, say so.
2. Prove each new test can fail: break the logic it covers, watch it fail, restore it.
3. For anything touching money, login or compliance, run `/code-review` on the diff.
4. Compare the result with every "Done looks like" line. Run the app and look, if it can be run.
5. Write `03-result.md`. Under **Not checked**, list everything nobody has seen working.

**Leaves** `03-result.md`, with real results. A failed or skipped check is written down as that.
