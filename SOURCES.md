# Sources

| Source | Why |
| --- | --- |
| [Antelope CDT](https://github.com/AntelopeIO/cdt) | Compiler the image wraps (`cdt-cpp` 4.1.0) |
| [WAX CDT docker (waxteam)](https://hub.docker.com/r/waxteam/cdt/tags) | Publishes `waxteam/cdt:v5.0.3wax02-v4.1.0` |
| [docs.wax.io build](https://docs.wax.io/build/) | How WAX documents contract builds |
| [px-antelope-contract-template#1](https://github.com/pixel-journey/px-antelope-contract-template/pull/1) | Same tag and digest used by the template compile job |
| [wax-contract-compiler](https://github.com/pixel-journey/wax-contract-compiler) | Org pipeline that emits production wasm |
| [VERIFICATION-LOG.md](VERIFICATION-LOG.md) | What this repo claims from CI |

## Pin locked by the workflows

| File | Image pin |
| --- | --- |
| `cdt-deterministic.yml` | `waxteam/cdt:v5.0.3wax02-v4.1.0@sha256:2408eacffecc3774a2157da22b9a0388d6b86e6d70d3e212c0aa78a86877346a` |
| `px-contract-build.yml` | same digest pin |

Digest check used for this pin:

1. Docker Hub tag API for `waxteam/cdt:v5.0.3wax02-v4.1.0` reports digest `sha256:2408eacffecc3774a2157da22b9a0388d6b86e6d70d3e212c0aa78a86877346a`.
2. Registry `Docker-Content-Digest` for that tag is the same value.
3. `docker pull waxteam/cdt:v5.0.3wax02-v4.1.0@sha256:2408eacffecc3774a2157da22b9a0388d6b86e6d70d3e212c0aa78a86877346a` resolves that digest.

`ghcr.io/antelopeio/cdt:4.1.0` is not a published tag. CI on `main` failed while pulling it ([run 48336978274](https://github.com/pixel-journey/px-ci-cdt-deterministic-compiler/actions/runs/48336978274)).

Wasm hashes are recorded only from a GitHub Actions run of this repo. Local compiles are a development check, not a verification claim. The recorded `ping` hashes are in [VERIFICATION-LOG.md](VERIFICATION-LOG.md).
