# Tips — digest-pinned CDT compile

## Pin

| File | Image pin |
| --- | --- |
| `cdt-deterministic.yml` | `waxteam/cdt:v5.0.3wax02-v4.1.0@sha256:2408eacffecc3774a2157da22b9a0388d6b86e6d70d3e212c0aa78a86877346a` |
| `px-contract-build.yml` | same digest pin |

## Do

- Pull `tag@digest`, then confirm the digest after the pull.
- Check out on the runner. This image has no git or Node.
- Install `libz3-4` and `libxml2` in the container before `cdt-cpp`.
- Compile twice and fail if hashes differ.
- Name the workflow file and the digest when you quote a hash.
- Keep day-to-day builds on [wax-contract-compiler](https://github.com/pixel-journey/wax-contract-compiler).

## Don't

- Pull `ghcr.io/antelopeio/cdt:4.1.0`. That tag is unpublished.
- Claim "wasm verified" from YAML text or from a local compile alone.
- Use `-Wextra -Werror` with this CDT without handling unused-parameter warnings in the headers.
- Install CDT with host `apt-get` and call it the same pin.

## Common mistakes

1. Pinning only the tag `v5.0.3wax02-v4.1.0`.
2. Running `actions/checkout` inside the CDT image.
3. Treating empty output as a successful compile.
4. Copying a SHA from `wax-contract-compiler` into this README.

## Bar for "verified"

1. Recorded Actions run (URL or id).
2. Artifact or committed hash from that run.
3. Sentence that names **which file** and **which image digest** produced it.
4. Double-compile match in that same run, if the claim is reproducibility.

Related: [EDUCATION.md](EDUCATION.md) · [VERIFICATION-LOG.md](VERIFICATION-LOG.md) · [wax-contract-compiler](https://github.com/pixel-journey/wax-contract-compiler) · [template](https://github.com/pixel-journey/px-antelope-contract-template)
