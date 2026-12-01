// Lists every row of two Node and Bun pairing tables (the output of pair-node-bun.mjs) whose verdict differs, keyed by part, metric, workload and library.
// Usage: bun compare-pairings.mjs <earlier table.md> <later table.md>  (prints Markdown)
import { readFileSync } from 'node:fs';

/** @typedef {{ node: string, bun: string, verdict: string, note: string }} Row */

/**
 * @param {string} file
 * @returns {Map<string, Row>}
 */
const parse = (file) => {
  /** @type {Map<string, Row>} */
  const rows = new Map();
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    const c = line.split('|').map((x) => x.trim());
    if (c.length < 9 || !/^[ABC]/.test(c[1] ?? '') || !(c[7] ?? '').includes('ahead')) {
      continue;
    }
    rows.set([c[1], c[2], c[3], c[4]].join(' / '), {
      node: c[5] ?? '',
      bun: c[6] ?? '',
      verdict: c[7] ?? '',
      note: (c[8] ?? '').includes('different instruments')
        ? ' (the two runtimes use different instruments, so the direction is not a result)'
        : '',
    });
  }
  return rows;
};

const [earlierFile, laterFile] = process.argv.slice(2);
if (!earlierFile || !laterFile) {
  throw new Error('usage: compare-pairings.mjs <earlier table.md> <later table.md>');
}
const earlier = parse(earlierFile);
const later = parse(laterFile);
/** @type {string[]} */
const changed = [];
for (const [key, now] of later) {
  const was = earlier.get(key);
  if (was && was.verdict !== now.verdict) {
    changed.push(
      `| ${key} | ${was.verdict}${was.note} | ${now.verdict}${now.note} | ${was.node} → ${now.node} | ${was.bun} → ${now.bun} |`,
    );
  }
}
const onlyLater = [...later.keys()].filter((k) => !earlier.has(k)).length;
const onlyEarlier = [...earlier.keys()].filter((k) => !later.has(k)).length;
console.log(
  [
    '# Rows whose verdict changed between two pairings',
    '',
    `Rows in both tables: ${later.size - onlyLater}; only in the later table: ${onlyLater}; only in the earlier one: ${onlyEarlier}. A verdict is "ahead" or "ahead in the median" with the ranges disjoint or overlapping, as \`pair-node-bun.mjs\` states it; ${changed.length} rows differ.`,
    '',
    '| part / metric / workload / library | earlier verdict | later verdict | Node median (min-max) | Bun median (min-max) |',
    '|---|---|---|---|---|',
    ...changed,
  ].join('\n'),
);
