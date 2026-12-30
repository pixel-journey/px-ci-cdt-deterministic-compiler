/**
 * Documented CDT pin for this compiler lab.
 * Matching these strings is not a successful compile. CI must pull the digest
 * and emit wasm/abi hashes before any compile claim is recorded.
 */

/** Digest-pinned WAX CDT image used by every compile workflow in this repo. */
export const CDT_IMAGE =
  "waxteam/cdt:v5.0.3wax02-v4.1.0@sha256:2408eacffecc3774a2157da22b9a0388d6b86e6d70d3e212c0aa78a86877346a";
export const CDT_TAG = "waxteam/cdt:v5.0.3wax02-v4.1.0";
export const CDT_DIGEST =
  "sha256:2408eacffecc3774a2157da22b9a0388d6b86e6d70d3e212c0aa78a86877346a";
export const OWNED_IMAGE = CDT_IMAGE;
export const OWNED_FLAGS = ["-O3", "-Werror", "-abigen"] as const;
export const OWNED_WORKFLOW = "cdt-deterministic.yml";
export const SECONDARY_WORKFLOW = "px-contract-build.yml";
export const UNPUBLISHED_IMAGE = "ghcr.io/antelopeio/cdt:4.1.0";

/** True when text documents the digest-pinned image. */
export function documentsOwnedPin(workflowText: string): boolean {
  return workflowText.includes(CDT_IMAGE) && workflowText.includes(CDT_DIGEST);
}

/** True when text documents -Werror. */
export function documentsWerror(workflowText: string): boolean {
  return workflowText.includes("-Werror");
}

/** True when text still names the unpublished ghcr tag. */
export function documentsUnpublishedPin(workflowText: string): boolean {
  return workflowText.includes(UNPUBLISHED_IMAGE);
}

/** How many owned compile flags are documented in this lab. */
export function ownedFlagCount(): number {
  return OWNED_FLAGS.length;
}

/** Count of OWNED_FLAGS that appear as substrings in the workflow text. */
export function documentedOwnedFlagCount(workflowText: string): number {
  return OWNED_FLAGS.filter((flag) => workflowText.includes(flag)).length;
}

/** True when every owned flag appears in the text. Not a verified wasm. */
export function documentsAllOwnedFlags(workflowText: string): boolean {
  return documentedOwnedFlagCount(workflowText) === ownedFlagCount();
}
