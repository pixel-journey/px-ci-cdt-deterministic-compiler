/**
 * This quest has no on-chain action. The client artifact is the workflow
 * that every other quest copies. See .github/workflows/px-contract-build.yml.
 */
export const cdtImage =
  "waxteam/cdt:v5.0.3wax02-v4.1.0@sha256:2408eacffecc3774a2157da22b9a0388d6b86e6d70d3e212c0aa78a86877346a";
export const flags = ["-O3", "-Werror", "-abigen"];
