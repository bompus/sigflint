// Shared SVG accessibility envelope and compact 1-line summary strip for benchmark charts.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fmtRate } from './rate.mjs';

/** @param {unknown} s */
export const escSvg = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const SVG_FONT = `font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif"`;

export const CHART_THEMES = {
  dark: {
    bg: '#0d1117',
    stripBg: '#161b22',
    stripBadgeText: '#2dd4bf',
    text: '#e6edf3',
    muted: '#9198a1',
    grid: '#30363d',
    ours: '#2dd4bf',
    other: '#6e7681',
    pass: '#3fb950',
    fail: '#f85149',
    na: '#484f58',
  },
  light: {
    bg: '#ffffff',
    stripBg: '#f6f8fa',
    stripBadgeText: '#0d5c56',
    text: '#1f2328',
    muted: '#59636e',
    grid: '#d1d9e0',
    ours: '#0f766e',
    other: '#8c959f',
    pass: '#116329',
    fail: '#a40e26',
    na: '#afb8c1',
  },
};
/** @typedef {typeof CHART_THEMES.dark} ChartTheme */

/**
 * Break text into lines of at most `chars` characters, at spaces.
 * @param {string} s
 * @param {number} chars
 */
const wrapWords = (s, chars) => s.match(new RegExp(`\\S.{0,${chars - 1}}(?=\\s|$)`, 'g')) ?? [];

/**
 * Wrap an SVG chart body with role="img", unique title/desc ids, aria-labelledby, and background rect.
 * @param {{ bg: string, muted: string }} theme
 * @param {{ id: string, w: number, h: number, title: string, desc: string, body: string, note?: string }} parts
 */
export function svgDoc(theme, { id, w, h, title, desc, body, note }) {
  const titleId = `${id}-title`;
  const descId = `${id}-desc`;
  let out = body;
  let height = h;
  if (note) {
    height += 12;
    for (const line of wrapWords(note, Math.floor((w - 40) / 5.7))) {
      height += 16;
      out += `<text x="20" y="${height - 12}" font-size="11" fill="${theme.muted}" text-anchor="start" font-weight="400">${escSvg(line)}</text>`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${height}" viewBox="0 0 ${w} ${height}" role="img" aria-labelledby="${titleId} ${descId}" ${SVG_FONT}>
<title id="${titleId}">${escSvg(title)}</title><desc id="${descId}">${escSvg(desc)}</desc>
<rect width="${w}" height="${height}" rx="8" fill="${theme.bg}"/>
${out}
</svg>
`;
}

/**
 * Tick positions from zero up to max, in steps of 1, 2 or 5 times a power of ten.
 * @param {number} max
 */
export function linearTicks(max) {
  const raw = max / 5,
    pow = 10 ** Math.floor(Math.log10(raw));
  const step = /** @type {number} */ ([1, 2, 5, 10].find((m) => m * pow >= raw)) * pow;
  return Array.from({ length: Math.floor(max / step) + 1 }, (_, i) => i * step);
}

/**
 * Render a compact 1-line summary strip band across the top of a chart.
 * @param {{ stripBg: string, stripBadgeText: string, grid: string, ours: string, text: string }} theme
 * @param {{ x?: number, y: number, w: number, label?: string, summary: string }} opts
 */
export function summaryStrip(theme, { x = 20, y, w, label = 'Summary', summary }) {
  const h = 26;
  const badgeW = label.length * 7 + 16;
  return (
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${theme.stripBg}" stroke="${theme.grid}"/>` +
    `<rect x="${x + 6}" y="${y + 4}" width="${badgeW}" height="18" rx="3" fill="${theme.ours}" fill-opacity="0.11"/>` +
    `<text x="${x + 6 + badgeW / 2}" y="${y + 17}" font-size="11" fill="${theme.stripBadgeText}" text-anchor="middle" font-weight="700">${escSvg(label)}</text>` +
    `<text x="${x + badgeW + 16}" y="${y + 17}" font-size="11.5" fill="${theme.text}" text-anchor="start" font-weight="400">${escSvg(summary)}</text>`
  );
}

/**
 * Read optional headline speed and size figures from a campaign results directory.
 * Missing files or cells return null instead of substituting another campaign's results.
 * @param {string} resultsDir
 */
export function readOptionalSpeedSize(resultsDir) {
  /** @type {string | null} */
  let nodeRate = null;
  /** @type {string | null} */
  let bunRate = null;
  const speedPath = join(resultsDir, 'speed-summary.json');
  if (existsSync(speedPath)) {
    const speed = JSON.parse(readFileSync(speedPath, 'utf8'));
    const keys = Object.keys(speed.cells ?? {});
    const nodeKey = keys.find((k) => k.startsWith('node ') && k.endsWith('|bench-download'));
    const bunKey = keys.find((k) => k.startsWith('bun ') && k.endsWith('|bench-download'));
    const nodeNs = nodeKey ? speed.cells[nodeKey]?.arms?.['sigflint-A']?.medianNs : undefined;
    const bunNs = bunKey ? speed.cells[bunKey]?.arms?.['sigflint-A']?.medianNs : undefined;
    if (typeof nodeNs === 'number') {
      nodeRate = fmtRate(nodeNs);
    }
    if (typeof bunNs === 'number') {
      bunRate = fmtRate(bunNs);
    }
  }

  /** @type {string | null} */
  let gzipKb = null;
  /** @type {string | null} */
  let bunGzipKb = null;
  /** @type {number | null} */
  let deps = null;
  const sizesPath = join(resultsDir, 'sizes.json');
  if (existsSync(sizesPath)) {
    const sizes = JSON.parse(readFileSync(sizesPath, 'utf8'));
    if (typeof sizes['sigflint-node']?.gzipBytes === 'number') {
      gzipKb = (sizes['sigflint-node'].gzipBytes / 1000).toFixed(1);
    }
    if (typeof sizes['sigflint-bun']?.gzipBytes === 'number') {
      bunGzipKb = (sizes['sigflint-bun'].gzipBytes / 1000).toFixed(1);
    }
    if (typeof sizes['sigflint-node']?.directDependencies === 'number') {
      deps = sizes['sigflint-node'].directDependencies;
    }
  }

  return { nodeRate, bunRate, gzipKb, bunGzipKb, deps };
}

/**
 * Format an optional Node/Bun pair segment (e.g. "Memory: 2.6 / 1.4 KiB/call").
 * @param {string} label
 * @param {string | null} nodeVal
 * @param {string | null} bunVal
 * @param {string} unit
 */
function formatPairSegment(label, nodeVal, bunVal, unit) {
  if (nodeVal && bunVal) {
    return `${label}: ${nodeVal} / ${bunVal} ${unit}`;
  }
  if (nodeVal) {
    return `${label}: ${nodeVal} ${unit} Node`;
  }
  if (bunVal) {
    return `${label}: ${bunVal} ${unit} Bun`;
  }
  return null;
}

/**
 * The speed part of a summary strip, or null when a campaign has no speed results.
 * @param {{ nodeRate: string | null, bunRate: string | null }} rates
 */
export function speedSegment({ nodeRate, bunRate }) {
  const parts = [nodeRate && `${nodeRate} Node`, bunRate && `${bunRate} Bun`].filter(Boolean);
  return parts.length ? `Signatures/s, one at a time: ${parts.join(' / ')}` : null;
}

/**
 * Read headline speed, optional memory allocation, and size figures from a campaign results directory.
 * @param {string} resultsDir
 */
export function readHeadlineSummary(resultsDir) {
  const base = readOptionalSpeedSize(resultsDir);
  /** @type {string | null} */
  let nodeAllocKiB = null;
  /** @type {string | null} */
  let bunAllocKiB = null;
  const memoryPath = join(resultsDir, 'memory-summary.json');
  if (existsSync(memoryPath)) {
    const memory = JSON.parse(readFileSync(memoryPath, 'utf8'));
    /** @param {string} rt */
    const allocMed = (rt) => {
      const cell = (memory.cells ?? []).find(
        (/** @type {{ metric: string, runtime: string, workload: string }} */ c) =>
          c.metric === 'allocBytes' && c.runtime === rt && c.workload === 'bench-download',
      );
      const val = cell?.arms?.['sigflint-A']?.median;
      return typeof val === 'number' ? (val / 1024).toFixed(1) : null;
    };
    nodeAllocKiB = allocMed('node');
    bunAllocKiB = allocMed('bun');
  }

  const speedSeg = speedSegment(base);
  const memSeg = formatPairSegment('Memory', nodeAllocKiB, bunAllocKiB, 'KiB/call');
  const sizeSeg =
    base.gzipKb !== null
      ? `Size: ${base.gzipKb} kB gzip${base.deps !== null ? ` (${base.deps} deps)` : ''}`
      : null;
  return {
    ...base,
    nodeAllocKiB,
    bunAllocKiB,
    speedMemorySize: [speedSeg, memSeg, sizeSeg].filter(Boolean).join(' · '),
  };
}
