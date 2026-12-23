// Pairs Node and Bun for every workload, metric and library measured on both, from speed-summary.json and memory-summary.json, as a Markdown table.
// A runtime is ahead when its lowest-to-highest range over the processes or rounds is disjoint from the other's; otherwise the direction of the medians is
// given and the ranges overlap. Usage: bun bench/pair-node-bun.mjs [results dir=bench/results] > <report.md>
import { readFileSync } from 'node:fs';

const dir = process.argv[2] ?? new URL('results', import.meta.url).pathname;
/** @param {string} file */
const read = (file) => JSON.parse(readFileSync(`${dir}/${file}`, 'utf8'));
/** @typedef {{ median: number, min: number, max: number }} Stat */
/** @type {Map<string, { node?: Stat, bun?: Stat }>} metric|workload|library -> both runtimes */
const pairs = new Map();
/** @param {string} key @param {'node' | 'bun'} runtime @param {Stat} stat */
const add = (key, runtime, stat) => pairs.set(key, { ...pairs.get(key), [runtime]: stat });

for (const [key, { arms }] of Object.entries(read('speed-summary.json').cells)) {
  const [runtime, workload] = key.split('|');
  for (const [arm, s] of Object.entries(arms)) {
    if (s.status === 'ok') {
      add(
        `ns per call|${workload}|${arm}`,
        /** @type {'node' | 'bun'} */ (runtime?.split(' ')[0]),
        {
          median: s.medianNs,
          min: s.minNs,
          max: s.maxNs,
        },
      );
    }
  }
}
// Heap growth, collections and pauses are read with different instruments on the two runtimes, and Bun's peak memory depends on what the page cache holds of
// its executable, so those are not paired.
/** @type {Record<string, [label: string, scale: number]>} the raw CPU time is in microseconds per call */
const COMPARABLE = {
  cpuUs: ['CPU ms per 10,000 calls', 10],
  firstMs: ['import and first signature, ms', 1],
};
for (const c of read('memory-summary.json').cells) {
  for (const [arm, s] of Object.entries(c.arms)) {
    const [label, scale] = COMPARABLE[c.metric] ?? [];
    if (label && scale && s.median !== undefined) {
      add(`${label}|${c.workload}|${arm}`, c.runtime, {
        median: s.median * scale,
        min: s.min * scale,
        max: s.max * scale,
      });
    }
  }
}

/** @param {number} x */
const fmt = (x) => (Math.abs(x) < 100 ? x.toFixed(2) : Math.round(x).toLocaleString('en-US'));
/** @param {Stat} s */
const cell = (s) => `${fmt(s.median)} (${fmt(s.min)}-${fmt(s.max)})`;
/** @param {Stat} node @param {Stat} bun */
const verdict = (node, bun) =>
  node.max < bun.min
    ? 'Node ahead'
    : bun.max < node.min
      ? 'Bun ahead'
      : `${node.median < bun.median ? 'Node' : 'Bun'} ahead in the median, ranges overlap`;
console.log(`# Node and Bun, paired

Every metric that both runtimes measure the same way, per workload and library: median, then lowest to highest over the processes or rounds. A runtime is ahead when its range is disjoint from the other's.

| metric | workload | library | Node | Bun | verdict |
|---|---|---|--:|--:|---|`);
for (const [key, { node, bun }] of pairs) {
  if (node && bun) {
    console.log(
      `| ${key.split('|').join(' | ')} | ${cell(node)} | ${cell(bun)} | ${verdict(node, bun)} |`,
    );
  }
}
