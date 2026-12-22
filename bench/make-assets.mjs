// Draws the README charts as static SVG (a dark and a light file for each) and fills the Markdown tables of
// docs/benchmarks.md, all from the files in results/. Usage: node make-assets.mjs  ->  ../docs/*.svg and ../docs/benchmarks.md
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { compareLibraries, sortBestFirst } from './comparison-order.mjs';
import { fillBenchmarksDoc } from './fill-benchmarks-doc.mjs';
import { fillMoreTables } from './fill-more-tables.mjs';
import { fmtRate } from './rate.mjs';
import {
  completeClientComparison,
  clientGroups,
  clientIds,
  clientCorrectnessRow,
} from './client-correctness-data.mjs';
import {
  CHART_THEMES as THEMES,
  escSvg,
  linearTicks,
  readHeadlineSummary,
  summaryStrip,
  svgDoc,
} from './make-svg-helpers.mjs';

const here = new URL('.', import.meta.url).pathname;
const docs = `${here}../docs/`;
mkdirSync(docs, { recursive: true });
/** @param {string} f */
const read = (f) => JSON.parse(readFileSync(`${here}results/${f}`, 'utf8'));

const headline = readHeadlineSummary(`${here}results`);
/** @typedef {import('./make-svg-helpers.mjs').ChartTheme} Theme */
/** @typedef {{ size?: number, fill?: string, anchor?: string, weight?: number, halo?: string }} TextStyle */
/** @typedef {{ label: string, value: number, ours?: boolean, valueLabel: string }} BarRow */
/** @typedef {{ pass: number, fail: number, na: number }} Tally */
/** @param {unknown} s */
const esc = escSvg;
/** @type {Record<string, string>} */
const NAMES = {
  sigflint: 'sigflint',
  'sigflint-web': 'sigflint/web',
  aws4fetch: 'aws4fetch',
  aws4: 'aws4',
  smithy: '@smithy/signature-v4',
  'smithy-web': '@smithy/signature-v4 (web hash)',
  'aws-sig': 'aws-sig',
  wdl: '@wdl-dev/aws-sigv4',
  minio: 'minio',
};
/** @param {string} id */
const name = (id) => NAMES[id] ?? id;
/** @param {number} n */
const fmtInt = (n) => Math.round(n).toLocaleString('en-US');
/**
 * @param {number} x
 * @param {number} y
 * @param {unknown} s
 * @param {TextStyle} [style]
 */
const text = (x, y, s, { size = 13, fill, anchor = 'start', weight = 400, halo } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}"${halo ? ` stroke="${halo}" stroke-width="4" stroke-linejoin="round" paint-order="stroke"` : ''}>${esc(s)}</text>`;
// sub is one line or an array of lines
/**
 * @param {Theme} t
 * @param {string} title
 * @param {string | string[]} [sub]
 */
const header = (t, title, sub) =>
  text(20, 28, title, { size: 16, fill: t.text, weight: 600 }) +
  /** @type {string[]} */ ([])
    .concat(sub ?? [])
    .map((s, i) => text(20, 48 + 17 * i, s, { size: 12, fill: t.muted }))
    .join('');

/**
 * @param {Theme} t
 * @param {string} mode
 * @param {string} chartId
 * @param {{ w: number, h: number, title: string, desc: string, body: string, note?: string }} parts
 */
const doc = (t, mode, chartId, parts) => svgDoc(t, { id: `sigflint-${chartId}-${mode}`, ...parts });

// Horizontal bars on a linear axis from zero. Returns { body, height }.
/**
 * @param {Theme} t
 * @param {BarRow[]} rows
 * @param {{ x0: number, plotW: number, top: number, max: number, unit: string }} axis
 */
function bars(t, rows, { x0, plotW, top, max, unit }) {
  const rowH = 28;
  /** @param {number} v */
  const gx = (v) => x0 + (plotW * v) / max;
  let out = '';
  for (const v of linearTicks(max)) {
    const x = gx(v);
    out +=
      `<line x1="${x}" y1="${top - 6}" x2="${x}" y2="${top + rows.length * rowH - 4}" stroke="${t.grid}"/>` +
      text(x, top + rows.length * rowH + 12, v.toLocaleString('en-US'), {
        size: 11,
        fill: t.muted,
        anchor: 'middle',
      });
  }
  let y = top;
  for (const r of rows) {
    const w = gx(r.value) - x0;
    out += text(x0 - 10, y + 14, r.label, {
      size: 12,
      fill: r.ours ? t.text : t.muted,
      anchor: 'end',
      weight: r.ours ? 700 : 400,
    });
    out += `<rect x="${x0}" y="${y}" width="${w}" height="19" rx="3" fill="${r.ours ? t.ours : t.other}"/>`;
    out += text(x0 + w + 6, y + 14, r.valueLabel, {
      size: 12,
      fill: t.text,
      weight: r.ours ? 700 : 400,
      halo: t.bg,
    });
    y += rowH;
  }
  out += text(x0 + plotW / 2, top + rows.length * rowH + 30, unit, {
    size: 11,
    fill: t.muted,
    anchor: 'middle',
  });
  return { body: out, height: top + rows.length * rowH + 40 };
}

/** @type {Record<string, (t: Theme, mode: string) => string>} */
const out = {}; // chart name -> (theme, mode) => svg
/** @type {string[]} */
const tables = [];

// ---- correctness --------------------------------------------------------------------------------------------------
// Two groups: ordinary requests, and the edge cases (stray %, a raw + in the path, empty query names, headers some
// libraries never sign, and the requests with a session token, which each library is given as it takes one).
const screen = read('screen-node.json');
const currentVersion = JSON.parse(readFileSync(`${here}../package.json`, 'utf8')).version;
if (screen.candidates.sigflint.version !== currentVersion) {
  throw new Error('Re-run the Node correctness screen for the current Sigflint version');
}
const unmeasured = `Not measured: ${clientIds.join(', ')}.`;
/** @typedef {{ id: string, version: string } & Tally} ScreenRow */
/** @typedef {{ key: string, title: string, tags: string[], total: number, rows: ScreenRow[] }} Group */
const groups = /** @type {[Group, Group]} */ ([
  { key: 'ordinary', title: 'Serialized URL input: ordinary requests', tags: ['well-formed'] },
  {
    key: 'edge',
    title: 'Serialized URL input: edge cases',
    tags: ['malformed', 'plus-in-path', 'empty-query-name', 'unsigned-header', 'session-token'],
  },
]);
const ids = ['sigflint', 'aws4fetch', 'aws4', 'smithy', 'wdl', 'minio', 'aws-sig'];
for (const g of groups) {
  g.total = g.tags.reduce((n, tg) => n + screen.tagCounts[tg], 0);
  g.rows = ids.map((id) => {
    const c = screen.candidates[id];
    /** @param {string} k */
    const sum = (k) => g.tags.reduce((n, tg) => n + (c.byTag[tg]?.[k] ?? 0), 0);
    const pass = sum('pass'),
      fail = sum('fail') + sum('error');
    return { id, version: c.version, pass, fail, na: g.total - pass - fail };
  });
}
const order = ids.toSorted((a, b) => compareLibraries(name(a), name(b)));
out.correctness = (t, mode) => {
  const x0 = 190,
    plotW = 520,
    rowH = 28;
  let o = header(
    t,
    'Same signature as botocore (higher is better)',
    'Compare rows within each input group. Different signatures are not necessarily rejected requests.',
  );
  let y = 74;
  for (const g of [...groups, ...clientGroups]) {
    o += text(20, y, `${g.title}: ${fmtInt(g.total)} requests`, {
      size: 13,
      fill: t.text,
      weight: 600,
    });
    y += 14;
    for (const id of g.key.startsWith('client-') ? g.rows.map((r) => r.id) : order) {
      const r = /** @type {ScreenRow} */ (g.rows.find((x) => x.id === id)),
        ours = id === 'sigflint';
      o += text(x0 - 10, y + 14, name(id), {
        size: 12,
        fill: ours ? t.text : t.muted,
        anchor: 'end',
        weight: ours ? 700 : 400,
      });
      let x = x0;
      for (const [n, col] of /** @type {[number, string][]} */ ([
        [r.pass, t.pass],
        [r.fail, t.fail],
        [r.na, t.na],
      ])) {
        const w = (plotW * n) / g.total;
        if (n) {
          o += `<rect x="${x}" y="${y}" width="${w}" height="19" fill="${col}"/>`;
        }
        x += w;
      }
      o += text(x0 + plotW + 10, y + 14, `${fmtInt(r.pass)}/${fmtInt(g.total - r.na)}`, {
        size: 12,
        fill: t.text,
        weight: ours ? 700 : 400,
      });
      y += rowH;
    }
    y += 22;
  }
  for (const [dx, col, label] of /** @type {[number, string, string][]} */ ([
    [0, t.pass, 'same signature'],
    [130, t.fail, 'different signature or error'],
    [350, t.na, 'unsupported'],
  ])) {
    o +=
      `<rect x="${x0 + dx}" y="${y - 10}" width="12" height="12" fill="${col}"/>` +
      text(x0 + dx + 18, y, label, { size: 12, fill: t.muted });
  }
  return doc(t, mode, 'correctness', {
    w: 840,
    h: y + 20,
    title: 'Correctness against botocore',
    desc: [...groups, ...clientGroups]
      .map(
        (g) =>
          `${g.title}: ` +
          g.rows
            .map((r) => r.id)
            .map(
              (id) =>
                `${name(id)} ${/** @type {ScreenRow} */ (g.rows.find((r) => r.id === id)).pass}/${g.total}`,
            )
            .join(', '),
      )
      .join('. '),
    body: o,
  });
};
tables.push(
  '### Correctness\n\nMatches against botocore with the same key and clock. Compare libraries within an input method. Counts show matches / supported requests. The common decoded-key column does not apply to serialized-URL inputs. Versions identify the recorded runs.\n\n| Library | Input method | Version | Ordinary matches / supported | Unsupported ordinary | Edge matches / tested | Common decoded-key matches / 578 |\n|---|---|---|--:|--:|--:|--:|\n' +
    order
      .map((id) => {
        const ordinary = /** @type {ScreenRow} */ (groups[0].rows.find((r) => r.id === id));
        const edge = /** @type {ScreenRow} */ (groups[1].rows.find((r) => r.id === id));
        return `| ${id === 'sigflint' ? '**sigflint**' : name(id)} | Serialized URL | ${ordinary.version} | ${fmtInt(ordinary.pass)} / ${fmtInt(groups[0].total)} | ${ordinary.na} | ${fmtInt(edge.pass)} / ${fmtInt(groups[1].total)} | Not applicable |`;
      })
      .join('\n') +
    '\n' +
    clientGroups[0].rows.map((r) => clientCorrectnessRow(r, name, fmtInt)).join('\n'),
);

// ---- speed --------------------------------------------------------------------------------------------------------
const speed = read('speed-summary.json');
const speedRounds = Math.max(
  ...Object.values(speed.cells).flatMap((c) => Object.values(c.arms).map((a) => a.n ?? 0)),
); // processes per library and runtime in the matrix
const moreRounds = new Set(
  readFileSync(`${here}results/speed-more.jsonl`, 'utf8')
    .trim()
    .split('\n')
    .map((l) => JSON.parse(l).round),
).size; // rounds of the other-services run
/** @type {Record<string, string>} */
const arm = {
  sigflint: 'sigflint-A',
  aws4fetch: 'aws4fetch',
  aws4: 'aws4',
  smithy: 'smithy',
  'aws-sig': 'aws-sig',
  wdl: 'wdl',
  minio: 'minio',
};
// a client with speed results is charted and tabled like the other libraries; the others stay listed as not measured
for (const id of clientIds) {
  if (Object.values(speed.cells).some((c) => c.arms[id])) {
    arm[id] = id;
  }
}
/** @type {[string, string][]} */
const workloads = [
  ['bench-download', 'GET, plain key'],
  ['bench-part-put', 'part upload (query, headers)'],
  ['bench-encode', 'GET, key and query to encode'],
  ['bench-body-1k', 'PUT, 1 KiB body'],
];
const runtimes = [
  ...new Set(Object.keys(speed.cells).map((k) => /** @type {string} */ (k.split('|')[0]))),
].sort((a, b) => (a.startsWith('node') ? -1 : 1) - (b.startsWith('node') ? -1 : 1));
/**
 * @param {string} rt
 * @param {string} w
 * @param {string} lib
 */
const cell = (rt, w, lib) => speed.cells[`${rt}|${w}`].arms[/** @type {string} */ (arm[lib])];
const libs = Object.keys(arm).sort((a, b) => compareLibraries(name(a), name(b)));
const notChartedSpeed = libs.filter((l) =>
  runtimes.some((rt) => !cell(rt, 'bench-download', l)?.medianNs),
);
const speedNote = [
  clientIds.some((id) => !arm[id]) &&
    `Not measured: ${clientIds.filter((id) => !arm[id]).join(', ')}.`,
  notChartedSpeed.length &&
    `Not charted (no timed result for this request, see the table): ${notChartedSpeed.map(name).join(', ')}.`,
]
  .filter(Boolean)
  .join(' ');
out.speed = (t, mode) => {
  const panelW = 700,
    x0 = 190,
    plotW = 400;
  let o =
    header(t, 'Plain S3 GET signatures per second, one at a time (longer is better)', [
      `Median of ${speedRounds} rounds, each a library’s best of 3 processes. Fastest first after Sigflint.`,
      'Measured on the shipped build. Every library here signs this request correctly, checked in each process before timing.',
    ]) + summaryStrip(t, { y: 78, w: panelW + 20, summary: headline.speedMemorySize });
  let y = 132;
  const max = Math.max(
    ...runtimes.flatMap((rt) =>
      libs.map((l) => 1e9 / (cell(rt, 'bench-download', l)?.medianNs ?? Infinity)),
    ),
  );
  for (const rt of runtimes) {
    o += text(
      20,
      y,
      rt.replace(
        /^(\w+) /,
        (m, a) => /** @type {Record<string, string>} */ ({ node: 'Node.js', bun: 'Bun' })[a] + ' ',
      ),
      { size: 13, fill: t.text, weight: 600 },
    );
    const rows = sortBestFirst(
      libs
        .map((l) => ({ l, ns: cell(rt, 'bench-download', l)?.medianNs }))
        .filter((r) => r.ns)
        .map((r) => ({
          label: name(r.l),
          value: 1e9 / r.ns,
          ours: r.l === 'sigflint',
          valueLabel: fmtRate(r.ns),
        })),
      'higher',
    );
    const g = bars(t, rows, {
      x0,
      plotW,
      top: y + 14,
      max,
      unit: 'signatures per second, one at a time',
    });
    o += g.body;
    y = g.height + 28;
  }
  return doc(t, mode, 'speed', {
    w: panelW + 60,
    h: y,
    title: 'Signatures per second, one at a time',
    note: speedNote,
    desc: `Plain S3 GET signatures per second, one at a time, Node.js / Bun: ${libs
      .map((l) => {
        const vals = runtimes.map((rt) => cell(rt, 'bench-download', l)?.medianNs);
        return vals.every((ns) => typeof ns === 'number')
          ? `${name(l)} ${vals.map((ns) => fmtRate(/** @type {number} */ (ns))).join(' / ')}`
          : `${name(l)} untimed`;
      })
      .join('; ')}`,
    body: o,
  });
};
{
  /** @param {string} rt */
  const hdr = (rt) => `${rt.split(' ')[0] === 'node' ? 'Node' : 'Bun'} ${rt.split(' ')[1]}`;
  /**
   * @param {string} rt
   * @param {string} w
   * @param {string} lib
   */
  const cellText = (rt, w, lib) => {
    const s = cell(rt, w, lib);
    if (!s) {
      return 'Not measured';
    }
    if (s.status === 'wrong-result') {
      return 'wrong signature';
    }
    if (s.status === 'unsupported') {
      return 'cannot sign';
    }
    return fmtRate(s.medianNs);
  };
  let md = `### Speed\n\nSignatures per second, one at a time (higher is better), median of ${speedRounds} rounds, each a library’s best of 3 processes. Sigflint first, then the other libraries alphabetically. “wrong signature” means the library’s result differed from botocore’s for that request, so it was not timed; a blank means the library does not offer that API.\n`;
  for (const rt of runtimes) {
    md += `\n**${hdr(rt)}**\n\n| Library | ${workloads.map((w) => w[1]).join(' | ')} |\n|---|${workloads.map(() => '--:').join('|')}|\n`;
    md +=
      [...new Set([...libs, ...clientIds])]
        .sort((a, b) => compareLibraries(name(a), name(b)))
        .map(
          (l) =>
            `| ${l === 'sigflint' ? '**sigflint**' : name(l)} | ${workloads.map(([w]) => (l === 'sigflint' ? `**${cellText(rt, w, l)}**` : cellText(rt, w, l))).join(' | ')} |`,
        )
        .join('\n') + '\n';
  }
  const bands = Object.entries(speed.cells)
    .map(([k, c]) => `${k.replace('|', ' ')}: ${c.bandPct.toFixed(0)}%`)
    .join('; ');
  const ties = Object.entries(speed.cells).flatMap(([k, c]) =>
    Object.entries(c.arms)
      .filter(([, s]) => s.vsSigflint && !s.vsSigflint.clear)
      .filter(([arm]) => !arm.startsWith('sigflint'))
      .map(([arm]) => `${name(arm)} on ${k.replace('|', ' ')}`),
  );
  md += `\nReporting band (the larger of 3% and twice the larger run-to-run range of the two Sigflint control arms): ${bands}. ${ties.length === 0 ? 'Every gap between Sigflint and another library is clear: more than twice its band, with ranges that do not overlap.' : `No clear difference from Sigflint (a gap within twice the band, or overlapping ranges): ${ties.join('; ')}. Every other gap is clear.`}\n`;
  tables.push(md);
}

// ---- size ---------------------------------------------------------------------------------------------------------
const sizes = read('sizes.json');
/** @type {[string, string][]} */
const sizeRows = [
  ['sigflint-node', 'sigflint'],
  ['aws4fetch', 'aws4fetch'],
  ['aws4', 'aws4'],
  ['smithy', 'smithy'],
  ['aws-sig', 'aws-sig'],
  ['wdl', 'wdl'],
  ['minio', 'minio'],
];
// a client with size results is charted and tabled like the other libraries
for (const id of clientIds) {
  if (sizes[id]) {
    sizeRows.push([id, id]);
  }
}
const sizeNotes = sizeRows
  .filter(([id, lib]) => lib !== 'sigflint' && sizes[id].note)
  .map(([id, lib]) => `${name(lib)}: ${sizes[id].note}.`)
  .join(' ');
const sizeNote = [
  clientIds.some((id) => !sizes[id]) &&
    `Not measured: ${clientIds.filter((id) => !sizes[id]).join(', ')}.`,
  sizeNotes,
]
  .filter(Boolean)
  .join(' ');
out.size = (t, mode) => {
  const rows = sortBestFirst(
    sizeRows
      .map(([id, lib]) => ({ lib, s: sizes[id] }))
      .map(({ lib, s }) => ({
        label: name(lib),
        value: s.gzipBytes / 1000,
        ours: lib === 'sigflint',
        valueLabel:
          `${(s.gzipBytes / 1000).toFixed(1)} kB` +
          (s.directDependencies ? `  (+${s.directDependencies} deps)` : ''),
      })),
    'lower',
  );
  const g = bars(t, rows, {
    x0: 190,
    plotW: 400,
    top: 100,
    max: Math.max(...rows.map((r) => r.value)),
    unit: 'kilobytes, bundled and minified, then gzip',
  });
  return doc(t, mode, 'size', {
    w: 760,
    h: g.height,
    title: 'Size of the code you ship',
    note: sizeNote,
    desc: sizeRows.map(([id, lib]) => `${lib} ${sizes[id].gzipBytes} B`).join(', '),
    body:
      header(
        t,
        'Size once bundled (lower is better)',
        'The signer and everything it imports, minified, then gzip; smallest first after Sigflint. Runtime built-ins not counted.',
      ) +
      summaryStrip(t, {
        y: 60,
        w: 720,
        summary: headline.speedMemorySize,
      }) +
      g.body,
  });
};
tables.push(
  '### Size\n\n| Library | Source, all signers (bytes) | Bundled + minified (bytes) | + gzip | + brotli | Direct dependencies | Installed on disk (bytes) |\n|---|--:|--:|--:|--:|--:|--:|\n' +
    sizeRows
      .map(([id, lib]) => {
        const s = sizes[id];
        return `| ${lib === 'sigflint' ? '**sigflint**' : name(lib)} | ${s.source ? fmtInt(s.source.bytes) : ''} | ${fmtInt(s.minifiedBytes)} | ${fmtInt(s.gzipBytes)} | ${fmtInt(s.brotliBytes)} | ${s.directDependencies ?? ''} | ${s.unpackedBytes ? fmtInt(s.unpackedBytes) : ''} |`;
      })
      .join('\n') +
    '\n' +
    clientIds
      .filter((id) => !sizes[id])
      .map((id) => `| ${name(id)} | ${Array(6).fill('Not measured').join(' | ')} |`)
      .join('\n') +
    (sizeNotes ? `\n\n${sizeNotes}` : ''),
);

// ---- runtimes -----------------------------------------------------------------------------------------------------
const compat = readFileSync(`${here}results/compat.jsonl`, 'utf8')
  .trim()
  .split('\n')
  .map((l) => JSON.parse(l));
/** @type {[string, string][]} */
const rtCols = [
  ['node', 'Node.js'],
  ['bun', 'Bun'],
  ['deno', 'Deno'],
  ['workerd (nodejs_compat)', 'Workers + nodejs_compat'],
  ['workerd (no-flag)', 'Workers, no flag'],
];
/** @param {{ runtime: string }} r */
const rtOf = (r) => rtCols.find(([p]) => r.runtime.startsWith(p));
const cLibs = [
  'sigflint',
  'sigflint-web',
  'aws4fetch',
  'aws4',
  'smithy',
  'smithy-web',
  'aws-sig',
  'wdl',
  'minio',
  ...clientIds,
].sort((a, b) => compareLibraries(name(a), name(b)));
/**
 * @param {string} lib
 * @param {string} col
 */
const status = (lib, col) => {
  const result = compat.find((r) => r.lib === lib && rtOf(r)?.[0] === col);
  if (!result) {
    throw new Error(`Missing runtime probe: ${lib} / ${col}`);
  }
  return result.status;
};
const compatEnvironment = read('compat-environment.json');
const compatVersions = [
  ...new Set(
    compat
      .map((r) =>
        r.runtime.replace(/ .*$/, '') === 'node' ||
        r.runtime.startsWith('bun') ||
        r.runtime.startsWith('deno')
          ? r.runtime
          : null,
      )
      .filter(Boolean),
  ),
];
out.runtimes = (t, mode) => {
  const x0 = 230,
    cw = 120,
    rowH = 28,
    top = 84;
  let o = header(
    t,
    'Where each library runs',
    'One S3 GET per runtime: tick = reference signature; cross = failed or did not load. Signing paths, not full client tests.',
  );
  rtCols.forEach(([, label], i) => {
    o += text(x0 + cw * i + cw / 2, top - 14, label, {
      size: 11,
      fill: t.muted,
      anchor: 'middle',
      weight: 600,
    });
  });
  cLibs.forEach((lib, r) => {
    const y = top + r * rowH,
      ours = lib.startsWith('sigflint');
    o += text(x0 - 10, y + 17, name(lib), {
      size: 12,
      fill: ours ? t.text : t.muted,
      anchor: 'end',
      weight: ours ? 700 : 400,
    });
    rtCols.forEach(([col], i) => {
      const ok = status(lib, col) === 'ok';
      o += `<rect x="${x0 + cw * i + 4}" y="${y}" width="${cw - 8}" height="${rowH - 6}" rx="4" fill="${ok ? t.pass : t.fail}" fill-opacity="0.22" stroke="${ok ? t.pass : t.fail}"/>`;
      const cx = x0 + cw * i + cw / 2,
        cy = y + (rowH - 6) / 2,
        mark = ok
          ? `M${cx - 5} ${cy}L${cx - 1.5} ${cy + 4}L${cx + 5.5} ${cy - 4}`
          : `M${cx - 4} ${cy - 4}L${cx + 4} ${cy + 4}M${cx + 4} ${cy - 4}L${cx - 4} ${cy + 4}`;
      o += `<path d="${mark}" fill="none" stroke="${ok ? t.pass : t.fail}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
    });
  });
  const h = top + cLibs.length * rowH + 14;
  return doc(t, mode, 'runtimes', {
    w: x0 + cw * rtCols.length + 20,
    h: h,
    title: 'Runtime support',
    desc: cLibs
      .map(
        (l) =>
          `${name(l)}: ${rtCols.map(([c]) => (status(l, c) === 'ok' ? 'yes' : 'no')).join('/')}`,
      )
      .join('; '),
    body: o,
  });
};
tables.push(
  '### Runtimes\n\n| Library | ' +
    rtCols.map((c) => c[1]).join(' | ') +
    ' |\n|---|' +
    rtCols.map(() => ':-:').join('|') +
    '|\n' +
    cLibs
      .map(
        (l) =>
          `| ${l.startsWith('sigflint') ? `**${name(l)}**` : name(l)} | ${rtCols.map(([c]) => (status(l, c) === 'ok' ? '✓' : '✗')).join(' | ')} |`,
      )
      .join('\n') +
    `\n\nRuntimes: ${compatVersions.join(', ')}; Workers run in local workerd through wrangler ${compatEnvironment.wrangler}, workerd ${compatEnvironment.workerd} (run ${compatEnvironment.date}; see bench/results/compat-environment.json). ✗ cells: ` +
    compat
      .filter((r) => r.status !== 'ok')
      .map(
        (r) =>
          `${r.lib} on ${/** @type {[string, string]} */ (rtOf(r))[1]}: ${r.status === 'error' ? r.detail : 'does not load (' + (/node:crypto|node:/.test(r.detail ?? '') ? 'needs a node: module' : 'bundle error') + ')'}`,
      )
      .join('; ') +
    '.',
);

// ---- other services and presigned URLs: correctness (bench/compat-more.mjs output) ---------------------------------------
/** @type {{ title: string, total: number, rows: Record<string, Tally> }[]} */
const parsedMore = [];
for (const line of readFileSync(`${here}results/compat-more.txt`, 'utf8').split('\n')) {
  const head = line.match(/^(.*): (\d+) cases$/);
  if (head) {
    parsedMore.push({
      title: /** @type {string} */ (head[1]),
      total: +(/** @type {string} */ (head[2])),
      rows: {},
    });
    continue;
  }
  const row = line.match(/│ \d+\s+│ '([\w-]+)'\s+│ (\d+)\s+│ (\d+)\s+│ (\d+)\s+│/);
  if (row) {
    /** @type {(typeof parsedMore)[number]} */ (parsedMore.at(-1)).rows[
      /** @type {string} */ (row[1])
    ] = {
      pass: +(/** @type {string} */ (row[2])),
      fail: +(/** @type {string} */ (row[3])),
      na: +(/** @type {string} */ (row[4])),
    };
  }
}
const moreGroups = [
  ['any service, header signing', 'Header signing, 15 other services'],
  ['presigned URLs, any service but S3, payload signed', 'Presigned URLs, other services'],
  ['presigned URLs, any service but S3, caller opts', 'Presigned URLs, other services, opt-out'],
  ['presigned URLs, S3', 'Presigned URLs, S3'],
].map(([key, title]) => {
  const g = parsedMore.find((p) => p.title.startsWith(/** @type {string} */ (key)));
  if (!g) {
    throw new Error(`compat-more.txt has no section "${key}"`);
  }
  // sigflint is not in that file: the same cases are in test/corpus-general.json and test/corpus-presign.json, which npm test passes in full
  return {
    title,
    total: g.total,
    rows: /** @type {Record<string, Tally>} */ ({
      sigflint: { pass: g.total, fail: 0, na: 0 },
      smithy: g.rows.smithy,
      aws4fetch: g.rows.aws4fetch,
      aws4: g.rows.aws4,
      'aws-sig': g.rows['aws-sig'],
      wdl: g.rows.wdl,
      minio: g.rows.minio,
    }),
  };
});
const moreTable = completeClientComparison(moreGroups, name, fmtInt);
tables.push('### Other services and presigned URLs\n\n' + moreTable);
out['compat-more'] = (t, mode) => {
  const x0 = 190,
    plotW = 520,
    rowH = 28;
  const idsMore = Object.keys(/** @type {(typeof moreGroups)[number]} */ (moreGroups[0]).rows).sort(
    (a, b) => compareLibraries(name(a), name(b)),
  );
  let o = header(
    t,
    'Same signature as botocore: other services and presigned URLs (higher is better)',
    'S3 clients use decoded keys; tiny-oss other-service headers use a caller-prepared canonical path.',
  );
  let y = 78;
  for (const g of moreGroups) {
    o += text(20, y, `${g.title}: ${fmtInt(g.total)} requests`, {
      size: 13,
      fill: t.text,
      weight: 600,
    });
    y += 14;
    for (const id of idsMore) {
      const r = /** @type {Tally} */ (g.rows[id]),
        ours = id === 'sigflint';
      o += text(x0 - 10, y + 14, name(id), {
        size: 12,
        fill: ours ? t.text : t.muted,
        anchor: 'end',
        weight: ours ? 700 : 400,
      });
      let x = x0;
      for (const [n, col] of /** @type {[number, string][]} */ ([
        [r.pass, t.pass],
        [r.fail, t.fail],
        [r.na, t.na],
      ])) {
        const w = (plotW * n) / g.total;
        if (n) {
          o += `<rect x="${x}" y="${y}" width="${w}" height="19" fill="${col}"/>`;
        }
        x += w;
      }
      o += text(x0 + plotW + 10, y + 14, `${((100 * r.pass) / g.total).toFixed(1)}%`, {
        size: 12,
        fill: t.text,
        weight: ours ? 700 : 400,
      });
      y += rowH;
    }
    y += 22;
  }
  for (const [dx, col, label] of /** @type {[number, string, string][]} */ ([
    [0, t.pass, 'same signature'],
    [130, t.fail, 'different signature'],
    [280, t.na, 'cannot express the request, or does not offer it'],
  ])) {
    o +=
      `<rect x="${x0 + dx}" y="${y - 10}" width="12" height="12" fill="${col}"/>` +
      text(x0 + dx + 18, y, label, { size: 12, fill: t.muted });
  }
  y += 24;
  for (const line of [
    'aws4’s differences are headers it adds and signs itself (content-length, a default content-type), so its signature is valid for what it sends.',
    'Sigflint is not in the comparison run: it signs all of the same cases in its own test suite (npm test).',
    'Payload opt-out outside S3: aws4fetch signs the opt-out header too; aws-sig has no opt-out, so it is counted as unsupported.',
  ]) {
    o += text(20, y, line, { size: 11, fill: t.muted });
    y += 16;
  }
  return doc(t, mode, 'compat-more', {
    w: 780,
    h: y + 6,
    title: 'Correctness against botocore: other services and presigned URLs',
    note: 'S3 clients use decoded keys; gray cells reflect their S3 APIs. A different signature does not establish rejection.',
    desc: moreGroups
      .map(
        (g) =>
          `${g.title}: ` +
          idsMore
            .map((id) => `${name(id)} ${/** @type {Tally} */ (g.rows[id]).pass}/${g.total}`)
            .join(', '),
      )
      .join('. '),
    body: o,
  });
};

// ---- other services and presigned URLs: speed (results/speed-more-summary.json) -------------------------------------------
/** @typedef {{ ns: number, times: number }} MoreTiming */
/** @typedef {{ runtime: string, workload: string, sigflintNs: number, bandPct: number, libraries: Record<string, MoreTiming | string> }} MoreRow */
/** @type {{ versions: Record<string, string>, more: MoreRow[], alone: Record<string, { nodeNs: number, bunNs: number }> }} */
const more = read('speed-more-summary.json');
/** @type {[string, string][]} */
const moreWorkloads = [
  ['any-post-json', 'DynamoDB POST, JSON body'],
  ['any-token', 'API Gateway GET, session token'],
  ['any-query', 'SQS, query parameters'],
  ['presign-any', 'Presigned URL, API Gateway'],
  ['presign-s3', 'Presigned URL, S3'],
];
const moreLibs = ['aws4', 'aws4fetch', 'smithy', 'aws-sig', 'wdl', 'minio'];
/**
 * The summary row of one runtime and workload.
 * @param {string} runtime
 * @param {string} w
 */
const findMore = (runtime, w) =>
  /** @type {MoreRow} */ (more.more.find((x) => x.runtime === runtime && x.workload === w));
/**
 * The timed bars of one workload (sigflint first, then fastest first) and the libraries that were not timed.
 * @param {MoreRow} r
 */
const moreRows = (r) => {
  /** @type {{ label: string, value: number, ours?: boolean, vl: string }[]} */
  const rows = [
    {
      label: 'sigflint',
      value: 1e9 / r.sigflintNs,
      ours: true,
      vl: fmtRate(r.sigflintNs),
    },
  ];
  /** @type {string[]} */
  const wrong = [],
    /** @type {string[]} */
    cannot = [];
  for (const l of moreLibs) {
    const v = /** @type {MoreTiming | string} */ (r.libraries[l]);
    if (typeof v === 'string') {
      (v === 'wrong-result' ? wrong : cannot).push(name(l));
    } else {
      rows.push({
        label: name(l),
        value: 1e9 / v.ns,
        vl: `${fmtRate(v.ns)}${Math.abs(v.times - 1) * 100 > r.bandPct && /** @type {{ settled?: boolean }} */ (v).settled !== false ? '' : ' (no clear change)'}`,
      });
    }
  }
  return { rows: sortBestFirst(rows, 'higher'), wrong, cannot };
};
/** @param {string} runtime */
const speedMore = (runtime) => (/** @type {Theme} */ t, /** @type {string} */ mode) => {
  const x0 = 190,
    plotW = 470,
    rowH = 22;
  const max = Math.max(
    ...moreWorkloads.flatMap(([w]) => moreRows(findMore(runtime, w)).rows.map((r) => r.value)),
  );
  /** @param {number} v */
  const gx = (v) => x0 + (plotW * v) / max;
  const runtimeName = `${runtime === 'node' ? 'Node.js' : 'Bun'} ${/** @type {string} */ (more.versions[runtime]).split(' ')[1]}`;
  const bands = moreWorkloads.map(([w]) => findMore(runtime, w).bandPct);
  const sigNs = moreWorkloads.map(([w]) => findMore(runtime, w).sigflintNs);
  const rtKey = runtime === 'node' ? 'nodeNs' : 'bunNs';
  const v4aHdr = fmtRate(/** @type {any} */ (more.alone)['sigv4a-header'][rtKey]);
  const v4aPre = fmtRate(/** @type {any} */ (more.alone)['sigv4a-presign'][rtKey]);
  const rtGzipKb = runtime === 'bun' ? headline.bunGzipKb : headline.gzipKb;
  const stripText = `Per second, one at a time: ${fmtRate(Math.max(...sigNs))}–${fmtRate(Math.min(...sigNs))} · SigV4a: ${v4aHdr} headers / ${v4aPre} presigned · Headers: ${rtGzipKb} kB gzip`;
  let o = '',
    y = 116;
  const top = y;
  for (const [w, label] of moreWorkloads) {
    const { rows, wrong, cannot } = moreRows(findMore(runtime, w));
    o += text(20, y, label, { size: 13, fill: t.text, weight: 600 });
    y += 10;
    for (const row of rows) {
      const wBar = gx(row.value) - x0;
      o += text(x0 - 10, y + 14, row.label, {
        size: 12,
        fill: row.ours ? t.text : t.muted,
        anchor: 'end',
        weight: row.ours ? 700 : 400,
      });
      o += `<rect x="${x0}" y="${y}" width="${wBar}" height="16" rx="3" fill="${row.ours ? t.ours : t.other}"/>`;
      o += text(x0 + wBar + 6, y + 13, row.vl, {
        size: 12,
        fill: t.text,
        weight: row.ours ? 700 : 400,
        halo: t.bg,
      });
      y += rowH;
    }
    const notes = [
      wrong.length ? `wrong signature: ${wrong.join(', ')}` : '',
      cannot.length ? `cannot sign or not offered: ${cannot.join(', ')}` : '',
    ].filter(Boolean);
    if (notes.length) {
      o += text(x0, y + 12, `Not timed — ${notes.join('; ')}`, { size: 11, fill: t.muted });
      y += 16;
    }
    y += 18;
  }
  let grid = '';
  for (const v of linearTicks(max)) {
    grid +=
      `<line x1="${gx(v)}" y1="${top - 12}" x2="${gx(v)}" y2="${y - 14}" stroke="${t.grid}"/>` +
      text(gx(v), y - 2, v.toLocaleString('en-US'), {
        size: 11,
        fill: t.muted,
        anchor: 'middle',
      });
  }
  y += 14;
  o += text(x0 + plotW / 2, y, 'signatures per second, one at a time', {
    size: 11,
    fill: t.muted,
    anchor: 'middle',
  });
  y += 20;
  const band = `${Math.round(Math.min(...bands))}% to ${Math.round(Math.max(...bands))}%`;
  o += text(
    20,
    y,
    `Median of ${moreRounds} rounds, each the best of 3 processes, fastest first after Sigflint. Reporting band on ${runtimeName}: ${band}.`,
    { size: 11, fill: t.muted },
  );
  y += 22;
  return doc(t, mode, `speed-more-${runtime}`, {
    w: 800,
    h: y,
    title: `Signatures per second, one at a time: other services and presigned URLs, ${runtimeName}`,
    note: unmeasured,
    desc: moreWorkloads
      .map(([w, label]) => {
        const r = findMore(runtime, w);
        return `${label}: Sigflint ${fmtRate(r.sigflintNs)} signatures per second`;
      })
      .join('; '),
    body:
      header(
        t,
        'Signatures per second, one at a time (longer is better)',
        `Other services and presigned URLs on ${runtimeName}. Only libraries that sign the request correctly are timed.`,
      ) +
      summaryStrip(t, { y: 60, w: 760, summary: stripText }) +
      grid +
      o,
  });
};
out['speed-more-node'] = speedMore('node');
out['speed-more-bun'] = speedMore('bun');

// ---- size by signer (results/tiers.json) -------------------------------------------------------------------------------
const tiers = read('tiers.json');
out['size-tiers'] = (t, mode) => {
  const x0 = 170,
    plotW = 440,
    rowH = 30,
    top = 112,
    maxKb = 5;
  const rows = Object.entries(tiers.node);
  /** @param {number} kb */
  const gx = (kb) => x0 + (plotW * kb) / maxKb;
  const hdrGzip = (tiers.node.headers.gzipBytes / 1000).toFixed(1);
  const allGzip = (tiers.node.everything.gzipBytes / 1000).toFixed(1);
  const allMin = (tiers.node.everything.minifiedBytes / 1000).toFixed(1);
  let o =
    header(
      t,
      'What you ship depends on what you import (lower is better)',
      'Sigflint’s Node entry bundled with only the named signers, minified, then gzip.',
    ) +
    summaryStrip(t, {
      y: 60,
      w: 740,
      summary: `Headers: ${hdrGzip} kB gzip · All six signers: ${allGzip} kB gzip (${allMin} kB min) · Speed, one at a time: ${headline.nodeRate}/s Node`,
    });
  for (let kb = 0; kb <= maxKb; kb++) {
    o +=
      `<line x1="${gx(kb)}" y1="${top - 8}" x2="${gx(kb)}" y2="${top + rows.length * rowH - 6}" stroke="${t.grid}"/>` +
      text(gx(kb), top + rows.length * rowH + 8, `${kb} kB`, {
        size: 11,
        fill: t.muted,
        anchor: 'middle',
      });
  }
  rows.forEach(([label, s], i) => {
    const y = top + i * rowH;
    o += text(x0 - 10, y + 14, label, { size: 12, fill: t.text, anchor: 'end' });
    o += `<rect x="${x0}" y="${y}" width="${gx(s.gzipBytes / 1000) - x0}" height="20" rx="3" fill="${t.ours}"/>`;
    o += text(
      gx(s.gzipBytes / 1000) + 6,
      y + 14,
      `${(s.gzipBytes / 1000).toFixed(1)} kB gzip · ${(s.minifiedBytes / 1000).toFixed(1)} kB minified`,
      { size: 12, fill: t.text },
    );
  });
  const h = top + rows.length * rowH + 40;
  o += text(
    20,
    h - 12,
    'Bundled with bun build --minify; Node and Bun built-ins are not counted.',
    { size: 11, fill: t.muted },
  );
  return doc(t, mode, 'size-tiers', {
    w: 780,
    h: h,
    title: 'Size of Sigflint by signer',
    desc: rows.map(([label, s]) => `${label} ${s.gzipBytes} B gzip`).join(', '),
    body: o,
  });
};

for (const [id, draw] of Object.entries(out)) {
  for (const [mode, t] of Object.entries(THEMES)) {
    writeFileSync(`${docs}${id}-${mode}.svg`, draw(t, mode));
  }
}

fillBenchmarksDoc(`${here}../docs/benchmarks.md`, tables, moreTable);
fillMoreTables(`${here}../docs/benchmarks.md`, more);
console.log(
  'wrote',
  Object.keys(out)
    .map((id) => `${id}-{dark,light}.svg`)
    .join(', '),
);
