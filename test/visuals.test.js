import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateBanners } from '../scripts/make-banners.mjs';
import { readHeadlineSummary } from '../bench/make-svg-helpers.mjs';

const rootDir = fileURLToPath(new URL('..', import.meta.url));
const docsDir = join(rootDir, 'docs');
const assetsDir = join(docsDir, 'assets');
const skipCli = 'Deno' in globalThis ? 'The CLI child uses the Node/Bun runtime' : false;

test('every generated SVG chart and banner has role="img" and unique title/desc ids', () => {
  const svgFiles = [
    ...readdirSync(docsDir)
      .filter((f) => f.endsWith('.svg'))
      .map((f) => join(docsDir, f)),
    ...readdirSync(assetsDir)
      .filter((f) => f.endsWith('.svg'))
      .map((f) => join(assetsDir, f)),
  ];
  assert.ok(svgFiles.length >= 23, `expected at least 23 SVG assets, found ${svgFiles.length}`);

  /** @type {Set<string>} */
  const seenIds = new Set();
  for (const file of svgFiles) {
    const svg = readFileSync(file, 'utf8');
    assert.match(svg, /\brole="img"/, `${file}: missing role="img"`);
    const labelledBy = svg.match(/\baria-labelledby="([^"]+)"/);
    assert.ok(labelledBy?.[1], `${file}: missing aria-labelledby`);
    const [titleId, descId] = labelledBy[1].trim().split(/\s+/);
    assert.ok(titleId && descId, `${file}: aria-labelledby must reference both title and desc ids`);
    assert.ok(!seenIds.has(titleId), `duplicate SVG title id: ${titleId}`);
    assert.ok(!seenIds.has(descId), `duplicate SVG desc id: ${descId}`);
    seenIds.add(titleId);
    seenIds.add(descId);

    const titleRe = new RegExp(`<title id="${titleId}">([^<]+)</title>`);
    const descRe = new RegExp(`<desc id="${descId}">([^<]+)</desc>`);
    assert.match(svg, titleRe, `${file}: missing non-empty <title id="${titleId}">`);
    const descMatch = svg.match(descRe);
    assert.ok(descMatch?.[1], `${file}: missing non-empty <desc id="${descId}">`);
    assert.doesNotMatch(descMatch[1], /\bNaN\b/, `${file}: <desc> contains NaN`);
  }
});

test('every chart label fits inside the picture in the wider fallback fonts', () => {
  for (const f of readdirSync(docsDir).filter((name) => name.endsWith('.svg'))) {
    const svg = readFileSync(join(docsDir, f), 'utf8');
    const width = Number(svg.match(/<svg [^>]*?width="(\d+)"/)?.[1]);
    const labels = [
      ...svg.matchAll(
        /<text x="([^"]+)" y="[^"]+" font-size="([^"]+)" fill="[^"]+" text-anchor="(\w+)" font-weight="(\d+)"[^>]*>([^<]+)</g,
      ),
    ];
    assert.equal(labels.length, svg.split('<text ').length - 1, `${f}: a label was not read`);
    for (const m of labels) {
      const [x, size, anchor, weight, label] =
        /** @type {[string, string, string, string, string]} */ (m.slice(1));
      // average character width of DejaVu Sans, the widest font of the stack, as a share of the font size
      const share = Number(weight) >= 600 ? 0.58 : 0.5;
      const need = Math.ceil(label.length * Number(size) * share);
      const left = Number(x) - (anchor === 'end' ? need : anchor === 'middle' ? need / 2 : 0);
      assert.ok(
        left >= 0 && left + need <= width,
        `${f}: "${label}" runs from ${left} to ${left + need} in a picture ${width} wide`,
      );
    }
  }
});

test('speed, memory, and size SVG charts include accurate 1-line summary strips', () => {
  const expectedCharts = [
    'speed',
    'speed-more-node',
    'speed-more-bun',
    'memory-alloc',
    'memory-gc',
    'size',
    'size-tiers',
  ];
  for (const chart of expectedCharts) {
    for (const mode of ['dark', 'light']) {
      const file = join(docsDir, `${chart}-${mode}.svg`);
      const svg = readFileSync(file, 'utf8');
      const strip = svg.match(
        /<rect x="(\d+)" y="\d+" width="(\d+)" height="26".*?>Summary<\/text><text x="(\d+)"[^>]*>([^<]+)</,
      );
      assert.ok(strip, `${file}: missing Summary strip`);
      // 6 px per character covers the wider fallback fonts (Noto Sans, DejaVu Sans) at 11.5 px
      const need = /** @type {string} */ (strip[4]).length * 6;
      const room = Number(strip[1]) + Number(strip[2]) - Number(strip[3]);
      assert.ok(need <= room, `${file}: summary needs ${need} px and has ${room} px`);
    }
  }

  const sizes = JSON.parse(readFileSync(join(rootDir, 'bench', 'results', 'sizes.json'), 'utf8'));
  const nodeGzipKb = (sizes['sigflint-node'].gzipBytes / 1000).toFixed(1);
  const bunGzipKb = (sizes['sigflint-bun'].gzipBytes / 1000).toFixed(1);
  for (const mode of ['dark', 'light']) {
    const nodeSvg = readFileSync(join(docsDir, `speed-more-node-${mode}.svg`), 'utf8');
    const bunSvg = readFileSync(join(docsDir, `speed-more-bun-${mode}.svg`), 'utf8');
    assert.match(nodeSvg, new RegExp(`Headers: ${nodeGzipKb.replace('.', '\\.')} kB gzip`));
    assert.match(bunSvg, new RegExp(`Headers: ${bunGzipKb.replace('.', '\\.')} kB gzip`));
  }
});

test(
  'make-memory-assets marks missing runtime cells as not measured instead of substituting default results',
  { skip: skipCli },
  () => {
    const dir = mkdtempSync(join(tmpdir(), 'sigflint-mem-missing-'));
    try {
      const summary = JSON.parse(
        readFileSync(join(rootDir, 'bench', 'results', 'memory-summary.json'), 'utf8'),
      );
      const filtered = {
        ...summary,
        cells: summary.cells.filter(
          (/** @type {{ runtime: string, metric: string }} */ c) =>
            !(c.runtime === 'bun' && (c.metric === 'allocBytes' || c.metric === 'gcMs')),
        ),
      };
      const summaryPath = join(dir, 'partial-summary.json');
      const outDir = join(dir, 'charts');
      const docCopy = join(dir, 'benchmarks.md');
      writeFileSync(summaryPath, JSON.stringify(filtered));
      writeFileSync(docCopy, readFileSync(join(docsDir, 'benchmarks.md'), 'utf8'));
      execFileSync(
        process.execPath,
        [join(rootDir, 'bench', 'make-memory-assets.mjs'), summaryPath, outDir, docCopy],
        { stdio: 'pipe' },
      );
      const allocSvg = readFileSync(join(outDir, 'memory-alloc-dark.svg'), 'utf8');
      const gcSvg = readFileSync(join(outDir, 'memory-gc-dark.svg'), 'utf8');
      assert.match(allocSvg, /not measured Bun/);
      assert.match(gcSvg, /not measured Bun/);
      assert.doesNotMatch(allocSvg, /Speed/, 'alternate dir without speed-summary omits Speed');
      assert.doesNotMatch(allocSvg, /Size:/, 'alternate dir without sizes.json omits Size');
      const updatedDoc = readFileSync(docCopy, 'utf8');
      assert.match(updatedDoc, /\| \*\*Sigflint\*\* \| Not measured \|/);

      // Another run's folder uses its own speed figures rather than the current run's.
      const archiveDir = join(dir, 'another-run');
      mkdirSync(archiveDir);
      copyFileSync(
        join(rootDir, 'bench', 'results', 'memory-summary.json'),
        join(archiveDir, 'memory-summary.json'),
      );
      const speed = JSON.parse(
        readFileSync(join(rootDir, 'bench', 'results', 'speed-summary.json'), 'utf8'),
      );
      for (const [cell, { arms }] of Object.entries(speed.cells)) {
        arms['sigflint-A'].medianNs = cell.startsWith('node') ? 1000 : 500;
      }
      writeFileSync(join(archiveDir, 'speed-summary.json'), JSON.stringify(speed));
      const archiveOut = join(dir, 'archive-charts');
      const archiveDoc = join(dir, 'archive-benchmarks.md');
      writeFileSync(archiveDoc, readFileSync(join(docsDir, 'benchmarks.md'), 'utf8'));
      execFileSync(
        process.execPath,
        [
          join(rootDir, 'bench', 'make-memory-assets.mjs'),
          join(archiveDir, 'memory-summary.json'),
          archiveOut,
          archiveDoc,
        ],
        { stdio: 'pipe' },
      );
      const archiveAlloc = readFileSync(join(archiveOut, 'memory-alloc-dark.svg'), 'utf8');
      assert.match(archiveAlloc, /one at a time: 1,000,000\/s Node, 2,000,000\/s Bun/);
      assert.doesNotMatch(archiveAlloc, /Size:/);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  },
);

test('readHeadlineSummary succeeds without fabricating when memory cells are missing', () => {
  const dir = mkdtempSync(join(tmpdir(), 'sigflint-headline-partial-'));
  try {
    writeFileSync(
      join(dir, 'speed-summary.json'),
      readFileSync(join(rootDir, 'bench', 'results', 'speed-summary.json'), 'utf8'),
    );
    writeFileSync(
      join(dir, 'sizes.json'),
      readFileSync(join(rootDir, 'bench', 'results', 'sizes.json'), 'utf8'),
    );
    const fullMem = JSON.parse(
      readFileSync(join(rootDir, 'bench', 'results', 'memory-summary.json'), 'utf8'),
    );
    const partialMem = {
      ...fullMem,
      cells: fullMem.cells.filter(
        (/** @type {{ runtime: string, metric: string }} */ c) =>
          !(c.runtime === 'bun' && (c.metric === 'allocBytes' || c.metric === 'gcMs')),
      ),
    };
    writeFileSync(join(dir, 'memory-summary.json'), JSON.stringify(partialMem));
    const h = readHeadlineSummary(dir);
    assert.equal(h.bunAllocKiB, null);
    assert.ok(h.nodeAllocKiB !== null);
    assert.match(h.speedMemorySize, /Memory: [\d.]+ KiB\/call Node/);
    assert.doesNotMatch(h.speedMemorySize, /null|undefined|NaN/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('committed SVG banners match scripts/make-banners.mjs output and README references them', () => {
  const dir = mkdtempSync(join(tmpdir(), 'sigflint-banners-'));
  try {
    const generated = generateBanners({ outDir: dir, renderPng: false });
    assert.deepEqual(generated, ['banner-dark.svg', 'banner-light.svg', 'social-preview.svg']);
    for (const file of generated) {
      assert.equal(
        readFileSync(join(assetsDir, file), 'utf8'),
        readFileSync(join(dir, file), 'utf8'),
        `docs/assets/${file} differs from scripts/make-banners.mjs output`,
      );
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }

  const readme = readFileSync(join(rootDir, 'README.md'), 'utf8');
  assert.match(
    readme,
    /srcset="https:\/\/raw\.githubusercontent\.com\/bompus\/sigflint\/HEAD\/docs\/assets\/banner-dark\.svg\?v=\d+"/,
  );
  assert.match(readme, /src="docs\/assets\/banner-light\.svg\?v=\d+"/);
  assert.match(
    readme,
    /srcset="https:\/\/raw\.githubusercontent\.com\/bompus\/sigflint\/HEAD\/docs\/speed-dark\.svg\?v=\d+"/,
  );
  assert.match(readme, /src="docs\/speed-light\.svg\?v=\d+"/);
  assert.doesNotMatch(readme, /docs\/assets\/banner-(dark|light)\.png/);
});
