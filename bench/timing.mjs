// Times JavaScript operations side by side. Tinybench times every block; this file only decides whose turn it is.
import { Bench } from 'tinybench';
import { quantile } from './quantile.mjs';

/** Length of one timed block, and how many blocks each operation gets. */
const BLOCK_MS = 4;
const BLOCKS = 60;
/** Tinybench runs a block once each time it is asked to; the warm-up below is shared out in turns like the blocks. */
const ONE_BLOCK = { time: 0, iterations: 1, warmup: false, throws: true };

/**
 * Times many operations side by side: every operation runs one short block in turn, again and again, so whatever else the machine is doing slows all of them
 * alike. The order turns by one place and flips on every pass. An operation's figure is the time per call of its fastest tenth of blocks: other work on the
 * machine can only add time, and it adds most to a library that hands each call to another thread (WebCrypto), which a median would charge to that library.
 * @template {{ call: () => string | Promise<string>, isSync: boolean }} T
 * @param {T[]} operations each call returns a non-empty string; its length is summed so the call cannot be dropped
 * @returns {Promise<{ operation: T, nsPerOp: number, medianNs: number, blocks: number, blockSize: number, sink: number }[]>}
 */
export async function timeTogether(operations) {
  let sink = 0;
  const state = operations.map((operation) => {
    const { call, isSync } = operation;
    const s = {
      operation,
      calls: 1,
      ns: /** @type {number[]} */ ([]),
      bench: new Bench(ONE_BLOCK),
    };
    s.bench.add(
      'block',
      isSync
        ? () => {
            for (let i = 0; i < s.calls; i++) {
              sink += /** @type {string} */ (call()).length;
            }
          }
        : async () => {
            for (let i = 0; i < s.calls; i++) {
              sink += (await call()).length;
            }
          },
      { async: !isSync }, // stated, so Tinybench does not call the block once more to find out
    );
    return s;
  });
  /** Runs one block and returns its time in milliseconds. @param {(typeof state)[number]} s */
  const block = async ({ bench }) => {
    bench.reset(); // a completed task does not run again without it
    await bench.run();
    const result = /** @type {import('tinybench').Task} */ (bench.tasks[0]).result;
    if (result.state !== 'completed' || result.latency.samplesCount !== 1) {
      throw new Error(`Tinybench block ended in state ${result.state}`);
    }
    return result.latency.mean;
  };
  // warm-up: grow each block to BLOCK_MS, then settle its size over a few more passes while the compilers finish
  for (const s of state) {
    while ((await block(s)) < BLOCK_MS) {
      if (s.calls > 1e7) {
        throw new Error(
          'a block of ten million calls still takes no time: the block is not running',
        );
      }
      s.calls *= 2;
    }
  }
  for (let pass = 0; pass < 25; pass++) {
    for (const s of state) {
      const ms = await block(s);
      s.calls = Math.max(1, Math.round((s.calls * BLOCK_MS) / Math.max(ms, BLOCK_MS / 8)));
    }
  }
  for (let pass = 0; pass < BLOCKS; pass++) {
    const turn = pass % state.length;
    const order = [...state.slice(turn), ...state.slice(0, turn)];
    for (const s of pass % 2 ? order.reverse() : order) {
      s.ns.push(((await block(s)) * 1e6) / s.calls);
    }
  }
  return state.map(({ operation, calls, ns }) => {
    return {
      operation,
      nsPerOp: Math.round(quantile(ns, 0.1)),
      medianNs: Math.round(quantile(ns, 0.5)),
      blocks: ns.length,
      blockSize: calls,
      sink,
    };
  });
}
