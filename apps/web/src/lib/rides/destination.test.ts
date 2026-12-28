import { strict as assert } from "node:assert";
import { describe, it } from "node:test";

import { driverDestination, hasMapToShow } from "./destination.ts";

const pickup = { lng: -117.2378, lat: 32.8811 };
const dropoff = { lng: -117.161, lat: 32.7157 };

describe("driverDestination", () => {
  it("points at the pickup while accepted", () => {
    const destination = driverDestination({
      status: "accepted",
      pickupCoordinates: pickup,
      pickupAddress: "9500 Gilman Dr",
      dropoffCoordinates: dropoff,
      dropoffAddress: "Downtown San Diego",
    });
    assert.deepEqual(destination, { coordinates: pickup, address: "9500 Gilman Dr" });
  });

  it("points at the dropoff once in progress", () => {
    const destination = driverDestination({
      status: "in_progress",
      pickupCoordinates: pickup,
      pickupAddress: "9500 Gilman Dr",
      dropoffCoordinates: dropoff,
      dropoffAddress: "Downtown San Diego",
    });
    assert.deepEqual(destination, { coordinates: dropoff, address: "Downtown San Diego" });
  });

  it("passes through nulls rather than fabricating a value", () => {
    const destination = driverDestination({
      status: "accepted",
      pickupCoordinates: null,
      pickupAddress: null,
      dropoffCoordinates: dropoff,
      dropoffAddress: "Downtown San Diego",
    });
    assert.deepEqual(destination, { coordinates: null, address: null });
  });
});

describe("hasMapToShow", () => {
  const addresses = { pickupAddress: "9500 Gilman Dr", dropoffAddress: "Downtown San Diego" };
  const neither = { ...addresses, pickupCoordinates: null, dropoffCoordinates: null };
  const pickupOnly = { ...addresses, pickupCoordinates: pickup, dropoffCoordinates: null };
  const dropoffOnly = { ...addresses, pickupCoordinates: null, dropoffCoordinates: dropoff };

  it("is false at every stage when no coordinate was stored, even with addresses", () => {
    assert.equal(hasMapToShow({ ...neither, status: "accepted" }), false);
    assert.equal(hasMapToShow({ ...neither, status: "in_progress" }), false);
  });

  it("follows the pickup while accepted, ignoring the dropoff", () => {
    assert.equal(hasMapToShow({ ...pickupOnly, status: "accepted" }), true);
    assert.equal(hasMapToShow({ ...dropoffOnly, status: "accepted" }), false);
  });

  it("follows the dropoff once in progress, ignoring the pickup", () => {
    assert.equal(hasMapToShow({ ...dropoffOnly, status: "in_progress" }), true);
    assert.equal(hasMapToShow({ ...pickupOnly, status: "in_progress" }), false);
  });

  it("is false once the ride is gone", () => {
    assert.equal(hasMapToShow(null), false);
  });
});
