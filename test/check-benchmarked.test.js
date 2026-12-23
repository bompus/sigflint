import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  checkDocNumbers,
  checkGenerated,
  checkResults,
  loadExpectedFigures,
} from '../bench/check-benchmarked.mjs';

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
/** A copy of the files the check reads, without the retained raw runs. */
function checkout() {
  const dir = mkdtempSync(join(tmpdir(), 'sigflint-docs-check-'));
  for (const part of ['README.md', 'package.json', 'docs', 'src', 'test', 'bench']) {
    cpSync(join(rootDir, part), join(dir, part), {
      recursive: true,
      filter: (from) => !/node_modules|bench.results.[^/\\]+[/\\]|bench.compat|-out$/.test(from),
    });
  }
  return dir;
}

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
      'closest library, lowest ratio',
      readme.replace(
        `${exp.closestLo} to ${exp.closestHi} times as fast`,
        `1.00 to ${exp.closestHi} times as fast`,
      ),
    ],
    ['request alone in its second', readme.replace(exp.apart, `1${exp.apart}`)],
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
      'other-services Node heading',
      benchDoc.replace(
        `**Node ${exp.nodeVer}**, signatures per second, one at a time`,
        `**Node ${bumpVersion(exp.nodeVer)}**, signatures per second, one at a time`,
      ),
    ],
    [
      'other-services Bun heading',
      benchDoc.replace(
        `**Bun ${exp.bunVer}**, signatures per second, one at a time`,
        `**Bun ${bumpVersion(exp.bunVer)}**, signatures per second, one at a time`,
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
      'unsettled memory comparisons',
      benchDoc.replace(exp.mem.unsettled, exp.mem.unsettled.replace(/\d+/, bumpInt)),
    ],
    ['CPU time', benchDoc.replace(exp.mem.cpu, exp.mem.cpu.replace(/\d+(?= ms)/, bumpInt))],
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
  ];
  for (const [label, mutated] of mutations) {
    assert.notEqual(mutated, benchDoc, `mutation "${label}" did not change docs/benchmarks.md`);
    const errors = checkDocNumbers({ rootDir, benchmarksDocText: mutated });
    assert.ok(errors.length > 0, `expected "${label}" mutation to fail`);
  }
});

test('an edited chart or generated table fails the drift check', { skip: skipCli }, () => {
  const dir = checkout();
  try {
    assert.deepEqual(checkGenerated(dir), []);
    for (const [file, from, to] of /** @type {[string, string, string][]} */ ([
      ['speed-dark.svg', 'fast-s3', 'fast-s4'],
      ['benchmarks.md', '| fast-s3 | ', '| fast-s3 | 1'],
    ])) {
      const path = join(dir, 'docs', file);
      const text = readFileSync(path, 'utf8');
      writeFileSync(path, text.replace(from, to));
      assert.match(checkGenerated(dir).join(), new RegExp(`^docs/${file}: differs`));
      writeFileSync(path, text);
    }
  } finally {
    rmSync(dir, { recursive: true });
  }
});

test('results that do not belong together fail the drift check', { skip: skipCli }, () => {
  const dir = checkout();
  try {
    assert.deepEqual(checkResults(dir), []);
    for (const [file, from, to, message] of /** @type {[string, RegExp, string, RegExp][]} */ ([
      ['speed-raw.jsonl', /"nsPerOp":\d/, '"nsPerOp":9', /speed-raw\.jsonl: not the file/],
      ['run.json', /"memory-raw/, '"other', /memory-raw\.jsonl: not the file/],
      ['speed-summary.json', /"medianNs": \d/, '"medianNs": 9', /speed-summary\.json: does not/],
      ['memory-summary.json', /"median": \d/, '"median": 9', /memory-summary\.json: does not/],
    ])) {
      const path = join(dir, 'bench', 'results', file);
      const text = readFileSync(path, 'utf8');
      writeFileSync(path, text.replace(from, to));
      assert.match(checkResults(dir).join('\n'), message);
      writeFileSync(path, text);
    }
  } finally {
    rmSync(dir, { recursive: true });
  }
});

test(
  'the CLI records only the measured code, passes on a recorded checkout and exits 1 on a stale README',
  { skip: skipCli },
  () => {
    const dir = checkout();
    /** @param {...string} args */
    const cli = (...args) =>
      execFileSync(process.execPath, [join(dir, 'bench', 'check-benchmarked.mjs'), ...args], {
        encoding: 'utf8',
        stdio: 'pipe',
      });
    try {
      execFileSync('git', ['init', '-q'], { cwd: dir });
      execFileSync('git', ['add', 'src'], { cwd: dir });
      execFileSync(
        'git',
        ['-c', 'user.name=test', '-c', 'user.email=test@example.com', 'commit', '-q', '-m', 'init'],
        { cwd: dir },
      );
      execFileSync('bun', ['run', 'build'], { cwd: dir, stdio: 'pipe' });
      const runPath = join(dir, 'bench', 'results', 'run.json');
      const run = JSON.parse(readFileSync(runPath, 'utf8'));
      const { measured } = run;
      for (const name of Object.keys(measured)) {
        const built = readFileSync(join(dir, 'dist', name));
        measured[name] = createHash('sha256').update(built).digest('hex');
      }
      writeFileSync(runPath, JSON.stringify(run));
      const srcTree = execFileSync('git', ['rev-parse', 'HEAD:src'], {
        cwd: dir,
        encoding: 'utf8',
      });
      for (const file of ['sizes.json', 'tiers.json']) {
        const path = join(dir, 'bench', 'results', file);
        const sizes = JSON.parse(readFileSync(path, 'utf8'));
        writeFileSync(path, JSON.stringify({ ...sizes, srcTree: '0' }));
        assert.throws(() => cli('--record'), new RegExp(`${file} is of src tree 0`));
        writeFileSync(path, JSON.stringify({ ...sizes, srcTree: srcTree.trim() }));
      }
      const source = join(dir, 'src', 'base.js');
      const text = readFileSync(source, 'utf8');
      writeFileSync(source, `${text}\nexport const extra = 1;\n`);
      assert.throws(() => cli('--record'), /src\/ has uncommitted changes/);
      writeFileSync(source, text);
      writeFileSync(runPath, JSON.stringify({ ...run, measured: { ...measured, 'bun.js': '0' } }));
      assert.throws(() => cli('--record'), /measured another bun\.js/);
      writeFileSync(runPath, JSON.stringify(run));
      cli('--record');
      assert.match(cli(), /benchmarks recorded for version .*\n.*headline figures match/);
      assert.match(cli('--built'), /dist\/ is the measured build/);
      writeFileSync(source, `${text}\n`);
      assert.throws(() => cli(), /src\/ has uncommitted changes/);
      writeFileSync(source, text);
      writeFileSync(runPath, JSON.stringify({ ...run, date: '2000-01-01' }));
      assert.throws(() => cli(), /last recorded for run /);
      writeFileSync(runPath, JSON.stringify(run));
      writeFileSync(join(dir, 'dist', 'bun.js'), '');
      assert.throws(() => cli('--built'), /measured another bun\.js/);
      writeFileSync(join(dir, 'README.md'), makeStaleReadme(loadExpectedFigures(rootDir)));
      for (const args of [[], ['--docs-only']]) {
        assert.throws(() => cli(...args), /README\.md lead S3 GET headline/);
      }
      assert.throws(() => cli('--unknown'), /unknown argument: --unknown/);
    } finally {
      rmSync(dir, { recursive: true });
    }
  },
);
