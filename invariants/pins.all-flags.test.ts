import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  documentsAllOwnedFlags,
  documentedOwnedFlagCount,
  ownedFlagCount,
  OWNED_FLAGS,
} from "./pins.ts";

describe("documentsAllOwnedFlags", () => {
  it("needs every owned flag substring", () => {
    assert.equal(ownedFlagCount(), 3);
    const text = OWNED_FLAGS.join(" ");
    assert.equal(documentedOwnedFlagCount(text), 3);
    assert.equal(documentsAllOwnedFlags(text), true);
    assert.equal(documentsAllOwnedFlags("-O3"), false);
  });
});
