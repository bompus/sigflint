# CPU time of `lean-s3` and `fast-s3` on Node and Bun, 2026-12-24

A separate run, not part of the release run of Sigflint 1.2.1. That run (three processes per library and runtime, on a busy computer) showed both libraries using more CPU time on Bun than on Node for 10,000 plain GET signatures: `lean-s3` 44 ms on Node and 59 ms on Bun, `fast-s3` 29 and 40 ms. This run checks whether those gaps repeat. They do not.

## Method

- Runtimes: Node 26.15.1 and Bun 1.5.0 (`9749a871a`), official builds, on native Linux 7.3.8 (x86_64) with 24 logical CPUs and memory at 6000 MT/s.
- Libraries: the versions pinned in `bench/bun.lock`, `@platformatic/fast-s3` 0.2.0 and `lean-s3` at commit `583f297`. One `GET` signature for an S3 object path, no network. Both runtimes gave the same signature before timing.
- Script: `sign.mjs` below, run once per process. The figure is the user plus system time of the whole process (`process.cpuUsage()`) for calls 2,001 to 12,000, the same 10,000 calls after 2,000 warm-up calls that the release run measures.
- Timing: Hyperfine 2.0.0 started 1 warm-up and 10 fresh processes per library, runtime and round, with the order reversed in every second round. Warm-up processes are left out. A run started only when the computer was quiet, and other programs were watched while it ran.
- Settings: on all CPUs, as in the release run; on the eight logical CPUs of the fast cores; and on those with a garbage collection forced after call 2,000, because the release run forces one there.

## Result

CPU time for 10,000 calls in ms, median (lowest to highest process); lower is better.

| Library | Setting | Processes per runtime | Node 26.15.1 | Bun 1.5.0 |
| --- | --- | ---: | ---: | ---: |
| `fast-s3` | all cores | 20 | 35.0 (31.0-38.9) | 30.8 (29.1-31.9) |
| `lean-s3` | all cores | 20 | 42.2 (40.1-46.2) | 45.0 (43.1-46.7) |
| `fast-s3` | fast cores | 30 | 28.4 (27.2-30.0) | 25.9 (24.4-33.5) |
| `lean-s3` | fast cores | 30 | 38.7 (37.6-39.8) | 36.5 (35.6-37.8) |
| `fast-s3` | fast cores, collection forced after call 2,000 | 20 | 33.5 (31.4-34.7) | 21.4 (20.6-27.0) |
| `lean-s3` | fast cores, collection forced after call 2,000 | 20 | 44.8 (43.5-45.9) | 37.1 (36.4-38.5) |

- `fast-s3`: Bun uses less CPU time than Node in every setting.
- `lean-s3`: Bun uses less on the fast cores. On all CPUs its median is 7% higher, and the ranges overlap.

Limits: one request shape on one computer. The loop is stand-alone and not the release run's own script, so this shows that the gaps are not a steady property of the two runtimes, not why the release run found them.

## Files

- [`cpu-lean-fast-s3-20261224-raw.jsonl`](cpu-lean-fast-s3-20261224-raw.jsonl): one line per setting, round, runtime and library (28 lines), each with its 10 processes in `samples`. `firstCpuUs` is the CPU time per call in microseconds for calls 2,001 to 12,000.

## `sign.mjs`

`lean.mjs` is the signing source of `lean-s3`, bundled with Bun without changes.

```js
// usage: <node|bun> sign.mjs <fast-s3|lean-s3>
// Signs one S3 GET in a loop. Prints CPU per call (user + system, whole process) for calls 2,001-12,000 and
// 100,001-110,000, and the CPU used outside the main thread in the first 12,000 calls.
import { createHash } from 'node:crypto';
import { appendFileSync, readFileSync } from 'node:fs';

const lib = process.argv[2];
const CREDS = { accessKeyId: 'AKIAIOSFODNN7EXAMPLE', secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY' };
const region = 'us-east-1', host = 'examplebucket.s3.amazonaws.com';
const key = '2022/05/media/upload/photo-131__m4qhsQzwMdHCoc6UnBOYv.webp';
const sha = (s) => createHash('sha256').update(s).digest('hex');
if (process.env.FIXED) { const t = Date.UTC(2013, 4, 24); Date.now = () => t; }

let sign;
if (lib === 'fast-s3') {
  const { Signer } = await import('./node_modules/@platformatic/fast-s3/dist/signer.js');
  const { encodePath } = await import('./node_modules/@platformatic/fast-s3/dist/serde.js');
  const signer = new Signer(region, 's3');
  sign = () => {
    const headers = ['host', host];
    signer.sign({ method: 'GET', path: '/' + encodePath(key), query: '', headers, payloadHash: sha(''), credentials: CREDS, time: Date.now() });
    return headers.at(-1);
  };
} else if (lib === 'lean-s3') {
  const { getAuthorizationHeader, buildRequestUrl, prepareHeadersForSigning, now, KeyCache } = await import('./lean.mjs');
  const cache = new KeyCache();
  sign = () => {
    const hash = sha(''), time = now();
    const url = buildRequestUrl(`https://${host}/{bucket}`, '', region, key);
    const headers = prepareHeadersForSigning({ host, 'x-amz-date': time.dateTime, 'x-amz-content-sha256': hash });
    return getAuthorizationHeader(cache, 'GET', url.pathname, '', time, headers, region, hash, CREDS.accessKeyId, CREDS.secretAccessKey);
  };
} else throw new Error(`unknown library ${lib}`);
if (process.env.FIXED) { console.log(sign().slice(-64)); process.exit(); }

const mainNs = () => Number(readFileSync('/proc/thread-self/schedstat', 'utf8').split(' ')[0]);
const t0 = process.hrtime.bigint(), c0 = process.cpuUsage(), m0 = mainNs();
const at = [];
let done = 0, sink = 0;
for (const target of [2000, 12000, 100000, 110000]) {
  for (; done < target; done++) sink += sign().length;
  if (process.env.GC && target === 2000) typeof Bun !== 'undefined' ? Bun.gc(true) : gc();
  const c = process.cpuUsage(c0);
  at.push({ calls: done, wall: Number(process.hrtime.bigint() - t0) / 1e3, cpu: c.user + c.system, main: (mainNs() - m0) / 1e3 });
}
const per = (a, b, k) => +((at[b][k] - at[a][k]) / (at[b].calls - at[a].calls)).toFixed(2);
const line = JSON.stringify({
  runtime: typeof Bun !== 'undefined' ? `bun ${Bun.revision}` : `node ${process.version}`, lib,
  firstCpuUs: per(0, 1, 'cpu'), firstWallUs: per(0, 1, 'wall'), steadyCpuUs: per(2, 3, 'cpu'), steadyWallUs: per(2, 3, 'wall'),
  offMainMs: +((at[1].cpu - at[1].main) / 1e3).toFixed(1),
});
console.log(line);
if (process.env.OUT) appendFileSync(process.env.OUT, line + '\n');
```
