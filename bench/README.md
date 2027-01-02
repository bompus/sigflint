# Benchmarks

This directory holds the benchmark harness, committed results and chart generators behind [docs/benchmarks.md](../docs/benchmarks.md). Nothing here is published to npm.

## Top-level entrypoints

- **Measure:** `bun bench/measure.mjs <artifact dir> <new results dir>` runs speed (`speed-together.mjs`, every library in turn in one process), memory (`memory.mjs`, `cache.mjs`) and cold-start import (`import-once.mjs`). It does not need a quiet machine. [Hyperfine](https://github.com/sharkdp/hyperfine) 2 must be on the `PATH`.
- **Compare with the last release:** `bun bench/count.mjs` counts the processor instructions of 11 cases in each entry, and of the first signature of a process in Bun, against a build of the last tag. It fails when a case needs over 3% more. It takes under a minute, and the Speed workflow runs it on pull requests that change `src/`. Linux with `perf` only. It does not show waiting or memory.
- **Compare a release with the last one:** `metrics.json` lists what is measured of both versions, in turns on one machine: the speed of every case of `count-case.mjs` in each entry, the first signature of a process, peak memory, the package and bundle sizes, and the build. `metric.mjs` measures one of them for one version, for example `bun bench/metric.mjs . speed bun`; it needs Linux with `taskset`, and Hyperfine 2 for `start`. Times are taken on one core, the fastest, and a speed is the average of five processes. Two things are left out: README.md and CHANGELOG.md in the package sizes, because they grow with every release, and instructions, because `count.mjs` compares them on every pull request and they vary by up to 2%.
- **Correctness and size screens:** `screen.mjs`, `compat-more.mjs`, `compat-clients.mjs`, `sizes.mjs`, `tiers.mjs`.
- **Analyze results:** `analyze.mjs` (speed), `analyze-memory.mjs`, `pair-node-bun.mjs`.
- **Render charts and tables:** `make-assets.mjs` and `make-memory-assets.mjs` write `docs/*-{dark,light}.svg` and update the generated blocks in [docs/benchmarks.md](../docs/benchmarks.md).
- **Release and doc-drift gate:** `check-benchmarked.mjs`. `bun run check:docs`, part of `bun run check` and CI, checks that the saved results belong to one complete run and that every summary, chart, table and headline figure follows from them. `bun run check:benchmarked` also checks that the recorded version, `src/` tree, run and bundle sizes are the ones being released, and the publish workflow checks that its build is the measured one.

## A release run, in order

`src/` must be final and committed.

```sh
bun install --frozen-lockfile && bun install --frozen-lockfile --cwd bench
bun run build
bun bench/compat/build-clients.mjs          # compiles the client signers
bun bench/measure.mjs dist <new results dir>  # about 15 minutes
cp <new results dir>/* bench/results/
# set the new version in package.json here: the charts and the record name it
bun bench/screen.mjs "$PWD/dist/bun.js" && node bench/screen.mjs "$PWD/dist/node.js"
bun bench/compat-clients.mjs
bun bench/analyze.mjs
bun bench/analyze-memory.mjs bench/results/memory-raw.jsonl bench/results/memory-summary.json
bun bench/sizes.mjs && bun bench/tiers.mjs
bun bench/make-assets.mjs && bun bench/make-memory-assets.mjs
bun run check:docs                          # names every sentence that no longer matches
bun bench/check-benchmarked.mjs --record    # refuses if src/ does not build to the measured files
```

## Directories and protocols

- `protocol.md` describes the method and `memory-protocol.md` the memory metrics.
- `results/` stores the raw rows, summaries and reports of the current run, and the few older runs that `docs/benchmarks.md` cites. When a release run replaces a file, git history keeps the old one; the runs before 1.1.0 are in [`bench/` at v1.1.0](https://github.com/bompus/sigflint/tree/v1.1.0/bench).
- `compat/` and `size-entries/` hold runtime compatibility probes and bundle-size entry points.
- `archive/` keeps the protocols and scripts of those older runs.

## Dependencies and audit notes

`bench/` is private and never published to npm; `sigflint` itself has zero runtime dependencies.

- `@types/node` is listed in `bench/package.json` `devDependencies` to match the root package, because `miniflare` pulls `@types/node@18` transitively via `@types/ws` and would otherwise shadow Node 26 types during `bun run types:bench`.
- `bun audit --cwd bench` reports five upstream-unfixed transitive advisories under `minio@8.0.7` (the latest `minio` release): `decode-uri-component@0.2.2` (1 high, 1 moderate via CommonJS `query-string@7.1.3`; the patched `0.5.1` release is ESM-only) and `stream-json@1.9.1` (3 moderate; fixed in `3.6.0`, two major versions ahead). Across `bench/` (`adapters.mjs`, `adapters-more.mjs`, `compat-more.mjs`, `compat/libs/minio.mjs`, `size-entries/minio.mjs`), the harness imports only `minio/dist/main/signing.js` and calls `signV4` and `presignSignatureV4` on fixed local corpus inputs (no network or untrusted input): `signing.js` never loads `notification.js` (`stream-json`), and its `./helpers.js` import uses `query-string` only via `querystring.stringify` in tag extraction (unused by `signV4` and `presignSignatureV4`).
