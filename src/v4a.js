// SigV4a (multi-region): ECDSA P-256 instead of HMAC, a credential scope without the region, and the region set as a signed header (or a query parameter when
// presigning). The runtime entries supply the ECDSA primitive. Nothing in the symmetric path imports this file.
import { plainHeaders, prepare, payloadHashOf, stringToSign, authorize } from './base.js';
import { preparePresign, presignedUrl, encodeQueryPart } from './presign.js';

/** @type {import('./base.js').Scheme} */
export const asymmetric = {
  algorithm: 'AWS4-ECDSA-P256-SHA256',
  scope: (date, _region, service) => `${date}/${service}/aws4_request`,
};

/** @param {import('./base.js').SignRequest} request */
function regionSetOf(request) {
  const regionSet = request.regionSet;
  if (typeof regionSet !== 'string' || regionSet === '') {
    throw new TypeError("SigV4a needs request.regionSet, for example 'us-east-1,us-west-2' or '*'");
  }
  return regionSet;
}

/**
 * The request with the region set added as a signed header; `regionSet` is 'us-east-1,us-west-2' or '*'.
 * @param {import('./base.js').SignRequest} request
 */
export const withRegionSet = (request) => ({
  ...request,
  signHeaders: { ...plainHeaders(request.signHeaders), 'x-amz-region-set': regionSetOf(request) },
});

/** @param {import('./base.js').SignRequest} request */
export const regionSetQuery = (request) =>
  `&X-Amz-Region-Set=${encodeQueryPart(regionSetOf(request))}`;

// 4-byte counter 1, label, 0x00, the access key id, the external counter, 256 as 4 bytes
/**
 * @param {string} accessKeyId
 * @param {number} counter
 */
export const kdfInput = (accessKeyId, counter) =>
  `\0\0\0\x01AWS4-ECDSA-P256-SHA256\0${accessKeyId}${String.fromCharCode(counter)}\0\0\x01\0`;

/**
 * The private scalar (HMAC output + 1) when the HMAC output is at most the curve order minus 2, else undefined.
 * @param {Uint8Array} k
 */
export function scalarFrom(k) {
  const nMinusTwo = 0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc63254fn;
  let c = 0n;
  for (let i = 0; i < 32; i++) {
    c = (c << 8n) | BigInt(/** @type {number} */ (k[i]));
  }
  if (c > nMinusTwo) {
    return undefined;
  }
  c += 1n;
  const d = new Uint8Array(32);
  for (let i = 31; i >= 0; i--, c >>= 8n) {
    d[i] = Number(c & 0xffn);
  }
  return d;
}

/** The SigV4a private key: the P-256 scalar derived from the secret key by the counter-mode HMAC construction in the AWS documentation (32 bytes, big-endian).
 * @param {import('./base.js').Primitives['hmac']} hmac
 * @param {string} accessKeyId
 * @param {string} secretAccessKey
 */
export function deriveP256(hmac, accessKeyId, secretAccessKey) {
  for (let counter = 1; counter < 128; counter++) {
    const d = scalarFrom(hmac('AWS4A' + secretAccessKey, kdfInput(accessKeyId, counter)));
    if (d !== undefined) {
      return d;
    }
  }
  throw new Error('no SigV4a key for these credentials');
}

/**
 * @typedef {Pick<import('./base.js').Primitives, 'hexHash' | 'hmac'> & { ecdsa: ReturnType<typeof import('./ecdsa-node.js').createEcdsa> }} AsymmetricPrimitives
 */

/**
 * The synchronous entries' SigV4a header signer.
 * @param {AsymmetricPrimitives} primitives
 * @returns {(request: import('./base.js').SignRequest, credentials: import('./base.js').Credentials) => import('./base.js').SigV4aHeaders}
 */
export function createSignerV4a({ hexHash, hmac, ecdsa }) {
  return function getAuthHeadersV4a(request, credentials) {
    const prepared = prepare(
      withRegionSet(request),
      credentials,
      payloadHashOf(request, hexHash),
      asymmetric,
    );
    return authorize(
      prepared,
      credentials.accessKeyId,
      ecdsa(credentials, stringToSign(prepared, hexHash(prepared.canonicalRequest)), hmac),
    );
  };
}

/**
 * @param {AsymmetricPrimitives} primitives
 * @returns {(request: import('./base.js').SignRequest, credentials: import('./base.js').Credentials) => string}
 */
export function createPresignerV4a({ hexHash, hmac, ecdsa }) {
  return function presignV4a(request, credentials) {
    const prepared = preparePresign(
      request,
      credentials,
      payloadHashOf(request, hexHash),
      asymmetric,
      regionSetQuery(request),
    );
    return presignedUrl(
      prepared,
      ecdsa(credentials, stringToSign(prepared, hexHash(prepared.canonicalRequest)), hmac),
    );
  };
}
