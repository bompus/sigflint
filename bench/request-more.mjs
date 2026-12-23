import { CREDS, queryOf } from './adapters.mjs';
const { SignatureV4 } = await import('@smithy/signature-v4');
const { HttpRequest } = await import('@smithy/protocol-http');
const { Hash } = await import('@smithy/hash-node');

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
 * @property {URL} [url] the parsed href, cached by urlOf()
 */
/** @typedef {(c: MCase) => string | null | Promise<string | null>} Signer returns the signature, or throws Unsupported when the library cannot express the case */
/** @param {MCase} c */
const creds = (c) => (c.token ? { ...CREDS, sessionToken: c.token } : CREDS);
/** @param {MCase} c */
const hdrs = (c) => ({
  ...c.headers,
  ...(c.unsigned ? { 'x-amz-content-sha256': 'UNSIGNED-PAYLOAD' } : {}),
});
/**
 * Parsed once per case, for the libraries that take a host and a path.
 * @param {MCase} c
 */
const urlOf = (c) => (c.url ??= new URL(c.href));
const signatureName = 'X-Amz-Signature=';
/** @param {string} url a presigned URL or its path */
const sigFromUrl = (url) => {
  const at = url.indexOf(signatureName) + signatureName.length;
  return url.slice(at, at + 64);
};
/**
 * The lifetime as the query parameter that aws4, aws4fetch and aws-sig read it from.
 * @param {string} url a URL or a path
 * @param {number | undefined} seconds
 */
const withExpires = (url, seconds) =>
  `${url}${url.includes('?') ? '&' : '?'}X-Amz-Expires=${seconds}`;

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
 * @param {{ headers?: Record<string, string> }} [extra]
 */
const smithyReq = (c, extra = {}) => {
  const u = urlOf(c);
  return new HttpRequest({
    method: c.method,
    protocol: u.protocol,
    hostname: u.hostname,
    port: u.port ? Number(u.port) : undefined,
    path: u.pathname,
    query: { ...queryOf(c) },
    headers: { host: u.host, ...hdrs(c) },
    body: c.body ?? undefined,
    ...extra,
  });
};

export { creds, hdrs, urlOf, sigFromUrl, withExpires, smithyFor, smithyReq };
