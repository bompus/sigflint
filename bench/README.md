# Benchmarks

This directory holds the benchmark harness, committed results and chart generators behind [docs/benchmarks.md](../docs/benchmarks.md). Nothing here is published to npm.

## Top-level entrypoints

- **Run a campaign:** `run-campaign.sh` drives `run-admitted.sh` across speed (`speed.mjs`, `speed-more.mjs`), memory (`memory.mjs`, `cache.mjs`) and cold-start import (`import-once.mjs`), using `admit-native-linux.py`, `observe-unit.py` and `check-freeze.mjs`.
- **Correctness and size screens:** `screen.mjs`, `compat-more.mjs`, `compat-clients.mjs`, `sizes.mjs`, `tiers.mjs`.
- **Analyze results:** `analyze.mjs`, `analyze-more.mjs`, `analyze-memory.mjs`, `pair-node-bun.mjs`, `admission-summary.mjs`.
- **Render charts and tables:** `make-assets.mjs` and `make-memory-assets.mjs` write `docs/*-{dark,light}.svg` and update the generated blocks in [docs/benchmarks.md](../docs/benchmarks.md).
- **Release and doc-drift gate:** `check-benchmarked.mjs` checks that `results/benchmarked.json` matches the package version and `src/` tree and that headline figures in [README.md](../README.md) and [docs/benchmarks.md](../docs/benchmarks.md) match `results/*.json` (`bun run check:benchmarked` for the full release gate, `bun run check:docs` for the doc-drift check run by `bun run check` and CI).

## Directories and protocols

- `protocol.md` and `memory-protocol.md` define the base speed and memory metrics.
- `results/` stores the committed raw runs, summaries and reports.
- `frozen/` stores the frozen baseline copies used for regression checks.
- `compat/` and `size-entries/` hold runtime compatibility probes and bundle-size entry points.
- `archive/` keeps dated per-run protocol notes (`protocol-*.md`) and historical or one-off scripts so they remain auditable without cluttering the top level.
