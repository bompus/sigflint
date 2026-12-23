// SigV4a's ECDSA P-256 for the entries that have node:crypto (Node, Deno, Bun). The key is rebuilt from the derived scalar; ECDH supplies the public point that a JWK needs.
import { remember, requireKey } from './base.js';
import { deriveP256 } from './v4a.js';

/** @typedef {typeof import('node:crypto')} Crypto */
/** @param {Uint8Array} bytes */
const b64url = (bytes) => Buffer.from(bytes).toString('base64url');

/**
 * @param {Crypto} crypto
 * @param {Uint8Array} d
 */
function privateKey(crypto, d) {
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

/**
 * @param {() => Crypto} getCrypto
 * @returns {(credentials: import('./base.js').Credentials, text: string, hmac: import('./base.js').Primitives['hmac']) => string}
 */
export function createEcdsa(getCrypto) {
  /** @type {Map<string, import('node:crypto').KeyObject>} */
  const keys = new Map();
  // the key used last is checked first, which skips building the lookup string on repeated calls
  let lastAccessKeyId = '';
  let lastSecret = '';
  /** @type {import('node:crypto').KeyObject | undefined} */
  let lastKey;
  return function ecdsa({ accessKeyId, secretAccessKey }, text, hmac) {
    const crypto = getCrypto();
    if (
      lastKey === undefined ||
      accessKeyId !== lastAccessKeyId ||
      secretAccessKey !== lastSecret
    ) {
      requireKey(secretAccessKey, 'secretAccessKey');
      const id = `${accessKeyId}/${secretAccessKey}`;
      let key = keys.get(id);
      if (key === undefined) {
        key = privateKey(crypto, deriveP256(hmac, accessKeyId, secretAccessKey));
        remember(keys, id, key);
      }
      lastAccessKeyId = accessKeyId;
      lastSecret = secretAccessKey;
      lastKey = key;
    }
    return crypto.sign('sha256', text, lastKey).toString('hex'); // DER is the default for an EC key
  };
}
