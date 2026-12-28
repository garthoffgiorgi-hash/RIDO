# Brief — Ask for location only when there's a map

**Started:** 2026-12-28

## What we want

> "Drivers get asked for their location even when there's no map to show. Fix that."

A driver on a ride with no map gets a permission prompt that buys them nothing. A driver who says no
to it may also have turned location off for later rides that do have a map.

## Why it happens

`CurrentRidePanel` asks for location as soon as it opens, whatever the ride holds. It draws the map
only when the place the driver is headed has a stored coordinate. The two checks were never
connected. With `STORE_RIDE_COORDINATES` off, which is the default, no new ride has a coordinate, so
every driver is asked and none gets a map.

## Done looks like

- A ride with no stored coordinates: no location prompt, no map, and Navigate still works.
- A ride with coordinates: one prompt when the ride opens, then the map, route line and ETA, as today.
- Only the dropoff has a coordinate: no prompt on the way to the pickup, one when the trip starts.
- Only the pickup has a coordinate: one prompt, and no second one when the trip starts.

## Not in this

- Turning `STORE_RIDE_COORDINATES` on. That starts Mapbox billing and is a separate decision (ADR-0029).
- A "show me on the map" button before the browser's own prompt.
- Continuous tracking, or any change to the map itself.
- A map that should appear but fails to load. The driver is still asked in that case.

## Questions answered

None asked. The request and the code settle it.
