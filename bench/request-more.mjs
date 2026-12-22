const { SignatureV4 } = await import('@smithy/signature-v4');
const { HttpRequest } = await import('@smithy/protocol-http');
const { Hash } = await import('@smithy/hash-node');

const CREDS = {
  accessKeyId: 'AKIAIOSFODNN7EXAMPLE',
  secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
};
/**
 * A case of test/corpus-general.json (header signing) or test/corpus-presign.json (presigned URLs).
 * @typedef {object} MCase
 * @property {string} id
 * @property {string} service
 * @property {string} region
 * @property {string} method
 * @property {string} href
 * @property {Record<string, string>} headers
 * @property {string | null} [body]
 * @property {boolean} [unsigned]
 * @property {string | null} [token]
 * @property {string} stamp
 * @property {number} [expires]
 * @property {string} [kind]
 * @property {string} [mode]
 * @property {string} sig
 * @property {URL} [url] the parsed href, cached by speed-together.mjs
 */
/** @typedef {(c: MCase) => string | null | Promise<string | null>} Signer returns the signature, or throws when the library cannot express the case */
/** @param {MCase} c */
const creds = (c) => (c.token ? { ...CREDS, sessionToken: c.token } : CREDS);
/** @param {MCase} c */
const hdrs = (c) => ({
  ...c.headers,
  ...(c.unsigned ? { 'x-amz-content-sha256': 'UNSIGNED-PAYLOAD' } : {}),
});
/** @param {string} u */
const sigFromUrl = (u) => new URL(u, 'https://x').searchParams.get('X-Amz-Signature');
/**
 * @param {string} href
 * @param {number | undefined} n
 */
const withExpires = (href, n) => {
  const u = new URL(href);
  u.searchParams.set('X-Amz-Expires', String(n));
  return u;
};

const smithyCache = new Map();
/** @param {MCase} c */
const smithyFor = (c) => {
  const k = `${c.service}|${c.region}|${c.token ?? ''}`;
  if (!smithyCache.has(k)) {
    smithyCache.set(
      k,
      new SignatureV4({
        credentials: creds(c),
        region: c.region,
        service: c.service,
        sha256: Hash.bind(null, 'sha256'),
        applyChecksum: c.service === 's3',
        uriEscapePath: c.service !== 's3',
      }),
    );
  }
  return smithyCache.get(k);
};
/**
 * @param {MCase} c
 * @param {URL} u
 * @param {{ headers?: Record<string, string> }} [extra]
 */
const smithyReq = (c, u, extra = {}) => {
  /** @type {Record<string, string | string[]>} */
  const query = {};
  for (const [k, v] of u.searchParams) {
    query[k] =
      k in query
        ? /** @type {string[]} */ ([]).concat(/** @type {string | string[]} */ (query[k]), v)
        : v;
  }
  return new HttpRequest({
    method: c.method,
    protocol: u.protocol,
    hostname: u.hostname,
    port: u.port ? Number(u.port) : undefined,
    path: u.pathname,
    query,
    headers: { host: u.host, ...hdrs(c) },
    body: c.body ?? undefined,
    ...extra,
  });
};

export { CREDS, creds, hdrs, sigFromUrl, withExpires, smithyFor, smithyReq };
