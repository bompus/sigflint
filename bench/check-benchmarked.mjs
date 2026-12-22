// Release and doc-drift gate:
// - `node bench/check-benchmarked.mjs --record` stores the package version and git tree of src/ in bench/results/benchmarked.json.
// - `node bench/check-benchmarked.mjs --docs-only` checks that headline benchmark figures in README.md and docs/benchmarks.md match bench/results/*.json and test/corpus*.json.
// - `node bench/check-benchmarked.mjs` runs both checks (used by `bun run check:benchmarked` and the publish workflow).
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fmtRate } from './rate.mjs';

/** @param {string} p */
const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
/** @param {number} n */
const fmtInt = (n) => Math.round(n).toLocaleString('en-US');
/** @param {number} v */
const fmtBytes = (v) =>
  v >= 1048576
    ? `${(v / 1048576).toFixed(1)} MiB`
    : v >= 1024
      ? `${(v / 1024).toFixed(1)} KiB`
      : `${Math.round(v)} B`;
/** @param {number} v */
const fmtMs = (v) => `${v >= 100 ? v.toFixed(0) : v.toFixed(1)} ms`;
/** @param {string} s */
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** @type {Record<string, string>} */
const DISPLAY_NAMES = {
  smithy: '@smithy/signature-v4',
  wdl: '@wdl-dev/aws-sigv4',
};
/** @param {string} id */
const displayName = (id) => DISPLAY_NAMES[id] ?? id;

/**
 * Extract a marked `<!-- BEGIN key --> ... <!-- END key -->` block from markdown.
 * @param {string} text
 * @param {string} key
 */
function extractBlock(text, key) {
  const m = text.match(
    new RegExp(`<!-- BEGIN ${escapeRe(key)} -->([\\s\\S]*?)<!-- END ${escapeRe(key)} -->`),
  );
  return m?.[1] ?? null;
}

/**
 * Derive the expected headline figures from bench/results/*.json and test/corpus*.json.
 * @param {string} rootDir
 */
export function loadExpectedFigures(rootDir) {
  const resultsDir = join(rootDir, 'bench', 'results');
  const speed = readJson(join(resultsDir, 'speed-summary.json'));
  const more = readJson(join(resultsDir, 'speed-more-summary.json'));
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

  const moreNodeVer = String(more.versions?.node ?? '').replace(/^node /, '');
  const moreBunVer = String(more.versions?.bun ?? '').replace(/^bun /, '');
  if (!moreNodeVer || !moreBunVer) {
    throw new Error(
      'bench/results/speed-more-summary.json is missing versions.node or versions.bun',
    );
  }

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
  const nextRatio = nextFastestNs / nodeGet;

  const bunDownloadArms = Object.entries(speed.cells[bunDownloadKey].arms).filter(
    ([id, a]) => !id.startsWith('sigflint') && a.status === 'ok' && typeof a.medianNs === 'number',
  );
  bunDownloadArms.sort((a, b) => a[1].medianNs - b[1].medianNs);
  const bunNextFastest = bunDownloadArms[0];
  if (!bunNextFastest) {
    throw new Error(
      'bench/results/speed-summary.json has no comparable library on bun bench-download',
    );
  }
  const nodeDownloadCompetitors = nodeDownloadArms.map(([id, a]) => [
    displayName(id),
    fmtRate(a.medianNs),
  ]);
  const bunDownloadCompetitors = bunDownloadArms.map(([id, a]) => [
    displayName(id),
    fmtRate(a.medianNs),
  ]);

  const s3Workloads = ['bench-download', 'bench-part-put', 'bench-encode', 'bench-body-1k'];
  const nodeS3Ns = s3Workloads.map((w) => speedNs(nodeRuntime, w, 'sigflint-A'));
  const bunS3Ns = s3Workloads.map((w) => speedNs(bunRuntime, w, 'sigflint-A'));

  const moreWorkloads = ['any-post-json', 'any-token', 'any-query', 'presign-any', 'presign-s3'];
  /** @param {'node' | 'bun'} rt @param {string} wl */
  const moreSigflintNs = (rt, wl) => {
    const row = more.more.find(
      (/** @type {{ runtime: string, workload: string }} */ r) =>
        r.runtime === rt && r.workload === wl,
    );
    if (!row || typeof row.sigflintNs !== 'number') {
      throw new Error(`Missing speed-more-summary row for ${rt}|${wl}`);
    }
    return row.sigflintNs;
  };
  const nodeMoreNs = moreWorkloads.map((w) => moreSigflintNs('node', w));
  const bunMoreNs = moreWorkloads.map((w) => moreSigflintNs('bun', w));

  const nodeSingleRegion = [...nodeS3Ns, ...nodeMoreNs];
  const bunSingleRegion = [...bunS3Ns, ...bunMoreNs];
  const v4aHeaderNode = more.alone['sigv4a-header'].nodeNs;
  const v4aHeaderBun = more.alone['sigv4a-header'].bunNs;
  const v4aPresignNode = more.alone['sigv4a-presign'].nodeNs;
  const v4aPresignBun = more.alone['sigv4a-presign'].bunNs;
  const v4aAll = [v4aHeaderNode, v4aHeaderBun, v4aPresignNode, v4aPresignBun];

  /** @type {{ id: string, times: number }[]} */
  const multipliers = [];
  for (const c of Object.values(speed.cells)) {
    const base = c.arms['sigflint-A']?.medianNs;
    if (typeof base !== 'number') {
      continue;
    }
    for (const [id, a] of Object.entries(c.arms)) {
      if (!id.startsWith('sigflint') && a.status === 'ok' && typeof a.medianNs === 'number') {
        multipliers.push({ id, times: a.medianNs / base });
      }
    }
  }
  for (const row of more.more) {
    for (const [id, v] of Object.entries(row.libraries)) {
      if (v && typeof v === 'object' && typeof v.times === 'number') {
        multipliers.push({ id, times: v.times });
      }
    }
  }

  // the library closest to Sigflint on the plain GET, and all the rest
  const closest = multipliers.filter((m) => m.id === nextFastest[0]).map((m) => m.times);
  const others = multipliers.filter((m) => m.id !== nextFastest[0]).map((m) => m.times);

  /** @param {string} metric @param {'node' | 'bun'} rt @param {string} wl */
  const memMedian = (metric, rt, wl) => {
    const cell = memory.cells.find(
      (/** @type {{ metric: string, runtime: string, workload: string }} */ c) =>
        c.metric === metric && c.runtime === rt && c.workload === wl,
    );
    const med = cell?.arms?.['sigflint-A']?.median;
    if (typeof med !== 'number') {
      throw new Error(`Missing memory-summary median for ${metric}|${rt}|${wl}`);
    }
    return med;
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
    moreNodeVer,
    moreBunVer,
    memNodeVer,
    memBunVer,
    nodeGetRate: fmtRate(nodeGet),
    nodeGetAbout: fmtRate(nodeGet, 2),
    nextFastestLib,
    nextFastestRate: fmtRate(nextFastestNs),
    nextRatio: nextRatio.toFixed(1),
    nodeDownloadCompetitors,
    bunDownloadCompetitors,
    nodeRangeLo: fmtRate(Math.max(...nodeSingleRegion), 2),
    nodeRangeHi: fmtRate(Math.min(...nodeSingleRegion), 2),
    bunRangeLo: fmtRate(Math.max(...bunSingleRegion), 2),
    bunRangeHi: fmtRate(Math.min(...bunSingleRegion), 2),
    v4aLo: fmtRate(Math.max(...v4aAll), 2),
    v4aHi: fmtRate(Math.min(...v4aAll), 2),
    v4aHeaderNode: fmtRate(v4aHeaderNode),
    v4aHeaderBun: fmtRate(v4aHeaderBun),
    v4aPresignNode: fmtRate(v4aPresignNode),
    v4aPresignBun: fmtRate(v4aPresignBun),
    closestLo: Math.min(...closest).toFixed(1),
    closestHi: Math.max(...closest).toFixed(1),
    // rounded down: the text says "at least"
    othersLo: (Math.floor(Math.min(...others) * 10) / 10).toFixed(1),
    nodeS3: nodeS3Ns.map((v) => fmtRate(v)),
    bunS3: bunS3Ns.map((v) => fmtRate(v)),
    nodeMore: nodeMoreNs.map((v) => fmtRate(v)),
    bunMore: bunMoreNs.map((v) => fmtRate(v)),
    mem: {
      node: {
        alloc: fmtBytes(memMedian('allocBytes', 'node', 'bench-download')),
        gcCount: String(Math.round(memMedian('gcCount', 'node', 'bench-download'))),
        gcMs: fmtMs(memMedian('gcMs', 'node', 'bench-download')),
        maxRss: fmtBytes(memMedian('maxRss', 'node', '-')),
        firstMs: memMedian('firstMs', 'node', '-').toFixed(2),
      },
      bun: {
        alloc: fmtBytes(memMedian('allocBytes', 'bun', 'bench-download')),
        gcCount: String(Math.round(memMedian('gcCount', 'bun', 'bench-download'))),
        gcMs: fmtMs(memMedian('gcMs', 'bun', 'bench-download')),
        maxRss: fmtBytes(memMedian('maxRss', 'bun', '-')),
        firstMs: memMedian('firstMs', 'bun', '-').toFixed(2),
      },
    },
    size: {
      sourceBytes: fmtInt(sizes['sigflint-node'].source.bytes),
      minifiedBytes: fmtInt(sizes['sigflint-node'].minifiedBytes),
      gzipBytes: fmtInt(sizes['sigflint-node'].gzipBytes),
      brotliBytes: fmtInt(sizes['sigflint-node'].brotliBytes),
      directDependencies: String(sizes['sigflint-node'].directDependencies),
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

  if (exp.moreNodeVer !== exp.nodeVer || exp.moreBunVer !== exp.bunVer) {
    errors.push(
      `bench/results runtime mismatch: speed-summary.json has Node ${exp.nodeVer} / Bun ${exp.bunVer}, speed-more-summary.json has Node ${exp.moreNodeVer} / Bun ${exp.moreBunVer}`,
    );
  }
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
    `Sigflint is ${exp.closestLo} to ${exp.closestHi} times as fast as \`${exp.nextFastestLib}\`, the closest library, and at least ${exp.othersLo} times as fast as the others, on the requests they sign correctly on Node and Bun. Measured on Node ${exp.nodeVer} and Bun ${exp.bunVer} (`,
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
    'docs/benchmarks.md correctness prose S3 corpus count',
    benchDoc,
    `(\`test/corpus.json\`, ${exp.corpus.s3} requests).`,
  );

  const speedBlock = extractBlock(benchDoc, 'speed');
  if (speedBlock === null) {
    errors.push('docs/benchmarks.md: missing <!-- BEGIN speed --> block');
  } else {
    expectExact('docs/benchmarks.md speed Node heading', speedBlock, `**Node ${exp.nodeVer}**`);
    expectExact('docs/benchmarks.md speed Bun heading', speedBlock, `**Bun ${exp.bunVer}**`);
    const nodeSection = speedBlock.split(`**Bun ${exp.bunVer}**`)[0] ?? '';
    const bunSection = speedBlock.split(`**Bun ${exp.bunVer}**`)[1] ?? '';
    expectExact(
      'docs/benchmarks.md speed Node sigflint row',
      nodeSection,
      `| **sigflint** | ${exp.nodeS3.map((v) => `**${v}**`).join(' | ')} |`,
    );
    for (const [lib, rate] of exp.nodeDownloadCompetitors) {
      expectExact(
        `docs/benchmarks.md speed Node ${lib} plain GET`,
        nodeSection,
        `| ${lib} | ${rate} |`,
      );
    }
    expectExact(
      'docs/benchmarks.md speed Bun sigflint row',
      bunSection,
      `| **sigflint** | ${exp.bunS3.map((v) => `**${v}**`).join(' | ')} |`,
    );
    for (const [lib, rate] of exp.bunDownloadCompetitors) {
      expectExact(
        `docs/benchmarks.md speed Bun ${lib} plain GET`,
        bunSection,
        `| ${lib} | ${rate} |`,
      );
    }
  }

  expectExact(
    'docs/benchmarks.md other-services Node heading',
    benchDoc,
    `**Node ${exp.moreNodeVer}**, signatures per second, one at a time`,
  );
  expectExact(
    'docs/benchmarks.md other-services Bun heading',
    benchDoc,
    `**Bun ${exp.moreBunVer}**, signatures per second, one at a time`,
  );

  const moreLabels = [
    'DynamoDB POST, JSON body',
    'API Gateway GET, session token',
    'SQS, query parameters',
    'presigned URL, API Gateway',
    'presigned URL, S3',
  ];
  for (const [blockKey, vals] of /** @type {[string, string[]][]} */ ([
    ['speed-more-node-table', exp.nodeMore],
    ['speed-more-bun-table', exp.bunMore],
  ])) {
    const block = extractBlock(benchDoc, blockKey);
    if (block === null) {
      errors.push(`docs/benchmarks.md: missing <!-- BEGIN ${blockKey} --> block`);
    } else {
      moreLabels.forEach((label, i) => {
        expectExact(
          `docs/benchmarks.md ${blockKey} ${label}`,
          block,
          `| ${label} | **${vals[i]}** |`,
        );
      });
    }
  }

  const moreNotes = extractBlock(benchDoc, 'speed-more-notes');
  if (moreNotes === null) {
    errors.push('docs/benchmarks.md: missing <!-- BEGIN speed-more-notes --> block');
  } else {
    expectExact(
      'docs/benchmarks.md SigV4a speed notes',
      moreNotes,
      `SigV4a headers ${exp.v4aHeaderNode} / ${exp.v4aHeaderBun}, SigV4a presigned URL ${exp.v4aPresignNode} / ${exp.v4aPresignBun},`,
    );
  }

  const memBlock = extractBlock(benchDoc, 'memory');
  if (memBlock === null) {
    errors.push('docs/benchmarks.md: missing <!-- BEGIN memory --> block');
  } else {
    expectExact(
      'docs/benchmarks.md memory Node heading',
      memBlock,
      `**Node ${exp.memNodeVer}**, plain GET of one key:`,
    );
    expectExact(
      'docs/benchmarks.md memory Bun heading',
      memBlock,
      `**Bun ${exp.memBunVer}**, plain GET of one key:`,
    );
    const nodeMem = memBlock.split(`**Bun ${exp.memBunVer}**`)[0] ?? '';
    const bunMem = memBlock.split(`**Bun ${exp.memBunVer}**`)[1] ?? '';
    expectExact(
      'docs/benchmarks.md memory Node sigflint row',
      nodeMem,
      `| **sigflint** | **${exp.mem.node.alloc}** | **${exp.mem.node.gcCount}** | **${exp.mem.node.gcMs}** | **${exp.mem.node.maxRss}** | **${exp.mem.node.firstMs} ms** |`,
    );
    expectExact(
      'docs/benchmarks.md memory Bun sigflint row',
      bunMem,
      `| **sigflint** | **${exp.mem.bun.alloc}** | **${exp.mem.bun.gcCount}** | **${exp.mem.bun.gcMs}** | **${exp.mem.bun.maxRss}** | **${exp.mem.bun.firstMs} ms** |`,
    );
  }
  expectExact(
    'docs/benchmarks.md memory import prose',
    benchDoc,
    `Import plus the first signature takes a median ${exp.mem.node.firstMs} ms on Node and ${exp.mem.bun.firstMs} ms on Bun,`,
  );

  const sizeBlock = extractBlock(benchDoc, 'size');
  if (sizeBlock === null) {
    errors.push('docs/benchmarks.md: missing <!-- BEGIN size --> block');
  } else {
    expectExact(
      'docs/benchmarks.md size sigflint row',
      sizeBlock,
      `| **sigflint** | ${exp.size.sourceBytes} | ${exp.size.minifiedBytes} | ${exp.size.gzipBytes} | ${exp.size.brotliBytes} | ${exp.size.directDependencies} |  |`,
    );
  }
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
 * Check bench/results/benchmarked.json against package.json version and git HEAD:src.
 * @param {string} rootDir
 */
function checkRecordedBenchmarks(rootDir) {
  const file = join(rootDir, 'bench', 'results', 'benchmarked.json');
  const { version } = readJson(join(rootDir, 'package.json'));
  const srcTree = execFileSync('git', ['rev-parse', 'HEAD:src'], {
    encoding: 'utf8',
    cwd: rootDir,
  }).trim();

  let recorded;
  try {
    recorded = readJson(file);
  } catch {
    return {
      ok: false,
      message:
        'bench/results/benchmarked.json is missing: re-run the benchmarks, then `node bench/check-benchmarked.mjs --record`',
    };
  }
  if (recorded.version !== version || recorded.srcTree !== srcTree) {
    return {
      ok: false,
      message: `the benchmarks were last recorded for version ${recorded.version}, src tree ${recorded.srcTree}; this is version ${version}, src tree ${srcTree}. Re-run them, then --record`,
    };
  }
  return { ok: true, message: `benchmarks recorded for version ${version} (${recorded.date})` };
}

function main() {
  const rootDir = fileURLToPath(new URL('..', import.meta.url));
  const rawArgs = process.argv.slice(2);
  const allowed = new Set(['--record', '--docs-only']);
  for (const arg of rawArgs) {
    if (!allowed.has(arg)) {
      console.error(
        `unknown argument: ${arg}. Usage: node bench/check-benchmarked.mjs [--record | --docs-only]`,
      );
      process.exit(1);
    }
  }
  const args = new Set(rawArgs);
  if (args.has('--record') && args.has('--docs-only')) {
    console.error('--record and --docs-only cannot be combined');
    process.exit(1);
  }

  if (args.has('--record')) {
    const file = join(rootDir, 'bench', 'results', 'benchmarked.json');
    const { version } = readJson(join(rootDir, 'package.json'));
    const srcTree = execFileSync('git', ['rev-parse', 'HEAD:src'], {
      encoding: 'utf8',
      cwd: rootDir,
    }).trim();
    writeFileSync(
      file,
      JSON.stringify({ version, srcTree, date: new Date().toISOString().slice(0, 10) }, null, 2) +
        '\n',
    );
    console.log(`recorded version ${version}, src tree ${srcTree}`);
    return;
  }

  let failed = false;

  if (!args.has('--docs-only')) {
    const rec = checkRecordedBenchmarks(rootDir);
    if (!rec.ok) {
      console.error(rec.message);
      failed = true;
    } else {
      console.log(rec.message);
    }
  }

  const docErrors = checkDocNumbers({ rootDir });
  if (docErrors.length > 0) {
    console.error(
      `README.md / docs/benchmarks.md headline figures drift from bench/results/:\n  - ${docErrors.join('\n  - ')}`,
    );
    failed = true;
  } else {
    console.log('README.md and docs/benchmarks.md headline figures match bench/results/');
  }

  if (failed) {
    process.exit(1);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
