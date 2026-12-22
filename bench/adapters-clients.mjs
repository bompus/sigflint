// Signing cores of S3 clients, with decoded object keys rather than serialized URLs.
// Source dependencies are pinned because lean-s3 and tiny-oss do not export their cores. The TypeScript cores run from bundles
// that compat/build-clients.mjs compiles (run it first), so Node and Bun load the same JavaScript: Node does not strip types under node_modules.
import { readFileSync } from 'node:fs';
import { CREDS, REGION, payloadHash } from './adapters.mjs';
/** @typedef {import('./screen.mjs').CorpusCase} CorpusCase */
/** @typedef {import('./adapters.mjs').Adapter} Adapter */

/** @param {string} path */
const source = (path) => new URL(`node_modules/${path}`, import.meta.url).href;
/** @param {string} name the bundle compat/build-clients.mjs wrote */
const compiled = (name) => new URL(`compat/compiled/${name}.mjs`, import.meta.url).href;
/** @param {string} name */
const version = (name) =>
  JSON.parse(readFileSync(new URL(source(`${name}/package.json`)), 'utf8')).version;
/** @param {CorpusCase} c */
const stamp = (c) => /** @type {CorpusCase & { stamp?: string }} */ (c).stamp ?? '20130524T000000Z';
/** @type {WeakMap<object, Date>} */
const dates = new WeakMap();
/**
 * The signing time, parsed once per case: a client reads its clock, it does not parse a date.
 * @param {CorpusCase} c
 */
function date(c) {
  let got = dates.get(c);
  if (!got) {
    got = new Date(
      stamp(c).replace(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/, '$1-$2-$3T$4:$5:$6Z'),
    );
    dates.set(c, got);
  }
  return got;
}
/**
 * The decoded key and query pairs come from the reference canonical request, which a caller of these clients already holds
 * as a key and options. They are parsed once per case so the timed call holds only each client's own signing work.
 * @type {WeakMap<object, { key: string, pairs: [string, string][], query: Record<string, string>, rawQuery: string, host: string, origin: string }>}
 */
const inputs = new WeakMap();
/** @param {CorpusCase} c */
function input(c) {
  let got = inputs.get(c);
  if (!got) {
    const [, path, query] = c.canonical.split('\n');
    const key = decodeURIComponent(/** @type {string} */ (path).slice(1));
    const pairs = [...new URLSearchParams(query)];
    const url = new URL(c.href);
    got = {
      key,
      pairs,
      query: Object.fromEntries(pairs),
      rawQuery: /** @type {string} */ (query),
      host: url.host,
      origin: url.origin,
    };
    inputs.set(c, got);
  }
  return got;
}
const ignored = new Set(['authorization', 'content-length', 'content-type', 'user-agent']);
export const tinyIgnored = new Set([...ignored, 'presigned-expires', 'expect', 'x-amzn-trace-id']);
/** @param {CorpusCase} c */
function unsupported(c) {
  if (Object.keys(c.headers).some((h) => ignored.has(h.toLowerCase()))) {
    return 'header excluded by client';
  }
  const { pairs } = input(c);
  if (new Set(pairs.map(([k]) => k)).size !== pairs.length) {
    return 'repeated query name';
  }
  return null;
}
/** @param {CorpusCase} c */
const payload = (c) => (c.unsigned ? 'UNSIGNED-PAYLOAD' : payloadHash(c.body));
/**
 * @param {CorpusCase} c
 * @param {string} hash the payload hash, computed once per call by the caller
 */
const headers = (c, hash) => ({
  host: input(c).host,
  'x-amz-date': stamp(c),
  'x-amz-content-sha256': hash,
  ...(c.token ? { 'x-amz-security-token': c.token } : {}),
  ...c.headers,
});

/**
 * @param {string[]} [only] client ids to load (s3mini, tiny-oss, lean-s3, s3-lite-client, fast-s3); without it all five load. A memory or
 * import-time process loads just its own client, so it carries none of the others.
 * @returns {Promise<Adapter[]>}
 */
export async function loadClientAdapters(only) {
  /** @param {string} k */
  const want = (k) => !only || only.includes(k);
  /** @type {Adapter[]} */
  const adapters = [];
  if (want('s3mini')) {
    const { S3mini } = await import('s3mini');
    const { uriResourceEscape } = await import(compiled('s3mini-utils'));
    /** @type {Map<string, InstanceType<typeof S3mini>>} */
    const s3miniClients = new Map();
    adapters.push({
      id: 's3mini',
      label: 's3mini signing core',
      kind: 'async',
      version: version('s3mini'),
      unsupported: (c) =>
        !c.unsigned ? 'signed payload' : unsupported(/** @type {CorpusCase} */ (c)),
      async sign(c) {
        const { key, query } = input(/** @type {CorpusCase} */ (c));
        // No request is sent: _sign is the installed client's internal signer. A caller builds the client once.
        const { origin } = input(/** @type {CorpusCase} */ (c));
        const region = c.region ?? REGION;
        const clientKey = `${origin}|${region}`;
        let client = s3miniClients.get(clientKey);
        if (!client) {
          client = new S3mini({ ...CREDS, endpoint: origin, region });
          s3miniClients.set(clientKey, client);
        }
        const signer =
          /** @type {{ _sign: (...args: any[]) => Promise<{ headers: Record<string, string> }> }} */ (
            /** @type {unknown} */ (client)
          );
        const result = await signer._sign(c.method, uriResourceEscape(key), query, {
          ...(c.token ? { 'x-amz-security-token': c.token } : {}),
          ...c.headers,
        });
        return /** @type {string} */ (result.headers.authorization).slice(-64);
      },
    });
  }
  if (want('tiny-oss')) {
    const { getAwsSignature, awsUriEscapePath } = await import(compiled('tiny-oss'));
    adapters.push({
      id: 'tiny-oss',
      label: 'tiny-oss signing core',
      kind: 'sync',
      version: version('tiny-oss'),
      unsupported: (c) => {
        if (Object.keys(c.headers).some((h) => tinyIgnored.has(h.toLowerCase()))) {
          return 'header excluded by client';
        }
        return null;
      },
      sign(c) {
        const { key, pairs } = input(/** @type {CorpusCase} */ (c));
        const hash = payload(/** @type {CorpusCase} */ (c));
        const query = /** @type {Record<string, string | string[]>} */ (Object.create(null));
        for (const [k, v] of pairs) {
          query[k] = k in query ? [...[/** @type {string | string[]} */ (query[k])].flat(), v] : v;
        }
        return getAwsSignature({
          method: c.method,
          pathname: '/' + awsUriEscapePath(key),
          query,
          headers: headers(/** @type {CorpusCase} */ (c), hash),
          ...CREDS,
          region: c.region ?? REGION,
          payloadHash: hash,
          date: stamp(/** @type {CorpusCase} */ (c)),
        }).signature;
      },
    });
  }
  if (want('lean-s3')) {
    const {
      getAuthorizationHeader,
      buildRequestUrl,
      prepareHeadersForSigning,
      encodeURIComponentExtended,
      getAmzDate,
      KeyCache,
    } = await import(compiled('lean-s3'));
    const cache = new KeyCache();
    adapters.push({
      id: 'lean-s3',
      label: 'lean-s3 signing core',
      kind: 'sync',
      version: version('lean-s3'),
      unsupported: () => null,
      sign(c) {
        const { key, pairs } = input(/** @type {CorpusCase} */ (c));
        const hash = payload(/** @type {CorpusCase} */ (c));
        const url = buildRequestUrl(
          input(/** @type {CorpusCase} */ (c)).origin + '/{bucket}',
          '',
          c.region ?? REGION,
          key,
        );
        // Its core accepts an already sorted, encoded query. This does not test its operation-specific query builders.
        const query = pairs
          .map(([k, v]) => `${encodeURIComponentExtended(k)}=${encodeURIComponentExtended(v)}`)
          .join('&');
        return getAuthorizationHeader(
          cache,
          c.method,
          url.pathname,
          query,
          getAmzDate(date(/** @type {CorpusCase} */ (c))),
          prepareHeadersForSigning(headers(/** @type {CorpusCase} */ (c), hash)),
          c.region ?? REGION,
          hash,
          CREDS.accessKeyId,
          CREDS.secretAccessKey,
        ).slice(-64);
      },
    });
  }
  if (want('s3-lite-client')) {
    const { signV4 } = await import(source('@bradenmacdonald/s3-lite-client/signing.js'));
    adapters.push({
      id: 's3-lite-client',
      label: 's3-lite-client signing core',
      kind: 'async',
      version: version('@bradenmacdonald/s3-lite-client'),
      unsupported: () => null,
      async sign(c) {
        const { key, rawQuery: query } = input(/** @type {CorpusCase} */ (c));
        const hash = payload(/** @type {CorpusCase} */ (c));
        return (
          await signV4({
            method: c.method,
            path: '/' + key + (query ? '?' + query : ''),
            headers: new Headers(headers(/** @type {CorpusCase} */ (c), hash)),
            date: date(/** @type {CorpusCase} */ (c)),
            region: c.region ?? REGION,
            accessKey: CREDS.accessKeyId,
            secretKey: CREDS.secretAccessKey,
          })
        ).slice(-64);
      },
    });
  }
  if (want('fast-s3')) {
    // The package exports only its client, so its signer is loaded by file from the installed package.
    const { Signer } = await import(source('@platformatic/fast-s3/dist/signer.js'));
    const { encode, encodePath } = await import(source('@platformatic/fast-s3/dist/serde.js'));
    /** @type {Map<string, { sign(input: object): void }>} */
    const signers = new Map();
    adapters.push({
      id: 'fast-s3',
      label: 'fast-s3 signing core',
      kind: 'sync',
      version: version('@platformatic/fast-s3'),
      unsupported: () => null,
      sign(c) {
        const { key, pairs, host } = input(/** @type {CorpusCase} */ (c));
        const region = c.region ?? REGION;
        // Its client keeps one signer per region and service.
        let signer = signers.get(region);
        if (!signer) {
          signer = /** @type {{ sign(input: object): void }} */ (new Signer(region, 's3'));
          signers.set(region, signer);
        }
        // Its core takes lowercase header names in a flat list and an already sorted, encoded query. It adds the date, payload hash and token itself.
        const list = ['host', host];
        for (const name of Object.keys(c.headers)) {
          list.push(name.toLowerCase(), /** @type {string} */ (c.headers[name]));
        }
        signer.sign({
          method: c.method,
          path: '/' + encodePath(key),
          query: pairs.map(([k, v]) => `${encode(k)}=${encode(v)}`).join('&'),
          headers: list,
          payloadHash: payload(/** @type {CorpusCase} */ (c)),
          credentials: c.token ? { ...CREDS, sessionToken: c.token } : CREDS,
          time: date(/** @type {CorpusCase} */ (c)).getTime(),
        });
        return /** @type {string} */ (list.at(-1)).slice(-64);
      },
    });
  }
  return adapters;
}

export const CLIENT_IDS = new Set(['s3mini', 'tiny-oss', 'lean-s3', 's3-lite-client', 'fast-s3']);
/**
 * The one adapter a memory or import-time process measures: a client's own signing core, or an older library through loadAdapters.
 * @param {string} oursPath
 * @param {string} candidate
 * @returns {Promise<Adapter[]>}
 */
export async function loadCandidate(oursPath, candidate) {
  if (CLIENT_IDS.has(candidate)) {
    return loadClientAdapters([candidate]);
  }
  const { loadAdapters } = await import('./adapters.mjs');
  return loadAdapters(oursPath, null, [candidate]);
}
