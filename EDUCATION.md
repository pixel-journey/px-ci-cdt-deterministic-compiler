# Education — digest pin, double compile, then claim the hash

Read [VERIFICATION-LOG.md](VERIFICATION-LOG.md) and [docs/WORKFLOW-CONTRACT.md](docs/WORKFLOW-CONTRACT.md) beside this file. If a sentence here disagrees with the log, the log wins.

## What you should be able to do

| Level | After this file |
| --- | --- |
| Beginner | Name the digest pin and refuse an unpublished tag |
| Intermediate | Read the compile job as pull → compile twice → compare hashes |
| Masterclass | Say what would have to be true before anyone may write "wasm verified" |

---

## Beginner — the pin

Every compile workflow in this repo uses:

`waxteam/cdt:v5.0.3wax02-v4.1.0@sha256:2408eacffecc3774a2157da22b9a0388d6b86e6d70d3e212c0aa78a86877346a`

| Word | Meaning here |
| --- | --- |
| Tag | `waxteam/cdt:v5.0.3wax02-v4.1.0` — a name that can be moved |
| Digest | `sha256:2408eacffecc3774a2157da22b9a0388d6b86e6d70d3e212c0aa78a86877346a` — the image bytes |
| Pin | Tag **and** digest together |
| Manifest | SHA-256 of wasm and abi from a run |
| Verified | A recorded run id plus the artifact hashes |

`ghcr.io/antelopeio/cdt:4.1.0` is unpublished. `main` CI failed while pulling it.

### Predict, then look

1. Open `.github/workflows/px-contract-build.yml`. Confirm `CDT_IMAGE` includes the digest.
2. Confirm the job compiles `contracts/ping/ping.cpp` twice.
3. Confirm the job `cmp`s the two wasm files and the two abi files.

---

## Intermediate — read the compile job

`px-contract-build.yml`:

1. Check out on `ubuntu-latest`. The CDT image has no git or Node.
2. `docker pull` the tag@digest and confirm the pulled digest.
3. `docker run` the same image. Install `libz3-4` and `libxml2` (clang and wasm-ld need them).
4. `cdt-cpp contracts/ping/ping.cpp -o … -abigen -O3 -Werror -contract ping` twice.
5. Hash both passes. Fail if they differ.
6. Upload wasm, abi, and the manifest.

`cdt-deterministic.yml` is the reusable form of the same pin. Callers pass `source` and `contract`. `compile-ping.yml` calls it with this repo's `ping` contract.

`-Wextra` is omitted on purpose: CDT 4.1 headers trip `-Wunused-parameter` under `-Werror`.

---

## Masterclass — the bar for the word verified

A compile claim becomes VERIFIED only when all of these exist:

1. A recorded Actions run (URL or run id).
2. The artifact or a committed hash file from that run.
3. A sentence that names **which file** and **which image digest** produced it.
4. For reproducibility: that run compiled twice and the hashes matched.

Do not invent a SHA-256. A local compile is a development check. CI is the claim. The recorded `ping` hashes from this repo's PR CI are in [VERIFICATION-LOG.md](VERIFICATION-LOG.md).

### Exercise

1. Which image string is in `px-contract-build.yml`? Read the file. Include the digest.
2. Why is a tag without a digest a weaker pin?
3. What four things are required before "wasm verified and reproducible" is a true sentence?

---

## What this course will not teach

- A wasm byte copied from another repository
- That an unpublished ghcr tag is a compiler
- A docker pull that CI did not record
