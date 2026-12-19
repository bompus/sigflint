# Measurements on Node 26.15.1 and Bun 1.5.0: plan declared before the run

Declared 2026-12-18, before the first counted unit. This repeats the 2026-12-01 run ([protocol-node-26.14.0-bun-1.4.5.md](protocol-node-26.14.0-bun-1.4.5.md), which follows [protocol-release-1.0.4.md](protocol-release-1.0.4.md)) on newer runtimes. It follows those protocols as written; only the differences are listed here.

## Why measure again

Bun 1.5.0 was released on 2026-12-18. On this host an empty script's peak RSS falls from 32.6 MiB on Bun 1.4.5 to 13.9 MiB on Bun 1.5.0 (three alternating rounds of ten fresh processes; an informal check, not under this protocol). The 2026-12-01 pairing has four peak-RSS rows where Node is ahead, which were reported as [oven-sh/bun#49829](https://github.com/oven-sh/bun/issues/49829). The question is the one of the earlier protocols: do the speed, memory, import and size figures hold for all twelve arms on the current runtimes, and which Node-ahead rows remain?

## What is measured

- **Candidate:** the published sigflint 1.0.6 files `dist/node.js` (`7153026d`) and `dist/bun.js` (`69009b47`), taken from the npm package. Their hashes equal `results/release-1.0.4-artifacts.sha256`, so the code under test is the same bytes as in the two earlier runs. They were not rebuilt.
- **Arms:** all twelve, as before. Nothing is carried forward.
- **Runtimes:** Node v26.15.1 and Bun 1.5.0 (`1.5.0+9749a871a`), both from `PATH` and recorded in every raw row. Node moved too (26.14.0 to 26.15.1): it is the host's installed Node, and the pairing needs both runtimes measured in the same window. Hyperfine 2.0.0, Tinybench 6.2.2.
- **Libraries:** `bench/package.json` and `bench/bun.lock` at the commit that adds this note (hashes recorded in the run's receipt). Since the 2026-12-01 run, `bench/bun.lock` moved fast-xml-parser from 5.11.2 to 5.12.1 (a minio dependency; commit `27559cd`); the twelve measured libraries' own versions did not change.
- **Parts and rounds:** parts A, B, C and D, two rounds each, then rounds 3 to 5 for every part the analyzers leave unsettled after round 2, run with all its arms, as in the 2026-12-01 run. `WINDOW_S=0.5`, `WARMUP_MS=200`, `REPS=5`.
- **Size:** `bench/sizes.mjs` and `bench/tiers.mjs` are run again with Bun 1.5.0's bundler.
- **Client correctness:** `bench/compat-clients.mjs` was run again on Bun 1.5.0 before the measurements, because `bench/bun.lock` changed since the last screen. Every client's pass, differ, error and unsupported counts equal the recorded screen; only its `sigflintVersion`, runtime and lock hash fields changed. `bench/client-correctness-data.mjs` no longer accepts the 1.0.4 screen's npm lock digest.

## Host, admission and the lock

As in the 1.0.4 protocol: native Linux, 24 logical CPUs, shared with other work; each part runs through `bench/run-admitted.sh` inside one `systemd-run` scope with a 2 GiB memory cap, holds the host benchmark lock without waiting, passes a fresh 10-second admission window before and after every unit, and `bench/observe-unit.py` must report a clean unit. Normal priority, no `nice`, no CPU pinning. The controller uses `RETRY_S=15`, `ATTEMPTS=960` and `DEADLINE_S=28800` from the start, the settings the 2026-12-01 run ended with.

## What differs from the 2026-12-01 run

- **Runtimes**, as above.
- **Harness revision.** The run measures at the commit that adds this note, not at `e74bea1`. Since then the part B adapters (`bench/adapters-more.mjs`) were refactored to share request preparation with the compatibility screen (`dec14bf`), and the analyzers compare directly with sigflint-A and tolerate failed or missing controls (`3d30558`, `d565e9d`). Parts A, C and D run the same measuring code; a part B change against the earlier run may partly reflect the refactor.
- **No freeze record**, for the reason the 2026-12-01 protocol gives. The commit, the artifact hashes and the lock hashes stand in for it.
- **Earlier table.** The new pairing is compared with `results/node-26.14.0-bun-1.4.5-node-bun.md`.

## Reproduction

As in [protocol-node-26.14.0-bun-1.4.5.md](protocol-node-26.14.0-bun-1.4.5.md) § Reproduction, at the commit that adds this note, with the earlier table above as the last argument of `pair-node-bun.mjs` and of `compare-pairings.mjs`.

## Results

- Parts A to D ran two rounds each on 2026-12-18 between 15:42 and 20:08 MST. Parts A and B settled after two rounds; parts C and D did not (peak RSS 16 of 20 comparisons, retained heap 62 of 62, import plus first signature 11 of 20), so rounds 3 to 5 of parts C and D were added with all their arms (`results/node-26.15.1-bun-1.5.0-extension-decisions.json`), finishing at 21:11 MST. `DONE gaps: none` in both passes. Other benchmarks on the same host held the lock for long stretches; no unit used all four of its attempts.
- The top-level `results/speed-raw.jsonl`, `speed-more.jsonl`, `memory-raw.jsonl` (both passes concatenated), `memory-calibration-final.jsonl`, `rerun-3-admission.jsonl`, `rerun-3-not-admitted.jsonl` and the three summary files are this run's; local paths in the receipts are replaced by `<scratch>`, `<repo>` and `~`. The 2026-12-01 run's pooled copies moved to `results/node-26.14.0-bun-1.4.5-pooled/`. The per-unit observer receipts and part logs were not committed.
- `results/node-26.15.1-bun-1.5.0-memory-report.md` is the memory and import report. `results/node-26.15.1-bun-1.5.0-node-bun.md` pairs every workload, metric and library across the two runtimes; `results/node-26.15.1-bun-1.5.0-verdict-changes.md` (made by `compare-pairings.mjs`) lists the rows whose verdict changed since the 2026-12-01 pairing.
- The correctness screens (`screen.mjs`) were run again on the measured artifacts for sigflint 1.0.6 on both runtimes; only their version field changed.
- Bun is ahead with disjoint ranges in 193 of 231 rows. Node is ahead with disjoint ranges in 19 rows: 16 GC rows (pause time or count), which use different instruments on the two runtimes and stay suspected only; the heap per cached signing key, also measured with different instruments; and the CPU per call of `aws4` on `bench-download` and `bench-part-put`, whose disposition cells were edited by hand after the pairing was generated to point to [oven-sh/bun#51217](https://github.com/oven-sh/bun/issues/51217) (filed 2026-12-18 and closed by Bun as a duplicate of [oven-sh/bun#46815](https://github.com/oven-sh/bun/issues/46815) the same night; the cells now name #46815 and [oven-sh/bun#51230](https://github.com/oven-sh/bun/issues/51230); filed with a same-session rerun of the stand-alone `aws4` loop: CPU per call in calls 2,001 to 12,000 is 6.83 µs on Node 26.15.1, 9.59 µs on Bun 1.4.5, 9.19 µs on Bun 1.5.0 and 3.58 µs on Bun 1.5.0 with `BUN_JSC_useFTLJIT=0`; it follows the older [oven-sh/bun#46815](https://github.com/oven-sh/bun/issues/46815)), together with the heap-per-key cell. Node is ahead in the median with overlapping ranges in 7 rows. The [Bun 1.4.5 against Bun 1.5.0 confirmation run](protocol-bun-1.4.5-1.5.0-confirm.md) settled four of them, and their disposition cells were also edited by hand: CPU of lean-s3 on `bench-download` (confirmed, reported in #51230), CPU of sigflint-A on `bench-encode` and peak RSS of smithy (noise), and peak RSS of aws4 (Node ahead, suspected only, because Bun's peak RSS depends on the page-cache state of the `bun` executable). Replaying `pair-node-bun.mjs` writes the generated text back into those seven cells; the verdict columns do not change.
- No peak-RSS row has Node ahead with disjoint ranges in this pairing. The four rows that did on Bun 1.4.5 were reported as [oven-sh/bun#49829](https://github.com/oven-sh/bun/issues/49829), which was closed as fixed in Bun 1.5.0. Peak RSS of Bun is not compared across runs or Bun builds: the confirmation run found that it includes the file-backed pages of the `bun` executable, whose count depends on that file's page-cache state (two copies of the same Bun 1.5.0 build peak at 13.0 and 28.7 MiB on an empty script), so the empty-script figures under "Why measure again" do not show a change between the Bun versions.
