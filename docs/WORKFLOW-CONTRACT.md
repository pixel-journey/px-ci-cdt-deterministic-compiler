# Workflow Contract

**Repo:** `px-ci-cdt-deterministic-compiler`  
**Trust:** digest-pinned compile  
**Recorded hashes:** [VERIFICATION-LOG.md](../VERIFICATION-LOG.md)

---

## Pin (both compile workflows)

| Item | Value |
|------|--------|
| Image | `waxteam/cdt:v5.0.3wax02-v4.1.0@sha256:2408eacffecc3774a2157da22b9a0388d6b86e6d70d3e212c0aa78a86877346a` |
| Runner | `ubuntu-latest` + `docker run` |
| Compiler | `cdt-cpp` 4.1.0 |
| Flags | `-O3 -Werror -abigen` plus `-contract` |
| Runtime libs installed in the container | `libz3-4`, `libxml2` |
| Check | compile twice; fail if wasm or abi bytes differ |

Checkout stays on the runner. The image has no git or Node.

---

## CI compile job: `px-contract-build.yml`

### Trigger

- `push` to `main` / `develop`
- `pull_request` targeting `main`

### Compile

- Source: `contracts/ping/ping.cpp`
- Contract: `ping`
- Outputs: `build/ping.wasm`, `build/ping.abi`, `build/manifest.sha256`, `build/SHA256SUMS.txt`
- Artifact: `compiled-contract-artifacts`

The job fails if the digest pull does not match, if either compile produces empty outputs, or if the two passes disagree.

---

## Owned reusable workflow: `cdt-deterministic.yml`

### Trigger

- `workflow_call` only
- `compile-ping.yml` calls it on push, pull_request, and `workflow_dispatch`

### Inputs

| Input | Required | Meaning |
|-------|----------|---------|
| `source` | yes | Path to `.cpp` **inside the caller repo** |
| `contract` | yes | Value for `cdt-cpp -contract` and output file stem |

### Outputs

| Item | Value |
|------|--------|
| Outputs | `build/<contract>.wasm`, `build/<contract>.abi`, `build/manifest.sha256` |
| Artifact | `wasm-abi-<contract>` |

### Caller example

```yaml
jobs:
  compile:
    uses: pixel-journey/px-ci-cdt-deterministic-compiler/.github/workflows/cdt-deterministic.yml@main
    with:
      source: contracts/pxexample/pxexample.cpp
      contract: pxexample
```

The caller must contain the `source` path.

---

## Why determinism matters

A digest pin names one image. A tag can move. A known-good SHA-256 of wasm + abi lets a later review confirm that a deployed binary matches reviewed source **compiled with that digest**. The hash is real only after a recorded run.

---

*Pixel Journey — Pin the digest; run the job twice; then claim the hash.*
