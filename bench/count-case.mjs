// The cases that count.mjs and metric.mjs measure. Run as a program it signs one of them many times, for count.mjs, which counts the instructions of this
// process: `<entry file> <case> <calls>`, in Node.js and in Bun, with the entry of any version. With 0 calls it does only what comes before them.
// The cases are what callers run most, and what has a path of its own in the code. Each must also run on the last release, so a new export gets its case
// after the release that adds it.

/** @typedef {typeof import('../index.d.ts')} Api */
/** @typedef {(call: number) => string | Uint8Array | object | Promise<string | Uint8Array | object>} Sign */

const NOW = Date.UTC(2026, 0, 15, 12);
const region = 'us-west-2';
const credentials = {
  accessKeyId: 'AKIAIOSFODNN7EXAMPLE',
  secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
};
const temporary = { ...credentials, sessionToken: 'IQoJb3JpZ2luX2VjEJr//'.repeat(20) };
const text = JSON.stringify({ TableName: 'cats', Key: { id: { S: 'x'.repeat(900) } } });
const bytes = new TextEncoder().encode(text);
const piece = new Uint8Array(8192).fill(97);

/** @param {number} call */
const object = (call) =>
  new URL(`https://my-bucket.s3.us-west-2.amazonaws.com/photos/2026/cat-${call % 1000}.jpg`);

/**
 * A GET of an object, with what the case changes in it.
 * @param {(call: number) => Partial<import('../index.d.ts').SignRequest>} change
 * @param {(call: number) => typeof temporary | typeof credentials} [keys]
 * @returns {(api: Api) => Sign}
 */
const headers =
  (change, keys = () => credentials) =>
  (api) =>
  (call) =>
    api.getAuthHeaders(
      { method: 'GET', url: object(call), region, now: NOW, ...change(call) },
      keys(call),
    );
/** The first case, which is also the first signature of a process. */
export const get = headers(() => ({}));
const list =
  'https://my-bucket.s3.us-west-2.amazonaws.com/?list-type=2&prefix=photos%2F2026%2F&delimiter=%2F&max-keys=100&start-after=cat%20';
const dynamodb = {
  method: 'POST',
  url: new URL('https://dynamodb.us-west-2.amazonaws.com/'),
  service: 'dynamodb',
  body: text,
  signHeaders: {
    'content-type': 'application/x-amz-json-1.0',
    'x-amz-target': 'DynamoDB_20120810.GetItem',
  },
};
const put = {
  method: 'PUT',
  body: bytes,
  signHeaders: { 'content-type': 'image/jpeg', 'x-amz-acl': 'private' },
};

/** @type {Record<string, (api: Api) => Sign | Promise<Sign>>} */
export const CASES = {
  'S3 GET': get,
  // what is kept within a second is made again
  'S3 GET, a second later each': headers((call) => ({ now: NOW + (call % 40_000) * 1000 })),
  'S3 GET, another key each': headers(
    () => ({}),
    (call) => ({ ...credentials, secretAccessKey: `${credentials.secretAccessKey}${call}` }),
  ),
  'S3 list, session token': headers(
    (call) => ({ url: new URL(`${list}${call % 1000}`) }),
    () => temporary,
  ),
  'S3 PUT, 1 KB': headers(() => put),
  'DynamoDB POST': headers(
    () => dynamodb,
    () => temporary,
  ),
  'S3 presigned URL': (api) => (call) =>
    api.presign({ method: 'GET', url: object(call), region, now: NOW, expires: 900 }, credentials),
  'SigV4a GET': (api) => (call) =>
    api.getAuthHeadersV4a(
      { method: 'GET', url: object(call), regionSet: '*', now: NOW },
      credentials,
    ),
  'SigV4a presigned URL': (api) => (call) =>
    api.presignV4a(
      { method: 'GET', url: object(call), regionSet: '*', now: NOW, expires: 900 },
      credentials,
    ),
  'upload chunk, 8 KB': async (api) => {
    const signer = api.chunkSigner(await opened(api), credentials);
    return () => signer.chunk(piece);
  },
  'event, 1 KB': async (api) => {
    const signer = api.eventSigner(await opened(api), credentials);
    return () => signer.sign(bytes, NOW);
  },
};

/** The headers of the request that opens an upload or a stream. @param {Api} api */
const opened = async (api) =>
  /** @type {import('../index.d.ts').SigV4Headers} */ (
    await headers(() => ({
      method: 'PUT',
      signHeaders: { 'x-amz-content-sha256': 'STREAMING-AWS4-HMAC-SHA256-PAYLOAD' },
    }))(api)(0)
  );

/** @param {string} entry the file @returns {Promise<Api>} */
export function load(entry) {
  if (entry.endsWith('web.js')) {
    // browsers do not have it, and with it the checksum of an event would come from node:zlib
    Object.defineProperty(process, 'getBuiltinModule', { value: undefined });
  }
  return import(entry);
}

// not import.meta.main, which Node.js 22.12 does not have
if (process.argv[1] === import.meta.filename) {
  const [entry = '', name = '', count = '0'] = process.argv.slice(2);
  const calls = Number(count);
  /** @type {Sign} */
  let sign;
  if (name === 'first signature') {
    // loading Sigflint is part of the call
    sign = async (call) => get(await load(entry))(call);
  } else {
    const make = CASES[name];
    if (make === undefined) {
      throw new Error(`there is no case "${name}"`);
    }
    sign = await make(await load(entry));
  }
  let call = 0;
  // in 100 parts, so that the runtime can compile the code between them
  for (let part = 1; part <= 100; part++) {
    while (call < (calls * part) / 100) {
      const signed = sign(call++);
      if (!(signed instanceof Promise ? await signed : signed)) {
        throw new Error('a call gave nothing');
      }
    }
    await new Promise((resolve) => {
      setTimeout(resolve, 0);
    });
  }
}
