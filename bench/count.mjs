// Counts the processor instructions of each case of count-case.mjs and compares them with the last release: `bun bench/count.mjs [tag]`. Unlike a time, the
// count hardly depends on what else the computer does, so it shows a loss of a few percent. It does not show waiting or memory: measure.mjs does.
// Needs Linux with perf and taskset, and a processor whose counters a program can read.
import { cpSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

/** A case may take this much more than in the last release. Runs of the same code differ by up to 2%. */
const LIMIT = 0.03;
/**
 * Increases that are worth it, by the tag they were accepted against, so that they end with the next release: { 'v1.2.1': { 'Bun, S3 GET': 0.05 } }.
 * @type {Record<string, Record<string, number>>}
 */
const ACCEPTED = {};
const RUNS = 3;
/** What is over its limit is counted again, this many times. */
const MORE_RUNS = 7;
const NODE = ['node', '--single-threaded'];
/** How each entry is started, its file, and by how much the calls below are divided. @type {Record<string, [string[], string, number]>} */
const ENTRIES = {
  Node: [NODE, 'dist/node.js', 1],
  Bun: [[process.execPath], 'dist/bun.js', 1],
  // the code for Workers and browsers, on the same engine as Workers
  Web: [NODE, 'src/web.js', 4],
};
/** Calls of each case, so that a run takes about a quarter of a second. */
const CALLS = {
  // only in Bun: in Node.js its count differs by over 10% from run to run
  'first signature': 1,
  'S3 GET': 40_000,
  'S3 GET, a second later each': 40_000,
  'S3 GET, another key each': 40_000,
  'S3 list, session token': 40_000,
  'S3 PUT, 1 KB': 40_000,
  'DynamoDB POST': 40_000,
  'S3 presigned URL': 40_000,
  'SigV4a GET': 4000,
  'upload chunk, 8 KB': 40_000,
  'event, 1 KB': 40_000,
};
// compiling and collecting in other threads makes the count differ from run to run
const env = {
  ...process.env,
  BUN_JSC_useConcurrentJIT: '0',
  BUN_JSC_useConcurrentGC: '0',
  BUN_JSC_numberOfGCMarkers: '1',
  UV_THREADPOOL_SIZE: '1',
};
const root = new URL('..', import.meta.url).pathname;

/** @param {string[]} command */
function run(command, cwd = root) {
  const child = Bun.spawnSync(command, { cwd, stderr: 'pipe' });
  if (!child.success) {
    throw new Error(`${command.join(' ')}: ${child.stderr.toString()}`);
  }
  return child.stdout.toString().trim();
}

const tag = process.argv[2] ?? run(['git', 'describe', '--tags', '--abbrev=0', '--match=v*']);
// here, and not in the system's temporary folder: Bun reads the folders above a file it loads, and a large one hides the first signature
const work = mkdtempSync(join(root, '.count-'));

/** Up to 8 of the cores that this process may use: "0-3,8" is 0, 1, 2, 3 and 8. */
const cores = (
  /^Cpus_allowed_list:\s*(.+)$/m.exec(readFileSync('/proc/self/status', 'utf8'))?.[1] ?? '0'
)
  .split(',')
  .flatMap((range) => {
    const [first = 0, last = first] = range.split('-').map(Number);
    return Array.from({ length: last - first + 1 }, (_, i) => first + i);
  })
  .slice(0, 8);

/** The instructions of one process. @param {string[]} command @param {number} core */
async function count(command, core) {
  // on one core: a processor with two kinds of cores has a counter for each, and the other one stays empty
  const perf = ['taskset', '-c', String(core), 'perf', 'stat', '-x,', '-e', 'instructions:u'];
  const child = Bun.spawn([...perf, ...command], {
    env,
    stdout: 'ignore',
    stderr: 'pipe',
  });
  const text = await new Response(child.stderr).text();
  const most = Math.max(...text.split('\n').map((line) => Number(/^(\d+),/.exec(line)?.[1] ?? 0)));
  // some virtual computers have a counter that stays 0
  if ((await child.exited) !== 0 || most === 0) {
    throw new Error(`perf counted nothing: ${text}`);
  }
  return most;
}

const counts = () => ({
  all: /** @type {number[]} */ ([]),
  start: /** @type {number[]} */ ([]),
});
const limits = ACCEPTED[tag] ?? {};
const cases = Object.entries(ENTRIES).flatMap(([entry, [command, file, divisor]]) =>
  Object.entries(CALLS)
    .filter(([name]) => entry === 'Bun' || name !== 'first signature')
    .map(([name, calls]) => {
      const key = `${entry}, ${name}`;
      return {
        key,
        name,
        command,
        file,
        calls: Math.ceil(calls / divisor),
        limit: limits[key] ?? LIMIT,
        before: counts(),
        now: counts(),
      };
    }),
);
/** @typedef {(typeof cases)[number]} Case */

/** The calls alone, without what the process does before them. @param {ReturnType<typeof counts>} side */
const callsIn = ({ all, start }) => all.map((one) => one - Math.min(...start));
/** @param {Case} it */
const changeOf = ({ before, now }) => Math.min(...callsIn(now)) / Math.min(...callsIn(before)) - 1;
/** Every run has to be over every run of the last release: now and then the same code is compiled in another way. @param {Case} it */
const isSlower = (it) =>
  changeOf(it) > it.limit && Math.min(...callsIn(it.now)) > Math.max(...callsIn(it.before));

try {
  const unknown = Object.keys(limits).filter((key) => cases.every((it) => it.key !== key));
  if (unknown.length > 0) {
    throw new Error(`ACCEPTED has cases that do not exist: ${unknown.join('; ')}`);
  }
  const folders = { before: join(work, 'before'), now: join(work, 'now') };
  const tar = join(work, 'tag.tar');
  run(['git', 'archive', '--prefix=before/', `--output=${tar}`, tag, 'src', 'package.json']);
  run(['tar', '-xf', tar, '-C', work]);
  cpSync(join(root, 'src'), join(folders.now, 'src'), { recursive: true });
  cpSync(join(root, 'package.json'), join(folders.now, 'package.json'));
  run([process.execPath, 'run', 'build'], folders.before);
  run([process.execPath, 'run', 'build'], folders.now);
  /** @param {Case[]} some @param {number} runs */
  const measure = async (some, runs) => {
    const jobs = Array.from({ length: runs }, () =>
      some.flatMap((it) =>
        /** @type {const} */ (['before', 'now']).flatMap((side) =>
          /** @type {const} */ (['all', 'start']).map((part) => ({ it, side, part })),
        ),
      ),
    ).flat();
    await Promise.all(
      cores.map(async (core) => {
        for (let job = jobs.shift(); job !== undefined; job = jobs.shift()) {
          const { it, side, part } = job;
          const calls = part === 'all' ? it.calls : 0;
          const signer = [`${root}bench/count-case.mjs`, join(folders[side], it.file), it.name];
          it[side][part].push(await count([...it.command, ...signer, String(calls)], core));
        }
      }),
    );
  };
  await measure(cases, RUNS);
  await measure(cases.filter(isSlower), MORE_RUNS);

  const slower = cases.filter(isSlower);
  console.log(`Instructions per call against ${tag}, the lowest of ${RUNS} runs or more:`);
  for (const it of cases) {
    const each = Math.round(Math.min(...callsIn(it.now)) / it.calls).toLocaleString('en-US');
    const change = `${(changeOf(it) * 100).toFixed(1)}%`;
    console.log(
      `${it.key.padEnd(34)} ${each.padStart(12)} ${change.padStart(8)}${slower.includes(it) ? '  MORE' : ''}`,
    );
  }
  if (slower.length > 0) {
    console.error(
      `\nThe cases with MORE need more instructions than in ${tag}, beyond their limit. Make them faster. If the work is needed, measure the time too (bench/measure.mjs) and give each case its own limit in ACCEPTED in bench/count.mjs: { '${tag}': { '${slower[0]?.key}': 0.05 } }.`,
    );
    process.exitCode = 1;
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
