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
// the key used last is checked first, which skips building the lookup string on repeated calls
let lastAccessKeyId = '';
let lastSecret = '';
/** @type {crypto.KeyObject | undefined} */
let lastKey;
/**
 * @param {crypto.KeyObject} key
 * @param {string} text
 */
const signDer = (key, text) => crypto.sign('sha256', text, key).toString('hex'); // DER is the default for an EC key

/**
 * @param {import('./base.js').Credentials} credentials
 * @param {string} text
 * @param {import('./base.js').Primitives['hmac']} hmac
 */
export function ecdsa(credentials, text, hmac) {
  const { accessKeyId, secretAccessKey } = credentials;
  if (lastKey !== undefined && accessKeyId === lastAccessKeyId && secretAccessKey === lastSecret) {
    return signDer(lastKey, text);
  }
  const id = `${accessKeyId}/${secretAccessKey}`;
  let key = keys.get(id);
  if (key === undefined) {
    key = privateKey(deriveP256(hmac, accessKeyId, secretAccessKey));
    if (keys.size >= 1000) {
      keys.delete(/** @type {string} */ (keys.keys().next().value));
    }
    keys.set(id, key);
  }
  lastAccessKeyId = accessKeyId;
  lastSecret = secretAccessKey;
  lastKey = key;
  return signDer(key, text);
}
