# Plan — Ask for location only when there's a map

## In short

One rule decides both things. A small tested function, `hasMapToShow(ride)`, answers "is there a map
for where this driver is headed?" The panel uses it to draw the map **and** to ask for location, so
the two can't drift apart again. The trade-off: on a ride where only the dropoff has a coordinate,
the prompt appears when the trip starts instead of when the ride is accepted.

## PRs

| # | What it does | Files | Tests |
|---|---|---|---|
| 1 | `fix(web)`: ask for location only when a map will be shown | `apps/web/src/lib/rides/destination.ts` (new function), `apps/web/src/app/(driver)/drive/CurrentRidePanel.tsx` (use it), `docs/roadmap.md` and `docs/architecture/maps.md` (say so) | `apps/web/src/lib/rides/destination.test.ts` |

How it works:

- `hasMapToShow(ride)` takes the ride or `null` and is true when `driverDestination(ride)` has
  coordinates. A cancelled ride (`null`) is false.
- The location effect returns early when it is false, and depends on that true/false value alone. A
  live update to the ride can't trigger a second prompt, because the value doesn't change.
- The map block renders on the same value.
- Tests: accepted with and without a pickup coordinate, in progress with and without a dropoff
  coordinate, each with the opposite end set the other way, plus `null`.
- Docs: remove the ⬜ note from the roadmap's "Driver navigation" row, and add one sentence to
  "Map rendering" in `maps.md`. Correct the panel and `geolocation.ts` comments that say the request
  runs whenever the panel opens.

The unit test covers the rule, not the wiring to the browser prompt. Component tests are deferred
(ADR-0007), so the wiring needs the hand check below.

## Read before building

| File | Section | Why |
|---|---|---|
| `apps/web/src/app/(driver)/drive/CurrentRidePanel.tsx` | The location and route effects, and the map block | Where the bug is |
| `apps/web/src/lib/rides/destination.ts` and its test | All | Where the new function goes |
| `apps/web/src/lib/geolocation.ts` | The top comment | It describes when the request runs |
| `docs/architecture/maps.md` | "Map rendering" | Needs the one-sentence update |
| `docs/roadmap.md` | "Driver navigation" row | Lists this bug as open |

## Rules this touches

No money, compliance or login rule, and no ADR changes. Invariant 8 applies: the fix ships with its
test. ADR-0029's flag keeps its meaning and stays as it is.

## Model and effort

The session's default model at low effort. It is one small function and two places that use it.

## What the founder has to do

- [x] Approve this plan. Approved 2026-12-28, with the hand test moved to localhost.
- [ ] After the build, test on localhost in a computer browser. Put `RIDES_LIVE=true` in
      `apps/web/.env.local` only, never in Vercel, and run `npm run dev`.
  - [ ] Leave `STORE_RIDE_COORDINATES` unset. Reset the site's location permission to "Ask", book a
        ride as a rider, accept it as a driver, and open `/drive`. Expect no prompt and no map.
  - [ ] Optional, because it bills Mapbox for two lookups per booking: set
        `STORE_RIDE_COORDINATES=true`, restart, finish the first ride and book a new one. Expect one
        prompt, then the map, and no second prompt when the trip starts.

## Changes from the plan

None in the code. The founder moved the hand test from a phone to localhost when approving.
