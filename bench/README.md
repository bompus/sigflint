# Benchmarks

This directory holds the benchmark harness, committed results and chart generators behind [docs/benchmarks.md](../docs/benchmarks.md). Nothing here is published to npm.

## Top-level entrypoints

- **Measure:** `bun bench/measure.mjs <artifact dir> <results dir>` runs speed (`speed-together.mjs`, every library in turn in one process), memory (`memory.mjs`, `cache.mjs`) and cold-start import (`import-once.mjs`). It takes about 10 minutes and does not need a quiet machine. The artifact directory holds the built `node.js` and `bun.js`; copy the four result files into `results/` before running the analyzers.
- **Correctness and size screens:** `screen.mjs`, `compat-more.mjs`, `compat-clients.mjs`, `sizes.mjs`, `tiers.mjs`.
- **Analyze results:** `analyze.mjs`, `analyze-more.mjs`, `analyze-memory.mjs`, `pair-node-bun.mjs`.
- **Render charts and tables:** `make-assets.mjs` and `make-memory-assets.mjs` write `docs/*-{dark,light}.svg` and update the generated blocks in [docs/benchmarks.md](../docs/benchmarks.md).
- **Release and doc-drift gate:** `check-benchmarked.mjs` checks that `results/benchmarked.json` matches the package version and `src/` tree and that headline figures in [README.md](../README.md) and [docs/benchmarks.md](../docs/benchmarks.md) match `results/*.json` (`bun run check:benchmarked` for the full release gate, `bun run check:docs` for the doc-drift check run by `bun run check` and CI).

## Directories and protocols

- `archive/protocol-fast-s3-20261222.md` describes the current method. `protocol.md` and `memory-protocol.md` define the workloads and metrics; their run procedure is the earlier one.
- `results/` stores the committed raw runs, summaries and reports.
- `compat/` and `size-entries/` hold runtime compatibility probes and bundle-size entry points.
- `archive/` keeps dated per-run protocol notes (`protocol-*.md`) and historical or one-off scripts so they remain auditable without cluttering the top level.

## Dependencies and audit notes

`bench/` is private and never published to npm; `sigflint` itself has zero runtime dependencies.

- `@types/node` is listed in `bench/package.json` `devDependencies` to match the root package, because `wrangler` pulls `@types/node@18` transitively via `cloudflare` and would otherwise shadow Node 26 types during `bun run types:bench`.
- `bun audit --cwd bench` reports five upstream-unfixed transitive advisories under `minio@8.0.7` (the latest `minio` release): `decode-uri-component@0.2.2` (1 high, 1 moderate via CommonJS `query-string@7.1.3`; the patched `0.5.1` release is ESM-only) and `stream-json@1.9.1` (3 moderate; fixed in `3.6.0`, two major versions ahead). Across `bench/` (`adapters.mjs`, `adapters-more.mjs`, `compat-more.mjs`, `compat/libs/minio.mjs`, `size-entries/minio.mjs`), the harness imports only `minio/dist/main/signing.js` and calls `signV4` and `presignSignatureV4` on fixed local corpus inputs (no network or untrusted input): `signing.js` never loads `notification.js` (`stream-json`), and its `./helpers.js` import uses `query-string` only via `querystring.stringify` in tag extraction (unused by `signV4` and `presignSignatureV4`).
