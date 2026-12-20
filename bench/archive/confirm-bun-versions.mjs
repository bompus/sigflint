// Verdicts of the Bun 1.4.5 against Bun 1.5.0 confirmation run (protocol-bun-1.4.5-1.5.0-confirm.md).
// usage: bun confirm-bun-versions.mjs [results dir, default results/bun-1.4.5-1.5.0-confirm]
import { readFileSync } from 'node:fs';

/** @typedef {Record<string, any>} Row one JSON line of the raw results */
/** @typedef {{ n: number, med: number, lo: number, hi: number }} Stat */

const D =
  process.argv[2] ?? new URL('../results/bun-1.4.5-1.5.0-confirm', import.meta.url).pathname;
/** @param {string} f @returns {Row[]} */
const rd = (f) =>
  readFileSync(`${D}/${f}`, 'utf8')
    .trim()
    .split('\n')
    .map((l) => JSON.parse(l));
/** @param {Row} r @returns {string} */
const rtOf = (r) =>
  r.rt ??
  (String(r.runtime).startsWith('node')
    ? 'node'
    : r.runtime === 'bun 1.4.5'
      ? 'bun145'
      : r.runtime === 'bun 1.5.0'
        ? 'bun150'
        : '?');
/** @param {number[]} a */
const med = (a) => {
  const s = [...a].sort((x, y) => x - y),
    m = s.length >> 1;
  return s.length % 2
    ? /** @type {number} */ (s[m])
    : (/** @type {number} */ (s[m - 1]) + /** @type {number} */ (s[m])) / 2;
};
/** S[metric|arm|workload][runtime][round] = value @type {Record<string, Record<string, Record<string, number>>>} */
const S = {};
/**
 * @param {string} m
 * @param {string} arm
 * @param {string} wl
 * @param {string} rt
 * @param {number} round
 * @param {number} v
 */
const put = (m, arm, wl, rt, round, v) => {
  if (Number.isFinite(v)) {
    ((S[`${m}|${arm}|${wl}`] ??= {})[rt] ??= {})[round] = v;
  }
};
for (const [part, f] of [
  ['A', 'speed-raw.jsonl'],
  ['B', 'speed-more.jsonl'],
]) {
  for (const r of rd(/** @type {string} */ (f))) {
    if (r.status === 'ok') {
      put(`speed${part}`, r.arm, r.workload, rtOf(r), r.round, r.nsPerOp);
    }
  }
}
/** @type {Record<string, Record<string, number>>} */
const bunAlloc = {};
for (const r of rd('memory-raw.jsonl')) {
  const rt = rtOf(r),
    arm = r.armTag ?? r.arm;
  if (r.src === 'jsc-log') {
    if (r.procKind === 'alloc') {
      (bunAlloc[`${arm}|${r.round}|${r.workload}|${rt}`] ??= {})[r.region] = r.heapBytesPerCall;
    }
    if (r.procKind === 'run' && r.region === 'run-pass1') {
      put('gcCount', arm, r.workload, rt, r.round, r.gcCount);
      put('gcMs', arm, r.workload, rt, r.round, r.gcMs);
    }
    continue;
  }
  if (r.status !== 'ok') {
    continue;
  }
  if (r.mode === 'alloc' && rt === 'node' && r.workload?.startsWith('bench-')) {
    put('allocBytes', arm, r.workload, rt, r.round, r.heapBytesPerCall);
  }
  if (r.mode === 'run' && r.workload?.startsWith('bench-')) {
    put('cpuUs', arm, r.workload, rt, r.round, r.cpuUsPerCall);
    if (rt === 'node') {
      put('gcCount', arm, r.workload, rt, r.round, r.gcCount);
      put('gcMs', arm, r.workload, rt, r.round, r.gcMs);
    }
  }
  if (r.mode === 'run' && r.workload === '(process)') {
    put('maxRss', arm, '-', rt, r.round, r.maxRssBytes);
  }
}
for (const [k, v] of Object.entries(bunAlloc)) {
  const [arm = '', round, wl = '', rt = ''] = k.split('|');
  const real = v['alloc-real'],
    control = v['alloc-control'];
  if (real !== undefined && control !== undefined) {
    put('allocBytes', arm, wl, rt, Number(round), real - control);
  }
}
// The protocols give no verdict from fewer than two rounds on either side of a comparison.
const MIN_ROUNDS = 2;
// A/A spread per speed part and runtime: the largest, over workloads, median per-round |A-B| / mean, in %.
// Missing when no workload has the two control arms in at least MIN_ROUNDS common rounds.
/** @type {Record<string, number>} */
const aa = {};
for (const part of ['A', 'B']) {
  const [ctlA, ctlB] = part === 'A' ? ['sigflint-A', 'sigflint-B'] : ['final-1', 'final-2'];
  for (const rt of ['bun145', 'bun150', 'node']) {
    let mx = -1;
    for (const [k, byRt] of Object.entries(S)) {
      const [m, arm, wl] = k.split('|');
      const a = byRt[rt],
        b = S[`${m}|${ctlB}|${wl}`]?.[rt];
      if (m !== `speed${part}` || arm !== ctlA || !a || !b) {
        continue;
      }
      const d = Object.keys(a)
        .filter((r) => b[r] !== undefined)
        .map((r) => {
          const x = /** @type {number} */ (a[r]),
            y = /** @type {number} */ (b[r]);
          return (200 * Math.abs(x - y)) / (x + y);
        });
      if (d.length >= MIN_ROUNDS) {
        mx = Math.max(mx, med(d));
      }
    }
    if (mx >= 0) {
      aa[`${part}|${rt}`] = mx;
    }
  }
}
// declared rows: 'reg' = Bun 1.4.5 against Bun 1.5.0, 'node' = Node against Bun 1.5.0
/** @type {[string, string, string, 'reg' | 'node'][]} */
const rows = [
  ['speedA', 'sigflint-A', 'bench-body-1k', 'reg'],
  ['speedA', 'sigflint-A', 'bench-encode', 'reg'],
  ['speedA', 'sigflint-A', 'bench-part-put', 'reg'],
  ['speedA', 'wdl', 'bench-download', 'reg'],
  ['speedB', 'wdl', 'any-query', 'reg'],
  ['allocBytes', 'aws-sig', 'bench-download', 'reg'],
  ['allocBytes', 'lean-s3', 'bench-download', 'reg'],
  ['allocBytes', 'lean-s3', 'bench-encode', 'reg'],
  ['cpuUs', 'aws4', 'bench-part-put', 'reg'],
  ['cpuUs', 'tiny-oss', 'bench-part-put', 'reg'],
  ['cpuUs', 'lean-s3', 'bench-part-put', 'reg'],
  ['gcCount', 'sigflint-A', 'bench-encode', 'reg'],
  ['gcCount', 'lean-s3', 'bench-encode', 'reg'],
  ['gcMs', 'sigflint-A', 'bench-encode', 'reg'],
  ['cpuUs', 'lean-s3', 'bench-download', 'node'],
  ['cpuUs', 'sigflint-A', 'bench-encode', 'node'],
  ['maxRss', 'aws4', '-', 'node'],
  ['maxRss', 'smithy', '-', 'node'],
];
/** @param {number} x */
const fmt = (x) =>
  Math.abs(x) >= 1e5
    ? (x / 1048576).toFixed(2) + 'Mi'
    : Math.abs(x) >= 100
      ? String(Math.round(x))
      : x.toFixed(3);
/** @param {Record<string, number> | undefined} o @returns {Stat | null} */
const st = (o) => {
  const v = Object.values(o ?? {});
  return v.length ? { n: v.length, med: med(v), lo: Math.min(...v), hi: Math.max(...v) } : null;
};
/** @param {Stat | null} x */
const show = (x) => (x ? `${fmt(x.med)} (${fmt(x.lo)}-${fmt(x.hi)}) n=${x.n}` : 'none');
for (const [m, arm, wl, kind] of rows) {
  const s = S[`${m}|${arm}|${wl}`] ?? {};
  const n = st(s.node),
    o = st(s.bun145),
    b = st(s.bun150);
  const part = m.startsWith('speed') ? m.slice(5) : null;
  /** @type {string[]} */
  const short = [];
  /** @type {[string, Stat | null][]} */
  const sides =
    kind === 'reg'
      ? [
          ['bun145', o],
          ['bun150', b],
        ]
      : [
          ['node', n],
          ['bun150', b],
        ];
  for (const [name, x] of sides) {
    if (!x || x.n < MIN_ROUNDS) {
      short.push(`${name} n=${x?.n ?? 0}`);
    }
  }
  if (kind === 'reg' && part !== null) {
    for (const rt of ['bun145', 'bun150']) {
      if (aa[`${part}|${rt}`] === undefined) {
        short.push(`no A/A control pair for part ${part} on ${rt}`);
      }
    }
  }
  let verdict;
  if (short.length) {
    verdict = `INSUFFICIENT DATA (${short.join(', ')}; at least ${MIN_ROUNDS} rounds needed): no verdict`;
  } else if (kind === 'reg') {
    const gap = o && b ? (100 * (b.med - o.med)) / o.med : NaN;
    const band =
      part === null
        ? null
        : Math.max(3, 2 * Math.max(aa[`${part}|bun145`] ?? 0, aa[`${part}|bun150`] ?? 0));
    const disjoint = !!(o && b && b.lo > o.hi);
    verdict =
      disjoint && (band === null || gap > band)
        ? 'CONFIRMED regression'
        : disjoint
          ? `disjoint but within band (${band?.toFixed(1)}%)`
          : b && o && b.hi < o.lo
            ? 'bun150 better (disjoint)'
            : 'overlap: not a regression';
    verdict += `; gap ${gap.toFixed(1)}%${band !== null ? `, band ${band.toFixed(1)}%` : ''}`;
  } else {
    const gap = n && b ? (100 * (b.med - n.med)) / n.med : NaN;
    verdict =
      n && b && n.hi < b.lo
        ? 'CONFIRMED Node ahead'
        : n && b && b.hi < n.lo
          ? 'Bun ahead (disjoint)'
          : 'overlap: not confirmed';
    verdict += `; bun150 vs node ${gap.toFixed(1)}%`;
  }
  console.log(
    `${m} ${arm} ${wl}\n  node ${show(n)}\n  bun145 ${show(o)}\n  bun150 ${show(b)}\n  => ${verdict}`,
  );
}
console.log('A/A spread %', JSON.stringify(aa));
