# Verification Log

**Trust:** digest-pinned compile  
**Updated:** 2026-12-30

| Claim | Status | Evidence |
| --- | --- | --- |
| Compile workflows pin `waxteam/cdt:v5.0.3wax02-v4.1.0` by digest | **documented** | `.github/workflows/px-contract-build.yml`, `.github/workflows/cdt-deterministic.yml` |
| Digest `sha256:2408eacffecc3774a2157da22b9a0388d6b86e6d70d3e212c0aa78a86877346a` matches the Docker Hub tag | **verified** | Hub tag API, registry `Docker-Content-Digest`, `docker pull` of tag@digest |
| `ghcr.io/antelopeio/cdt:4.1.0` failed `main` CI | **verified** | [run 48336978274](https://github.com/pixel-journey/px-ci-cdt-deterministic-compiler/actions/runs/48336978274): `not found` |
| Flags `-O3 -Werror -abigen` written | **documented** | same workflow files; pin tests |
| PR CI pulled the digest pin | **verified** | [compile-and-verify 52772477433](https://github.com/pixel-journey/px-ci-cdt-deterministic-compiler/actions/runs/52772477433) and [compile-ping 52772477706](https://github.com/pixel-journey/px-ci-cdt-deterministic-compiler/actions/runs/52772477706): `Digest: sha256:2408eacffecc3774a2157da22b9a0388d6b86e6d70d3e212c0aa78a86877346a` |
| `ping.wasm` / `ping.abi` produced by this repo | **verified** | same runs; artifacts [compiled-contract-artifacts](https://github.com/pixel-journey/px-ci-cdt-deterministic-compiler/actions/runs/52772477433/artifacts/18250246891) and [wasm-abi-ping](https://github.com/pixel-journey/px-ci-cdt-deterministic-compiler/actions/runs/52772477706/artifacts/18250032496) |
| Double compile hashes matched | **verified** | compile-and-verify printed identical pass-a and pass-b hashes; both jobs `cmp` succeeded |
| Deployed contract matches manifest | **not claimed** | this repo does not deploy |

## Recorded `ping` hashes

Source: `contracts/ping/ping.cpp`  
Pin: `waxteam/cdt:v5.0.3wax02-v4.1.0@sha256:2408eacffecc3774a2157da22b9a0388d6b86e6d70d3e212c0aa78a86877346a`  
Flags: `-O3 -Werror -abigen -contract ping`

| File | SHA-256 | Workflow | Run |
| --- | --- | --- | --- |
| `ping.wasm` | `10689b6379c1fe695bc01a5c184ff096c761f180573dd59192036a215112933b` | `px-contract-build.yml` | [52772477433](https://github.com/pixel-journey/px-ci-cdt-deterministic-compiler/actions/runs/52772477433) |
| `ping.abi` | `536231191b794a788e7a8449e8cc3097b7c20df0fe12a22fd262c3e9cacb798b` | `px-contract-build.yml` | [52772477433](https://github.com/pixel-journey/px-ci-cdt-deterministic-compiler/actions/runs/52772477433) |
| `ping.wasm` | `10689b6379c1fe695bc01a5c184ff096c761f180573dd59192036a215112933b` | `cdt-deterministic.yml` via `compile-ping.yml` | [52772477706](https://github.com/pixel-journey/px-ci-cdt-deterministic-compiler/actions/runs/52772477706) |
| `ping.abi` | `536231191b794a788e7a8449e8cc3097b7c20df0fe12a22fd262c3e9cacb798b` | `cdt-deterministic.yml` via `compile-ping.yml` | [52772477706](https://github.com/pixel-journey/px-ci-cdt-deterministic-compiler/actions/runs/52772477706) |

Those two runs compiled `ping` twice each. The wasm and abi hashes matched within each run, and the two workflows produced the same hashes.

## Org production wasm (different repo)

Verified production builds live under [wax-contract-compiler](https://github.com/pixel-journey/wax-contract-compiler). Those hashes are **not** outputs of this repository.

## Policy

A compile claim on **this** repo stays VERIFIED only while:

1. A recorded GitHub Actions run of **this** repository (link or run id)
2. Artifact or committed `manifest.sha256` / `SHA256SUMS.txt` from that run
3. Explicit note of which workflow file and which image digest produced it
4. For a reproducibility claim: the same run compiled twice and the hashes matched
