import type { NavigationDestination } from "@/lib/navigation/deep-link.ts";

/**
 * The one decision "where is the driver headed right now" reduces to, shared by two callers that
 * must never disagree: `CurrentRidePanel`'s Navigate button (PR 2) and the map preview's route
 * action (PR 3). Before this existed, it was written once, inline, inside the component — fine
 * when there was one caller, wrong the moment there were two.
 *
 * Returns `NavigationDestination` (`@/lib/navigation/deep-link.ts`) rather than a new shape of its
 * own: "where to route to" and "where to point a Maps link" are the same fact.
 */
export interface RideEndpoints {
  readonly status: "accepted" | "in_progress";
  readonly pickupCoordinates: NavigationDestination["coordinates"];
  readonly pickupAddress: NavigationDestination["address"];
  readonly dropoffCoordinates: NavigationDestination["coordinates"];
  readonly dropoffAddress: NavigationDestination["address"];
}

/**
 * The pickup while accepted, the dropoff once in progress — the one place a driver is actually
 * headed at each stage of a ride.
 */
export function driverDestination(ride: RideEndpoints): NavigationDestination {
  return ride.status === "accepted"
    ? { coordinates: ride.pickupCoordinates, address: ride.pickupAddress }
    : { coordinates: ride.dropoffCoordinates, address: ride.dropoffAddress };
}

/**
 * Whether there's a map to show for where this driver is headed. Drawing the map and asking for the
 * driver's location both read this one answer: when they were decided separately, every driver on a
 * ride with no stored coordinate (ADR-0029's default) was asked for a location nothing used.
 *
 * `null` is a ride that was cancelled out from under the driver.
 */
export function hasMapToShow(ride: RideEndpoints | null): boolean {
  return ride !== null && driverDestination(ride).coordinates !== null;
}
