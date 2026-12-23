// Whether a library may be timed on a request: its signature is checked at two times, because an adapter that mixes the clock with a fixed date is right only
// while the clock is frozen at that date.

/** The time of the S3 requests in test/corpus.json. */
export const FIXED_ISO = '2013-05-24T00:00:00.000Z';

/** The second time, on another day than every request of the corpus. */
const LATER = '2026-11-05T06:07:08.000Z';

/** Thrown by an adapter for a request its library cannot express; any other error is a fault. */
export class Unsupported extends Error {}

// freezes `new Date()` and Date.now() for libraries that read the clock themselves
/** @param {string} [iso] */
export function freezeClock(iso = FIXED_ISO) {
  const RealDate = globalThis.Date;
  // a cast: the subclass has no call signature (Date() without new), which DateConstructor declares
  globalThis.Date = /** @type {DateConstructor} */ (
    /** @type {unknown} */ (
      class extends RealDate {
        /** @param {...any} a */
        constructor(...a) {
          super(.../** @type {[string]} */ (a.length === 0 ? [iso] : a));
        }
        /** @override */
        static now() {
          return RealDate.parse(iso);
        }
      }
    )
  );
  return () => {
    globalThis.Date = RealDate;
  };
}

/**
 * @template T
 * @param {string} iso
 * @param {() => T | Promise<T>} call
 */
async function at(iso, call) {
  const restore = freezeClock(iso);
  try {
    return await call();
  } finally {
    restore();
  }
}

/**
 * Signs with the clock frozen at the reference's time, which must give the reference signature, and again at a later time, which must give what Sigflint
 * signs then; an adapter that is given a fixed date returns the reference again. An adapter wrong at the later time only is a fault in the benchmark, so it throws.
 * @param {() => any} call returns the signature, or a promise of it
 * @param {{ sig: string, stamp: string, own?: () => any }} reference the signature, its time, and Sigflint's call for the same request; without that only the first time is checked
 * @returns {Promise<'ok' | 'wrong-result' | 'unsupported'>}
 */
export async function admission(call, { sig, stamp, own }) {
  let got;
  try {
    got = await at(stamp, call);
  } catch (e) {
    if (e instanceof Unsupported) {
      return 'unsupported';
    }
    throw e;
  }
  if (got !== sig) {
    return 'wrong-result';
  }
  if (own) {
    const later = await at(LATER, call);
    if (later !== sig && later !== (await at(LATER, own))) {
      throw new Error('right at the time of the reference and wrong at another one');
    }
  }
  return 'ok';
}
