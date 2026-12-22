// Runs the whole measurement: bun bench/measure.mjs <artifact dir with node.js and bun.js> <fresh results dir> [parts=speed,memory,import]
// Libraries take turns in short steps, so other work on the machine slows all of them alike; it does not wait for a quiet machine. Writes speed-raw.jsonl and
// speed-more.jsonl, memory-raw.jsonl and memory-calibration-final.jsonl. A child that fails stops the run.
import { appendFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { loadavg } from 'node:os';

const [artifactArg, resultsArg, partsArg = 'speed,memory,import'] = process.argv.slice(2);
if (!artifactArg || !resultsArg) {
  throw new Error('usage: bun bench/measure.mjs <artifact dir> <fresh results dir> [parts]');
}
const here = new URL('.', import.meta.url).pathname;
const artifacts = new URL(`${artifactArg}/`, `file://${process.cwd()}/`).pathname.slice(0, -1);
const results = new URL(`${resultsArg}/`, `file://${process.cwd()}/`).pathname.slice(0, -1);
const parts = partsArg.split(',');
mkdirSync(results, { recursive: true });

const RUNTIMES = ['node', 'bun'];
/** Each speed figure of a round is a library's best of this many processes. */
const PROCESSES = 3;
const SPEED_ROUNDS = 2;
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

if (parts.includes('speed')) {
  for (const [part, file] of [
    ['s3', 'speed-raw.jsonl'],
    ['more', 'speed-more.jsonl'],
  ]) {
    /** @type {Map<string, any>} */
    const best = new Map();
    for (let turn = 0; turn < PROCESSES * SPEED_ROUNDS; turn++) {
      const round = (turn % SPEED_ROUNDS) + 1; // the processes of a round are spread over the whole run
      for (const rt of rotate(RUNTIMES, turn)) {
        const { out } = await run([
          rt,
          `${here}speed-together.mjs`,
          /** @type {string} */ (part),
          artifacts,
          String(round),
        ]);
        for (const row of parse(out)) {
          const key = [rt, round, row.workload, row.arm].join('|');
          const seen = best.get(key);
          if (seen && seen.status !== row.status) {
            throw new Error(`${key}: ${seen.status}, then ${row.status}`);
          }
          const times = [...(seen?.processNs ?? []), row.nsPerOp];
          best.set(key, {
            ...(seen && seen.nsPerOp <= row.nsPerOp ? seen : row),
            ...(row.status === 'ok' ? { processNs: times } : {}),
          });
        }
      }
      log(`speed ${part} ${turn + 1}/${PROCESSES * SPEED_ROUNDS}`);
    }
    save(/** @type {string} */ (file), [...best.values()]);
  }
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

if (parts.includes('memory')) {
  if (!existsSync(`${results}/memory-calibration-final.jsonl`)) {
    for (const rt of RUNTIMES) {
      save('memory-calibration-final.jsonl', await memory('alloc', 'calib', 'calib', rt, 1));
    }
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

if (parts.includes('import')) {
  /** @type {[string, string][]} */
  const arms = [['none', 'none'], ...ARMS];
  const report = `${results}/hyperfine.json`;
  for (let round = 1; round <= ROUNDS; round++) {
    for (let rep = 0; rep <= STARTS; rep++) {
      // one Hyperfine call times one start of every library on both runtimes, so the starts take turns
      const turn = rotate(arms, rep * 5 + round).flatMap(([arm, id]) =>
        rotate(RUNTIMES, rep).map((rt) => ({
          arm,
          rt,
          command: `${rt} ${here}import-once.mjs ${id} ${artifacts}/${rt}.js`,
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
  await Bun.file(report).delete();
}
log('done');
