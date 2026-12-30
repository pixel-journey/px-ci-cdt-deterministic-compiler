# Worked examples — digest pin and ping compile

## CI compile job

File: `.github/workflows/px-contract-build.yml`

| Input | Example |
| --- | --- |
| Image | `waxteam/cdt:v5.0.3wax02-v4.1.0@sha256:2408eacffecc3774a2157da22b9a0388d6b86e6d70d3e212c0aa78a86877346a` |
| Flags | `-O3 -Werror -abigen -contract ping` |
| Source | `contracts/ping/ping.cpp` |
| Outputs | `build/ping.wasm`, `build/ping.abi`, `manifest.sha256` |

The job compiles twice (`build/pass-a` and `build/pass-b`) and `cmp`s the artifacts. Recorded hashes from PR CI are in [VERIFICATION-LOG.md](VERIFICATION-LOG.md).

## Reusable workflow

File: `.github/workflows/cdt-deterministic.yml`

| Input | Example |
| --- | --- |
| Image | same digest pin |
| Flags | `-O3 -Werror -abigen` |
| `source` | path inside the **caller** repo, e.g. `contracts/ping/ping.cpp` |
| `contract` | output stem, e.g. `ping` |

`compile-ping.yml` is the in-repo caller.

## Production pin (same image family, different repo)

`wax-contract-compiler` uses tag `waxteam/cdt:v5.0.3wax02-v4.1.0`. This repo locks that tag to digest `sha256:2408eacffecc3774a2157da22b9a0388d6b86e6d70d3e212c0aa78a86877346a`. Wasm hashes from the production repo are not hashes of `ping` in this repo.

## Exercise

1. Name the digest from the YAML, not from memory.
2. Say which file is `workflow_call` only.
3. Explain why a matching local hash is still not a CI claim.
