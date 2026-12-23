// Memory of one candidate in one process: <bun|node> memory.mjs <alloc|run> <candidateId> <sigflint entry path (absolute)>
// Same adapters and workloads as speed-together.mjs, which measure.mjs runs first and which checks every signature at two times. Only the candidate's own
// library is loaded here, so this checks the first of the two.
//
// mode alloc, Node (run with a large fixed young generation so a scavenge is rare): heap bytes allocated per call. Calls run in chunks of
//   CHUNK; the managed-heap growth over a chunk divided by CHUNK is one sample; a chunk during which a collection was seen is discarded.
//   A control (a no-op with the same await shape) is measured the same way and subtracted.
// mode alloc, Bun: JavaScriptCore's heap size only moves at a collection, so Bun runs with BUN_JSC_logGC=1: one pass of NA calls is
//   bracketed by two eden collections and by marker lines on stderr; parse-jsc-log.mjs adds up the heap bytes allocated between collections.
// candidate calib: not a signer; allocates a known amount per call (arrays of 512 and 2048 elements) to check both methods.
// mode run: warm-up, forced full GC, baseline; pass 1 of N1 calls (GC count and time on Node, CPU time from process.cpuUsage, peak RSS);
//   forced GC; pass 2 of N2 calls; forced GC. Retained growth = managed heap after a forced GC minus the previous forced-GC reading.
//   Forced collections are never inside a timed or counted pass.
import { readFileSync } from 'node:fs';
import { PerformanceObserver } from 'node:perf_hooks';
import v8 from 'node:v8';
import { freezeClock } from './admission.mjs';
import { loadCandidate } from './adapters-clients.mjs';
/** @typedef {import('./adapters.mjs').Case & { sig: string }} CorpusCase */
/** @typedef {{ duration: number, kind?: number, detail?: { kind?: number } }} GcEntry */

const [mode, candidate, oursPath] = process.argv.slice(2);
const isBun = typeof Bun !== 'undefined';
// read only on Bun (the cast drops the null of the Node branch)
const jsc = /** @type {typeof import('bun:jsc')} */ (isBun ? await import('bun:jsc') : null);
const runtime = isBun ? `bun ${Bun.version}` : `node ${process.versions.node}`;
// JSON.parse reads the Buffer as UTF-8 text (the casts are for the type checker only)
/** @type {CorpusCase[]} */
const corpus = JSON.parse(
  /** @type {string} */ (
    /** @type {unknown} */ (readFileSync(new URL('../test/corpus.json', import.meta.url)))
  ),
);
const expected = Object.fromEntries(corpus.map((c) => [c.id, { sig: c.sig }]));
const workloads =
  candidate === 'calib'
    ? ['calib-512', 'calib-2048']
    : ['bench-download', 'bench-part-put', 'bench-encode', 'bench-body-1k'];
const arm = process.env.ARM ?? candidate;

const WARM = 2000,
  CHUNK = 200,
  CHUNKS = 40,
  NA = 10000,
  N1 = 10000,
  N2 = 10000;
/** @param {string} t */
const mark = (t) => isBun && console.error(`@@${t}`);
/** @type {{ keep?: number[] }} */
const sink = {}; // the calibrator's arrays are kept here so they are not optimized away
// Node runs this with --expose-gc
const forceGC = () => (isBun ? Bun.gc(true) : /** @type {() => void} */ (globalThis.gc)());
const heap = () => (isBun ? jsc.heapSize() : v8.getHeapStatistics().used_heap_size);
const maxRss = () => process.resourceUsage().maxRSS * 1024;
const tick = () => new Promise((r) => setImmediate(r));
/** @param {number[]} a */
const median = (a) => {
  const s = [...a].sort((x, y) => x - y);
  return s.length ? s[Math.floor(s.length / 2)] : null;
};

// collections seen by Node's own GC observer (flushed after a tick)
/** @type {GcEntry[]} */
let gcEntries = [];
if (!isBun) {
  new PerformanceObserver((l) => {
    gcEntries.push(.../** @type {GcEntry[]} */ (l.getEntries()));
  }).observe({ entryTypes: ['gc'] });
}
const takeGc = async () => {
  await tick();
  await tick();
  const e = gcEntries;
  gcEntries = [];
  return e;
};

const CALIB = candidate === 'calib';
const adapters = CALIB
  ? // the calibrator has no sign(): callOf() never calls it
    [
      /** @type {import('./adapters.mjs').Adapter} */ (
        /** @type {unknown} */ ({ id: 'calib', kind: 'sync', unsupported: () => null })
      ),
    ]
  : await loadCandidate(/** @type {string} */ (oursPath), /** @type {string} */ (candidate));
const a = adapters.find((x) => x.id === candidate);
if (!a) {
  throw new Error(`unknown candidate ${candidate}`);
}
/** @param {CorpusCase} c */
const callOf = (c) => {
  if (CALIB) {
    const n = c.id === 'calib-512' ? 512 : 2048;
    return () => {
      sink.keep = new Array(n).fill(1);
      return 'x';
    };
  }
  return a.kind === 'sync' ? () => a.sign(c) : async () => a.sign(c);
};
const noop = a.kind === 'sync' ? () => 'x'.repeat(64) : async () => 'x'.repeat(64);

/**
 * @param {() => any} fn returns a string, or a promise of one for an async adapter
 * @param {number} n
 */
async function calls(fn, n) {
  let sink = 0;
  // a was checked above; a function declaration does not see that check
  if (/** @type {import('./adapters.mjs').Adapter} */ (a).kind === 'sync') {
    for (let i = 0; i < n; i++) {
      sink += fn().length;
    }
  } else {
    for (let i = 0; i < n; i++) {
      sink += (await fn()).length;
    }
  }
  return sink;
}

for (const id of workloads) {
  const c = /** @type {CorpusCase} */ (CALIB ? { id } : corpus.find((x) => x.id === id));
  const base = { arm, candidate, runtime, mode, workload: id };
  if (a.unsupported(c)) {
    console.log(JSON.stringify({ ...base, status: 'unsupported' }));
    continue;
  }
  const restore = freezeClock();
  const got = await callOf(c)(); // an error stops the run
  restore();
  if (!CALIB && got !== /** @type {{ sig: string }} */ (expected[id]).sig) {
    if (candidate === 'sigflint') {
      throw new Error(`sigflint signs ${id} wrongly`);
    }
    console.log(JSON.stringify({ ...base, status: 'wrong-result' }));
    continue;
  }
  const fn = callOf(c);
  await calls(fn, WARM);
  await calls(noop, WARM);

  if (mode === 'alloc' && isBun) {
    for (const [kind, f] of /** @type {[string, () => any][]} */ ([
      ['real', fn],
      ['control', noop],
    ])) {
      forceGC();
      jsc.edenGC();
      mark(`BEGIN ${id} alloc-${kind} ${NA}`);
      await calls(f, NA);
      jsc.edenGC();
      mark('END');
    }
    console.log(JSON.stringify({ ...base, status: 'pending-log', na: NA }));
    continue;
  }
  if (mode === 'alloc') {
    /** @param {() => any} f */
    const sample = async (f) => {
      /** @type {number[]} */
      const heapB = [];
      let kept = 0,
        dropped = 0;
      forceGC();
      await takeGc();
      for (let k = 0; k < CHUNKS; k++) {
        if (k % 10 === 0) {
          forceGC();
          await takeGc();
        }
        const hb = heap();
        await calls(f, CHUNK);
        const ha = heap();
        const gcs = await takeGc();
        if (gcs.length || ha < hb) {
          dropped++;
          continue;
        }
        kept++;
        heapB.push((ha - hb) / CHUNK);
      }
      return { heap: median(heapB), kept, dropped };
    };
    const real = await sample(fn),
      ctl = await sample(noop);
    console.log(
      JSON.stringify({
        ...base,
        status: real.kept >= 10 ? 'ok' : 'too-few-chunks',
        heapBytesPerCall: real.heap == null ? null : Math.round(real.heap - (ctl.heap ?? 0)),
        keptChunks: real.kept,
        droppedChunks: real.dropped,
      }),
    );
    continue;
  }

  // mode run
  forceGC();
  await takeGc();
  // pass 1: Node's GC observer and Bun's collector log give the collections
  mark(`BEGIN ${id} run-pass1 ${N1}`);
  const cpu0 = process.cpuUsage();
  await calls(fn, N1);
  const cpu = process.cpuUsage(cpu0);
  mark('END');
  const gcs = isBun ? null : await takeGc();
  forceGC();
  const heapAfter1 = heap();
  await calls(fn, N2);
  forceGC();
  const heapAfter2 = heap();
  console.log(
    JSON.stringify({
      ...base,
      status: 'ok',
      heapAfter1,
      heapAfter2,
      gcCount: gcs ? gcs.length : null,
      gcMs: gcs ? gcs.reduce((s, e) => s + e.duration, 0) : null,
      cpuUsPerCall: (cpu.user + cpu.system) / N1,
    }),
  );
}
console.log(
  JSON.stringify({
    arm,
    candidate,
    runtime,
    mode,
    workload: '(process)',
    status: 'ok',
    maxRssBytes: maxRss(),
  }),
);
