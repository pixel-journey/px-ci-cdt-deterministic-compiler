import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import {
  CDT_DIGEST,
  CDT_IMAGE,
  CDT_TAG,
  OWNED_FLAGS,
  UNPUBLISHED_IMAGE,
  documentsOwnedPin,
  documentsUnpublishedPin,
  documentsWerror,
} from "./pins.ts";

test("pin is the documented WAX CDT tag locked by digest", () => {
  assert.equal(CDT_TAG, "waxteam/cdt:v5.0.3wax02-v4.1.0");
  assert.equal(
    CDT_DIGEST,
    "sha256:2408eacffecc3774a2157da22b9a0388d6b86e6d70d3e212c0aa78a86877346a"
  );
  assert.equal(CDT_IMAGE, `${CDT_TAG}@${CDT_DIGEST}`);
});

test("owned flags include -Werror", () => {
  assert.ok(OWNED_FLAGS.includes("-Werror"));
  assert.ok(OWNED_FLAGS.includes("-O3"));
  assert.ok(OWNED_FLAGS.includes("-abigen"));
});

test("helpers detect the digest pin in sample workflow text", () => {
  const sample = `
    ${CDT_IMAGE}
    cdt-cpp -O3 -Werror -abigen
  `;
  assert.equal(documentsOwnedPin(sample), true);
  assert.equal(documentsWerror(sample), true);
  assert.equal(documentsUnpublishedPin(sample), false);
});

function workflowPath(name: string): string | undefined {
  const candidates = [
    join(process.cwd(), ".github/workflows", name),
    join(process.cwd(), "../.github/workflows", name),
  ];
  return candidates.find((p) => existsSync(p));
}

test("owned workflow documents the digest pin and not the unpublished ghcr tag", () => {
  const path = workflowPath("cdt-deterministic.yml");
  assert.ok(path, "cdt-deterministic.yml must exist");
  const text = readFileSync(path, "utf8");
  assert.equal(documentsOwnedPin(text), true);
  assert.equal(documentsWerror(text), true);
  assert.equal(documentsUnpublishedPin(text), false);
  assert.equal(text.includes(UNPUBLISHED_IMAGE), false);
});

test("compile job documents the same digest pin", () => {
  const path = workflowPath("px-contract-build.yml");
  assert.ok(path, "px-contract-build.yml must exist");
  const text = readFileSync(path, "utf8");
  assert.equal(documentsOwnedPin(text), true);
  assert.equal(documentsWerror(text), true);
  assert.equal(documentsUnpublishedPin(text), false);
});
