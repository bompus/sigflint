// Release and doc-drift gate:
// - `node bench/check-benchmarked.mjs --record` stores the package version, the git tree of src/ and the hash of run.json in bench/results/benchmarked.json.
//   It refuses when the run in bench/results/ (run.json, written by measure.mjs) measured another build than the one src/ gives now, or the sizes are of
//   another src/.
// - `node bench/check-benchmarked.mjs --built` checks that dist/ is the build that was measured (the publish workflow, after it builds).
// - `node bench/check-benchmarked.mjs --docs-only` checks that the saved raw results are the ones the run wrote, that the summaries, charts, tables and headline
//   figures in README.md and docs/benchmarks.md follow from them, and that the corpus counts match test/corpus*.json.
// - `node bench/check-benchmarked.mjs` checks the record and does the --docs-only checks (used by `bun run check:benchmarked` and the publish workflow).
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  copyFileSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readSpeedRows, summarizeSpeed } from './analyze.mjs';
import { fmtRate } from './rate.mjs';
import { srcTree } from './src-tree.mjs';

/** @param {string} p */
const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
/** @param {string} p */
const sha256 = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');
/** Runs a script of this repository on the current runtime. @param {string[]} args */
const run = (...args) => execFileSync(process.execPath, args, { stdio: 'pipe' });
/** @param {number} n */
const fmtInt = (n) => Math.round(n).toLocaleString('en-US');
/** @param {string} s */
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const RAW_FILES = ['speed-raw.jsonl', 'memory-raw.jsonl', 'memory-calibration-final.jsonl'];
const BUILDS = ['node.js', 'bun.js'];
/** @type {Record<string, string>} */
const DISPLAY_NAMES = {
  smithy: '@smithy/signature-v4',
  wdl: '@wdl-dev/aws-sigv4',
};
/** @type {Record<string, string>} */
const REQUEST_NAMES = {
  'bench-download': 'the plain GET',
  'bench-part-put': 'the part upload',
  'bench-encode': 'the GET that needs encoding',
  'bench-body-1k': 'the 1 KiB upload',
};
/** @param {string} id */
const displayName = (id) => DISPLAY_NAMES[id] ?? id;

/**
 * The saved results that do not belong together: raw files other than the ones the run wrote, and summaries that do not follow from them.
 * @param {string} rootDir
 * @returns {string[]}
 */
export function checkResults(rootDir) {
  const results = join(rootDir, 'bench', 'results');
  const { raw } = readJson(join(results, 'run.json'));
  const errors = RAW_FILES.filter((file) => sha256(join(results, file)) !== raw[file]).map(
    (file) => `bench/results/${file}: not the file the run in run.json wrote`,
  );
  const speed = JSON.stringify(summarizeSpeed(readSpeedRows(results)), null, 1);
  if (speed !== readFileSync(join(results, 'speed-summary.json'), 'utf8')) {
    errors.push(
      'bench/results/speed-summary.json: does not follow from speed-raw.jsonl; run analyze.mjs',
    );
  }
  const fresh = mkdtempSync(join(tmpdir(), 'sigflint-memory-'));
  try {
    const summary = join(fresh, 'memory-summary.json');
    run(join(rootDir, 'bench', 'analyze-memory.mjs'), join(results, 'memory-raw.jsonl'), summary);
    if (
      readFileSync(summary, 'utf8') !== readFileSync(join(results, 'memory-summary.json'), 'utf8')
    ) {
      errors.push(
        'bench/results/memory-summary.json: does not follow from memory-raw.jsonl; run analyze-memory.mjs',
      );
    }
  } finally {
    rmSync(fresh, { recursive: true });
  }
  return errors;
}

/**
 * The generated files that differ from what make-assets.mjs and make-memory-assets.mjs give for the saved results: every chart, and the marked
 * blocks of docs/benchmarks.md.
 * @param {string} rootDir
 * @returns {string[]}
 */
export function checkGenerated(rootDir) {
  const docs = join(rootDir, 'docs');
  const fresh = mkdtempSync(join(tmpdir(), 'sigflint-docs-'));
  try {
    copyFileSync(join(docs, 'benchmarks.md'), join(fresh, 'benchmarks.md'));
    run(join(rootDir, 'bench', 'make-assets.mjs'), fresh);
    run(
      join(rootDir, 'bench', 'make-memory-assets.mjs'),
      join(rootDir, 'bench', 'results', 'memory-summary.json'),
      fresh,
      join(fresh, 'benchmarks.md'),
    );
    return readdirSync(fresh)
      .filter((f) => readFileSync(join(fresh, f), 'utf8') !== readFileSync(join(docs, f), 'utf8'))
      .map(
        (f) =>
          `docs/${f}: differs from its generator; run make-assets.mjs and make-memory-assets.mjs`,
      );
  } finally {
    rmSync(fresh, { recursive: true });
  }
}

/**
 * Derive the expected headline figures from bench/results/*.json and test/corpus*.json.
 * @param {string} rootDir
 */
export function loadExpectedFigures(rootDir) {
  const resultsDir = join(rootDir, 'bench', 'results');
  const speed = readJson(join(resultsDir, 'speed-summary.json'));
  const memory = readJson(join(resultsDir, 'memory-summary.json'));
  const sizes = readJson(join(resultsDir, 'sizes.json'));
  const tiers = readJson(join(resultsDir, 'tiers.json'));

  const speedKeys = Object.keys(speed.cells);
  const nodeDownloadKey = speedKeys.find(
    (k) => k.startsWith('node ') && k.endsWith('|bench-download'),
  );
  const bunDownloadKey = speedKeys.find(
    (k) => k.startsWith('bun ') && k.endsWith('|bench-download'),
  );
  if (!nodeDownloadKey || !bunDownloadKey) {
    throw new Error('bench/results/speed-summary.json is missing node or bun bench-download cells');
  }
  const nodeRuntime = /** @type {string} */ (nodeDownloadKey.split('|')[0]);
  const bunRuntime = /** @type {string} */ (bunDownloadKey.split('|')[0]);
  const nodeVer = nodeRuntime.replace(/^node /, '');
  const bunVer = bunRuntime.replace(/^bun /, '');

  const memNodeVer = String(memory.runtimes?.node ?? '');
  const memBunVer = String(memory.runtimes?.bun ?? '');
  if (!memNodeVer || !memBunVer) {
    throw new Error('bench/results/memory-summary.json is missing runtimes.node or runtimes.bun');
  }

  /** @param {string} rt @param {string} wl @param {string} arm */
  const speedNs = (rt, wl, arm) => {
    const entry = speed.cells[`${rt}|${wl}`]?.arms?.[arm];
    if (!entry || typeof entry.medianNs !== 'number') {
      throw new Error(`Missing speed medianNs for ${rt}|${wl}|${arm}`);
    }
    return entry.medianNs;
  };

  const nodeGet = speedNs(nodeRuntime, 'bench-download', 'sigflint-A');
  const nodeDownloadArms = Object.entries(speed.cells[nodeDownloadKey].arms).filter(
    ([id, a]) => !id.startsWith('sigflint') && a.status === 'ok' && typeof a.medianNs === 'number',
  );
  nodeDownloadArms.sort((a, b) => a[1].medianNs - b[1].medianNs);
  const nextFastest = nodeDownloadArms[0];
  if (!nextFastest) {
    throw new Error(
      'bench/results/speed-summary.json has no comparable library on node bench-download',
    );
  }
  const nextFastestLib = displayName(nextFastest[0]);
  const nextFastestNs = nextFastest[1].medianNs;
  const nextRatio = nextFastest[1].times;
  if (!nextFastest[1].clear) {
    throw new Error(
      `${nextFastestLib} and Sigflint show no clear difference on the plain GET on Node: rewrite the README's headline and its check`,
    );
  }

  const s3Workloads = ['bench-download', 'bench-part-put', 'bench-encode', 'bench-body-1k'];
  const nodeS3Ns = s3Workloads.map((w) => speedNs(nodeRuntime, w, 'sigflint-A'));
  const bunS3Ns = s3Workloads.map((w) => speedNs(bunRuntime, w, 'sigflint-A'));

  const moreWorkloads = ['any-post-json', 'any-token', 'any-query', 'presign-any', 'presign-s3'];
  const nodeMoreNs = moreWorkloads.map((w) => speedNs(nodeRuntime, w, 'sigflint-A'));
  const bunMoreNs = moreWorkloads.map((w) => speedNs(bunRuntime, w, 'sigflint-A'));

  const nodeSingleRegion = [...nodeS3Ns, ...nodeMoreNs];
  const bunSingleRegion = [...bunS3Ns, ...bunMoreNs];
  const v4aAll = [nodeRuntime, bunRuntime].flatMap((rt) =>
    ['sigv4a-header', 'sigv4a-presign'].map((w) => speedNs(rt, w, 'sigflint-A')),
  );

  // how many times as long each library takes as Sigflint: the closest one on the plain GET, and all the rest
  const compared = Object.entries(speed.cells).flatMap(([key, c]) =>
    Object.entries(c.arms).flatMap(([id, a]) =>
      !id.startsWith('sigflint') && typeof a.times === 'number'
        ? [{ key, id, times: a.times, clear: a.clear }]
        : [],
    ),
  );
  const closestAll = compared.filter((m) => m.id === nextFastest[0]);
  // the range holds only clear differences; the text names the requests without one
  const closest = closestAll.filter((m) => m.clear).map((m) => m.times);
  const level = closestAll
    .filter((m) => !m.clear)
    .map(({ key }) => {
      const [rt, wl] = /** @type {[string, string]} */ (key.split('|'));
      return `${REQUEST_NAMES[wl] ?? wl} on ${rt.startsWith('node') ? 'Node' : 'Bun'}`;
    });
  const others = compared.filter((m) => m.id !== nextFastest[0]).map((m) => m.times);
  /** How many times as long a plain GET takes when no other request shares its second. @param {string} rt */
  const apart = (rt) => speed.cells[`${rt}|bench-download`].arms['sigflint-apart'].times.toFixed(1);

  /** @param {string} metric @param {'node' | 'bun'} rt @param {string} wl @param {string} [arm] */
  const memMedian = (metric, rt, wl, arm = 'sigflint-A') => {
    const cell = memory.cells.find(
      (/** @type {{ metric: string, runtime: string, workload: string }} */ c) =>
        c.metric === metric && c.runtime === rt && c.workload === wl,
    );
    const med = cell?.arms?.[arm]?.median;
    if (typeof med !== 'number') {
      throw new Error(`Missing memory-summary median for ${metric}|${rt}|${wl}|${arm}`);
    }
    return med;
  };
  /** CPU milliseconds for 10,000 plain GETs. @param {'node' | 'bun'} rt @param {string} arm */
  const cpuMs = (rt, arm) => (memMedian('cpuUs', rt, 'bench-download', arm) * 10).toFixed(0);
  /** How many comparisons with the other libraries show no clear change. @param {string} metric */
  const unsettled = (metric) => {
    const verdicts = memory.cells
      .filter((/** @type {{ metric: string }} */ c) => c.metric === metric)
      .flatMap((/** @type {{ arms: Record<string, { verdict: string }> }} */ c) =>
        Object.entries(c.arms)
          .filter(([arm]) => !arm.startsWith('sigflint'))
          .map(([, v]) => v.verdict),
      );
    const open = verdicts.filter((/** @type {string} */ v) => v === 'no clear change').length;
    return `${open} of ${verdicts.length}`;
  };

  const corpusS3 = readJson(join(rootDir, 'test', 'corpus.json')).length;
  const corpusGeneral = readJson(join(rootDir, 'test', 'corpus-general.json')).length;
  const corpusPresign = readJson(join(rootDir, 'test', 'corpus-presign.json')).length;
  const corpusV4a = readJson(join(rootDir, 'test', 'corpus-v4a.json')).length;
  const corpusStream = readJson(join(rootDir, 'test', 'corpus-stream.json'));
  const corpusChunks = corpusStream.chunks.length;
  const corpusEvents = corpusStream.events.length;

  return {
    nodeVer,
    bunVer,
    memNodeVer,
    memBunVer,
    nodeGetRate: fmtRate(nodeGet),
    nodeGetAbout: fmtRate(nodeGet, 2),
    nextFastestLib,
    nextFastestRate: fmtRate(nextFastestNs),
    nextRatio: nextRatio.toFixed(2),
    parsedRate: fmtRate(speedNs(nodeRuntime, 'bench-download', 'sigflint-parsed')),
    nodeRangeLo: fmtRate(Math.max(...nodeSingleRegion), 2),
    nodeRangeHi: fmtRate(Math.min(...nodeSingleRegion), 2),
    bunRangeLo: fmtRate(Math.max(...bunSingleRegion), 2),
    bunRangeHi: fmtRate(Math.min(...bunSingleRegion), 2),
    v4aLo: fmtRate(Math.max(...v4aAll), 2),
    v4aHi: fmtRate(Math.min(...v4aAll), 2),
    closestLo: Math.min(...closest).toFixed(2),
    closestHi: Math.max(...closest).toFixed(2),
    closestLevel: level.length ? ` (no clear difference on ${level.join(' or ')})` : '',
    apart: `${apart(nodeRuntime)} times as long on Node and ${apart(bunRuntime)} times on Bun`,
    // rounded down: the text says "at least"
    othersLo: (Math.floor(Math.min(...others) * 10) / 10).toFixed(1),
    mem: {
      node: { firstMs: memMedian('firstMs', 'node', '-').toFixed(2) },
      bun: { firstMs: memMedian('firstMs', 'bun', '-').toFixed(2) },
      unsettled: `${unsettled('retained')} retained-heap comparisons, ${unsettled('maxRss')} peak-RSS comparisons and ${unsettled('firstMs')} import-plus-first-signature comparisons are not settled.`,
      cpu: `10,000 calls of \`aws4\` use ${cpuMs('node', 'aws4')} ms of CPU on Node and ${cpuMs('bun', 'aws4')} ms on Bun, those of \`lean-s3\` ${cpuMs('node', 'lean-s3')} and ${cpuMs('bun', 'lean-s3')} ms, those of \`fast-s3\` ${cpuMs('node', 'fast-s3')} and ${cpuMs('bun', 'fast-s3')} ms, and those of Sigflint ${cpuMs('node', 'sigflint-A')} and ${cpuMs('bun', 'sigflint-A')} ms.`,
    },
    size: {
      minifiedKb: (sizes['sigflint-node'].minifiedBytes / 1000).toFixed(1),
      gzipKb: (sizes['sigflint-node'].gzipBytes / 1000).toFixed(1),
    },
    tiers: {
      node: [
        ['`getAuthHeaders`', tiers.node.headers],
        ['`getAuthHeaders`, `presign`', tiers.node['headers + presign']],
        ['`getAuthHeadersV4a`', tiers.node['SigV4a headers']],
        ['`presignV4a`', tiers.node['SigV4a presign']],
        ['`chunkSigner`', tiers.node['chunked uploads']],
        ['`eventSigner`', tiers.node['event streams']],
        ['all six', tiers.node.everything],
      ],
      bunHeaders: tiers.bun.headers,
      webHeaders: tiers.web.headers,
    },
    corpus: {
      s3: fmtInt(corpusS3),
      general: fmtInt(corpusGeneral),
      presign: fmtInt(corpusPresign),
      botocoreTotal: fmtInt(corpusS3 + corpusGeneral + corpusPresign),
      v4a: fmtInt(corpusV4a),
      chunks: fmtInt(corpusChunks),
      events: fmtInt(corpusEvents),
    },
  };
}

/**
 * Verify headline benchmark figures in README.md and docs/benchmarks.md against bench/results/*.json.
 * Returns an array of mismatch strings (empty when everything matches).
 * @param {{ rootDir: string, readmeText?: string, benchmarksDocText?: string }} opts
 * @returns {string[]}
 */
export function checkDocNumbers({ rootDir, readmeText, benchmarksDocText }) {
  const exp = loadExpectedFigures(rootDir);
  const readme = readmeText ?? readFileSync(join(rootDir, 'README.md'), 'utf8');
  const benchDoc =
    benchmarksDocText ?? readFileSync(join(rootDir, 'docs', 'benchmarks.md'), 'utf8');
  /** @type {string[]} */
  const errors = [];

  if (exp.memNodeVer !== exp.nodeVer || exp.memBunVer !== exp.bunVer) {
    errors.push(
      `bench/results runtime mismatch: speed-summary.json has Node ${exp.nodeVer} / Bun ${exp.bunVer}, memory-summary.json has Node ${exp.memNodeVer} / Bun ${exp.memBunVer}`,
    );
  }

  /**
   * Match an exact phrase while preventing partial numeric/version tokens at either edge.
   * @param {string} label
   * @param {string} haystack
   * @param {string} needle
   */
  const expectExact = (label, haystack, needle) => {
    const prefix = /^\d/.test(needle) ? '(?<![\\d.])' : '';
    const suffix = /\d$/.test(needle) ? '(?![\\d.])' : '';
    const re = new RegExp(`${prefix}${escapeRe(needle)}${suffix}`);
    if (!re.test(haystack)) {
      errors.push(`${label}: expected ${JSON.stringify(needle)}`);
    }
  };

  /**
   * @param {string} label
   * @param {string} haystack
   * @param {RegExp} pattern
   * @param {string} description
   */
  const expectPattern = (label, haystack, pattern, description) => {
    if (!pattern.test(haystack)) {
      errors.push(`${label}: expected ${description}`);
    }
  };

  // --- README.md headline claims ---
  expectExact(
    'README.md lead S3 GET headline',
    readme,
    `Signs about ${exp.nodeGetAbout} S3 GET requests per second on Node, one at a time, ${exp.nextRatio} times as fast as the next fastest library (\`${exp.nextFastestLib}\`), with the same signatures as botocore on ${exp.corpus.botocoreTotal} test requests.`,
  );
  expectExact(
    'README.md correctness counts',
    readme,
    `all ${exp.corpus.s3} S3 requests in its test corpus, and for ${exp.corpus.general} requests to other services and ${exp.corpus.presign} presigned URLs.`,
  );
  expectExact(
    'README.md speed range',
    readme,
    `**Fast.** About ${exp.nodeRangeLo} to ${exp.nodeRangeHi} single-region header or presigned-URL signatures per second on Node and ${exp.bunRangeLo} to ${exp.bunRangeHi} on Bun, one at a time (multi-region SigV4a: about ${exp.v4aLo} to ${exp.v4aHi}),`,
  );
  expectExact(
    'README.md speed multiplier and runtime versions',
    readme,
    `Sigflint is ${exp.closestLo} to ${exp.closestHi} times as fast as \`${exp.nextFastestLib}\`, the closest library${exp.closestLevel}, and at least ${exp.othersLo} times as fast as the others, on the requests they sign correctly on Node and Bun. Measured on Node ${exp.nodeVer} and Bun ${exp.bunVer} (`,
  );
  expectExact(
    'README.md bundle size',
    readme,
    `Signing headers is ${exp.size.minifiedKb} kB minified, ${exp.size.gzipKb} kB gzipped;`,
  );
  expectExact(
    'README.md speed chart caption',
    readme,
    `On Node ${exp.nodeVer}, Sigflint signs ${exp.nodeGetRate} plain S3 GETs per second and \`${exp.nextFastestLib}\`, the fastest of the other libraries, ${exp.nextFastestRate}.`,
  );
  expectExact(
    'README.md request alone in its second',
    readme,
    `a request alone in its second takes about [${exp.apart}](docs/benchmarks.md#methodology-and-limits).`,
  );

  // --- docs/benchmarks.md headline tables and prose ---
  expectPattern(
    'docs/benchmarks.md intro runtime versions',
    benchDoc,
    new RegExp(
      `Speed, memory and import were measured again on \\d{4}-\\d{2}-\\d{2} on Node\\.js ${escapeRe(exp.nodeVer)} and Bun ${escapeRe(exp.bunVer)},`,
    ),
    `"Speed, memory and import were measured again on YYYY-MM-DD on Node.js ${exp.nodeVer} and Bun ${exp.bunVer},"`,
  );
  expectExact(
    'docs/benchmarks.md methodology current runtime versions',
    benchDoc,
    `All current speed, memory and import measurements use Node ${exp.nodeVer} and Bun ${exp.bunVer},`,
  );
  expectExact(
    'docs/benchmarks.md request alone in its second',
    benchDoc,
    `A plain GET signed alone in its second takes about ${exp.apart} as one that shares it with many others.`,
  );
  expectExact(
    'docs/benchmarks.md correctness prose S3 corpus count',
    benchDoc,
    `(\`test/corpus.json\`, ${exp.corpus.s3} requests).`,
  );

  expectExact(
    'docs/benchmarks.md other-services Node heading',
    benchDoc,
    `**Node ${exp.nodeVer}**, signatures per second, one at a time`,
  );
  expectExact(
    'docs/benchmarks.md other-services Bun heading',
    benchDoc,
    `**Bun ${exp.bunVer}**, signatures per second, one at a time`,
  );

  expectExact(
    'docs/benchmarks.md memory import prose',
    benchDoc,
    `Import plus the first signature takes a median ${exp.mem.node.firstMs} ms on Node and ${exp.mem.bun.firstMs} ms on Bun,`,
  );
  expectExact('docs/benchmarks.md unsettled memory comparisons', benchDoc, exp.mem.unsettled);
  expectExact('docs/benchmarks.md CPU time', benchDoc, exp.mem.cpu);

  for (const [
    label,
    tier,
  ] of /** @type {[string, { minifiedBytes: number, gzipBytes: number }][]} */ (exp.tiers.node)) {
    expectExact(
      `docs/benchmarks.md size tiers ${label}`,
      benchDoc,
      `| ${label} | ${fmtInt(tier.minifiedBytes)} | ${fmtInt(tier.gzipBytes)} |`,
    );
  }
  expectExact(
    'docs/benchmarks.md Bun/web entry sizes',
    benchDoc,
    `The Bun and web entries are ${fmtInt(exp.tiers.bunHeaders.minifiedBytes)} / ${fmtInt(exp.tiers.bunHeaders.gzipBytes)} and ${fmtInt(exp.tiers.webHeaders.minifiedBytes)} / ${fmtInt(exp.tiers.webHeaders.gzipBytes)} bytes for \`getAuthHeaders\``,
  );

  expectExact(
    'docs/benchmarks.md corpus.json count',
    benchDoc,
    `| \`test/corpus.json\` | ${exp.corpus.s3} |`,
  );
  expectExact(
    'docs/benchmarks.md corpus-general.json count',
    benchDoc,
    `| \`test/corpus-general.json\` | ${exp.corpus.general} |`,
  );
  expectExact(
    'docs/benchmarks.md corpus-presign.json count',
    benchDoc,
    `| \`test/corpus-presign.json\` | ${exp.corpus.presign} |`,
  );
  expectExact(
    'docs/benchmarks.md corpus-v4a.json count',
    benchDoc,
    `| \`test/corpus-v4a.json\` | ${exp.corpus.v4a} |`,
  );
  expectExact(
    'docs/benchmarks.md corpus-stream.json counts',
    benchDoc,
    `| \`test/corpus-stream.json\` | ${exp.corpus.chunks} chunk chains, ${exp.corpus.events} event chains |`,
  );

  return errors;
}

/**
 * What bench/results/benchmarked.json has to hold for this checkout. It throws when src/ has uncommitted changes, or when the sizes are of another src/.
 * @param {string} rootDir
 */
function currentRecord(rootDir) {
  const results = join(rootDir, 'bench', 'results');
  const tree = srcTree(rootDir);
  for (const [file, script] of [
    ['sizes.json', 'sizes.mjs'],
    ['tiers.json', 'tiers.mjs'],
  ]) {
    const measured = readJson(join(results, /** @type {string} */ (file))).srcTree;
    if (measured !== tree) {
      throw new Error(
        `bench/results/${file} is of src tree ${measured}, this is ${tree}: run bench/${script}`,
      );
    }
  }
  return {
    version: readJson(join(rootDir, 'package.json')).version,
    srcTree: tree,
    run: sha256(join(results, 'run.json')),
  };
}

/**
 * Check bench/results/benchmarked.json against package.json, src/, the sizes and run.json. It throws on a mismatch.
 * @param {string} rootDir
 */
function checkRecordedBenchmarks(rootDir) {
  const current = currentRecord(rootDir);
  const recorded = readJson(join(rootDir, 'bench', 'results', 'benchmarked.json'));
  for (const [key, value] of Object.entries(current)) {
    if (recorded[key] !== value) {
      throw new Error(
        `the benchmarks were last recorded for ${key} ${recorded[key]}; this is ${value}. Re-run them, then --record`,
      );
    }
  }
  return `benchmarks recorded for version ${recorded.version} (${recorded.date})`;
}

/**
 * Check that dist/ is the build that the run in bench/results/ measured. It throws when it is not.
 * @param {string} rootDir
 */
function checkBuilt(rootDir) {
  const { measured } = readJson(join(rootDir, 'bench', 'results', 'run.json'));
  for (const name of BUILDS) {
    if (sha256(join(rootDir, 'dist', name)) !== measured[name]) {
      throw new Error(
        `the run in bench/results/ measured another ${name} than the one in dist/: measure again (bench/README.md), then record`,
      );
    }
  }
}

function main() {
  const rootDir = fileURLToPath(new URL('..', import.meta.url));
  const [mode, ...rest] = process.argv.slice(2);
  if ((mode && !['--record', '--docs-only', '--built'].includes(mode)) || rest.length) {
    throw new Error(
      `unknown argument: ${rest[0] ?? mode}. Usage: node bench/check-benchmarked.mjs [--record | --docs-only | --built]`,
    );
  }
  if (mode === '--record') {
    const record = { ...currentRecord(rootDir), date: new Date().toISOString().slice(0, 10) };
    execFileSync('bun', ['run', 'build'], { cwd: rootDir, stdio: 'pipe' });
    checkBuilt(rootDir);
    writeFileSync(
      join(rootDir, 'bench', 'results', 'benchmarked.json'),
      `${JSON.stringify(record, null, 2)}\n`,
    );
    console.log(`recorded version ${record.version}, src tree ${record.srcTree}`);
    return;
  }
  if (mode === '--built') {
    checkBuilt(rootDir);
    console.log('dist/ is the measured build');
    return;
  }
  if (!mode) {
    console.log(checkRecordedBenchmarks(rootDir));
  }
  const errors = [
    ...checkResults(rootDir),
    ...checkDocNumbers({ rootDir }),
    ...checkGenerated(rootDir),
  ];
  if (errors.length > 0) {
    throw new Error(
      `the published figures and bench/results/ do not match:\n  - ${errors.join('\n  - ')}`,
    );
  }
  console.log('README.md and docs/benchmarks.md headline figures match bench/results/');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (e) {
    console.error(e instanceof Error ? e.message : e);
    process.exit(1);
  }
}
