// Draws the memory charts as static SVG (a dark and a light file each) from results/memory-summary.json.
// Usage: node make-memory-assets.mjs [summary.json] [out dir] [benchmarks.md]   (defaults: results/memory-summary.json, ../docs/, ../docs/benchmarks.md)
// One chart per resource (bars per signer, one panel per runtime, start at zero, median with the min-max range of the rounds as a whisker).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { compareLibraries, sortBestFirst } from './comparison-order.mjs';
import { clientIds } from './client-correctness-data.mjs';
import {
  CHART_THEMES as THEMES,
  escSvg,
  readOptionalSpeedSize,
  speedSegment,
  summaryStrip,
  svgDoc,
} from './make-svg-helpers.mjs';

const here = new URL('.', import.meta.url).pathname;
const [
  summaryPath = `${here}results/memory-summary.json`,
  outDir = `${here}../docs/`,
  readmePath = `${here}../docs/benchmarks.md`,
] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
/**
 * One arm of a comparison in memory-summary.json; ratio is null when the baseline median is 0.
 * @typedef {{ n: number, median: number, min: number, max: number, ratio: number | null, verdict: string }} ArmStats
 */
/** @typedef {{ metric: string, runtime: string, workload: string, unit: string, baseMedian: number, bandPct: number, arms: Record<string, ArmStats> }} Cell */
/** @type {{ cells: Cell[], runtimes?: Record<string, string | string[]> }} */
const summary = JSON.parse(readFileSync(summaryPath, 'utf8'));
// The runtime versions the tables name come from the summary (analyze-memory.mjs records them); a summary without them stops here, before any file is written.
const runtimes = summary.runtimes ?? {};
const labels = Object.keys(runtimes).sort().join(' ');
if (
  labels !== 'bun node' ||
  typeof runtimes.node !== 'string' ||
  typeof runtimes.bun !== 'string'
) {
  throw new Error(
    `${summaryPath} does not name exactly one node and one bun version in "runtimes", and no other runtime label (analyze-memory.mjs writes it from the raw rows; a summary made before that, one that mixes versions under one label or one with a third runtime, such as bun144, cannot be charted: split it with archive/split-runtimes.mjs first)`,
  );
}
/**
 * The rounds behind the cells shown: one number, or a range when they differ.
 * @param {...[string, string]} shown pairs of metric and workload
 */
const roundsOf = (...shown) => {
  const n = summary.cells
    .filter((c) => shown.some(([m, w]) => c.metric === m && c.workload === w))
    .flatMap((c) => Object.values(c.arms).map((a) => /** @type {ArmStats} */ (a).n));
  return Math.min(...n) === Math.max(...n) ? `${n[0]}` : `${Math.min(...n)} to ${Math.max(...n)}`;
};
const campaignHeadline = readOptionalSpeedSize(dirname(resolve(summaryPath)));
/** @typedef {import('./make-svg-helpers.mjs').ChartTheme} Theme */
/** @type {Record<string, string>} */
const NAMES = {
  'sigflint-A': 'sigflint',
  aws4fetch: 'aws4fetch',
  aws4: 'aws4',
  smithy: '@smithy/signature-v4',
  'aws-sig': 'aws-sig',
  wdl: '@wdl-dev/aws-sigv4',
  minio: 'minio',
};
const ORDER = [...Object.keys(NAMES), ...clientIds].sort((a, b) =>
  compareLibraries(NAMES[a] ?? a, NAMES[b] ?? b),
);
/** @param {unknown} s */
const esc = escSvg;
/**
 * @param {number} x
 * @param {number} y
 * @param {unknown} s
 * @param {{ size?: number, fill?: string, anchor?: string, weight?: number }} [style]
 */
const text = (x, y, s, { size = 12, fill, anchor = 'start', weight = 400 } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${esc(s)}</text>`;
/** @type {Record<string, (v: number) => string>} */
const unitFmt = {
  B: (v) =>
    v >= 1048576
      ? `${(v / 1048576).toFixed(1)} MiB`
      : v >= 1024
        ? `${(v / 1024).toFixed(1)} KiB`
        : `${Math.round(v)} B`,
  ms: (v) => `${v >= 100 ? v.toFixed(0) : v.toFixed(1)} ms`,
  // startup, which someone waits on
  waitMs: (v) => `${v.toFixed(2)} ms`,
  '': (v) => `${Math.round(v)}`,
};

// charts: metric id, workload ('-' for process-level), title, subtitle
const CHARTS = [
  {
    file: 'memory-alloc',
    metric: 'allocBytes',
    workload: 'bench-download',
    title: 'Heap allocated per signature',
    sub: 'Plain GET, managed heap only, lower is better; lowest first after Sigflint',
  },
  {
    file: 'memory-gc',
    metric: 'gcMs',
    workload: 'bench-download',
    title: 'Garbage-collection pause per 10,000 signatures',
    sub: 'Plain GET, stop-the-world time, lower is better; lowest first after Sigflint',
  },
];

// Round tick positions: a step of 1, 2 or 5 times a power of ten in the unit shown on the axis (KiB and MiB for bytes).
/**
 * @param {number} max
 * @param {string} unit
 */
function axis(max, unit) {
  const div = unit === 'B' ? (max >= 1048576 ? 1048576 : max >= 1024 ? 1024 : 1) : 1;
  const raw = (max * 1.08) / div / 4,
    pow = 10 ** Math.floor(Math.log10(raw));
  const step = /** @type {number} */ ([1, 2, 5, 10].find((m) => m * pow >= raw)) * pow * div;
  /** @type {number[]} */
  const ticks = [];
  for (let v = 0; v < max * 1.08 + step; v += step) {
    ticks.push(v);
    if (v >= max * 1.08) {
      break;
    }
  }
  const suffix = unit === 'B' ? { 1: 'B', 1024: 'KiB', 1048576: 'MiB' }[div] : unit;
  /** @param {number} v */
  const label = (v) =>
    `${+(v / div).toFixed(2)}${unit === 'B' || unit === 'ms' ? ' ' + suffix : ''}`;
  return { ticks, top: /** @type {number} */ (ticks.at(-1)), label };
}

/**
 * @param {Theme} t
 * @param {string} rt
 * @param {Cell} cells
 * @param {{ x0: number, plotW: number, top: number, unit: string }} layout
 */
function panel(t, rt, cells, { x0, plotW, top, unit }) {
  const rows = sortBestFirst(
    ORDER.filter((a) => cells.arms[a]).map((a) => {
      const stats = /** @type {ArmStats} */ (cells.arms[a]);
      return { arm: a, label: NAMES[a] ?? a, value: stats.median, ...stats };
    }),
    'lower',
  );
  const max = Math.max(...rows.map((r) => r.max));
  const rowH = 26;
  const ax = axis(max, unit);
  /** @param {number} v */
  const gx = (v) => x0 + (plotW * v) / ax.top;
  let out = text(x0 - 10, top - 14, rt === 'node' ? `Node.js` : `Bun`, {
    size: 13,
    fill: t.text,
    weight: 700,
    anchor: 'end',
  });
  for (const v of ax.ticks) {
    out +=
      `<line x1="${gx(v)}" y1="${top - 6}" x2="${gx(v)}" y2="${top + rows.length * rowH - 4}" stroke="${t.grid}"/>` +
      text(gx(v), top + rows.length * rowH + 10, ax.label(v), {
        size: 10,
        fill: t.muted,
        anchor: 'middle',
      });
  }
  let y = top;
  for (const r of rows) {
    const ours = r.arm === 'sigflint-A';
    out += text(x0 - 10, y + 14, r.label, {
      fill: ours ? t.text : t.muted,
      anchor: 'end',
      weight: ours ? 700 : 400,
    });
    out += `<rect x="${x0}" y="${y}" width="${Math.max(2, gx(r.median) - x0)}" height="18" rx="3" fill="${ours ? t.ours : t.other}"/>`;
    out += `<line x1="${gx(r.min)}" y1="${y + 9}" x2="${gx(r.max)}" y2="${y + 9}" stroke="${t.text}" stroke-width="1.5"/><line x1="${gx(r.min)}" y1="${y + 4}" x2="${gx(r.min)}" y2="${y + 14}" stroke="${t.text}"/><line x1="${gx(r.max)}" y1="${y + 4}" x2="${gx(r.max)}" y2="${y + 14}" stroke="${t.text}"/>`;
    // a null ratio compares false (the casts are for the type checker only)
    const ratio =
      /** @type {number} */ (r.ratio) >= 10
        ? /** @type {number} */ (r.ratio).toFixed(0)
        : r.ratio?.toFixed(1);
    const note = ours
      ? ''
      : r.verdict === 'no clear change'
        ? `  (${ratio}×, no clear change)`
        : /** @type {number} */ (r.ratio) > 0 && cells.baseMedian > 0
          ? `  (${ratio}×)`
          : '';
    out += text(
      gx(r.max) + 6,
      y + 13,
      `${/** @type {(v: number) => string} */ (unitFmt[unit])(r.median)}${note}`,
      {
        fill: t.text,
        weight: ours ? 700 : 400,
      },
    );
    y += rowH;
  }
  return { body: out, height: top + rows.length * rowH + 24 };
}

// a client the results hold no measurement for stays listed as not measured; one with results gets its bars and table row
const unmeasuredClients = clientIds.filter((id) => !summary.cells.some((c) => c.arms[id]));
for (const ch of CHARTS) {
  const descParts = ['node', 'bun']
    .map((rt) => {
      const c = summary.cells.find(
        (x) => x.metric === ch.metric && x.runtime === rt && x.workload === ch.workload,
      );
      if (!c) {
        return null;
      }
      const fmt = /** @type {(v: number) => string} */ (unitFmt[c.unit]);
      const items = ORDER.filter((a) => c.arms[a]).map(
        (a) => `${NAMES[a] ?? a} ${fmt(/** @type {ArmStats} */ (c.arms[a]).median)}`,
      );
      return `${rt === 'node' ? 'Node.js' : 'Bun'} ${runtimes[rt]}: ${items.join(', ')}`;
    })
    .filter(Boolean)
    .join('. ');
  /** @param {string} rt */
  const baseMed = (rt) =>
    summary.cells.find(
      (x) => x.metric === ch.metric && x.runtime === rt && x.workload === ch.workload,
    )?.arms['sigflint-A']?.median;
  const nodeMed = baseMed('node');
  const bunMed = baseMed('bun');
  const fmtAlloc = (/** @type {number | undefined} */ v) =>
    v !== undefined ? `${(v / 1024).toFixed(1)} KiB` : 'not measured';
  const fmtGc = (/** @type {number | undefined} */ v) =>
    v !== undefined ? `${v.toFixed(1)} ms` : 'not measured';
  const speedSeg = speedSegment(campaignHeadline);
  const sizeSeg = campaignHeadline.gzipKb ? `Size: ${campaignHeadline.gzipKb} kB gzip` : null;
  const memSeg =
    ch.metric === 'allocBytes'
      ? `Heap/call: ${fmtAlloc(nodeMed)} Node / ${fmtAlloc(bunMed)} Bun`
      : `GC pause/10k: ${fmtGc(nodeMed)} Node / ${fmtGc(bunMed)} Bun`;
  const stripSummary = [speedSeg, memSeg, sizeSeg].filter(Boolean).join(' · ');
  for (const [mode, t] of Object.entries(THEMES)) {
    const w = 900;
    let body =
      text(20, 28, ch.title, { size: 16, fill: t.text, weight: 600 }) +
      text(20, 48, ch.sub, { size: 12, fill: t.muted }) +
      summaryStrip(t, { y: 60, w: w - 40, summary: stripSummary });
    let y = 126;
    for (const rt of ['node', 'bun']) {
      const cells = summary.cells.find(
        (c) => c.metric === ch.metric && c.runtime === rt && c.workload === ch.workload,
      );
      if (!cells) {
        continue;
      }
      const p = panel(t, rt, cells, { x0: 190, plotW: 430, top: y, unit: cells.unit });
      body += p.body;
      y = p.height + 36;
    }
    body += text(
      20,
      y,
      `Bars: median of ${roundsOf([ch.metric, ch.workload])} rounds; whisker: lowest to highest round; (N×): times Sigflint, or no clear change when inside the noise band. Each round is a fresh process.`,
      { size: 11, fill: t.muted },
    );
    y += 20;
    if (unmeasuredClients.length) {
      body += text(20, y, `Not measured: ${unmeasuredClients.join(', ')}.`, {
        size: 11,
        fill: t.muted,
      });
      y += 20;
    }
    writeFileSync(
      join(outDir, `${ch.file}-${mode}.svg`),
      svgDoc(t, {
        id: `sigflint-${ch.file}-${mode}`,
        w,
        h: y,
        title: ch.title,
        desc: descParts,
        body,
      }),
    );
  }
}
console.log(`wrote ${CHARTS.length * 2} charts to ${outDir}`);

// ---- README: fill the marked memory block (charts, one table per runtime) -------------------------------------------------
/**
 * @param {Cell | undefined} c
 * @param {string} arm
 * @param {string} unit
 */
const fmtCell = (c, arm, unit) => {
  const a = c?.arms[arm];
  if (!a) {
    return 'Not measured';
  }
  const v = /** @type {(v: number) => string} */ (unitFmt[unit])(a.median);
  if (arm === 'sigflint-A') {
    return `**${v}**`;
  }
  // a null ratio compares false (the casts are for the type checker only)
  const r =
    /** @type {number} */ (a.ratio) >= 10
      ? /** @type {number} */ (a.ratio).toFixed(0)
      : a.ratio?.toFixed(1);
  return a.verdict === 'no clear change' ? `${v} (no clear change)` : `${v} (${r}×)`;
};
/** @type {[string, string, string][]} */
const COLS = [
  ['Heap allocated per call', 'allocBytes', 'bench-download'],
  ['Collections per 10,000 calls', 'gcCount', 'bench-download'],
  ['GC pause per 10,000 calls', 'gcMs', 'bench-download'],
  ['Peak memory of the process', 'maxRss', '-'],
  ['Import + first signature', 'firstMs', '-'],
];
/**
 * @param {string} m
 * @param {string} rt
 * @param {string} wl
 */
const cell = (m, rt, wl) =>
  summary.cells.find((c) => c.metric === m && c.runtime === rt && c.workload === wl);
/** @type {Record<string, string>} */
const FULL = {
  aws4: 'aws4',
  minio: 'minio',
  aws4fetch: 'aws4fetch',
  smithy: '@smithy/signature-v4',
  'aws-sig': 'aws-sig',
  wdl: '@wdl-dev/aws-sigv4',
  'sigflint-A': '**sigflint**',
};
/** @param {string} rt */
const runtimeLabel = (rt) => `${rt === 'node' ? 'Node' : 'Bun'} ${runtimes[rt]}`;
let md = '';
for (const rt of ['node', 'bun']) {
  md += `\n**${runtimeLabel(rt)}**, plain GET of one key:\n\n| Library | ${COLS.map((c) => c[0]).join(' | ')} |\n|---|${COLS.map(() => '--:').join('|')}|\n`;
  for (const arm of ORDER) {
    md += `| ${FULL[arm] ?? arm} | ${COLS.map(([, m, wl]) => fmtCell(cell(m, rt, wl), arm, m === 'firstMs' ? 'waitMs' : (cell(m, rt, wl)?.unit ?? ''))).join(' | ')} |\n`;
  }
}
// allocation comparisons without a clear increase (listed beside the range so it is not read as covering them)
const allocUnclear = summary.cells
  .filter((c) => c.metric === 'allocBytes')
  .flatMap((c) =>
    Object.entries(c.arms)
      .filter(
        ([a, x]) => a !== 'sigflint-A' && a !== 'sigflint-B' && x.verdict !== 'more than sigflint',
      )
      .map(([a, x]) => `${a} on ${c.runtime} ${c.workload} (${x.ratio?.toFixed(2) ?? 'n/a'}×)`),
  );
// the spread of the allocation ratio over every workload the library signs correctly
const ratios = /** @type {number[]} */ (
  summary.cells
    .filter((c) => c.metric === 'allocBytes')
    .flatMap((c) =>
      Object.entries(c.arms)
        .filter(
          ([a, x]) =>
            a !== 'sigflint-A' && a !== 'sigflint-B' && x.verdict === 'more than sigflint',
        )
        .map(([, x]) => x.ratio),
    )
);
/** @param {string} m */
const bandOf = (m) => {
  const b = summary.cells.filter((c) => c.metric === m).map((c) => Math.round(c.bandPct));
  return Math.min(...b) === Math.max(...b)
    ? `${b[0]}%`
    : `${Math.min(...b)}% to ${Math.max(...b)}%`;
};
const bands = /** @type {[string, string][]} */ ([
  ['heap per call', 'allocBytes'],
  ['GC pause', 'gcMs'],
  ['peak memory', 'maxRss'],
  ['import + first signature', 'firstMs'],
])
  .map(([n, m]) => `${n} ${bandOf(m)}`)
  .join('; ');
const block = `<picture>
  <source media="(prefers-color-scheme: dark)" srcset="memory-alloc-dark.svg">
  <img alt="Bar chart: heap allocated per signature on Node.js and Bun" src="memory-alloc-light.svg">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="memory-gc-dark.svg">
  <img alt="Bar chart: garbage-collection pause per 10,000 signatures on Node.js and Bun" src="memory-gc-light.svg">
</picture>
${md}
Median of ${roundsOf(['allocBytes', 'bench-download'], ['gcCount', 'bench-download'], ['gcMs', 'bench-download'], ['maxRss', '-'], ['firstMs', '-'])} rounds, one fresh process per library, runtime and round (for import, each round is the median of 5 timed fresh processes). “(×)” is the library's value divided by Sigflint's; “no clear change” means the gap is inside the reporting band, the ranges over the rounds overlap, or the gap is within twice the band (a comparison still unsettled at the cap is shown this way even where its median gap is outside the band, as with the retained-heap comparisons). In the ${ratios.length} allocation comparisons with a clear increase, the libraries that sign the workload correctly allocate ${Math.min(...ratios).toFixed(1)} to ${Math.max(...ratios).toFixed(0)} times as much heap per call as Sigflint${allocUnclear.length ? `; ${allocUnclear.length} measured comparison${allocUnclear.length === 1 ? '' : 's'} without a clear increase ${allocUnclear.length === 1 ? 'is' : 'are'} left out of that range: ${allocUnclear.join(', ')}` : ''}. Peak memory of the process is the peak across every workload that library signs correctly, which are not the same four for every library (one that signs a workload wrongly, or cannot, skips it), so it is not a plain-GET figure. s3mini cannot sign the plain GET, so it has no heap, collection or pause cell, and its import-plus-first-signature cell comes from signing a part upload instead. Reporting bands (the larger of the metric's floor and twice the larger spread of the two Sigflint control arms): ${bands}. A multiplier followed by “no clear change” is the ratio of medians only; every other multiplier is more than twice its band, with ranges that do not overlap.`;
const readme = readFileSync(readmePath, 'utf8');
if (!readme.includes('<!-- BEGIN memory -->')) {
  throw new Error('docs/benchmarks.md has no memory block');
}
writeFileSync(
  readmePath,
  readme.replace(
    /(<!-- BEGIN memory -->)[\s\S]*?(<!-- END memory -->)/,
    (_, a, b) => `${a}\n${block}\n${b}`,
  ),
);
console.log(
  `benchmarks.md memory block written; allocation ratios ${Math.min(...ratios).toFixed(2)} to ${Math.max(...ratios).toFixed(2)}`,
);
