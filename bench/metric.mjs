// Measures one version of Sigflint for a release: <bun|node> bench/metric.mjs <folder of the version> <what> [entry]
// bench/metrics.json lists the commands. This file and the cases are the same for both versions, and only the signers come from the folder, which has to
// be built. Prints one number, or an object with a number for each row.
// Only what every measure needs is imported here: a module that is loaded before the first signature would hide that an entry has started to load it.
import { cpSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { CASES, get, load } from './count-case.mjs';

const [folder = '', what = '', entry = ''] = process.argv.slice(2);
const root = resolve(folder);
/** What each entry is called in the rows, its file, the program that runs it, and the calls of each case that show its memory. @type {Record<string, { title: string, file: string, program: string, calls: number }>} */
const ENTRIES = {
  node: { title: 'Node', file: 'dist/node.js', program: 'node', calls: 20_000 },
  bun: { title: 'Bun', file: 'dist/bun.js', program: 'bun', calls: 20_000 },
  // the code for Workers and browsers, on the same engine as Workers
  web: { title: 'Web', file: 'src/web.js', program: 'node', calls: 5000 },
};
/** The one that the command names, for what measures one entry. */
const chosen = () => {
  const one = ENTRIES[entry];
  if (one === undefined) {
    throw new Error(`there is no entry "${entry}": ${Object.keys(ENTRIES).join(', ')}`);
  }
  return one;
};
const api = () => load(join(root, chosen().file));
/** The most memory that this process has had, in MB. */
const peak = () =>
  Number(/^VmHWM:\s*(\d+) kB$/m.exec(readFileSync('/proc/self/status', 'utf8'))?.[1]) *
  (1024 / 1e6);

/** @type {Record<string, () => Promise<number | Record<string, number> | void>>} */
const MEASURES = {
  /**
   * Signatures in a second, of each case: the average of five processes. The compiler makes faster code in some processes than in others, up to a tenth on
   * Node, so one process cannot show a change of a few percent.
   */
  async speed() {
    const { execFileSync } = await import('node:child_process');
    const { stayOnOneCore } = await import('./cores.mjs');
    stayOnOneCore();
    const processes = 5;
    /** @type {Record<string, number>} */
    const average = {};
    for (let i = 0; i < processes; i++) {
      const printed = execFileSync(
        process.execPath,
        [import.meta.filename, root, 'speed-once', entry],
        { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] },
      );
      for (const [name, rate] of Object.entries(JSON.parse(printed))) {
        average[name] = (average[name] ?? 0) + rate / processes;
      }
    }
    return average;
  },
  /** What `speed` runs. */
  async 'speed-once'() {
    const { timeTogether } = await import('./timing.mjs');
    const signers = await api();
    const operations = [];
    for (const [name, make] of Object.entries(CASES)) {
      const sign = await make(signers);
      const isSync = !(sign(0) instanceof Promise);
      let calls = 1;
      operations.push({
        name,
        isSync,
        call: isSync
          ? () => (sign(calls++) ? 'x' : '')
          : async () => ((await sign(calls++)) ? 'x' : ''),
      });
    }
    const timed = await timeTogether(operations);
    return Object.fromEntries(
      timed.map(({ operation, nsPerOp }) => [
        `${chosen().title}, ${operation.name}`,
        1e9 / nsPerOp,
      ]),
    );
  },
  /** Milliseconds from the start of a process to the end of its first signature, in every entry. */
  async start() {
    const { execFileSync } = await import('node:child_process');
    const { quantile } = await import('./quantile.mjs');
    const { stayOnOneCore } = await import('./cores.mjs');
    stayOnOneCore();
    const commands = Object.entries(ENTRIES).map(
      ([id, { program }]) => `${program} '${import.meta.filename}' '${root}' first ${id}`,
    );
    const report = execFileSync(
      'hyperfine',
      ['-N', '--style=none', '--warmup=3', '--runs=40', '--export-json=-', ...commands],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] },
    );
    /** @type {{ schema_version?: number, results: { measurements: { time_wall_clock: { value: number } }[] }[] }} */
    const { schema_version: format, results } = JSON.parse(report);
    if (format !== 2 || results.length !== commands.length) {
      throw new Error('unexpected report: Hyperfine 2 is needed');
    }
    return Object.fromEntries(
      Object.values(ENTRIES).map(({ title }, i) => [
        `${title}, first signature of a process`,
        quantile(
          (results[i]?.measurements ?? []).map((one) => one.time_wall_clock.value * 1000),
          0.5,
        ),
      ]),
    );
  },
  /** What `start` runs. It prints nothing. */
  async first() {
    await get(await api())(0);
  },
  async 'memory-first'() {
    await get(await api())(0);
    return peak();
  },
  /** Every case, one after the other, so memory that a call keeps adds up. */
  async 'memory-many'() {
    const signers = await api();
    for (const make of Object.values(CASES)) {
      const sign = await make(signers);
      for (let call = 0; call < chosen().calls; call++) {
        const signed = sign(call);
        if (signed instanceof Promise) {
          await signed;
        }
      }
    }
    return peak();
  },
  /** Bytes of what is installed and of what an application that bundles the signers downloads. */
  async size() {
    const { execFileSync } = await import('node:child_process');
    const { tmpdir } = await import('node:os');
    const { bundleSizes } = await import('./tiers.mjs');
    /** What npm would publish from a folder. @param {string} cwd @returns {{ size: number, unpackedSize: number, files: { path: string }[] }} */
    const packed = (cwd) =>
      JSON.parse(
        execFileSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], {
          cwd,
          encoding: 'utf8',
          stdio: ['ignore', 'pipe', 'pipe'],
        }),
      )[0];
    const stage = mkdtempSync(join(tmpdir(), 'sigflint-'));
    let shipped;
    try {
      for (const { path } of packed(root).files) {
        // these two get longer with every release, and no program loads them
        if (path !== 'README.md' && path !== 'CHANGELOG.md') {
          cpSync(join(root, path), join(stage, path));
        }
      }
      shipped = packed(stage);
    } finally {
      rmSync(stage, { recursive: true, force: true });
    }
    const entries = Object.entries(ENTRIES).map(([id, { file }]) => [id, join(root, file)]);
    return {
      'package, installed': shipped.unpackedSize,
      'package, download': shipped.size,
      ...Object.fromEntries(
        Object.entries(bundleSizes(Object.fromEntries(entries))).flatMap(([id, sizes]) =>
          Object.entries(sizes).map(([name, { gzipBytes }]) => [
            `${ENTRIES[id]?.title} bundle, ${name}`,
            gzipBytes,
          ]),
        ),
      ),
    };
  },
};
const measure = MEASURES[what];
if (typeof measure !== 'function') {
  throw new Error(`there is no measure "${what}": ${Object.keys(MEASURES).join(', ')}`);
}
const measured = await measure();
if (measured !== undefined) {
  console.log(JSON.stringify(measured));
}
