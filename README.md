# px-ci-cdt-deterministic-compiler

> **Trust:** digest-pinned compile  
> **Verification:** [VERIFICATION-LOG.md](VERIFICATION-LOG.md)  
> **Vault:** [px-contract-examples-vault](https://github.com/pixel-journey/px-contract-examples-vault)

GitHub Actions workflows that compile the `ping` contract with a **digest-pinned** WAX CDT image, compile twice, and fail if the wasm or abi hashes differ.

**Honesty rule:** A hash is claimed only after a recorded Actions run of this repository produces that hash. YAML text is not a wasm.

PR CI compiled `ping` twice with the digest pin and recorded matching hashes. See [VERIFICATION-LOG.md](VERIFICATION-LOG.md).

This is **not** the org’s production compile pipeline. Day-to-day builds stay on [wax-contract-compiler](https://github.com/pixel-journey/wax-contract-compiler).

| Repo | Job |
| --- | --- |
| **This repo** | Digest-pinned CDT compile of `contracts/ping/ping.cpp`, double-compile check, SHA-256 manifest |
| **wax-contract-compiler** | Day-to-day: drop C++ → CI → wasm, audit, checksums, releases |

---

## Deep educational documentation

| Guide | Purpose |
|-------|---------|
| [docs/WORKFLOW-CONTRACT.md](docs/WORKFLOW-CONTRACT.md) | Inputs, digest pin, caller contract |
| [EDUCATION.md](EDUCATION.md) | Why digest pins and double compiles matter |
| [VERIFICATION-LOG.md](VERIFICATION-LOG.md) | What is documented vs claimed from CI |
| [spec.yaml](spec.yaml) | Machine-readable trust + pin |

---

## Pin

| Item | Value |
|------|--------|
| Image | `waxteam/cdt:v5.0.3wax02-v4.1.0@sha256:2408eacffecc3774a2157da22b9a0388d6b86e6d70d3e212c0aa78a86877346a` |
| Compiler | `cdt-cpp` 4.1.0 (via `docker run`) |
| Flags | `-O3 -Werror -abigen -contract ping` |
| Source | `contracts/ping/ping.cpp` |
| Outputs | `build/ping.wasm`, `build/ping.abi`, `build/manifest.sha256` |

`ghcr.io/antelopeio/cdt:4.1.0` is unpublished. Compile jobs do not use it.

The published image has no git or Node, so checkout runs on the GitHub-hosted runner. The image also omits `libz3-4` and `libxml2`; the compile step installs those runtime libraries before `cdt-cpp`.

### Workflows

| File | Trigger | What it does |
| --- | --- | --- |
| `.github/workflows/px-contract-build.yml` | push / pull_request | Pulls the digest pin, compiles `ping` twice, compares hashes, uploads artifacts |
| `.github/workflows/cdt-deterministic.yml` | `workflow_call` | Same pin and double-compile for a caller-supplied source |
| `.github/workflows/compile-ping.yml` | push / pull_request / dispatch | Calls the reusable workflow with `contracts/ping/ping.cpp` |

### Call from another repo

```yaml
jobs:
  compile:
    uses: pixel-journey/px-ci-cdt-deterministic-compiler/.github/workflows/cdt-deterministic.yml@main
    with:
      source: contracts/pxexample/pxexample.cpp
      contract: pxexample
```

- `source` — path **inside the caller**
- `contract` — `-contract` name and output file stem

---

## Related

- Production compiler: [wax-contract-compiler](https://github.com/pixel-journey/wax-contract-compiler)
- Template pin: [px-antelope-contract-template#1](https://github.com/pixel-journey/px-antelope-contract-template/pull/1)
- Index: `px-contract-examples-vault`

## License

MIT — Pixel Journey
