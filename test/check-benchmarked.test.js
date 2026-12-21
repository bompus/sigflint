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
import { checkDocNumbers, loadExpectedFigures } from '../bench/check-benchmarked.mjs';

const rootDir = fileURLToPath(new URL('..', import.meta.url));
const skipCli = 'Deno' in globalThis ? 'The CLI child uses the Node/Bun runtime' : false;

/** @param {string} s */
const bumpDecimal = (s) => {
  const decimals = s.includes('.') ? (s.split('.')[1]?.length ?? 0) : 0;
  return (Number(s) + 10 ** -decimals).toFixed(decimals);
};
/** @param {string} s */
const bumpInt = (s) => (Number(s.replace(/,/g, '')) + 1).toLocaleString('en-US');
/** @param {string} v */
const bumpVersion = (v) => {
  const parts = v.split('.');
  const last = Number(parts.at(-1) ?? 0) + 1;
  return [...parts.slice(0, -1), String(last)].join('.');
};
/** @param {string} s */
const bumpMeasured = (s) => s.replace(/[\d.]+/, (m) => bumpDecimal(m));

/**
 * Produce a stale README guaranteed to differ from the live expected lead S3 GET figure.
 * @param {ReturnType<typeof loadExpectedFigures>} exp
 */
function makeStaleReadme(exp) {
  const readme = readFileSync(join(rootDir, 'README.md'), 'utf8');
  const from = `Signs about ${exp.nodeGetAbout} S3 GET`;
  const to = `Signs about ${bumpInt(exp.nodeGetAbout)} S3 GET`;
  const mutated = readme.replace(from, to);
  assert.notEqual(mutated, readme, 'lead S3 GET mutation did not change README.md');
  return mutated;
}

test('current README.md and docs/benchmarks.md match bench/results/', () => {
  const errors = checkDocNumbers({ rootDir });
  assert.deepEqual(errors, []);
});

test('stale headline figures in README.md fail the drift check', () => {
  const exp = loadExpectedFigures(rootDir);
  const readme = readFileSync(join(rootDir, 'README.md'), 'utf8');
  const mutations = [
    ['lead S3 GET rate', makeStaleReadme(exp)],
    [
      'lead ratio',
      readme.replace(
        `${exp.nextRatio} times as fast`,
        `${bumpDecimal(exp.nextRatio)} times as fast`,
      ),
    ],
    [
      'lead corpus total',
      readme.replace(
        `on ${exp.corpus.botocoreTotal} test requests`,
        `on ${bumpInt(exp.corpus.botocoreTotal)} test requests`,
      ),
    ],
    [
      'speed range value',
      readme.replace(
        `${exp.nodeRangeLo} to ${exp.nodeRangeHi} single-region`,
        `${bumpInt(exp.nodeRangeLo)} to ${exp.nodeRangeHi} single-region`,
      ),
    ],
    [
      'speed range extra leading digit',
      readme.replace(
        `**Fast.** About ${exp.nodeRangeLo} to`,
        `**Fast.** About 1${exp.nodeRangeLo} to`,
      ),
    ],
    [
      'Node runtime version',
      readme.replace(
        `Measured on Node ${exp.nodeVer}`,
        `Measured on Node ${bumpVersion(exp.nodeVer)}`,
      ),
    ],
    [
      'Bun runtime trailing digit',
      readme.replace(`and Bun ${exp.bunVer} (`, `and Bun ${exp.bunVer}9 (`),
    ],
    [
      'bundle size',
      readme.replace(
        `${exp.size.minifiedKb} kB minified, ${exp.size.gzipKb} kB gzipped`,
        `${bumpDecimal(exp.size.minifiedKb)} kB minified, ${exp.size.gzipKb} kB gzipped`,
      ),
    ],
    [
      'chart caption next-fastest',
      readme.replace(
        `the fastest of the other libraries, ${exp.nextFastestRate}.`,
        `the fastest of the other libraries, ${bumpInt(exp.nextFastestRate)}.`,
      ),
    ],
  ];
  for (const [label, mutated] of mutations) {
    assert.notEqual(mutated, readme, `mutation "${label}" did not change README.md`);
    const errors = checkDocNumbers({ rootDir, readmeText: mutated });
    assert.ok(errors.length > 0, `expected "${label}" mutation to fail`);
  }
});

test('stale headline figures in docs/benchmarks.md fail the drift check', () => {
  const exp = loadExpectedFigures(rootDir);
  const benchDoc = readFileSync(join(rootDir, 'docs', 'benchmarks.md'), 'utf8');
  const allSix = /** @type {[string, { minifiedBytes: number, gzipBytes: number }]} */ (
    exp.tiers.node.find(([label]) => label === 'all six')
  )[1];
  const nodeSecond = /** @type {[string, string]} */ (exp.nodeDownloadCompetitors[1]);
  const bunSecond = /** @type {[string, string]} */ (exp.bunDownloadCompetitors[1]);
  const mutations = [
    [
      'intro runtime versions (even if historical prose keeps old pair)',
      benchDoc.replace(
        new RegExp(
          `(Speed, memory and import were measured again on \\d{4}-\\d{2}-\\d{2} on Node\\.js )${exp.nodeVer.replaceAll('.', '\\.')} and Bun ${exp.bunVer.replaceAll('.', '\\.')},`,
        ),
        `$1${bumpVersion(exp.nodeVer)} and Bun ${bumpVersion(exp.bunVer)},`,
      ),
    ],
    [
      'methodology current runtime versions',
      benchDoc.replace(
        `All current speed, memory and import measurements use Node ${exp.nodeVer} and Bun ${exp.bunVer},`,
        `All current speed, memory and import measurements use Node ${bumpVersion(exp.nodeVer)} and Bun ${exp.bunVer},`,
      ),
    ],
    [
      'Node speed row',
      benchDoc.replace(
        `| **sigflint** | **${exp.nodeS3[0]}** | **${exp.nodeS3[1]}** |`,
        `| **sigflint** | **${bumpInt(/** @type {string} */ (exp.nodeS3[0]))}** | **${exp.nodeS3[1]}** |`,
      ),
    ],
    [
      'Node competitor plain GET cell',
      benchDoc.replace(`| ${nodeSecond[0]} | ${nodeSecond[1]} |`, `| ${nodeSecond[0]} | 0.01 |`),
    ],
    [
      'Bun speed row',
      benchDoc.replace(
        `| **sigflint** | **${exp.bunS3[0]}** | **${exp.bunS3[1]}** |`,
        `| **sigflint** | **${bumpInt(/** @type {string} */ (exp.bunS3[0]))}** | **${exp.bunS3[1]}** |`,
      ),
    ],
    [
      'Bun competitor plain GET cell',
      benchDoc.replace(`| ${bunSecond[0]} | ${bunSecond[1]} |`, `| ${bunSecond[0]} | 0.01 |`),
    ],
    [
      'other-services Node heading',
      benchDoc.replace(
        `**Node ${exp.moreNodeVer}**, signatures per second, one at a time`,
        `**Node ${bumpVersion(exp.moreNodeVer)}**, signatures per second, one at a time`,
      ),
    ],
    [
      'other-services Bun heading',
      benchDoc.replace(
        `**Bun ${exp.moreBunVer}**, signatures per second, one at a time`,
        `**Bun ${bumpVersion(exp.moreBunVer)}**, signatures per second, one at a time`,
      ),
    ],
    [
      'other-services speed row',
      benchDoc.replace(
        `| DynamoDB POST, JSON body | **${exp.nodeMore[0]}** |`,
        `| DynamoDB POST, JSON body | **${bumpInt(/** @type {string} */ (exp.nodeMore[0]))}** |`,
      ),
    ],
    [
      'SigV4a notes trailing digit',
      benchDoc.replace(
        `SigV4a presigned URL ${exp.v4aPresignNode} / ${exp.v4aPresignBun},`,
        `SigV4a presigned URL ${exp.v4aPresignNode} / ${exp.v4aPresignBun}9,`,
      ),
    ],
    [
      'Node memory row',
      benchDoc.replace(
        `| **sigflint** | **${exp.mem.node.alloc}** | **${exp.mem.node.gcCount}** |`,
        `| **sigflint** | **${bumpMeasured(exp.mem.node.alloc)}** | **${exp.mem.node.gcCount}** |`,
      ),
    ],
    [
      'memory import prose',
      benchDoc.replace(
        `median ${exp.mem.node.firstMs} ms on Node and ${exp.mem.bun.firstMs} ms on Bun,`,
        `median ${bumpDecimal(exp.mem.node.firstMs)} ms on Node and ${exp.mem.bun.firstMs} ms on Bun,`,
      ),
    ],
    [
      'size row',
      benchDoc.replace(
        `| **sigflint** | ${exp.size.sourceBytes} | ${exp.size.minifiedBytes} |`,
        `| **sigflint** | ${exp.size.sourceBytes} | ${bumpInt(exp.size.minifiedBytes)} |`,
      ),
    ],
    [
      'tiers table',
      benchDoc.replace(
        `| all six | ${allSix.minifiedBytes.toLocaleString('en-US')} | ${allSix.gzipBytes.toLocaleString('en-US')} |`,
        `| all six | ${(allSix.minifiedBytes + 1).toLocaleString('en-US')} | ${allSix.gzipBytes.toLocaleString('en-US')} |`,
      ),
    ],
    [
      'Bun/web entry sizes',
      benchDoc.replace(
        `${exp.tiers.bunHeaders.minifiedBytes.toLocaleString('en-US')} / ${exp.tiers.bunHeaders.gzipBytes.toLocaleString('en-US')} and ${exp.tiers.webHeaders.minifiedBytes.toLocaleString('en-US')} / ${exp.tiers.webHeaders.gzipBytes.toLocaleString('en-US')} bytes`,
        `${exp.tiers.bunHeaders.minifiedBytes.toLocaleString('en-US')} / ${exp.tiers.bunHeaders.gzipBytes.toLocaleString('en-US')} and ${(exp.tiers.webHeaders.minifiedBytes + 1).toLocaleString('en-US')} / ${exp.tiers.webHeaders.gzipBytes.toLocaleString('en-US')} bytes`,
      ),
    ],
    [
      'correctness prose S3 count',
      benchDoc.replace(
        `(\`test/corpus.json\`, ${exp.corpus.s3} requests).`,
        `(\`test/corpus.json\`, ${bumpInt(exp.corpus.s3)} requests).`,
      ),
    ],
    [
      'corpus table S3 count',
      benchDoc.replace(
        `| \`test/corpus.json\` | ${exp.corpus.s3} |`,
        `| \`test/corpus.json\` | ${bumpInt(exp.corpus.s3)} |`,
      ),
    ],
    [
      'corpus-stream chunks count',
      benchDoc.replace(
        `| \`test/corpus-stream.json\` | ${exp.corpus.chunks} chunk chains, ${exp.corpus.events} event chains |`,
        `| \`test/corpus-stream.json\` | ${bumpInt(exp.corpus.chunks)} chunk chains, ${exp.corpus.events} event chains |`,
      ),
    ],
    [
      'corpus-stream events count',
      benchDoc.replace(
        `| \`test/corpus-stream.json\` | ${exp.corpus.chunks} chunk chains, ${exp.corpus.events} event chains |`,
        `| \`test/corpus-stream.json\` | ${exp.corpus.chunks} chunk chains, ${bumpInt(exp.corpus.events)} event chains |`,
      ),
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
    const exp = loadExpectedFigures(rootDir);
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
      copyFileSync(join(rootDir, 'bench', 'rate.mjs'), join(dir, 'bench', 'rate.mjs'));
      symlinkSync(join(rootDir, 'bench', 'results'), join(dir, 'bench', 'results'));
      symlinkSync(join(rootDir, 'test'), join(dir, 'test'));
      copyFileSync(join(rootDir, 'docs', 'benchmarks.md'), join(dir, 'docs', 'benchmarks.md'));
      writeFileSync(join(dir, 'README.md'), makeStaleReadme(exp));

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
    const exp = loadExpectedFigures(rootDir);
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
      copyFileSync(join(rootDir, 'bench', 'rate.mjs'), join(dir, 'bench', 'rate.mjs'));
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

      writeFileSync(join(dir, 'README.md'), makeStaleReadme(exp));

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
