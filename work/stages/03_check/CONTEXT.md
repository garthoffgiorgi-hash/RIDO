# 03_check - verify it and say what wasn't tested

One job: find out whether the change works, and write down what nobody has seen working.

## Inputs
- Working (this run): the diff
- Working (this run): `work/features/<feature>/brief.md`, for what done looks like
- Reference (every run): `../../_templates/feature/result.md`

Do NOT load: research notes, other features' folders, or docs unrelated to the diff.

## Process
1. Run every check. They are independent, so run them at the same time where the tools allow:

   ```bash
   npm test
   npm run test:functions
   npm run lint
   npm run check:context
   npm run check:work
   npm run check:tiers
   npm run check:calibration
   (cd apps/web && npx tsc --noEmit)
   npm run build
   ```

   CI also runs the Deno and pgTAP suites. If their tools are missing here, say so.
2. Prove each new test can fail: break the logic it covers, watch it fail, restore it.
3. For anything touching money, login or compliance, run `/code-review` on the diff.
4. Compare the result with every "Done looks like" line. Run the app and look, if it can be run.
5. Write `result.md`. Under "Not checked", list everything nobody has seen working.

## Outputs
- `result.md`, `check.md` -> `work/features/<feature>/`

## Check
Every command above exits 0. Write `check.md` with the first line `pass` or `fail: <why>`, then one
line per command with its real result. On a pass, set the status to `checked` and regenerate the
index. A fail stops here.
