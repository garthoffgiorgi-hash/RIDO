pass

Run 2026-12-28, before the PR was updated.

- `npm test`: 279 web, 118 pricing, 24 pilot model, 0 failed
- `npm run test:functions`: 19, 0 failed
- `npm run lint`: pass
- `npm run check:context`: pass
- `npm run check:work`: pass, 0 broken links or inputs
- `npm run check:tiers`: pass
- `npm run check:calibration`: pass
- `npx tsc --noEmit`: pass
- `npm run build`: pass
- Deno and pgTAP: not run here, their tools are missing. CI runs both.
