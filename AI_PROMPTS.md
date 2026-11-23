# AI handoff — CDT deterministic compiler notes

## Non-negotiables

1. **Two educational pins are not one pin.**
   - `cdt-deterministic.yml`: `waxteam/cdt:ce-v1.3.1wax01-v4.1.1wax01`
   - `px-contract-build.yml`: `ghcr.io/antelopeio/cdt:4.1.0`
2. Production pin on [wax-contract-compiler](https://github.com/pixel-journey/wax-contract-compiler) is a **third** string: `waxteam/cdt:v5.0.3wax02-v4.1.0`. Do not collapse it with either educational pin.
3. Zero recorded compiles in this educational repo. YAML is **not** a wasm hash.
4. `tests/invariants.spec.ts` exports hope-shaped strings. It does **not** assert them.
5. Empty `contracts/src` exit 0 is tooling-only, not a successful compile.
6. "Wasm verified" needs a run id, a hash artifact, and a sentence that names **which file** and **which pin**.

## Prompt seeds

- "Which image does this repo compile with? Refuse a single-tag answer."
- "Is a green local exit on empty src a wasm?"
- "Name the production pin without merging it into the educational YAML."

## Do not

- Claim a compile that this repo did not record.
- Answer "which image?" with one tag.
