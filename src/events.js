// Event streams (Transcribe, Lex, Bedrock, Kinesis, ...): each message is wrapped in an outer message that carries a :date and a :chunk-signature header.
import { amzDatetime } from './base.js';
import { seedOf, utf8 } from './chunks.js';

/** @type {Int32Array | undefined} */
let crcTable;
/**
 * @param {Uint8Array} bytes
 * @param {number} start
 * @param {number} end
 */
function crc32Loop(bytes, start, end) {
  if (crcTable === undefined) {
    crcTable = new Int32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) {
        c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      }
      crcTable[n] = c;
    }
  }
  let crc = -1;
  for (let i = start; i < end; i++) {
    crc =
      /** @type {number} */ (crcTable[(crc ^ /** @type {number} */ (bytes[i])) & 255]) ^
      (crc >>> 8);
  }
  return ~crc >>> 0;
}

/** @typedef {typeof crc32Loop} Crc32 */

/** @type {Crc32 | undefined} */
let crc32;
// zlib's CRC-32 is about 10 times as fast as the loop on a 4 KiB message on Node.js and 100 times on Bun. It is looked up on the first event, so importing
// a signer does not load zlib, and browsers and Workers without it use the loop.
/** @returns {Crc32} */
function findCrc32() {
  const native = /** @type {any} */ (globalThis).process?.getBuiltinModule?.('node:zlib')?.crc32;
  return typeof native === 'function'
    ? (bytes, start, end) => native(bytes.subarray(start, end))
    : crc32Loop;
}

/** @param {number} code - of a lowercase hex digit */
const nibble = (code) => (code > 96 ? code - 87 : code - 48);

// the fixed bytes of the two headers: name length, name, value type (8 is a timestamp, 6 is bytes), and for bytes the value length, 32
const datePrefix = /* @__PURE__ */ utf8.encode('\x05:date\x08');
const signaturePrefix = /* @__PURE__ */ utf8.encode('\x10:chunk-signature\x06\0\x20');

/**
 * The :date header of an event: name, type 8 (timestamp), milliseconds since the epoch as 8 bytes. The bytes are written one by one, because on Node.js a
 * DataView moves so small an array out of the JavaScript heap, which costs more than hashing it.
 * @param {number} ms
 * @param {Uint8Array} [out] - 15 bytes to write it in
 */
export function dateHeader(ms, out = new Uint8Array(15)) {
  const time = Math.floor(ms);
  const high = Math.floor(time / 0x100000000);
  out.set(datePrefix);
  for (let i = 0; i < 4; i++) {
    out[7 + i] = high >>> (24 - 8 * i);
    out[11 + i] = time >>> (24 - 8 * i);
  }
  return out;
}

/**
 * The signed event: prelude, the :date and :chunk-signature headers, the inner message as payload, checksums.
 * @param {Uint8Array} dateBytes
 * @param {string} signatureHex
 * @param {Uint8Array} inner
 */
export function frameEvent(dateBytes, signatureHex, inner) {
  crc32 ??= findCrc32();
  const headersLength = dateBytes.length + 52;
  const out = new Uint8Array(16 + headersLength + inner.length);
  const view = new DataView(out.buffer);
  view.setUint32(0, out.length);
  view.setUint32(4, headersLength);
  view.setUint32(8, crc32(out, 0, 8));
  out.set(dateBytes, 12);
  let at = 12 + dateBytes.length;
  out.set(signaturePrefix, at);
  at += signaturePrefix.length;
  for (let i = 0; i < 32; i++) {
    out[at + i] =
      (nibble(signatureHex.charCodeAt(2 * i)) << 4) | nibble(signatureHex.charCodeAt(2 * i + 1));
  }
  at += 32;
  out.set(inner, at);
  view.setUint32(out.length - 4, crc32(out, 0, out.length - 4));
  return out;
}

/**
 * @param {string} datetime
 * @param {string} scope
 * @param {string} previous
 * @param {string} headersHash
 * @param {string} payloadHash
 */
export const eventStringToSign = (datetime, scope, previous, headersHash, payloadHash) =>
  `AWS4-HMAC-SHA256-PAYLOAD\n${datetime}\n${scope}\n${previous}\n${headersHash}\n${payloadHash}`;
/**
 * @param {number} ms
 * @param {string} region
 * @param {string} service
 */
export const eventScope = (ms, region, service) => {
  const datetime = amzDatetime(ms);
  return {
    datetime,
    scope: `${datetime.slice(0, 8)}/${region}/${service}/aws4_request`,
    date: datetime.slice(0, 8),
  };
};

/**
 * @typedef {Object} EventSigner
 * @property {(message: Uint8Array, now?: number) => Uint8Array} sign - the signed event to send for one encoded message
 */

/**
 * @param {import('./base.js').Primitives} primitives
 * @returns {(authHeaders: import('./base.js').SigV4Headers, credentials: import('./base.js').Credentials) => EventSigner}
 */
export function createEventSigner({ hexHash, hmacHex, getSigningKey }) {
  return function eventSigner(authHeaders, credentials) {
    const seed = seedOf(authHeaders);
    let previous = seed.signature;
    const header = new Uint8Array(15); // written again for every event
    return {
      sign(message, now = Date.now()) {
        const { datetime, scope, date } = eventScope(now, seed.region, seed.service);
        dateHeader(now, header);
        previous = hmacHex(
          getSigningKey(credentials.secretAccessKey, date, seed.region, seed.service),
          eventStringToSign(datetime, scope, previous, hexHash(header), hexHash(message)),
        );
        return frameEvent(header, previous, message);
      },
    };
  };
}
