/**
 * A sequential time per call as calls per second, rounded to significant digits ("948,000").
 * @param {number} ns nanoseconds per call, from a saved result
 * @param {number} [digits]
 */
export const fmtRate = (ns, digits = 3) =>
  Number((1e9 / ns).toPrecision(digits)).toLocaleString('en-US');
