import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  OWNED_FLAGS,
  OWNED_IMAGE,
  SECONDARY_IMAGE,
  assertDistinctPins,
  documentedOwnedFlagCount,
  ownedFlagCount,
} from "./pins.ts";

describe("pin counts", () => {
  it("owns three flags and documents them in a sample yaml snippet", () => {
    assert.notEqual(OWNED_IMAGE, SECONDARY_IMAGE);
    assertDistinctPins(OWNED_IMAGE, SECONDARY_IMAGE);
    assert.equal(ownedFlagCount(), 3);
    assert.equal(OWNED_FLAGS.length, 3);
    const sample = `image: ${OWNED_IMAGE}\n  flags: -O3 -Werror -abigen`;
    assert.equal(documentedOwnedFlagCount(sample), 3);
  });
});
