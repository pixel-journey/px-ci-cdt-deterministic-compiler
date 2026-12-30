# Security — deterministic CDT compiler

## Closed in this repo

| Issue | Behavior |
| --- | --- |
| Wasm checked into git | not stored here |
| Deploy keys / mainnet account | none |
| Unpublished compiler image | compile jobs pull the digest-pinned WAX image |
| Tag-only pin | workflows pin `waxteam/cdt:v5.0.3wax02-v4.1.0@sha256:2408eacffecc3774a2157da22b9a0388d6b86e6d70d3e212c0aa78a86877346a` |
| Empty compile treated as success | jobs fail if wasm or abi is missing |

## Not closed (production)

| Concern | Guidance |
| --- | --- |
| Image identity | Keep the digest. Re-verify if the tag is ever moved |
| Runtime packages | Compile installs `libz3-4` and `libxml2` from the image's apt sources |
| `workflow_call` | Runs with the caller's `GITHUB_TOKEN` and source. A public caller can compile untrusted C++. This lab does not sandbox the source |
| Supply chain | Review what the caller checks out before the compile step |
| Artifact honesty | A green job with no `.wasm` is not "verified" |

## Attack angles

1. Treating a tag pin as a reproducible build after the tag moves.
2. Calling YAML text a wasm SHA256.
3. Publishing "compiled" from a job that never ran `cdt-cpp`.
4. Letting an untrusted caller push a contract through this reusable workflow onto a funded account.

## Honesty limits

This repository pins the compiler image and records hashes only from its own Actions runs. It does not store wasm in git and does not deploy. Production compiles live in [wax-contract-compiler](https://github.com/pixel-journey/wax-contract-compiler).
