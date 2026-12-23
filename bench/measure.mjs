// Runs the whole measurement: bun bench/measure.mjs <artifact dir with node.js and bun.js> <new results dir>
// Libraries take turns in short steps, so other work on the machine slows all of them alike; it does not wait for a quiet machine. Writes speed-raw.jsonl,
// memory-raw.jsonl and memory-calibration-final.jsonl, and last run.json, which names what was measured: check-benchmarked.mjs --record needs it. A child
// that fails stops the run, and then there is no run.json.
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { loadavg } from 'node:os';

const [artifactArg, resultsArg, ...rest] = process.argv.slice(2);
if (!artifactArg || !resultsArg || rest.length) {
  throw new Error('usage: bun bench/measure.mjs <artifact dir> <new results dir>');
}
const here = new URL('.', import.meta.url).pathname;
const artifacts = new URL(`${artifactArg}/`, `file://${process.cwd()}/`).pathname.slice(0, -1);
const results = new URL(`${resultsArg}/`, `file://${process.cwd()}/`).pathname.slice(0, -1);
if (existsSync(results)) {
  throw new Error(`${results} exists: a run needs a new results directory`);
}
if (!existsSync(`${here}compat/compiled/lean-s3.mjs`)) {
  throw new Error('run `bun bench/compat/build-clients.mjs` first: it compiles the client signers');
}
if (!Bun.which('hyperfine')) {
  throw new Error('hyperfine 2 is not on the PATH: it times the cold starts');
}

const RUNTIMES = ['node', 'bun'];
const PROCESSES = 6;
const ROUNDS = 3;
const STARTS = 10;
/** @type {[string, string][]} arm, candidate */
const ARMS = [
  ['sigflint-A', 'sigflint'],
  ...['aws4fetch', 'aws4', 'smithy', 'aws-sig', 'wdl', 'minio', 's3mini', 'tiny-oss'].map(
    (id) => /** @type {[string, string]} */ ([id, id]),
  ),
  ['lean-s3', 'lean-s3'],
  ['s3-lite-client', 's3-lite-client'],
  ['fast-s3', 'fast-s3'],
  ['sigflint-B', 'sigflint'],
];

/** @param {string} file @param {object[]} rows */
const save = (file, rows) =>
  appendFileSync(`${results}/${file}`, rows.map((row) => `${JSON.stringify(row)}\n`).join(''));
/** @param {string} text @returns {any[]} */
const parse = (text) =>
  text
    .split('\n')
    .filter((line) => line.startsWith('{'))
    .map((line) => JSON.parse(line));
/** @template T @param {T[]} list @param {number} by */
const rotate = (list, by) => [...list.slice(by % list.length), ...list.slice(0, by % list.length)];
/** @param {string} text */
const log = (text) =>
  console.log(`${new Date().toISOString()} load ${loadavg()[0]?.toFixed(1)} ${text}`);

/**
 * @param {string[]} command
 * @param {Record<string, string>} [env]
 */
async function run(command, env = {}) {
  const child = Bun.spawn(command, {
    env: { ...process.env, ...env },
    stdout: 'pipe',
    stderr: 'pipe',
  });
  const [out, err, code] = await Promise.all([
    new Response(child.stdout).text(),
    new Response(child.stderr).text(),
    child.exited,
  ]);
  if (code !== 0) {
    throw new Error(`exit ${code}: ${command.join(' ')}\n${err.slice(-2000)}`);
  }
  return { out, err };
}

/** @param {string} file */
const sha256 = (file) => createHash('sha256').update(readFileSync(file)).digest('hex');
const measured = Object.fromEntries(
  RUNTIMES.map((rt) => [`${rt}.js`, sha256(`${artifacts}/${rt}.js`)]),
);
mkdirSync(results, { recursive: true });

for (let turn = 1; turn <= PROCESSES; turn++) {
  for (const rt of rotate(RUNTIMES, turn)) {
    const { out } = await run([rt, `${here}speed-together.mjs`, artifacts, String(turn)]);
    save('speed-raw.jsonl', parse(out));
  }
  log(`speed ${turn}/${PROCESSES}`);
}

/**
 * One memory.mjs process, and on Bun the collections its log records.
 * @param {string} mode alloc or run @param {string} arm @param {string} candidate @param {string} rt @param {number} round
 */
async function memory(mode, arm, candidate, rt, round) {
  const flags =
    rt === 'bun'
      ? []
      : mode === 'alloc'
        ? ['--expose-gc', '--min-semi-space-size=128', '--max-semi-space-size=128']
        : ['--expose-gc'];
  const { out, err } = await run(
    [rt, ...flags, `${here}memory.mjs`, mode, candidate, `${artifacts}/${rt}.js`],
    { ARM: arm, ...(rt === 'bun' ? { BUN_JSC_logGC: '1' } : {}) },
  );
  const rows = parse(out).map((row) => ({ ...row, round, kind: mode, armTag: arm, rt }));
  if (rt === 'bun') {
    const file = `${results}/gc-${mode}-${arm}-${round}.log`;
    writeFileSync(file, err);
    const { out: collections } = await run([
      'bun',
      `${here}parse-jsc-log.mjs`,
      file,
      arm,
      `${round}`,
    ]);
    await Bun.file(file).delete();
    const regions = parse(collections);
    if (regions.length !== err.split('\n').filter((line) => line.startsWith('@@BEGIN')).length) {
      throw new Error(`${mode} ${arm}: the collection log is incomplete`);
    }
    rows.push(
      ...regions.map((row) => ({ ...row, src: 'jsc-log', rt, armTag: arm, procKind: mode })),
    );
  }
  return rows;
}

{
  for (const rt of RUNTIMES) {
    save('memory-calibration-final.jsonl', await memory('alloc', 'calib', 'calib', rt, 1));
  }
  for (let round = 1; round <= ROUNDS; round++) {
    // allocated bytes do not depend on load, so those processes run a few at a time; the others also give CPU and collection times and run alone
    const queue = ARMS.flatMap(([arm, id]) =>
      RUNTIMES.map((rt) => () => memory('alloc', arm, id, rt, round)),
    );
    await Promise.all(
      Array.from({ length: 4 }, async () => {
        for (let job = queue.shift(); job; job = queue.shift()) {
          save('memory-raw.jsonl', await job());
        }
      }),
    );
    log(`memory: allocation ${round}/${ROUNDS}`);
    for (const [arm, id] of rotate(ARMS, round * 5)) {
      for (const rt of rotate(RUNTIMES, round)) {
        save('memory-raw.jsonl', await memory('run', arm, id, rt, round));
        if (id === 'sigflint') {
          const flags = rt === 'node' ? ['--expose-gc'] : [];
          const { out } = await run([rt, ...flags, `${here}cache.mjs`, `${artifacts}/${rt}.js`], {
            ARM: arm,
          });
          save(
            'memory-raw.jsonl',
            parse(out).map((row) => ({ ...row, round, rep: 1, kind: 'cache', armTag: arm, rt })),
          );
        }
      }
    }
    log(`memory: collections and CPU ${round}/${ROUNDS}`);
  }
}

{
  /** @type {[string, string][]} */
  const arms = [['none', 'none'], ...ARMS];
  const report = `${results}/hyperfine.json`;
  /** @type {{ id: string }[]} */
  const corpus = JSON.parse(readFileSync(`${here}../test/corpus.json`, 'utf8'));
  // s3mini signs only unsigned-payload requests: it signs the unsigned part upload instead
  /** @param {string} id */
  const request = (id) =>
    `${results}/first-${id === 's3mini' ? 'bench-part-put' : 'bench-download'}.json`;
  for (const id of ['none', 's3mini']) {
    const file = request(id);
    writeFileSync(file, JSON.stringify(corpus.find((c) => file.endsWith(`first-${c.id}.json`))));
  }
  for (let round = 1; round <= ROUNDS; round++) {
    for (let rep = 0; rep <= STARTS; rep++) {
      // one Hyperfine call times one start of every library on both runtimes, so the starts take turns
      const turn = rotate(arms, rep * 5 + round).flatMap(([arm, id]) =>
        rotate(RUNTIMES, rep).map((rt) => ({
          arm,
          rt,
          command: `${rt} ${here}import-once.mjs ${id} ${artifacts}/${rt}.js ${request(id)}`,
        })),
      );
      await run([
        'hyperfine',
        ...['-N', '--style', 'none', '--runs', '1', '--export-json', report],
        ...turn.map(({ command }) => command),
      ]);
      const timed = JSON.parse(await Bun.file(report).text());
      if (timed.schema_version !== 2 || timed.results.length !== turn.length) {
        throw new Error('unexpected Hyperfine report');
      }
      if (rep > 0) {
        // the first start of each only fills the file cache
        save(
          'memory-raw.jsonl',
          turn.map(({ arm, rt }, i) => {
            const [start] = timed.results[i].measurements;
            return {
              ...{ round, rep, kind: 'import', armTag: arm, rt, status: 'ok' },
              wallMs: start.time_wall_clock.value * 1000,
              cpuMs: start.time_cpu.value * 1000,
              peakRssBytes: start.memory_peak_resident.value,
            };
          }),
        );
      }
    }
    log(`import ${round}/${ROUNDS}`);
  }
  for (const file of [report, request('none'), request('s3mini')]) {
    await Bun.file(file).delete();
  }
}
for (const rt of RUNTIMES) {
  if (sha256(`${artifacts}/${rt}.js`) !== measured[`${rt}.js`]) {
    throw new Error(`${rt}.js changed during the run`);
  }
}
const files = ['speed-raw.jsonl', 'memory-raw.jsonl', 'memory-calibration-final.jsonl'];
writeFileSync(
  `${results}/run.json`,
  `${JSON.stringify(
    {
      date: new Date().toISOString().slice(0, 10),
      measured,
      raw: Object.fromEntries(files.map((file) => [file, sha256(`${results}/${file}`)])),
    },
    null,
    2,
  )}\n`,
);
log('done');
