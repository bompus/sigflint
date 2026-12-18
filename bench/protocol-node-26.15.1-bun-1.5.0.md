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
