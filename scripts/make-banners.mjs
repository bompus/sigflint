// Generates the dual-theme README banners (SVG) and GitHub social preview (SVG, plus PNG with --png)
// into docs/assets/. Zero external runtime dependencies for SVG; --png uses rsvg-convert, resvg, or headless Chrome/Chromium.
// Usage: node scripts/make-banners.mjs [--png] [--out <dir>]
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const FONT = `system-ui, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif`;

const NAME = 'sigflint';
const TAGLINE = 'Fast SigV4 and SigV4a signing for every AWS service';
const FACTS = 'Zero dependencies · Node, Bun, Deno, Workers, browsers · MIT';
const URL_TEXT = 'github.com/bompus/sigflint';

const THEMES = {
  dark: {
    bgStart: '#070b18',
    bgMid: '#0a1024',
    bgEnd: '#081220',
    glowTeal: '#14b8a6',
    glowTealOpacity: '0.16',
    glowIndigo: '#6366f1',
    glowIndigoOpacity: '0.18',
    grid: '#94a3b8',
    gridOpacity: '0.06',
    brandStart: '#5eead4',
    brandMid: '#67b7f7',
    brandEnd: '#8ba4fb',
    subtitle: '#cbd5e1',
    facts: '#94a3b8',
    factsStrong: '#e2e8f0',
    pillBg: 'rgba(15, 23, 42, 0.55)',
    pillStroke: '#94a3b8',
    pillStrokeOpacity: '0.65',
    pillText: '#e2e8f0',
  },
  light: {
    bgStart: '#f8fafc',
    bgMid: '#f4f7fb',
    bgEnd: '#eef6f8',
    glowTeal: '#14b8a6',
    glowTealOpacity: '0.11',
    glowIndigo: '#6366f1',
    glowIndigoOpacity: '0.10',
    grid: '#334155',
    gridOpacity: '0.055',
    brandStart: '#0f766e',
    brandMid: '#1d6fa5',
    brandEnd: '#3b4cc0',
    subtitle: '#334155',
    facts: '#475569',
    factsStrong: '#0f172a',
    pillBg: 'rgba(255, 255, 255, 0.72)',
    pillStroke: '#334155',
    pillStrokeOpacity: '0.55',
    pillText: '#0f172a',
  },
};

/** @typedef {typeof THEMES.dark} BannerTheme */

const PILLS = [
  { label: 'Headers and presigned URLs', width: 242 },
  { label: 'SigV4a', width: 84 },
  { label: 'Chunked uploads and event streams', width: 304 },
  { label: 'No dependencies', width: 164 },
];

/** @param {string} s */
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Render the sigflint staggered-bars and four-point-spark mark.
 * @param {string} markId
 * @param {number} scale
 */
function renderMark(markId, scale) {
  const shapes = [
    `      <rect x="0" y="0" width="110" height="14" rx="7" fill="url(#${markId})"/>`,
    `      <rect x="0" y="29" width="74" height="14" rx="7" fill="url(#${markId})"/>`,
    `      <rect x="0" y="58" width="96" height="14" rx="7" fill="url(#${markId})"/>`,
    `      <rect x="0" y="87" width="56" height="14" rx="7" fill="url(#${markId})"/>`,
    `      <path d="M98 70 L102 91 L123 95 L102 99 L98 120 L94 99 L73 95 L94 91 Z" fill="url(#${markId})"/>`,
  ].join('\n');
  return scale === 1 ? shapes : `    <g transform="scale(${scale})">\n${shapes}\n    </g>`;
}

/**
 * Render the sigflint banner or stacked social-preview artwork.
 * @param {{ id: string, theme: BannerTheme, width: number, height: number, layout: 'banner' | 'social', title: string, desc: string }} opts
 */
export function renderBannerSvg({ id, theme, width, height, layout, title, desc }) {
  const titleId = `${id}-title`;
  const descId = `${id}-desc`;
  const bgId = `${id}-bg`;
  const glowA = `${id}-glow-a`;
  const glowB = `${id}-glow-b`;
  const gridId = `${id}-grid`;
  const brandId = `${id}-brand`;
  const markId = `${id}-mark`;

  const pillHeight = layout === 'social' ? 42 : 34;
  const pillFont = layout === 'social' ? 18 : 15.5;
  const pillScale = layout === 'social' ? 1.18 : 1;
  const pillTextY = layout === 'social' ? 27 : 22;

  let pillX = 0;
  const pillEls = PILLS.map((p) => {
    const w = Math.round(p.width * pillScale);
    const x = pillX;
    pillX += w + 12;
    return [
      `      <rect x="${x}" y="0" width="${w}" height="${pillHeight}" rx="${pillHeight / 2}" fill="${theme.pillBg}" stroke="${theme.pillStroke}" stroke-opacity="${theme.pillStrokeOpacity}" stroke-width="1.4"/>`,
      `      <text x="${x + w / 2}" y="${pillTextY}" font-size="${pillFont}" font-weight="600" fill="${theme.pillText}" text-anchor="middle">${esc(p.label)}</text>`,
    ].join('\n');
  }).join('\n');

  const body =
    layout === 'banner'
      ? `  <g transform="translate(88, 68)">
    <g aria-hidden="true" transform="translate(0, 32)">
${renderMark(markId, 1)}
    </g>
    <g transform="translate(172, 0)">
      <text x="0" y="72" font-size="74" font-weight="800" letter-spacing="-2" fill="url(#${brandId})">${NAME}</text>
      <text x="2" y="114" font-size="25" font-weight="400" fill="${theme.subtitle}">${esc(TAGLINE)}</text>
      <g transform="translate(0, 140)">
${pillEls}
      </g>
    </g>
  </g>`
      : `  <g transform="translate(96, 100)">
    <g aria-hidden="true" transform="translate(0, 0)">
${renderMark(markId, 0.84)}
    </g>
    <text x="0" y="216" font-size="104" font-weight="800" letter-spacing="-2.5" fill="url(#${brandId})">${NAME}</text>
    <text x="2" y="272" font-size="34" font-weight="400" fill="${theme.subtitle}">${esc(TAGLINE)}</text>
    <g transform="translate(0, 314)">
${pillEls}
    </g>
  </g>
  <text x="96" y="586" font-size="21" font-weight="400" fill="${theme.facts}">${esc(FACTS)}</text>
  <text x="1184" y="586" font-size="21" font-weight="700" fill="${theme.factsStrong}" text-anchor="end">${esc(URL_TEXT)}</text>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="${titleId} ${descId}" font-family="${FONT}">
  <title id="${titleId}">${esc(title)}</title>
  <desc id="${descId}">${esc(desc)}</desc>
  <defs>
    <linearGradient id="${bgId}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${theme.bgStart}"/>
      <stop offset="55%" stop-color="${theme.bgMid}"/>
      <stop offset="100%" stop-color="${theme.bgEnd}"/>
    </linearGradient>
    <radialGradient id="${glowA}" cx="82%" cy="18%" r="48%">
      <stop offset="0%" stop-color="${theme.glowTeal}" stop-opacity="${theme.glowTealOpacity}"/>
      <stop offset="100%" stop-color="${theme.glowTeal}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${glowB}" cx="16%" cy="86%" r="52%">
      <stop offset="0%" stop-color="${theme.glowIndigo}" stop-opacity="${theme.glowIndigoOpacity}"/>
      <stop offset="100%" stop-color="${theme.glowIndigo}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="${gridId}" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="${theme.grid}" stroke-opacity="${theme.gridOpacity}" stroke-width="1"/>
    </pattern>
    <linearGradient id="${brandId}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${theme.brandStart}"/>
      <stop offset="52%" stop-color="${theme.brandMid}"/>
      <stop offset="100%" stop-color="${theme.brandEnd}"/>
    </linearGradient>
    <linearGradient id="${markId}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${theme.brandStart}"/>
      <stop offset="55%" stop-color="${theme.brandMid}"/>
      <stop offset="100%" stop-color="${theme.brandEnd}"/>
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#${bgId})"/>
  <rect width="${width}" height="${height}" fill="url(#${gridId})"/>
  <rect width="${width}" height="${height}" fill="url(#${glowA})"/>
  <rect width="${width}" height="${height}" fill="url(#${glowB})"/>
${body}
</svg>
`;
}

/**
 * Render an SVG file to a fixed-size PNG using rsvg-convert, resvg, or headless Chromium/Chrome.
 * @param {string} svgPath
 * @param {string} pngPath
 * @param {number} width
 * @param {number} height
 */
function renderSvgToPng(svgPath, pngPath, width, height) {
  const finder = process.platform === 'win32' ? 'where' : 'which';
  /** @param {string} cmd */
  const has = (cmd) => {
    try {
      execFileSync(finder, [cmd], { stdio: 'ignore' });
      return true;
    } catch {
      return false;
    }
  };
  if (has('rsvg-convert')) {
    execFileSync(
      'rsvg-convert',
      ['-w', String(width), '-h', String(height), '-o', pngPath, svgPath],
      {
        stdio: 'inherit',
      },
    );
    return;
  }
  if (has('resvg')) {
    execFileSync('resvg', ['-w', String(width), '-h', String(height), svgPath, pngPath], {
      stdio: 'inherit',
    });
    return;
  }
  const chromeCandidates = [
    process.env.CHROME_BIN,
    'chromium',
    'chromium-browser',
    'google-chrome',
    'google-chrome-stable',
  ].filter(Boolean);
  const chrome = chromeCandidates.find(
    (c) => c === process.env.CHROME_BIN || has(/** @type {string} */ (c)),
  );
  if (chrome) {
    const tmp = mkdtempSync(join(tmpdir(), 'sigflint-banner-'));
    try {
      const htmlPath = join(tmp, 'render.html');
      writeFileSync(
        htmlPath,
        `<!doctype html><html><body style="margin:0;overflow:hidden;width:${width}px;height:${height}px"><img src="${pathToFileURL(svgPath).href}" width="${width}" height="${height}" style="display:block"></body></html>`,
      );
      execFileSync(
        chrome,
        [
          '--headless=new',
          '--disable-gpu',
          '--hide-scrollbars',
          `--user-data-dir=${join(tmp, 'profile')}`,
          '--force-device-scale-factor=1',
          `--window-size=${width},${height}`,
          `--screenshot=${pngPath}`,
          pathToFileURL(htmlPath).href,
        ],
        { stdio: 'pipe' },
      );
      return;
    } finally {
      rmSync(tmp, { recursive: true, force: true });
    }
  }
  throw new Error(
    'PNG rendering requires rsvg-convert, resvg, or headless Chrome/Chromium (set CHROME_BIN or install rsvg-convert).',
  );
}

/**
 * Generate all banner SVGs (and optionally social-preview.png).
 * @param {{ outDir: string, renderPng?: boolean }} opts
 */
export function generateBanners({ outDir, renderPng = false }) {
  mkdirSync(outDir, { recursive: true });
  const title = `${NAME}: ${TAGLINE}`;
  const desc = `${NAME} banner: ${TAGLINE} — ${PILLS.map((p) => p.label).join(', ')}.`;

  const outputs = [
    {
      file: 'banner-dark.svg',
      svg: renderBannerSvg({
        id: 'sigflint-banner-dark',
        theme: THEMES.dark,
        width: 1280,
        height: 320,
        layout: 'banner',
        title,
        desc,
      }),
    },
    {
      file: 'banner-light.svg',
      svg: renderBannerSvg({
        id: 'sigflint-banner-light',
        theme: THEMES.light,
        width: 1280,
        height: 320,
        layout: 'banner',
        title,
        desc,
      }),
    },
    {
      file: 'social-preview.svg',
      svg: renderBannerSvg({
        id: 'sigflint-social-preview',
        theme: THEMES.dark,
        width: 1280,
        height: 640,
        layout: 'social',
        title,
        desc: `${desc} ${FACTS}.`,
      }),
    },
  ];

  for (const { file, svg } of outputs) {
    writeFileSync(join(outDir, file), svg);
  }

  if (renderPng) {
    renderSvgToPng(
      join(outDir, 'social-preview.svg'),
      join(outDir, 'social-preview.png'),
      1280,
      640,
    );
  }

  return outputs.map((o) => o.file);
}

function main() {
  const argv = process.argv.slice(2);
  let renderPng = false;
  let outDir = fileURLToPath(new URL('../docs/assets', import.meta.url));
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--png') {
      renderPng = true;
    } else if (arg === '--out' && argv[i + 1]) {
      outDir = resolve(/** @type {string} */ (argv[++i]));
    } else {
      console.error(
        `unknown argument: ${arg}. Usage: node scripts/make-banners.mjs [--png] [--out <dir>]`,
      );
      process.exit(1);
    }
  }
  const files = generateBanners({ outDir, renderPng });
  console.log(`wrote ${files.join(', ')}${renderPng ? ', social-preview.png' : ''} to ${outDir}`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
