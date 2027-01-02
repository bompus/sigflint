import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

/** The cores that this process may use: "0-3,8" is 0, 1, 2, 3 and 8. */
export const allowedCores = () =>
  (/^Cpus_allowed_list:\s*(.+)$/m.exec(readFileSync('/proc/self/status', 'utf8'))?.[1] ?? '0')
    .split(',')
    .flatMap((range) => {
      const [first = 0, last = first] = range.split('-').map(Number);
      return Array.from({ length: last - first + 1 }, (_, i) => first + i);
    });

/** @param {number} core */
const speedOf = (core) => {
  const file = `/sys/devices/system/cpu/cpu${core}/cpufreq/cpuinfo_max_freq`;
  return existsSync(file) ? Number(readFileSync(file, 'utf8')) : 0;
};

/**
 * Keeps this process, its threads and what it starts on the fastest core. Without it a process lands on a fast or a slow core by chance, and WebCrypto,
 * which works in other threads, takes up to a quarter longer when they are far apart.
 */
export function stayOnOneCore() {
  const core = allowedCores().reduce((best, one) => (speedOf(one) >= speedOf(best) ? one : best));
  execFileSync('taskset', ['-a', '-c', '-p', String(core), String(process.pid)]);
}
