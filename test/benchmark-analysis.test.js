import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summarizeSpeed } from '../bench/analyze.mjs';
import { quantile } from '../bench/quantile.mjs';
import { admission, Unsupported } from '../bench/admission.mjs';

/**
 * One workload on one runtime: the nanoseconds of each arm, one per process, or the status of an arm that was not timed.
 * @param {Record<string, (number | string)[]>} arms
 */
const rowsOf = (arms) =>
  Object.entries(arms).flatMap(([arm, values]) =>
    values.map((value, i) => ({
      runtime: 'node 26',
      workload: 'w',
      arm,
      round: i + 1,
      ...(typeof value === 'number' ? { status: 'ok', nsPerOp: value } : { status: value }),
    })),
  );
/** @param {Record<string, (number | string)[]>} arms */
const cellOf = (arms) => {
  const cell = summarizeSpeed(rowsOf(arms)).cells['node 26|w'];
  assert.ok(cell?.arms.other);
  return { bandPct: cell.bandPct, other: cell.arms.other };
};
const controls = { 'sigflint-A': [100, 200, 100], 'sigflint-B': [100, 200, 104] };

test('a library is compared with Sigflint inside each process, so a slow process does not count against it', () => {
  const { bandPct, other } = cellOf({ ...controls, other: [120, 240, 122.4] });
  assert.equal(bandPct, 4); // the third process's controls
  assert.equal(other.times, 1.2);
  assert.equal(other.medianNs, 122.4);
  assert.equal(other.clear, true);
});

test('a difference inside the band, or one that the processes disagree on, is not clear', () => {
  assert.equal(cellOf({ ...controls, other: [103, 206, 105] }).other.clear, false);
  assert.equal(cellOf({ ...controls, other: [120, 240, 90] }).other.clear, false);
  assert.equal(cellOf({ ...controls, other: [80, 160, 81.6] }).other.clear, true);
  // the controls' band is 25%: a library that takes 0.79 times as long is 27% faster, and one that takes 0.81 times as long 23%
  const wide = { 'sigflint-A': [100, 100], 'sigflint-B': [125, 100] };
  assert.equal(cellOf({ ...wide, other: [112.5 * 0.79, 79] }).other.clear, true);
  assert.equal(cellOf({ ...wide, other: [112.5 * 0.81, 81] }).other.clear, false);
});

test('a library that was not timed keeps its status', () => {
  const other = ['wrong-result', 'wrong-result', 'wrong-result'];
  assert.deepEqual(cellOf({ ...controls, other }).other, { status: 'wrong-result' });
});

test('incomplete or repeated speed results are refused', () => {
  for (const [arms, message] of /** @type {[Record<string, (number | string)[]>, RegExp][]} */ ([
    [{ ...controls, other: [120, 240] }, /other: 2 of 3 processes/],
    [{ ...controls, other: [120, 'wrong-result', 120] }, /ok and wrong-result/],
    [{ 'sigflint-A': [100] }, /sigflint-B: 0 of 1 processes/],
    [{ ...controls, 'sigflint-B': ['wrong-result', 'wrong-result', 'wrong-result'] }, /not timed/],
  ])) {
    assert.throws(() => summarizeSpeed(rowsOf(arms)), message);
  }
  const rows = rowsOf(controls);
  assert.throws(() => summarizeSpeed([...rows, ...rows]), /process 1 is there twice/);
});

test('the fastest tenth is the nearest rank', () => {
  /** @param {number} n */
  const upTo = (n) => Array.from({ length: n }, (_, i) => n - i);
  assert.equal(quantile(upTo(10), 0.1), 1);
  assert.equal(quantile(upTo(60), 0.1), 6);
  assert.equal(quantile(upTo(60), 0.5), 30);
});

test('a library is timed only when its signature is also right at another time', async () => {
  const stamp = '2013-05-24T00:00:00.000Z';
  const own = () => new Date().toISOString();
  const reference = { sig: stamp, stamp, own };
  assert.equal(await admission(own, reference), 'ok');
  assert.equal(await admission(async () => new Date().toISOString(), reference), 'ok');
  assert.equal(await admission(() => stamp, reference), 'ok'); // given a fixed date
  assert.equal(await admission(() => 'other', reference), 'wrong-result');
  const refuses = () => {
    throw new Unsupported('no');
  };
  assert.equal(await admission(refuses, reference), 'unsupported');
  // a fixed date in one place and the clock in another
  const mixed = () => (own() === stamp ? stamp : `${stamp} and ${own()}`);
  await assert.rejects(admission(mixed, reference), /wrong at another one/);
  await assert.rejects(
    admission(() => {
      throw new Error('broken');
    }, reference),
    /broken/,
  );
  assert.ok(Date.now() > Date.parse('2026-11-05')); // the clock runs again
});
