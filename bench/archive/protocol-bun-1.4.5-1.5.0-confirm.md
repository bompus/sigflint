# Bun 1.4.5 against Bun 1.5.0, and the overlapping Node-ahead rows: plan declared before the run

Declared 2026-12-18, before the first counted unit. It follows [protocol-node-26.15.1-bun-1.5.0.md](https://github.com/bompus/sigflint/blob/v1.1.0/bench/archive/protocol-node-26.15.1-bun-1.5.0.md) for everything not listed here.

## Why

The 2026-12-18 pairing was measured on a different day from the 2026-12-01 one, so a row that is worse on Bun 1.5.0 than it was on Bun 1.4.5 may reflect the day and not the release. Comparing the two pairings gives 14 such rows where the two Bun ranges do not overlap. The 2026-12-18 pairing also has rows where Node is ahead in the median but the ranges overlap; these need alternating samples before they are called a gap or noise. This run measures both groups with the runtimes alternating in the same units.

## What is measured

- **Runtimes:** three labels in every unit: `node` (v26.15.1), `bun145` (the official `bun-linux-x64.zip` of Bun 1.4.5, `1.4.5+a7733435c`, checked against the release's `SHASUMS256.txt`) and `bun150` (Bun 1.5.0, `1.5.0+9749a871a`). The order is node, bun145, bun150 in odd rounds and the reverse in even rounds (`RUNTIMES`, `RT_BIN_<label>` of `bench/run-admitted.sh`).
- **Artifacts:** the same published 1.0.6 `node.js` and `bun.js`.
- **Arms and parts:**
  - Part A: `sigflint-A`, `sigflint-B` (the A/A control) and `wdl`, for the speed rows of `sigflint-A` on `bench-body-1k`, `bench-encode` and `bench-part-put` and of `wdl` on `bench-download`.
  - Part B: `wdl` (the two sigflint controls always run), for `wdl` on `any-query`.
  - Part C: `sigflint-A`, `sigflint-B`, `aws-sig`, `lean-s3`, `aws4`, `tiny-oss` and `smithy`, for the allocation, CPU, GC and peak-RSS rows of the 14, plus the overlapping Node-ahead rows (CPU of `lean-s3` on `bench-download` and of `sigflint-A` on `bench-encode`, peak RSS of `aws4` and `smithy`).
- **Rounds:** four (two in each order). `WINDOW_S=0.5`, `WARMUP_MS=200`, `REPS=5`.

## The lock

Each unit (one arm in one round, all three runtimes) takes the host benchmark lock through the host's lock queue, `bench-lock.ts run --label sigflint/<part>-r<round>-<arm> --cap 15m --mem 2G`, which serves waiters in arrival order. Inside the hold, `run-admitted.sh` runs with `PHASE_SCOPE=1`, so it does not open a scope of its own (the hold's scope carries the memory cap and the observer reads it), and with `BENCH_LOCK` set to a private file, so its own `flock` does not compete with the hold. Each unit still passes the admission window before and after, and the observer must report it clean. A refused unit is run again later, at most four attempts per unit, as before.

## Verdicts

- A Bun 1.4.5 to 1.5.0 row is a confirmed regression when the `bun150` range is above the `bun145` range with no overlap, and, for speed rows, the gap is more than the part's band (the larger of 3% and twice the A/A spread). A gap the other way, or overlapping ranges, is not a regression.
- An overlapping Node-ahead row is a confirmed gap when the `node` range is below the `bun150` range with no overlap.
- GC pause and count, and allocation, are compared only between the two Bun versions, which use the same instrument.
- Each confirmed row gets a reduced reproduction and an oven-sh/bun issue, or a comment on a matching one.

## Results

The run took the lock unit by unit on 2026-12-18 and 2026-12-19 and finished at 01:21 MST on 2026-12-19. All four rounds of parts A, B and C were admitted; no unit used all four attempts. The raw rows are in [`results/bun-1.4.5-1.5.0-confirm/`](../results/bun-1.4.5-1.5.0-confirm/), and [`confirm-bun-versions.mjs`](confirm-bun-versions.mjs) prints every verdict below from them. Medians over the four rounds, range in brackets. The speed band is 3.0% for part A and 6.5% for part B: at least 3%, and twice the A/A spread, taken here as the largest, over the part's workloads, of the median per-round gap between the two sigflint controls on the same Bun version. That is narrower than the band of `analyze.mjs` (which also counts each control's range over the rounds, at least 6.8% for part A here); with either band, no speed row is a regression, because every Bun 1.5.0 range overlaps or is below Bun 1.4.5's.

| Metric | Workload | Library | Node 26.15.1 | Bun 1.4.5 | Bun 1.5.0 | Verdict | Disposition |
| --- | --- | --- | ---: | ---: | ---: | --- | --- |
| speed ns | bench-body-1k | sigflint-A | 1,667 (1,658-1,680) | 1,252 (1,235-1,264) | 1,249 (1,234-1,259) | not a regression (ranges overlap) | none needed |
| speed ns | bench-encode | sigflint-A | 1,832 (1,828-1,835) | 1,555 (1,534-1,562) | 1,541 (1,529-1,557) | not a regression (ranges overlap) | none needed |
| speed ns | bench-part-put | sigflint-A | 1,261 (1,254-1,267) | 930 (921-947) | 910 (904-915) | Bun 1.5.0 faster (disjoint) | none needed |
| speed ns | bench-download | wdl | 72,392 (70,002-75,061) | 51,074 (46,200-57,073) | 45,479 (44,595-52,695) | not a regression (ranges overlap) | none needed |
| speed ns | any-query | wdl | 72,657 (68,185-74,001) | 52,216 (49,351-59,008) | 49,432 (44,423-53,705) | not a regression (ranges overlap) | none needed |
| allocBytes | bench-download | aws-sig | | 49,033 (48,830-49,465) | 49,571 (49,547-49,604) | regression, +1.1% | reported: [oven-sh/bun#51231](https://github.com/oven-sh/bun/issues/51231) (URL parsing allocates more on 1.5.0) |
| allocBytes | bench-download | lean-s3 | | 3,822 (3,452-3,825) | 3,912 (3,911-3,913) | regression, +2.4% | reported: #51231 |
| allocBytes | bench-encode | lean-s3 | | 4,355 (4,342-4,363) | 4,423 (4,420-4,427) | regression, +1.6% | reported: #51231 |
| cpuUs | bench-part-put | aws4 | 9.28 (9.23-9.39) | 8.64 (8.55-8.83) | 10.28 (10.15-10.35) | regression, +18.9% | reported: [oven-sh/bun#51230](https://github.com/oven-sh/bun/issues/51230) (FTL compile CPU) |
| cpuUs | bench-part-put | tiny-oss | 71.24 (65.58-76.45) | 28.04 (27.57-28.27) | 29.29 (28.90-29.63) | regression, +4.4% | reported: #51230 |
| cpuUs | bench-part-put | lean-s3 | 4.51 (4.46-4.52) | 3.15 (3.11-3.28) | 3.67 (3.53-3.81) | regression, +16.6% | reported: #51230 |
| gcCount | bench-encode | sigflint-A | | 7 (7-7) | 8 (8-8) | one more collection | not filed: see below |
| gcCount | bench-encode | lean-s3 | | 9 (9-9) | 10 (10-10) | one more collection | covered by #51231 (its allocation rose) |
| gcMs | bench-encode | sigflint-A | | 2.18 (2.04-2.22) | 2.49 (2.40-3.03) | +14%, from the one more collection | not filed: see below |
| cpuUs | bench-download | lean-s3 | 5.57 (5.20-5.84) | 6.99 (6.96-7.01) | 7.05 (6.88-7.14) | Node ahead (disjoint) | reported: #51230 |
| cpuUs | bench-encode | sigflint-A | 2.75 (2.62-2.92) | 3.72 (3.59-3.83) | 2.52 (2.43-2.93) | noise (ranges overlap) | none needed |
| maxRss MiB | - | aws4 | 81.07 (80.73-81.75) | 74.72 (74.19-75.16) | 83.61 (82.63-86.18) | Node ahead (disjoint), suspected only | not filed: see below |
| maxRss MiB | - | smithy | 82.53 (81.96-83.32) | 80.46 (76.49-81.46) | 84.40 (80.95-84.90) | noise (ranges overlap) | none needed |

Scanning every pair of the run (`confirm-bun-versions.mjs` lists the declared rows; the same data has no other disjoint Node-ahead CPU row) adds two allocation rows with the same cause (sigflint-A on `bench-download` +0.2%, lean-s3 on `bench-part-put` +0.4%, both under #51231) and Bun 1.5.0 peak-RSS rows above Bun 1.4.5 for aws4, lean-s3 and tiny-oss (by 7 to 10 MiB).

- **CPU rows (#51230).** With `BUN_JSC_useFTLJIT=0` the part-upload CPU of Bun 1.5.0 is at or below Bun 1.4.5's, and lean-s3 on `bench-download` uses 3.0 to 3.7 µs per call on Bun 1.5.0, below Node's 5.57 µs in the table above ([`ftl-on-off.jsonl`](../results/bun-1.4.5-1.5.0-confirm/ftl-on-off.jsonl), Bun only, three rounds of `memory.mjs run` per arm). The issue's reduced reproduction (script and data in the issue) (aws4 alone, 12,000 GET then 12,000 part-upload signatures, 30 processes per arm) gives 7.75 µs of CPU per part-upload call on Bun 1.4.5, 10.25 µs on Bun 1.5.0 and 9.01 µs on Node 26.15.1, with 33 against 64 ms of compile CPU outside the main thread. [oven-sh/bun#51217](https://github.com/oven-sh/bun/issues/51217), filed for the download rows, was closed as a duplicate of [oven-sh/bun#46815](https://github.com/oven-sh/bun/issues/46815).
- **Allocation rows (#51231).** Measured alone with the issue's script, `new URL(s)` allocates 146.6 bytes of JS heap per call on Bun 1.5.0 against 96.8 on Bun 1.4.5, and iterating its `searchParams` 881 against 422; the crypto calls the signers make allocate less on 1.5.0. aws-sig and lean-s3 parse a URL on every signature. The same issue reports that reading `host`, `pathname` and `search` takes 52.3 ns on Bun 1.5.0 and 16.0 ns on Node 26.15.1 (follows [oven-sh/bun#45627](https://github.com/oven-sh/bun/issues/45627)).
- **sigflint-A's collection count.** sigflint-A allocates the same 42.7 MiB per 10,000 `bench-encode` calls on both versions; the measured pass happens to include one more eden collection on Bun 1.5.0 (8 against 7), and other libraries move the other way (aws4 14 to 12, smithy 24 to 23 on `bench-download`). This is where collection boundaries fall, not a change in work, so it is recorded and not filed. This and the peak-RSS rows below are the two departures from § Verdicts, which asks for a report on every confirmed row: the script ([`confirm-bun-versions.mjs`](confirm-bun-versions.mjs)) prints them as confirmed by the range rule, and the reasons here are why no report was filed.
- **Peak RSS.** Bun's peak RSS includes the file-backed pages of the `bun` executable, and on this host their count depends on the page-cache state of that file: two copies of the same Bun 1.5.0 build (identical SHA-256) peak at 13.0 and 28.7 MiB on an empty script, and the whole difference is in `RssFile`. The Bun 1.4.5 and 1.5.0 executables in this run are different files, so their peak-RSS rows, and the aws4 row where Node is ahead by 2.5 MiB, stay suspected only and are not filed. The same applies to comparing Bun's peak RSS across runs, including the empty-script check quoted in [protocol-node-26.15.1-bun-1.5.0.md](https://github.com/bompus/sigflint/blob/v1.1.0/bench/archive/protocol-node-26.15.1-bun-1.5.0.md).
