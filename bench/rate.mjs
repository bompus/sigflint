/**
 * A sequential time per call as calls per second, rounded to significant digits ("948,000").
 * @param {number} ns nanoseconds per call, from a saved result
 * @param {number} [digits]
 */
export const fmtRate = (ns, digits = 3) =>
  Number((1e9 / ns).toPrecision(digits)).toLocaleString('en-US');

/** The noise bands of several workloads as '3%' or '3% to 7%'. @param {number[]} bands */
export const fmtBands = (bands) => {
  const [low, high] = [Math.min(...bands).toFixed(0), Math.max(...bands).toFixed(0)];
  return low === high ? `${low}%` : `${low}% to ${high}%`;
};
