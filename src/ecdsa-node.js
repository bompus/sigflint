// SigV4a's ECDSA P-256 for the entries that have node:crypto (Node, Deno, Bun). The key is rebuilt from the derived scalar; ECDH supplies the public point that a JWK needs.
import crypto from 'node:crypto';
import { deriveP256 } from './v4a.js';

/** @param {Uint8Array} bytes */
const b64url = (bytes) => Buffer.from(bytes).toString('base64url');

/** @param {Uint8Array} d */
function privateKey(d) {
  const ecdh = crypto.createECDH('prime256v1');
  ecdh.setPrivateKey(d);
  const point = ecdh.getPublicKey();
  return crypto.createPrivateKey({
    key: {
      kty: 'EC',
      crv: 'P-256',
      d: b64url(d),
      x: b64url(point.subarray(1, 33)),
      y: b64url(point.subarray(33)),
    },
    format: 'jwk',
  });
}

/** @type {Map<string, crypto.KeyObject>} */
const keys = /* @__PURE__ */ new Map();
/**
 * @param {import('./base.js').Credentials} credentials
 * @param {string} text
 * @param {import('./base.js').Primitives['hmac']} hmac
 */
export function ecdsa(credentials, text, hmac) {
  const id = `${credentials.accessKeyId}/${credentials.secretAccessKey}`;
  let key = keys.get(id);
  if (key === undefined) {
    key = privateKey(deriveP256(hmac, credentials.accessKeyId, credentials.secretAccessKey));
    if (keys.size >= 1000) {
      keys.delete(/** @type {string} */ (keys.keys().next().value));
    }
    keys.set(id, key);
  }
  return crypto.sign('sha256', text, { key, dsaEncoding: 'der' }).toString('hex');
}
