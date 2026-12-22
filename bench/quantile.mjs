/**
 * The nearest-rank quantile: of 60 values the 0.1 quantile is the 6th smallest, the slowest of the fastest tenth.
 * @param {number[]} values
 * @param {number} share above 0, at most 1
 */
export const quantile = (values, share) =>
  /** @type {number} */ (values.toSorted((a, b) => a - b)[Math.ceil(share * values.length) - 1]);
