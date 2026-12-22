import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const skip = 'Deno' in globalThis ? 'The analysis child uses the Node/Bun CLI' : false;

/**
 * @param {string} raw
 * @param {string | undefined} more
 */
function analyze(raw, more) {
  const dir = mkdtempSync(join(tmpdir(), 'sigflint-analysis-'));
  try {
    if (raw !== '') {
      writeFileSync(`${dir}/speed-regression.jsonl`, raw);
    }
    if (more !== undefined) {
      writeFileSync(`${dir}/speed-more.jsonl`, more);
    }
    execFileSync(process.execPath, [fileURLToPath(new URL('bench/analyze-more.mjs', root))], {
      env: { ...process.env, RESULTS: dir },
      stdio: 'pipe',
    });
    return JSON.parse(readFileSync(`${dir}/speed-more-summary.json`, 'utf8'));
  } finally {
    rmSync(dir, { recursive: true });
  }
}

test('regression claims require disjoint ranges and more than twice the band', { skip }, () => {
  const cases = [
    { frozen: [1000, 1000, 1000], final: 1043, verdict: 'no clear change' },
    { frozen: [1000, 1000, 1000], final: 1060, verdict: 'no clear change' },
    { frozen: [900, 1000, 1100], final: 1080, verdict: 'no clear change' },
    { frozen: [1000, 1000, 1000], final: 1100, verdict: 'slower' },
    { frozen: [1000, 1000, 1000], final: 900, verdict: 'faster' },
  ];
  for (const c of cases) {
    const rows = ['frozen', 'final-1', 'final-2'].flatMap((arm) =>
      c.frozen.map((ns, i) => ({
        runtime: 'node test',
        arm,
        round: i + 1,
        workload: 'bench-download',
        status: 'ok',
        nsPerOp: arm === 'frozen' ? ns : c.final,
      })),
    );
    const summary = analyze(rows.map((r) => JSON.stringify(r)).join('\n'), undefined);
    assert.equal(summary.regression[0].verdict, c.verdict, JSON.stringify(c));
  }
});

test('each retained regression baseline regenerates its own saved summary', { skip }, () => {
  for (const relative of [
    'bench/results/',
    'bench/results/release-1.0.2/',
    'bench/results/release-1.0.2/published-regression/',
  ]) {
    const dir = new URL(relative, root);
    // release 1.0.4 ran no regression part, so its directory holds no such file
    const regression = new URL('speed-regression.jsonl', dir);
    const raw = existsSync(regression) ? readFileSync(regression, 'utf8') : '';
    const more = relative.endsWith('/published-regression/')
      ? undefined
      : readFileSync(new URL('speed-more.jsonl', dir), 'utf8');
    const saved = JSON.parse(readFileSync(new URL('speed-more-summary.json', dir), 'utf8'));
    assert.deepEqual(analyze(raw, more), saved, relative);
  }
});

/** @param {object[]} samples */
function analyzeSpeed(samples) {
  const dir = mkdtempSync(join(tmpdir(), 'sigflint-speed-'));
  try {
    const script = join(dir, 'analyze.mjs');
    copyFileSync(new URL('bench/analyze.mjs', root), script);
    mkdirSync(join(dir, 'results'));
    const rows = samples.map((sample) =>
      JSON.stringify({ runtime: 'node', workload: 'bench-download', ...sample }),
    );
    writeFileSync(join(dir, 'results/speed-raw.jsonl'), rows.join('\n'));
    const table = execFileSync(process.execPath, [script], { encoding: 'utf8' });
    const summary = JSON.parse(readFileSync(join(dir, 'results/speed-summary.json'), 'utf8'));
    return { cell: summary.cells['node|bench-download'], table };
  } finally {
    rmSync(dir, { recursive: true });
  }
}

test('a rejected second control leaves the band based on the first control alone', { skip }, () => {
  const { cell, table } = analyzeSpeed([
    { arm: 'sigflint-A', status: 'ok', nsPerOp: 90 },
    { arm: 'sigflint-A', status: 'ok', nsPerOp: 110 },
    { arm: 'sigflint-B', status: 'rejected-load' },
    { arm: 'other', status: 'ok', nsPerOp: 300 },
    { arm: 'other', status: 'ok', nsPerOp: 300 },
  ]);
  assert.equal(cell.bandPct, 40);
  assert.equal(cell.aaGapPct, null);
  assert.equal(cell.arms.other.vsSigflint.clear, false);
  assert.match(table, /band 40\.0% +A\/A gap n\/a/);
});

for (const baseline of ['missing', 'error']) {
  test(`${baseline} baseline leaves timings available without a ratio`, { skip }, () => {
    const { cell, table } = analyzeSpeed([
      ...(baseline === 'missing' ? [] : [{ arm: 'sigflint-A', status: 'error' }]),
      { arm: 'sigflint-B', status: 'ok', nsPerOp: 1000 },
    ]);
    assert.equal(cell.bandPct, 3);
    assert.equal(cell.arms['sigflint-B'].vsSigflint, undefined);
    assert.match(table, /sigflint-B +1\.00 us\/op .*n\/a/);
    assert.doesNotMatch(table, /NaN|undefined/);
  });
}

test('the fastest tenth is the nearest rank', { skip }, async () => {
  const { quantile } = await import(new URL('bench/quantile.mjs', root).href);
  /** @param {number} n */
  const upTo = (n) => Array.from({ length: n }, (_, i) => n - i);
  assert.equal(quantile(upTo(10), 0.1), 1);
  assert.equal(quantile(upTo(60), 0.1), 6);
  assert.equal(quantile(upTo(60), 0.5), 30);
});
