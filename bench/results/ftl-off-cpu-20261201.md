# CPU per call of `aws4` with Bun's FTL tier off, 2026-12-01

A small experiment, not part of the Node 26.14.0 and Bun 1.4.5 comparison run. It checks one claim in `docs/benchmarks.md`: that most of Bun's extra CPU per call in the first window of a `bench-download` loop is JavaScriptCore compiling its top tier (FTL) on background threads, and that it goes away with `BUN_JSC_useFTLJIT=0`. The loop is the reproduction in [oven-sh/bun#46815](https://github.com/oven-sh/bun/issues/46815). Nothing was posted to that issue from this run.

## Method

- Host: native Linux 7.2.12 (x86_64); each unit took the host benchmark lock without waiting and passed `bench/admit-native-linux.py` before and after (the `admitBefore` and `admitAfter` fields of the raw file).
- Runtimes: Node 26.14.0; Bun 1.4.4 (`38afee6c8`); Bun 1.4.5 (`a7733435c`); official builds.
- Library: `aws4` 1.13.2, one `GET` signature for an S3 object path, no network.
- Script: `repro.mjs` below (the reproduction of the issue with a line written to a file, formatted with this repository's formatter), run once per process. It signs in a loop and records CPU time (`process.cpuUsage()`), wall time and the main thread's own CPU time (`/proc/thread-self/schedstat`) at 2,000, 12,000, 25,000, 50,000, 100,000, 200,000 and 210,000 calls. The first window is calls 2,001 to 12,000; the steady window is calls 200,001 to 210,000.
- Timing: Hyperfine 2.0.0 started 1 warm-up and 10 fresh processes per arm and round (`-N`, output discarded); each process wrote one JSON line to a file.
- Arms: `node`, `node-AA` (a second Node arm, the A/A control), `bun144`, `bun145`, `bun145-AA` (a second Bun 1.4.5 arm), and `bun145-noFTL` (Bun 1.4.5 with `BUN_JSC_useFTLJIT=0`).
- Rounds: 3, alternating the arm order (forward in rounds 1 and 3, reversed in round 2). The figure for an arm is the median of its three per-round medians; the range is the lowest and highest per-round median.

## Result

| CPU and wall time, `aws4`, Linux 7.2.12 | Node 26.14.0 | Bun 1.4.4 | Bun 1.4.5 | Bun 1.4.5, `BUN_JSC_useFTLJIT=0` |
| --- | ---: | ---: | ---: | ---: |
| CPU per call, calls 2,001 to 12,000 (µs) | 7.08 (7.07-7.12) | 9.46 (9.43-9.57) | 9.47 (9.33-9.62) | 3.96 (3.95-4.00) |
| CPU per call, calls 200,001 to 210,000 (µs) | 5.05 (5.04-5.05) | 3.67 (3.64-3.67) | 3.68 (3.67-3.71) | 3.41 (3.38-3.42) |
| Wall time per call, calls 2,001 to 12,000 (µs) | 6.08 (6.05-6.08) | 4.08 (4.01-4.09) | 4.09 (3.99-4.12) | 3.87 (3.87-3.93) |
| CPU outside the main thread, first 12,000 calls (ms) | 17.75 (17.70-18.05) | 70.95 (70.20-71.15) | 70.55 (68.80-71.10) | 12.60 (12.45-12.75) |

- Bun 1.4.5 against Bun 1.4.4: 9.47 against 9.46 µs in the first window, no change.
- Bun 1.4.5 against Node: 9.47 against 7.08 µs in the first window, 2.39 µs more; in the steady window Bun is lower (3.68 against 5.05 µs).
- With the FTL tier off, Bun 1.4.5's first window drops from 9.47 to 3.96 µs, below Node's 7.08 µs; its CPU outside the main thread drops from 70.55 to 12.60 ms.
- A/A controls: Node against Node differed by 0.04 µs (7.08 and 7.04), Bun 1.4.5 against Bun 1.4.5 by 0.08 µs (9.47 and 9.55) in the first window.

Limits: one library, one request shape, one host and 3 rounds. The loop is stand-alone, not the `bench-download` unit of the comparison, but its first window (calls 2,001 to 12,000) is the same 10,000 calls after 2,000 warm-up calls that the unit times. The result shows where the extra CPU goes in this loop; it does not say what Bun's default should be.

## Files

- [`ftl-off-cpu-20261201-raw.jsonl`](ftl-off-cpu-20261201-raw.jsonl): one line per unit (18 units: 6 arms by 3 rounds) with the admission verdicts before and after, the Hyperfine CPU and memory figures and the 10 per-process samples (`firstWindowCpuUs`, `firstWindowWallUs`, `steadyWindowCpuUs`, `steadyWindowWallUs`, `cpuOutsideMainThreadMsAt12000`). The `cmd` field names the runtime and no longer holds the local install paths.

## `repro.mjs`

```js
// usage: <node|bun> repro.mjs
import { createHash } from 'node:crypto';
import { appendFileSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const aws4 = createRequire(import.meta.url)('aws4');
const CREDS = {
  accessKeyId: 'AKIAIOSFODNN7EXAMPLE',
  secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
};
const sha = (s) => createHash('sha256').update(s).digest('hex');
const url = new URL(
  'https://examplebucket.s3.amazonaws.com/2022/05/media/upload/facebook-131__m4qhsQzwMdHCoc6UnBOYv.webp',
);
const sign = () =>
  aws4.sign(
    {
      host: url.host,
      path: url.pathname + url.search,
      method: 'GET',
      headers: { 'X-Amz-Content-Sha256': sha('') },
      service: 's3',
      region: 'us-east-1',
    },
    CREDS,
  ).headers.Authorization;

const mainNs = () => Number(readFileSync('/proc/thread-self/schedstat', 'utf8').split(' ')[0]);
const t0 = process.hrtime.bigint(),
  c0 = process.cpuUsage(),
  m0 = mainNs();
const at = [];
let done = 0;
for (const target of [2000, 12000, 25000, 50000, 100000, 200000, 210000]) {
  for (; done < target; done++) sign();
  const c = process.cpuUsage(c0);
  at.push({
    calls: done,
    wallMs: Number(process.hrtime.bigint() - t0) / 1e6,
    cpuMs: (c.user + c.system) / 1e3,
    mainMs: (mainNs() - m0) / 1e6,
  });
}
// µs per call between two checkpoints, and CPU outside the main thread at 12,000 calls
const per = (a, b, k) => ((at[b][k] - at[a][k]) * 1000) / (at[b].calls - at[a].calls);
const line = JSON.stringify({
  runtime: typeof Bun !== 'undefined' ? `bun ${Bun.revision}` : `node ${process.version}`,
  firstWindowCpuUs: +per(0, 1, 'cpuMs').toFixed(2),
  firstWindowWallUs: +per(0, 1, 'wallMs').toFixed(2),
  steadyWindowCpuUs: +per(5, 6, 'cpuMs').toFixed(2),
  steadyWindowWallUs: +per(5, 6, 'wallMs').toFixed(2),
  cpuOutsideMainThreadMsAt12000: +(at[1].cpuMs - at[1].mainMs).toFixed(1),
});
console.log(line);
if (process.env.OUT) appendFileSync(process.env.OUT, line + '\n');
```
