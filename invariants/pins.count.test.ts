import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  CDT_IMAGE,
  OWNED_FLAGS,
  documentedOwnedFlagCount,
  ownedFlagCount,
} from "./pins.ts";

describe("pin counts", () => {
  it("owns three flags and documents them in a sample yaml snippet", () => {
    assert.equal(ownedFlagCount(), 3);
    assert.equal(OWNED_FLAGS.length, 3);
    const sample = `image: ${CDT_IMAGE}\n  flags: -O3 -Werror -abigen`;
    assert.equal(documentedOwnedFlagCount(sample), 3);
  });
});
