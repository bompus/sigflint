# What the memory benchmark measures

`measure.mjs` runs it; [`protocol.md`](protocol.md) says how. Raw rows go to `memory-raw.jsonl`, and `analyze-memory.mjs` writes the summary.

Question: how much memory does each signer allocate, retain and hold, how much GC work does it cause, and how long does it take to load and sign for the first time, on Bun and on Node.js?
Workloads: `bench-download`, `bench-part-put`, `bench-encode` and `bench-body-1k` in `test/corpus.json`. Each signer must return the botocore signature (fixed clock) before anything is measured; a wrong result is reported and not measured.

## Metrics, units and what is counted

| Metric | Unit | How |
|---|---|---|
| Heap allocated per call | bytes per call, managed heap only | Node: heap growth over 40 chunks of 200 calls, with a 128 MB fixed young generation so a scavenge is rare; a chunk in which a collection was seen is dropped, at least 10 of 40 must remain. Bun: JavaScriptCore reports its heap size only at a collection, so a pass of 10,000 calls is bracketed by two eden collections and the collector log (`BUN_JSC_logGC=1`) is summed (`parse-jsc-log.mjs`). Both: a no-op with the same await shape is measured the same way and subtracted. Native memory (hash state, Buffers) is not in these numbers. Methods are different per runtime, so Node and Bun numbers are not compared with each other. |
| Collections and pause time | count and ms per 10,000 calls | Node: the `gc` performance observer (stop-the-world duration). Bun: the collector log, sum of the pause per collection. Pass 1 of the run mode. |
| CPU time | µs per call, user + system, whole process | `process.cpuUsage()` over pass 1 (10,000 calls). Includes GC threads. |
| Retained growth | bytes of managed heap after a forced full GC, per 10,000 calls | After a 2,000-call warm-up and a forced GC (baseline), pass 1 (10,000 calls), forced GC, pass 2 (10,000 calls), forced GC. Reported: heap after pass 2 minus heap after pass 1, i.e. growth in steady state, so a one-time cost of compiling code or filling a cache does not count; a leak would show as growth that repeats. Forced collections are never inside a counted pass. |
| Peak RSS | bytes, whole process | `process.resourceUsage().maxRSS` at the end; it includes start-up, the other three workloads and all dependencies, so it is a footprint, not a signing cost. Only the candidate's own library is loaded in each process. |
| Signing-key cache | bytes per cached key, Sigflint only | `cache.mjs`: each call uses a new signing day; heap after a forced GC at 0, 250, 500, 1,000, 1,500 and 2,000 entries (the cap is 1,000, so the last two show the plateau). Control: the same number of calls on one day. The other libraries' caches are not measured. |
| Import and first signature | ms | Hyperfine, a fresh process per start: the whole command less the same command without a library. It covers loading the library, building its client as the adapter does, and the first signature. |

Not measured, with reasons: native (non-JS) allocation per call; allocation of the web (WebCrypto) entry, which is not in the speed matrix either; live-server behaviour; Deno and Workers; memory of the caller's own code around the signer.

## Calibration of the allocation methods (done before the counted runs, kept apart from the claim sample)
A pseudo-candidate `calib` allocates arrays of 512 and 2,048 elements per call. The expected slope is 8 bytes per element. Every run repeats it first; in the run for 1.1.0 it gave Node 8.64 B/element (+8%) and Bun 7.49 B/element (-6%). So each method is linear to within 10%, and a difference between two arms on the same runtime is read as relative; the allocation reporting band therefore has a 6% floor, not 3%. Calibration rows: `results/memory-calibration-final.jsonl`.

## When a difference is clear
For each (runtime, workload, metric): the reporting band is the largest of the relative floor, twice the spread of the two Sigflint controls, and the absolute floor. Their spread is the largest of A's range over the rounds, B's range, and the gap between their medians, each as a share of the median. A difference from sigflint-A is clear only when the gap between the medians is more than twice the band, the ranges of the two over the rounds do not overlap, and all have at least two rounds. Otherwise: no clear change.

| Metric | Relative floor | Absolute floor |
|---|---|---|
| heap allocated per call | 6% | 64 B |
| retained growth per 10,000 calls (second pass) | 3% | 64 KiB |
| collections per 10,000 calls | 3% | 2 |
| GC pause per 10,000 calls | 3% | 1 ms |
| CPU per call | 3% | 0.1 µs |
| peak RSS | 3% | 2 MiB |
| import and first signature | 3% | 1 ms |
| bytes per cached key | 3% | 5 B |

Charts and tables show the median and range of the rounds. Lower is better for every metric here. A result is reported for Sigflint even when another arm is lower.

## Limits
Synthetic requests, all signed on one day; one machine shared with other work; young-generation sizes differ between the Node allocation run (fixed 128 MB) and the Node run mode (defaults), so GC counts describe default settings only; Bun's collector log adds a small cost to its GC time; peak RSS carries the whole runtime; the allocation methods differ per runtime; the web entry, Deno and Workers are not covered.
