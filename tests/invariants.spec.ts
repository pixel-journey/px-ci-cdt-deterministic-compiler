/** Honesty notes that match the workflow files. Compile claims need a CI run. */
export const invariants = [
  {
    id: "digest-pinned-image",
    expect:
      "Compile workflows pin waxteam/cdt:v5.0.3wax02-v4.1.0@sha256:2408eacffecc3774a2157da22b9a0388d6b86e6d70d3e212c0aa78a86877346a.",
  },
  {
    id: "unpublished-ghcr-tag",
    expect:
      "ghcr.io/antelopeio/cdt:4.1.0 is unpublished and must not appear as a compile pin.",
  },
  {
    id: "warnings-are-failures",
    expect: "Compile jobs pass -Werror. A warning fails the job.",
  },
  {
    id: "double-compile",
    expect:
      "CI compiles ping twice and fails if wasm or abi hashes differ.",
  },
  {
    id: "manifest",
    expect:
      "A verified hash needs a recorded Actions run, the artifact, and the digest pin named in the same sentence.",
  },
];
