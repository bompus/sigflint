# Bun 1.4.5 against Bun 1.5.0, and the overlapping Node-ahead rows: plan declared before the run

Declared 2026-12-18, before the first counted unit. It follows [protocol-node-26.15.1-bun-1.5.0.md](protocol-node-26.15.1-bun-1.5.0.md) for everything not listed here.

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

Each unit (one arm in one round, all three runtimes) takes the host benchmark lock through `bun ~/setupLinuxHost/ubuntu/bench-lock.ts run --label sigflint/<part>-r<round>-<arm> --cap 15m --mem 2G`, which serves waiters in arrival order. Inside the hold, `run-admitted.sh` runs with `PHASE_SCOPE=1`, so it does not open a scope of its own (the hold's scope carries the memory cap and the observer reads it), and with `BENCH_LOCK` set to a private file, so its own `flock` does not compete with the hold. Each unit still passes the admission window before and after, and the observer must report it clean. A refused unit is run again later, at most four attempts per unit, as before.

## Verdicts

- A Bun 1.4.5 to 1.5.0 row is a confirmed regression when the `bun150` range is above the `bun145` range with no overlap, and, for speed rows, the gap is more than the part's band (the larger of 3% and twice the A/A spread). A gap the other way, or overlapping ranges, is not a regression.
- An overlapping Node-ahead row is a confirmed gap when the `node` range is below the `bun150` range with no overlap.
- GC pause and count, and allocation, are compared only between the two Bun versions, which use the same instrument.
- Each confirmed row gets a reduced reproduction and an oven-sh/bun issue, or a comment on a matching one.
