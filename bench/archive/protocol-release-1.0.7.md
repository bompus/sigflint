# Release 1.0.7 measurements on Node 26.15.1 and Bun 1.5.0: plan declared before the run

Declared 2026-12-21, before the first counted unit. This repeats the 2026-12-18 run ([protocol-node-26.15.1-bun-1.5.0.md](protocol-node-26.15.1-bun-1.5.0.md), which repeats [protocol-node-26.14.0-bun-1.4.5.md](protocol-node-26.14.0-bun-1.4.5.md) and follows [protocol-release-1.0.4.md](protocol-release-1.0.4.md)) on the unreleased `1.0.7` `src/` tree (`8936136d`), built with Bun 1.5.0. It follows those protocols as written; only the differences are listed here.

## Why measure again

Since `1.0.6` (`src/` tree `1fe4e286`), `src/` changed (`8936136d`) to simplify SigV4a key sharing and path and query encoding, reducing built bundle sizes. The 2026-12-18 run measured the published `1.0.6` artifacts (`dist/node.js` `7153026d`, `dist/bun.js` `69009b47`) and did not re-run `sizes.mjs` or `tiers.mjs`. Before releasing `1.0.7`, `AGENTS.md` requires re-running the speed, memory, import and size measurements on the code being released (`8936136d`), regenerating the charts and tables, and recording the run with `node bench/check-benchmarked.mjs --record`.

## What is measured

- **Candidate:** `dist/node.js` (`9b752351e8bfe6c8b93d64b0e21829b7591c2c0fafa4e4844b1b7511a013b6b1`) and `dist/bun.js` (`e2a90f70bbcab4a21a7792c32fbe674ac907c0a82435c864d74cf36b8208e192`), built from `src/` tree `8936136dad04d9519ec25f9f344d6e20723a05c8` (commit `732b13b`) with `bun run build` on Bun 1.5.0 (`1.5.0+9749a871a`).
- **Arms:** all twelve (`sigflint-A`, `sigflint-B`, `aws4fetch`, `aws4`, `@smithy/signature-v4`, `aws-sig`, `@wdl-dev/aws-sigv4`, `minio`, `s3mini`, `tiny-oss`, `lean-s3`, `s3-lite-client`). Nothing is carried forward.
- **Runtimes:** Node v26.15.1 and Bun 1.5.0 (`1.5.0+9749a871a`), both from `PATH` and recorded in every raw row. Hyperfine 2.0.0, Tinybench 6.2.2.
- **Libraries:** `bench/package.json` (`4cbd3601…`), `bench/bun.lock` (`89c04b87…`) and `bun.lock` (`59ff93a2…`) at commit `732b13b`. None of the eleven comparator library versions changed since the 2026-12-18 run.
- **Parts and rounds:** parts A (S3 header speed), B (other services and presigned URLs), C (memory) and D (import and first signature), two rounds each, then rounds 3 to 5 for every part the analyzers leave unsettled after round 2, run with all its arms, as in the 2026-12-01 and 2026-12-18 runs. `WINDOW_S=0.5`, `WARMUP_MS=200`, `REPS=5`. Expected active duration on an uncontended host: ~30–50 minutes.
- **Size and tiers:** `bench/sizes.mjs` and `bench/tiers.mjs` are run on `src/` tree `8936136d` with Bun 1.5.0's bundler, updating `results/sizes.json`, `results/tiers.json` and the size charts/tables.
- **Correctness screens:** `bench/screen.mjs` (Node 26.15.1 and Bun 1.5.0 against the staged `8936136d` artifacts) and `bench/compat-clients.mjs` (Bun 1.5.0) are run before timing to confirm every case matches botocore.

## Host, admission and the lock

As in the 1.0.4, 2026-12-01 and 2026-12-18 protocols: native Linux, 24 logical CPUs, shared with other work; each part runs through `bench/run-admitted.sh` inside one `systemd-run` scope with a 2 GiB memory cap, holds the host benchmark lock without waiting, passes a fresh 10-second admission window before and after every unit, and `bench/observe-unit.py` must report a clean unit. Normal priority, no `nice`, no CPU pinning. The controller uses `RETRY_S=15`, `ATTEMPTS=960` and `DEADLINE_S=28800`.

## What differs from the 2026-12-18 run

- **Candidate code:** measures the new `1.0.7` `src/` tree (`8936136d`) built with Bun 1.5.0 instead of the published `1.0.6` artifacts (`1fe4e286`).
- **Size and tiers:** re-measured on `8936136d` with Bun 1.5.0's bundler.
- **Earlier pairing table:** the new pairing (`results/release-1.0.7-node-bun.md`) is compared against `results/node-26.15.1-bun-1.5.0-node-bun.md`.
- **No freeze record**, for the reason the 2026-12-01 protocol gives. The commit, `src/` tree hash, artifact hashes and lock hashes above stand in for it.

## Reproduction

As in [protocol-node-26.14.0-bun-1.4.5.md](protocol-node-26.14.0-bun-1.4.5.md) § Reproduction at the commit that records this run, using `bench/results/node-26.15.1-bun-1.5.0-node-bun.md` as the third argument of `pair-node-bun.mjs` and the first argument of `bench/archive/compare-pairings.mjs`, and including `bun bench/sizes.mjs` and `bun bench/tiers.mjs`.

## Results

- Pass 1 (parts A to D, 2 rounds each, 66 units) ran on 2026-12-21 between 10:28 and 11:12 MST (`DONE gaps: none`, 66/66 admitted, 6 unit refusals retried and admitted within the attempt cap). Parts A and B settled after two rounds (`0` unclear comparisons); parts C and D did not (peak RSS 7 of 20 comparisons, retained heap 62 of 62, GC time 6 of 62, GC count 3 of 62, allocation 1 of 62, CPU 1 of 62, import plus first signature 11 of 20), so rounds 3 to 5 of parts C and D were added with all their arms (`results/release-1.0.7-extension-decisions.json`). Pass 2 (39 units) ran between 11:15 and 11:39 MST (`DONE gaps: none`, 39/39 admitted on attempt 1, 0 unit refusals).
- The top-level `results/speed-raw.jsonl`, `speed-more.jsonl`, `memory-raw.jsonl` (Pass 1 and Pass 2 concatenated), `memory-calibration-final.jsonl`, `rerun-3-admission.jsonl`, `rerun-3-not-admitted.jsonl`, `sizes.json`, `tiers.json` and the three summary files are this run's; local paths in the admission receipts are replaced by `<scratch>`, `<repo>` and `~`. The per-unit observer receipts and part logs were not committed.
- `results/release-1.0.7-memory-report.md` is the memory and import report (calibration slopes 8.64 bytes per element on Node and 8.32 on Bun, both within 10% of the expected 8 bytes). `results/release-1.0.7-node-bun.md` pairs every workload, metric and library across Node 26.15.1 and Bun 1.5.0; `results/release-1.0.7-verdict-changes.md` lists the 17 of 231 rows whose verdict changed since `results/node-26.15.1-bun-1.5.0-node-bun.md`.
- Correctness screens (`bench/screen.mjs` on Node 26.15.1 and Bun 1.5.0 against the staged `8936136d` artifacts, and `bench/compat-clients.mjs` on Bun 1.5.0) matched every corpus case (`1,520/1,520` well-formed, `1,838/1,838` edge, `0` failures/errors; client counts unchanged).
- Size and tier measurements on `src/` tree `8936136d` with Bun 1.5.0's bundler: `sigflint-node` `getAuthHeaders` is 5,659 B minified / 2,775 B gzip (all-signers Node source 42,079 B across `node.js` and its six shared modules including `ecdsa-node.js`, down 866 B from 42,945 B on `1fe4e286`; Bun source 40,286 B), `sigflint-bun` is 5,018 B / 2,526 B, `sigflint/web` is 5,218 B / 2,599 B, and all six Node signers are 12,084 B minified / 5,043 B gzip (down from 12,263 B / 5,118 B).
- Pairing summary (231 rows): Bun is ahead with disjoint ranges in 192 rows and ahead in the median with overlapping ranges in 12 rows. Node is ahead with disjoint ranges in 20 rows: 16 GC rows (count or pause time) and 1 signing-key cache-entry row use different instruments across the two runtimes and stay suspected only; the other 3 are CPU per call of `aws4` on `bench-download` and `bench-part-put` and `lean-s3` on `bench-download`, all already reported in [oven-sh/bun#46815](https://github.com/oven-sh/bun/issues/46815) and [oven-sh/bun#51230](https://github.com/oven-sh/bun/issues/51230). Node is ahead in the median with overlapping ranges in 7 rows (3 GC rows using different instruments, `sigflint-A` CPU on `bench-encode` left unresolved because `8936136d` changed path and query encoding since the 1.0.6 confirmation run, `smithy` CPU on `bench-download`, and `aws4`/`lean-s3` import `firstMs`). Zero peak-RSS rows have Node ahead. The header summary and the one disposition cell for the unchanged comparator (`lean-s3` `bench-download` CPU) in `results/release-1.0.7-node-bun.md` were edited by hand; replaying `pair-node-bun.mjs` writes the generated text back into that cell and header sentence without changing any verdict column. No new upstream issues were filed from this run.
