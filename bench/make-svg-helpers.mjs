// Shared SVG accessibility envelope and compact 1-line summary strip for benchmark charts.
import { readFileSync } from 'node:fs';

/** @param {unknown} s */
export const escSvg = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const SVG_FONT = `font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif"`;

export const CHART_THEMES = {
  dark: {
    bg: '#0d1117',
    stripBg: '#161b22',
    stripBadgeText: '#f0883e',
    text: '#e6edf3',
    muted: '#9198a1',
    grid: '#30363d',
    ours: '#f0883e',
    other: '#6e7681',
    pass: '#3fb950',
    fail: '#f85149',
    na: '#484f58',
  },
  light: {
    bg: '#ffffff',
    stripBg: '#f6f8fa',
    stripBadgeText: '#9a3e00',
    text: '#1f2328',
    muted: '#59636e',
    grid: '#d1d9e0',
    ours: '#bc4c00',
    other: '#8c959f',
    pass: '#116329',
    fail: '#a40e26',
    na: '#afb8c1',
  },
};
/** @typedef {typeof CHART_THEMES.dark} ChartTheme */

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
    height += 28;
    out += `<text x="20" y="${height - 12}" font-size="11" fill="${theme.muted}" text-anchor="start" font-weight="400">${escSvg(note)}</text>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${height}" viewBox="0 0 ${w} ${height}" role="img" aria-labelledby="${titleId} ${descId}" ${SVG_FONT}>
<title id="${titleId}">${escSvg(title)}</title><desc id="${descId}">${escSvg(desc)}</desc>
<rect width="${w}" height="${height}" rx="8" fill="${theme.bg}"/>
${out}
</svg>
`;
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
 * Read headline speed and size figures from bench/results/ for chart summary strips.
 * @param {string} resultsDir
 */
export function readSpeedSizeSummary(resultsDir) {
  /** @param {string} f */
  const readJson = (f) => JSON.parse(readFileSync(`${resultsDir}/${f}`, 'utf8'));
  const speed = readJson('speed-summary.json');
  const sizes = readJson('sizes.json');

  const keys = Object.keys(speed.cells);
  const nodeKey = keys.find((k) => k.startsWith('node ') && k.endsWith('|bench-download'));
  const bunKey = keys.find((k) => k.startsWith('bun ') && k.endsWith('|bench-download'));
  if (!nodeKey || !bunKey) {
    throw new Error('speed-summary.json missing node or bun bench-download cell');
  }
  const nodeSpeedUs = (speed.cells[nodeKey].arms['sigflint-A'].medianNs / 1000).toFixed(2);
  const bunSpeedUs = (speed.cells[bunKey].arms['sigflint-A'].medianNs / 1000).toFixed(2);

  const minKb = (sizes['sigflint-node'].minifiedBytes / 1000).toFixed(1);
  const gzipKb = (sizes['sigflint-node'].gzipBytes / 1000).toFixed(1);
  const bunGzipKb = (sizes['sigflint-bun'].gzipBytes / 1000).toFixed(1);
  const deps = sizes['sigflint-node'].directDependencies;

  return { nodeSpeedUs, bunSpeedUs, minKb, gzipKb, bunGzipKb, deps };
}

/**
 * Read headline speed, memory, and size figures from bench/results/ for cross-chart summary strips.
 * @param {string} resultsDir
 */
export function readHeadlineSummary(resultsDir) {
  const base = readSpeedSizeSummary(resultsDir);
  const memory = JSON.parse(readFileSync(`${resultsDir}/memory-summary.json`, 'utf8'));

  /** @param {string} metric @param {string} rt */
  const memMedian = (metric, rt) => {
    const cell = memory.cells.find(
      (/** @type {{ metric: string, runtime: string, workload: string }} */ c) =>
        c.metric === metric && c.runtime === rt && c.workload === 'bench-download',
    );
    const val = cell?.arms?.['sigflint-A']?.median;
    if (typeof val !== 'number') {
      throw new Error(`memory-summary.json missing ${metric} for ${rt} bench-download`);
    }
    return val;
  };
  const nodeAllocKiB = (memMedian('allocBytes', 'node') / 1024).toFixed(1);
  const bunAllocKiB = (memMedian('allocBytes', 'bun') / 1024).toFixed(1);
  const nodeGcMs = memMedian('gcMs', 'node').toFixed(1);
  const bunGcMs = memMedian('gcMs', 'bun').toFixed(1);

  return {
    ...base,
    nodeAllocKiB,
    bunAllocKiB,
    nodeGcMs,
    bunGcMs,
    speedMemorySize: `Speed: ${base.nodeSpeedUs} µs Node / ${base.bunSpeedUs} µs Bun · Memory: ${nodeAllocKiB} / ${bunAllocKiB} KiB/call · Size: ${base.gzipKb} kB gzip (${base.deps} deps)`,
  };
}
