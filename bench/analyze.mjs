// Summarizes speed-raw.jsonl (written by measure.mjs) into speed-summary.json and prints a table.
// Usage: bun bench/analyze.mjs [results dir=bench/results]
// All libraries of one process run side by side, so each is compared with Sigflint inside that process: its ratio is its time over the mean of the two
// Sigflint controls. A figure is the median over the processes. The band is the larger of 3% and the widest gap between the two identical controls in any
// process. A comparison is clear when every process agrees on which is faster and the slower one takes longer than the other by more than the band.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const CONTROLS = ['sigflint-A', 'sigflint-B'];

/** @param {number[]} values */
const median = (values) => {
  const sorted = values.toSorted((a, b) => a - b);
  const mid = sorted.length >> 1;
  return /** @type {number} */ (
    sorted.length % 2
      ? sorted[mid]
      : (/** @type {number} */ (sorted[mid - 1]) + /** @type {number} */ (sorted[mid])) / 2
  );
};

/**
 * One library on one workload: its time per call, and its time as a multiple of Sigflint's. A library that was not timed has only its status.
 * @typedef {{ status: string, n?: number, medianNs?: number, minNs?: number, maxNs?: number, times?: number, minTimes?: number, maxTimes?: number, clear?: boolean }} Arm
 */
/** @typedef {{ bandPct: number, arms: Record<string, Arm> }} Cell */
/** @typedef {{ runtime: string, round: number, workload: string, arm: string, status: string, nsPerOp?: number }} SpeedRow */

/**
 * @param {SpeedRow[]} rows
 * @returns {{ processes: number, cells: Record<string, Cell> }}
 */
export function summarizeSpeed(rows) {
  /** @type {Map<string, Map<string, Map<number, SpeedRow>>>} */
  const byCell = new Map();
  const rounds = new Set(rows.map((r) => r.round));
  for (const row of rows) {
    const key = `${row.runtime}|${row.workload}`;
    const arms = byCell.get(key) ?? new Map();
    const seen = arms.get(row.arm) ?? new Map();
    if (seen.has(row.round)) {
      throw new Error(`${key}|${row.arm}: process ${row.round} is there twice`);
    }
    byCell.set(key, arms.set(row.arm, seen.set(row.round, row)));
  }
  /** @type {Record<string, Cell>} */
  const cells = {};
  for (const [key, arms] of byCell) {
    /** @param {string} arm */
    const timesOf = (arm) => {
      const seen = arms.get(arm);
      if (seen?.size !== rounds.size) {
        throw new Error(`${key}|${arm}: ${seen?.size ?? 0} of ${rounds.size} processes`);
      }
      const statuses = new Set([...seen.values()].map((r) => r.status));
      if (statuses.size !== 1) {
        throw new Error(`${key}|${arm}: ${[...statuses].join(' and ')} in different processes`);
      }
      return [...rounds].map((round) => /** @type {SpeedRow} */ (seen.get(round)));
    };
    const [a, b] = /** @type {[number[], number[]]} */ (
      CONTROLS.map((arm) =>
        timesOf(arm).map((r) => {
          if (r.status !== 'ok' || !r.nsPerOp) {
            throw new Error(`${key}|${arm}: the control was not timed (${r.status})`);
          }
          return r.nsPerOp;
        }),
      )
    );
    const own = a.map((ns, i) => (ns + /** @type {number} */ (b[i])) / 2);
    const bandPct = Math.max(
      3,
      ...a.map((ns, i) => {
        const other = /** @type {number} */ (b[i]);
        return (100 * Math.abs(ns - other)) / Math.min(ns, other);
      }),
    );
    /** @type {Cell} */
    const cell = { bandPct, arms: {} };
    for (const arm of arms.keys()) {
      const samples = timesOf(arm);
      const status = /** @type {SpeedRow} */ (samples[0]).status;
      if (status !== 'ok') {
        cell.arms[arm] = { status };
        continue;
      }
      const ns = samples.map((r) => /** @type {number} */ (r.nsPerOp));
      cell.arms[arm] = {
        status,
        n: ns.length,
        medianNs: median(ns),
        minNs: Math.min(...ns),
        maxNs: Math.max(...ns),
      };
      if (!CONTROLS.includes(arm)) {
        const ratios = ns.map((v, i) => v / /** @type {number} */ (own[i]));
        const times = median(ratios);
        const [minTimes, maxTimes] = [Math.min(...ratios), Math.max(...ratios)];
        const clear =
          (minTimes > 1 || maxTimes < 1) && 100 * (Math.max(times, 1 / times) - 1) > bandPct;
        Object.assign(/** @type {Arm} */ (cell.arms[arm]), { times, minTimes, maxTimes, clear });
      }
    }
    cells[key] = cell;
  }
  return { processes: rounds.size, cells };
}

/** @param {string} dir */
export const readSpeedRows = (dir) =>
  readFileSync(`${dir}/speed-raw.jsonl`, 'utf8')
    .trim()
    .split('\n')
    .map((line) => JSON.parse(line));

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dir = resolve(process.argv[2] ?? fileURLToPath(new URL('results', import.meta.url)));
  const summary = summarizeSpeed(readSpeedRows(dir));
  writeFileSync(`${dir}/speed-summary.json`, JSON.stringify(summary, null, 1));
  for (const [key, { bandPct, arms }] of Object.entries(summary.cells)) {
    console.log(`\n${key}   band ${bandPct.toFixed(1)}%`);
    for (const [arm, s] of Object.entries(arms)) {
      const compared =
        s.times === undefined
          ? ''
          : `  ${s.times.toFixed(2)}x (${s.minTimes?.toFixed(2)}-${s.maxTimes?.toFixed(2)})${s.clear ? '' : ' no clear difference'}`;
      console.log(
        `  ${arm.padEnd(16)}${s.status === 'ok' ? `${Math.round(s.medianNs ?? 0)} ns${compared}` : s.status}`,
      );
    }
  }
}
