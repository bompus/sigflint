import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkDocNumbers } from '../bench/check-benchmarked.mjs';

const rootDir = fileURLToPath(new URL('..', import.meta.url));
const skipCli = 'Deno' in globalThis ? 'The CLI child uses the Node/Bun runtime' : false;

test('current README.md and docs/benchmarks.md match bench/results/', () => {
  const errors = checkDocNumbers({ rootDir });
  assert.deepEqual(errors, []);
});

test('stale headline figures in README.md fail the drift check', () => {
  const readme = readFileSync(join(rootDir, 'README.md'), 'utf8');
  const mutations = [
    [
      'lead S3 GET time',
      readme.replace('Signs an S3 GET in 0.97 µs', 'Signs an S3 GET in 1.25 µs'),
    ],
    ['lead ratio', readme.replace('3.3 times as fast', '4.1 times as fast')],
    ['lead corpus total', readme.replace('on 6,582 test requests', 'on 6,500 test requests')],
    ['speed range', readme.replace('1.0 to 3.2 µs', '1.1 to 3.2 µs')],
    ['runtime versions', readme.replace('Measured on Node 26.15.1', 'Measured on Node 26.14.0')],
    [
      'bundle size',
      readme.replace('5.7 kB minified, 2.8 kB gzipped', '6.1 kB minified, 2.8 kB gzipped'),
    ],
    ['chart caption', readme.replace('3.24 µs with `lean-s3`', '3.99 µs with `lean-s3`')],
  ];
  for (const [label, mutated] of mutations) {
    assert.notEqual(mutated, readme, `mutation "${label}" did not change README.md`);
    const errors = checkDocNumbers({ rootDir, readmeText: mutated });
    assert.ok(errors.length > 0, `expected "${label}" mutation to fail`);
  }
});

test('stale headline figures in docs/benchmarks.md fail the drift check', () => {
  const benchDoc = readFileSync(join(rootDir, 'docs', 'benchmarks.md'), 'utf8');
  const mutations = [
    [
      'intro runtime versions',
      benchDoc.replace('on Node.js 26.15.1 and Bun 1.5.0', 'on Node.js 26.14.0 and Bun 1.4.5'),
    ],
    [
      'Node speed row',
      benchDoc.replace(
        '| **sigflint** | **0.97** | **1.27** |',
        '| **sigflint** | **1.05** | **1.27** |',
      ),
    ],
    [
      'Bun speed row',
      benchDoc.replace(
        '| **sigflint** | **0.66** | **0.94** |',
        '| **sigflint** | **0.75** | **0.94** |',
      ),
    ],
    [
      'other-services speed row',
      benchDoc.replace(
        '| DynamoDB POST, JSON body | **1.32** |',
        '| DynamoDB POST, JSON body | **1.99** |',
      ),
    ],
    [
      'SigV4a notes',
      benchDoc.replace('SigV4a headers 17.08 / 15.15', 'SigV4a headers 18.00 / 15.15'),
    ],
    [
      'Node memory row',
      benchDoc.replace(
        '| **sigflint** | **2.6 KiB** | **6** |',
        '| **sigflint** | **3.1 KiB** | **6** |',
      ),
    ],
    [
      'memory import prose',
      benchDoc.replace(
        'median 2.33 ms on Node and 1.66 ms on Bun',
        'median 2.99 ms on Node and 1.66 ms on Bun',
      ),
    ],
    [
      'size row',
      benchDoc.replace('| **sigflint** | 42,043 | 5,677 |', '| **sigflint** | 42,043 | 5,999 |'),
    ],
    [
      'tiers table',
      benchDoc.replace('| all six | 12,263 | 5,118 |', '| all six | 12,999 | 5,118 |'),
    ],
    [
      'Bun/web entry sizes',
      benchDoc.replace(
        '5,036 / 2,529 and 5,235 / 2,593 bytes',
        '5,036 / 2,529 and 5,999 / 2,593 bytes',
      ),
    ],
    [
      'corpus count',
      benchDoc.replace('| `test/corpus.json` | 3,360 |', '| `test/corpus.json` | 3,300 |'),
    ],
    [
      'missing speed block',
      benchDoc.replace('<!-- BEGIN speed -->', '<!-- BEGIN speed-removed -->'),
    ],
  ];
  for (const [label, mutated] of mutations) {
    assert.notEqual(mutated, benchDoc, `mutation "${label}" did not change docs/benchmarks.md`);
    const errors = checkDocNumbers({ rootDir, benchmarksDocText: mutated });
    assert.ok(errors.length > 0, `expected "${label}" mutation to fail`);
  }
});

test(
  'CLI --docs-only exits 0 on current repo and exits 1 on stale README',
  { skip: skipCli },
  () => {
    const okOut = execFileSync(
      process.execPath,
      [join(rootDir, 'bench', 'check-benchmarked.mjs'), '--docs-only'],
      { encoding: 'utf8' },
    );
    assert.match(okOut, /headline figures match/);

    const dir = mkdtempSync(join(tmpdir(), 'sigflint-doc-drift-'));
    try {
      mkdirSync(join(dir, 'bench'));
      mkdirSync(join(dir, 'docs'));
      copyFileSync(
        join(rootDir, 'bench', 'check-benchmarked.mjs'),
        join(dir, 'bench', 'check-benchmarked.mjs'),
      );
      symlinkSync(join(rootDir, 'bench', 'results'), join(dir, 'bench', 'results'));
      symlinkSync(join(rootDir, 'test'), join(dir, 'test'));
      copyFileSync(join(rootDir, 'docs', 'benchmarks.md'), join(dir, 'docs', 'benchmarks.md'));
      const staleReadme = readFileSync(join(rootDir, 'README.md'), 'utf8').replace(
        'Signs an S3 GET in 0.97 µs',
        'Signs an S3 GET in 9.99 µs',
      );
      writeFileSync(join(dir, 'README.md'), staleReadme);

      assert.throws(
        () => {
          execFileSync(
            process.execPath,
            [join(dir, 'bench', 'check-benchmarked.mjs'), '--docs-only'],
            {
              encoding: 'utf8',
              stdio: 'pipe',
            },
          );
        },
        (err) => {
          const stderr = String(/** @type {{ stderr?: unknown }} */ (err).stderr ?? '');
          assert.match(stderr, /README\.md lead S3 GET headline/);
          return true;
        },
      );

      assert.throws(
        () => {
          execFileSync(
            process.execPath,
            [join(dir, 'bench', 'check-benchmarked.mjs'), '--unknown'],
            {
              encoding: 'utf8',
              stdio: 'pipe',
            },
          );
        },
        (err) => {
          const stderr = String(/** @type {{ stderr?: unknown }} */ (err).stderr ?? '');
          assert.match(stderr, /unknown argument: --unknown/);
          return true;
        },
      );
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  },
);

test(
  'CLI default release gate fails on stale README even when benchmarked.json matches',
  { skip: skipCli },
  () => {
    const dir = mkdtempSync(join(tmpdir(), 'sigflint-release-gate-'));
    try {
      mkdirSync(join(dir, 'bench', 'results'), { recursive: true });
      mkdirSync(join(dir, 'docs'));
      mkdirSync(join(dir, 'src'));
      writeFileSync(join(dir, 'src', 'index.js'), 'export const ok = true;\n');
      writeFileSync(join(dir, 'package.json'), JSON.stringify({ version: '1.0.6' }) + '\n');
      copyFileSync(
        join(rootDir, 'bench', 'check-benchmarked.mjs'),
        join(dir, 'bench', 'check-benchmarked.mjs'),
      );
      for (const f of [
        'speed-summary.json',
        'speed-more-summary.json',
        'memory-summary.json',
        'sizes.json',
        'tiers.json',
      ]) {
        symlinkSync(join(rootDir, 'bench', 'results', f), join(dir, 'bench', 'results', f));
      }
      symlinkSync(join(rootDir, 'test'), join(dir, 'test'));
      copyFileSync(join(rootDir, 'docs', 'benchmarks.md'), join(dir, 'docs', 'benchmarks.md'));
      copyFileSync(join(rootDir, 'README.md'), join(dir, 'README.md'));

      execFileSync('git', ['init', '-q'], { cwd: dir });
      execFileSync('git', ['add', 'src/index.js'], { cwd: dir });
      execFileSync(
        'git',
        ['-c', 'user.name=test', '-c', 'user.email=test@example.com', 'commit', '-q', '-m', 'init'],
        { cwd: dir },
      );

      execFileSync(process.execPath, [join(dir, 'bench', 'check-benchmarked.mjs'), '--record'], {
        encoding: 'utf8',
      });
      const passOut = execFileSync(
        process.execPath,
        [join(dir, 'bench', 'check-benchmarked.mjs')],
        { encoding: 'utf8' },
      );
      assert.match(passOut, /benchmarks recorded for version 1\.0\.6/);
      assert.match(passOut, /headline figures match/);

      const staleReadme = readFileSync(join(dir, 'README.md'), 'utf8').replace(
        'Signs an S3 GET in 0.97 µs',
        'Signs an S3 GET in 9.99 µs',
      );
      writeFileSync(join(dir, 'README.md'), staleReadme);

      assert.throws(
        () => {
          execFileSync(process.execPath, [join(dir, 'bench', 'check-benchmarked.mjs')], {
            encoding: 'utf8',
            stdio: 'pipe',
          });
        },
        (err) => {
          const stderr = String(/** @type {{ stderr?: unknown }} */ (err).stderr ?? '');
          assert.match(stderr, /README\.md lead S3 GET headline/);
          return true;
        },
      );
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  },
);
