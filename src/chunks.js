// aws-chunked uploads (x-amz-content-sha256: STREAMING-AWS4-HMAC-SHA256-PAYLOAD[-TRAILER]): every chunk is signed with the previous signature, starting from the
// one in the request's authorization header. The pure helpers are shared by the synchronous entries (createChunkSigner) and the WebCrypto one.
import { emptyBodyHash as emptyHash, requireKey } from './base.js';

export const utf8 = /* @__PURE__ */ new TextEncoder();

/**
 * The seed signature, timestamp and scope of a signed request, from the headers getAuthHeaders returned.
 * @param {import('./base.js').SigV4Headers} authHeaders
 */
export function seedOf(authHeaders) {
  const auth = authHeaders.authorization;
  if (typeof auth !== 'string' || !auth.startsWith('AWS4-HMAC-SHA256 ')) {
    throw new TypeError(
      'authHeaders must be the headers getAuthHeaders returned (a SigV4a signature cannot start a chunk or event stream)',
    );
  }
  const scope = auth.slice(auth.indexOf('Credential=') + 11, auth.indexOf(',')).split('/'); // access key, date, region, service, aws4_request
  return {
    signature: auth.slice(auth.lastIndexOf('Signature=') + 10),
    datetime: /** @type {string} */ (authHeaders['x-amz-date']),
    date: /** @type {string} */ (scope[1]),
    region: /** @type {string} */ (scope[2]),
    service: /** @type {string} */ (scope[3]),
    scope: scope.slice(1).join('/'),
  };
}

/**
 * The string to sign of a chunk, event or trailer up to the previous signature.
 * @param {'PAYLOAD' | 'TRAILER'} kind
 * @param {string} datetime
 * @param {string} scope
 */
export const streamPrefix = (kind, datetime, scope) =>
  `AWS4-HMAC-SHA256-${kind}\n${datetime}\n${scope}\n`;
/**
 * The rest of a chunk's string to sign.
 * @param {string} previous
 * @param {string} payloadHash
 */
export const chunkRest = (previous, payloadHash) => `${previous}\n${emptyHash}\n${payloadHash}`;

/** Trailing headers in canonical form: lowercase names in name order, each line ending in a newline. A line break in a name or value would start another trailer line, so it throws.
 * @param {Record<string, string>} trailers
 */
export function canonicalTrailers(trailers) {
  return Object.keys(trailers)
    .map(
      /** @returns {[string, string]} */ (name) => {
        const value = String(trailers[name]);
        if (/[\r\n]/.test(name) || /[\r\n]/.test(value)) {
          throw new TypeError('a trailer name or value cannot hold a line break');
        }
        return [name.toLowerCase(), value.trim()];
      },
    )
    .sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
    .map(([name, value]) => `${name}:${value}\n`)
    .join('');
}

/**
 * The bytes of one chunk on the wire: size in hex, signature, the data.
 * @param {string} signature
 * @param {Uint8Array} data
 */
export function frameChunk(signature, data) {
  const head = `${data.length.toString(16)};chunk-signature=${signature}\r\n`; // ASCII: the signature is hex
  const out = new Uint8Array(head.length + data.length + 2);
  utf8.encodeInto(head, out);
  out.set(data, head.length);
  out[out.length - 2] = 13;
  out[out.length - 1] = 10;
  return out;
}

/**
 * The last chunk (no data), with the signed trailing headers when there are any.
 * @param {string} signature
 * @param {string} [trailers] - canonical trailing headers
 * @param {string} [trailerSignature]
 */
export function frameEnd(signature, trailers, trailerSignature) {
  return utf8.encode(
    trailers === undefined
      ? `0;chunk-signature=${signature}\r\n\r\n`
      : `0;chunk-signature=${signature}\r\n${trailers.replace(/\n/g, '\r\n')}x-amz-trailer-signature:${trailerSignature}\r\n\r\n`,
  );
}

/**
 * @typedef {Object} ChunkSigner
 * @property {(data: Uint8Array) => Uint8Array} chunk - the bytes to send for one chunk of the body
 * @property {(trailers?: Record<string, string>) => Uint8Array} end - the last chunk, with the signed trailing headers when there are any
 */

/**
 * @param {import('./base.js').Primitives} primitives
 * @returns {(authHeaders: import('./base.js').SigV4Headers, credentials: import('./base.js').Credentials) => ChunkSigner}
 */
export function createChunkSigner({ hexHash, hmacHex, getSigningKey }) {
  return function chunkSigner(authHeaders, credentials) {
    const seed = seedOf(authHeaders);
    requireKey(credentials, 'secretAccessKey');
    const key = getSigningKey(credentials.secretAccessKey, seed.date, seed.region, seed.service);
    const prefix = streamPrefix('PAYLOAD', seed.datetime, seed.scope);
    let previous = seed.signature;
    /** @param {Uint8Array} data */
    const sign = (data) => (previous = hmacHex(key, prefix, chunkRest(previous, hexHash(data))));
    return {
      chunk: (data) => (data.length === 0 ? data : frameChunk(sign(data), data)), // a zero-length chunk would end the upload; it is not sent
      end(trailers) {
        const text = trailers === undefined ? undefined : canonicalTrailers(trailers); // before sign(), so a refused trailer leaves the chain where it was
        const signature = sign(new Uint8Array(0));
        if (text === undefined) {
          return frameEnd(signature);
        }
        const trailerSignature = hmacHex(
          key,
          streamPrefix('TRAILER', seed.datetime, seed.scope),
          `${signature}\n${hexHash(text)}`,
        );
        return frameEnd(signature, text, trailerSignature);
      },
    };
  };
}
