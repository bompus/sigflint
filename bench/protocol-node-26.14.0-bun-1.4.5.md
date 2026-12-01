# Measurements on Node 26.14.0 and Bun 1.4.5: plan declared before the run

Declared 2026-12-01, before the first counted unit. This is a repeat of the release 1.0.4 run (`protocol-release-1.0.4.md`, record in `results/release-1.0.4*`) on newer runtimes. It follows that protocol as written; only the differences are listed here.

## Why measure again

Node 26.14.0 reuses HMAC contexts and caches digests (nodejs/node#67109), and Bun 1.4.5 updates BoringSSL. Both can move the signing figures that `docs/benchmarks.md` publishes for Node 26.13.0 and Bun 1.4.4. The question is the one of the 1.0.4 protocol: do the speed, memory, import and size figures hold for all twelve arms on the current runtimes, when no figure is kept unless the host was quiet right before and right after it was measured?

## What is measured

- **Candidate:** the published sigflint 1.0.5 files `dist/node.js` (`7153026d`) and `dist/bun.js` (`69009b47`), taken from the npm package. Their hashes equal `results/release-1.0.4-artifacts.sha256`, the files the 1.0.4 run measured, so the code under test is the same bytes. They were not rebuilt (a rebuild with another Bun would change the bytes).
- **Arms:** all twelve (sigflint-A and sigflint-B, aws4fetch, aws4, `@smithy/signature-v4`, aws-sig, `@wdl-dev/aws-sigv4`, minio, s3mini, tiny-oss, lean-s3, s3-lite-client). Nothing is carried forward from the 1.0.4 run.
- **Runtimes:** Node v26.14.0 and Bun 1.4.5 (`1.4.5+a7733435c`), both from `PATH` and recorded in every raw row. Hyperfine 2.0.0, Tinybench 6.2.2.
- **Libraries:** `bench/package.json` (sha256 `4cbd3601…`) and `bench/bun.lock` (sha256 `565dc9f1…`) at commit `e74bea1` of this repository; `@smithy/signature-v4` is 5.7.5, as in the 1.0.4 run.
- **Parts and rounds:** parts A (S3 header speed), B (other services and presigned URLs), C (memory) and D (import and first signature), two rounds each, then rounds 3 to 5 for parts C and D only, because the analyzers left comparisons in them unsettled after round 2 (`results/node-26.14.0-bun-1.4.5-extension-decisions.json`). Parts A and B settled after two rounds and were not extended. `WINDOW_S=0.5`, `WARMUP_MS=200`, `REPS=5`.
- **Size:** `bench/sizes.mjs` and `bench/tiers.mjs` were run again with Bun 1.4.5's bundler. The library sizes did not change. The minified size of the WebCrypto entry did, because `src/web.js` already differs from the 1.0.5 release (see `CHANGELOG.md`, Unreleased), not because of the Bun version.

## Host, admission and the lock

As in the 1.0.4 protocol: native Linux, 24 logical CPUs, shared with other work; each part runs through `bench/run-admitted.sh` inside one `systemd-run` scope with a 2 GiB memory cap and holds the host benchmark lock (the `BENCH_LOCK` file of `bench/run-admitted.sh`) without waiting; a fresh 10-second admission window (at most 4 busy cores, at least 8 GiB available, memory full pressure at most 10 ms, I/O full pressure at most 100 ms, no swap-out) passes before and after every unit, and `bench/observe-unit.py` must report a clean unit. Normal priority, no `nice`, no CPU pinning.

## What differs from the 1.0.4 run

- **Runtimes**, as above.
- **No freeze record.** `bench/check-freeze.mjs` still reads `bench/package-lock.json`, which was deleted when the lock files moved to `bench/bun.lock`, so the run did not pass `FREEZE`. The commit, the artifact hashes and the hashes of `bench/package.json` and `bench/bun.lock` above stand in for it. The compiled client bundles (`bench/compat/compiled`) were rebuilt for this run and their bytes differ from the 1.0.4 build, as that protocol's reproduction section says.
- **Controller settings.** The first controller run stopped after 30 one-minute attempts at the lock: another measurement on the same host held it in short repeated phases. Three units of part A (round 1: sigflint-A, aws4fetch, aws4) had been admitted before that and were kept. The controller was started again in the same result directory with `RETRY_S=15`, `ATTEMPTS=960` and `DEADLINE_S=28800` (the 15-second polling the host rules allow for a directed run; nothing is held between attempts). Parts A and B then finished, after 62 and 56 attempts of that second controller run (the other measurement held the lock in between). A restart of a host service that owned the controller's session then ended the controller at the start of part C; it was started again for parts C and D only, and the part C unit that was running was dropped and measured again by the driver's resume rule. No unit used all four of its attempts, and no unit is missing: `DONE gaps: none` in both result directories' `campaign-progress.log`.
- **Dispositions.** `pair-node-bun.mjs` carries a row's disposition text forward from the earlier table when its verdict class did not change, so phrases such as "not in the earlier table" describe the table that row was first compared with, and a row whose verdict moved within a class (for example Bun ahead with disjoint ranges to Bun ahead with overlapping ranges) keeps its carried text. `results/node-26.14.0-bun-1.4.5-verdict-changes.md` (made by `compare-pairings.mjs`) lists every row whose verdict text differs from the 1.0.4 pairing: 18 of 231. A CPU warm-up disposition is carried only to CPU rows.
- **Refused units** were kept in `rerun-3-not-admitted.jsonl` (host not quiet, observer pressure) and measured again; none was loosened.

## Results

- `results/node-26.14.0-bun-1.4.5/` holds the first pass (parts A to D, two rounds) and `results/node-26.14.0-bun-1.4.5-extension-1/` the extension (parts C and D, rounds 3 to 5): raw rows, admission and refusal receipts, observer receipts, part logs and `campaign-progress.log`. The home directory, the checkout and the cgroup paths in them were replaced by `~`, `<repo>` and `<cgroup>`; no other field was edited.
- The top-level `results/speed-raw.jsonl`, `speed-more.jsonl`, `memory-raw.jsonl`, `memory-calibration-final.jsonl`, `rerun-3-admission.jsonl`, `rerun-3-not-admitted.jsonl` and the three summary files are this run's, pooled over both directories as the analyzers read them. The 1.0.4 run's copies stay in `results/release-1.0.4/` and `results/release-1.0.4-extension-1/`.
- `results/node-26.14.0-bun-1.4.5-memory-report.md` is the memory and import report; `results/node-26.14.0-bun-1.4.5-node-bun.md` pairs every workload, metric and library across the two runtimes and marks the rows that changed class since `results/release-1.0.4-node-bun.md`.
- Nothing was filed, edited or commented on at oven-sh/bun from this run. Node-ahead rows that are new or changed class are marked "no disposition yet" in the pairing and stay open.

## Reproduction

From a clean checkout of commit `e74bea1` (`bun install --frozen-lockfile` in the repository and in `bench/`, `bun bench/compat/build-clients.mjs`, Hyperfine 2 on `PATH`), stage the two artifact files with their `SHA256SUMS` in a fresh directory (their hashes must equal `results/release-1.0.4-artifacts.sha256`), then, from the repository root and with absolute paths for `RESULTS` (a fresh directory) and the artifact directory, because `run-campaign.sh` runs the driver from `bench/`:

`RESULTS=<abs fresh dir> WINDOW_S=0.5 WARMUP_MS=200 REPS=5 DEADLINE_S=28800 RETRY_S=15 ATTEMPTS=960 ADMIT="python3 <repo>/bench/admit-native-linux.py" OBSERVER="python3 <repo>/bench/observe-unit.py --workload-cgroup auto" bash bench/run-campaign.sh <abs artifact dir> 2 "A B C D"`

The extension is the same command with `RESULTS` a second fresh directory, `FROM_ROUND=3`, rounds `5` and parts `"C D"`. `FREEZE` stays unset (see above). Then run the analyzers in the order of `docs/benchmarks.md` (Methodology and limits, Reproduce): `analyze.mjs`, `analyze-more.mjs`, `analyze-memory.mjs`, `pair-node-bun.mjs`, `sizes.mjs`, `tiers.mjs`, `make-assets.mjs`, `make-memory-assets.mjs`.

## Limits

One shared host, one window per part, two rounds for speed and five for memory and import, no continuous observer of a second operating system (the host is native Linux). The correctness screens and the runtime grid were not repeated; they name the runtimes they ran on. Against the 1.0.4 run, sigflint's speed medians moved by -6.3% to +5.2% and the other libraries' by a median of about -0.3% (8 of 78 part A cells moved by more than 10%, mostly `@wdl-dev/aws-sigv4` on Bun, 17% to 23% lower, and `aws4fetch` on Bun, 13.5% higher). The runtimes are not the only thing that differs between the two runs (host load, Node and Bun patch versions), so no change is attributed to a single cause.
