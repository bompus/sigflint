// Compare signatures against botocore at each case's fixed time. A throw counts as "cannot express", a different signature as "differs".
import { readFileSync } from 'node:fs';
import { freezeClock } from './admission.mjs';
import { header, presign } from './adapters-more.mjs';
/** @typedef {import('./request-more.mjs').MCase} MCase */
/** @typedef {import('./request-more.mjs').Signer} Signer */

/**
 * Prints how many cases each library signs the same as the reference.
 * @param {string} name
 * @param {Record<string, Signer>} impls
 * @param {MCase[]} corpus
 * @param {(c: MCase) => string} expected
 * @param {(c: MCase) => unknown} [filter]
 */
async function run(name, impls, corpus, expected, filter = () => true) {
  console.log(`\n${name}: ${corpus.filter(filter).length} cases`);
  const rows = [];
  for (const [lib, fn] of Object.entries(impls)) {
    let same = 0,
      differs = 0,
      cannot = 0,
      n = 0;
    /** @type {Record<string, number>} */
    const diffs = {},
      /** @type {Record<string, number>} */
      errs = {};
    for (const c of corpus.filter(filter)) {
      n++;
      const restore = freezeClock(
        c.stamp.replace(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/, '$1-$2-$3T$4:$5:$6Z'),
      );
      try {
        const got = await fn(c);
        if (got === expected(c)) {
          same++;
        } else {
          differs++;
          {
            const k =
              c.kind ??
              (c.mode ?? '') +
                (c.unsigned ? 'unsigned' : 'signed') +
                (c.token ? '+token' : '') +
                (Object.keys(c.headers).length ? '+hdrs' : '');
            diffs[k] = (diffs[k] ?? 0) + 1;
          }
        }
      } catch (e) {
        cannot++;
        errs[String(/** @type {Error} */ (e).message).slice(0, 50)] =
          (errs[String(/** @type {Error} */ (e).message).slice(0, 50)] ?? 0) + 1;
      } finally {
        restore();
      }
    }
    rows.push({ library: lib, same, differs, cannot, 'same %': +((100 * same) / n).toFixed(1) });
    if (process.env.VERBOSE) {
      console.log(' ', lib, JSON.stringify({ diffs, errs }));
    }
  }
  console.table(rows);
}
const general = JSON.parse(
  readFileSync(new URL('../test/corpus-general.json', import.meta.url), 'utf8'),
);
const pre = JSON.parse(
  readFileSync(new URL('../test/corpus-presign.json', import.meta.url), 'utf8'),
);
await run('any service, header signing', header, general, (c) => c.sig);
await run(
  'presigned URLs, any service but S3, payload signed',
  presign,
  pre,
  (c) => c.sig,
  (c) => c.service !== 's3' && !c.unsigned,
);
await run(
  'presigned URLs, any service but S3, caller opts out of payload signing',
  presign,
  pre,
  (c) => c.sig,
  (c) => c.service !== 's3' && c.unsigned,
);
await run(
  'presigned URLs, S3',
  presign,
  pre,
  (c) => c.sig,
  (c) => c.service === 's3',
);
