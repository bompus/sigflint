// Times JavaScript operations side by side.

/** Length of one timed block, and how many blocks each operation gets. */
const BLOCK_MS = 4;
const BLOCKS = 60;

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
  /** @param {T} operation @param {number} calls */
  const block = async ({ call, isSync }, calls) => {
    const start = performance.now();
    if (isSync) {
      for (let i = 0; i < calls; i++) {
        sink += /** @type {string} */ (call()).length;
      }
    } else {
      for (let i = 0; i < calls; i++) {
        sink += (await call()).length;
      }
    }
    return performance.now() - start;
  };
  const state = operations.map((operation) => ({
    operation,
    calls: 1,
    ns: /** @type {number[]} */ ([]),
  }));
  // warm-up: grow each block to BLOCK_MS, then settle its size over a few more passes while the compilers finish
  for (const s of state) {
    while ((await block(s.operation, s.calls)) < BLOCK_MS) {
      s.calls *= 2;
    }
  }
  for (let pass = 0; pass < 25; pass++) {
    for (const s of state) {
      const ms = await block(s.operation, s.calls);
      s.calls = Math.max(1, Math.round((s.calls * BLOCK_MS) / Math.max(ms, BLOCK_MS / 8)));
    }
  }
  for (let pass = 0; pass < BLOCKS; pass++) {
    const turn = pass % state.length;
    const order = [...state.slice(turn), ...state.slice(0, turn)];
    for (const s of pass % 2 ? order.reverse() : order) {
      s.ns.push(((await block(s.operation, s.calls)) * 1e6) / s.calls);
    }
  }
  /** @param {number[]} values @param {number} share */
  const quantile = (values, share) =>
    /** @type {number} */ (values.toSorted((a, b) => a - b)[Math.floor(share * values.length)]);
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
