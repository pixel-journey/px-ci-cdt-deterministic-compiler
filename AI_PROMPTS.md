# AI handoff — CDT deterministic compiler notes

## Non-negotiables

1. **Compile pin:** `waxteam/cdt:v5.0.3wax02-v4.1.0@sha256:2408eacffecc3774a2157da22b9a0388d6b86e6d70d3e212c0aa78a86877346a`
2. **Do not use** `ghcr.io/antelopeio/cdt:4.1.0`. That tag is unpublished.
3. YAML is **not** a wasm hash. Claim a hash only from a recorded Actions run of this repo.
4. Reproducibility requires a double compile in that run with matching hashes.
5. `tests/invariants.spec.ts` exports honesty notes. The asserting tests are `invariants/*.test.ts`.
6. "Wasm verified" needs a run id, a hash artifact, and a sentence that names **which file** and **which digest**.

## Prompt seeds

- "Which image does this repo compile with? Include the digest."
- "Why is checkout on the runner?"
- "What has to be true before quoting ping.wasm SHA-256?"

## Do not

- Claim a compile that this repo did not record.
- Quote a hash from `wax-contract-compiler` as a hash of `ping`.
