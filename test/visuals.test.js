import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateBanners } from '../scripts/make-banners.mjs';

const rootDir = fileURLToPath(new URL('..', import.meta.url));
const docsDir = join(rootDir, 'docs');
const assetsDir = join(docsDir, 'assets');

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
    assert.match(svg, descRe, `${file}: missing non-empty <desc id="${descId}">`);
  }
});

test('speed, memory, and size SVG charts include the 1-line summary strip', () => {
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
      assert.match(svg, />Summary<\/text>/, `${file}: missing Summary strip badge`);
    }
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
  assert.match(readme, /srcset="docs\/assets\/banner-dark\.svg"/);
  assert.match(readme, /src="docs\/assets\/banner-light\.svg"/);
  assert.doesNotMatch(readme, /docs\/assets\/banner-(dark|light)\.png/);
});
