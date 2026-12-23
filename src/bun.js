// Bun: its own SHA-256 and HMAC, which are faster than node:crypto there.
import { createSigner, createKeys } from './base.js';
import { createPresigner } from './presign.js';
import { createSignerV4a, createPresignerV4a } from './v4a.js';
import { createEcdsa } from './ecdsa-node.js';
import { createChunkSigner } from './chunks.js';
import { createEventSigner } from './events.js';

const bun = /** @type {any} */ (globalThis).Bun;
// Loaded on first use, by SigV4a: importing it takes longer than starting up and signing the first request without it.
/** @type {typeof import('node:crypto') | undefined} */
let loaded;
const nodeCrypto = () => (loaded ??= process.getBuiltinModule('node:crypto'));

// the HMAC state for the signing key in use is built once and cloned for each signature
/** @type {Uint8Array | undefined} */
let baseKey;
/** @type {any} */
let base;
// the same with the start of the text in it
/** @type {string | undefined} */
let startPrefix;
/** @type {any} */
let start;

/**
 * @param {string | Uint8Array} key
 * @param {string} data
 */
const hmac = (key, data) =>
  typeof data === 'string'
    ? new bun.CryptoHasher('sha256', key).update(data).digest()
    : nodeCrypto().createHmac('sha256', key).update(data).digest(); // throws node:crypto's error for a region or service that is not a string
const getSigningKey = /* @__PURE__ */ createKeys(hmac);
/** @param {string | Uint8Array} data */
const hexHash = (data) => bun.SHA256.hash(data, 'hex');
const primitives = {
  hexHash,
  hmac,
  /**
   * @param {Uint8Array} key
   * @param {string} prefix
   * @param {string} rest
   */
  hmacHex: (key, prefix, rest) => {
    if (key !== baseKey) {
      baseKey = key;
      base = new bun.CryptoHasher('sha256', key);
      startPrefix = undefined;
    }
    if (prefix !== startPrefix) {
      // a prefix gets a state of its own only once it repeats
      startPrefix = prefix;
      start = undefined;
      return base
        .copy()
        .update(prefix + rest)
        .digest('hex');
    }
    start ??= base.copy().update(prefix);
    return start.copy().update(rest).digest('hex');
  },
  getSigningKey,
};

const ecdsa = /* @__PURE__ */ createEcdsa(nodeCrypto);
export const getAuthHeaders = /* @__PURE__ */ createSigner(primitives);
export const presign = /* @__PURE__ */ createPresigner(primitives);
export const getAuthHeadersV4a = /* @__PURE__ */ createSignerV4a({ hexHash, hmac, ecdsa });
export const presignV4a = /* @__PURE__ */ createPresignerV4a({ hexHash, hmac, ecdsa });
export const chunkSigner = /* @__PURE__ */ createChunkSigner(primitives);
export const eventSigner = /* @__PURE__ */ createEventSigner(primitives);
