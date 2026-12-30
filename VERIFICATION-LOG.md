# Verification Log

**Trust:** digest-pinned compile  
**Updated:** 2026-12-30

| Claim | Status | Evidence |
| --- | --- | --- |
| Compile workflows pin `waxteam/cdt:v5.0.3wax02-v4.1.0` by digest | **documented** | `.github/workflows/px-contract-build.yml`, `.github/workflows/cdt-deterministic.yml` |
| Digest `sha256:2408eacffecc3774a2157da22b9a0388d6b86e6d70d3e212c0aa78a86877346a` matches the Docker Hub tag | **verified** | Hub tag API, registry `Docker-Content-Digest`, `docker pull` of tag@digest |
| `ghcr.io/antelopeio/cdt:4.1.0` failed `main` CI | **verified** | [run 48336978274](https://github.com/pixel-journey/px-ci-cdt-deterministic-compiler/actions/runs/48336978274): `not found` |
| Flags `-O3 -Werror -abigen` written | **documented** | same workflow files; pin tests |
| Workflow executed successfully on this pin | **not claimed** | waiting on this PR's CI |
| Docker image pulled in this repo's CI | **not claimed** | waiting on this PR's CI |
| wasm / abi produced by this repo | **not claimed** | waiting on this PR's CI |
| Double compile hashes matched | **not claimed** | waiting on this PR's CI |
| Deployed contract matches manifest | **not claimed** | this repo does not deploy |

## Org production wasm (different repo)

Verified production builds live under [wax-contract-compiler](https://github.com/pixel-journey/wax-contract-compiler). Those hashes are **not** outputs of this repository.

## Policy

Flip a compile claim on **this** repo to VERIFIED only after:

1. A recorded GitHub Actions run of **this** repository (link or run id)
2. Artifact or committed `manifest.sha256` / `SHA256SUMS.txt` from that run
3. Explicit note of which workflow file and which image digest produced it
4. For a reproducibility claim: the same run compiled twice and the hashes matched
