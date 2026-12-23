// Speed of every library side by side in one process: <bun|node> speed-together.mjs <artifact dir> [process number=1]
// S3 header signing, other services, presigned URLs, and Sigflint's own SigV4a, chunk and event signers. Prints one JSON line per library and workload,
// for speed-raw.jsonl.
// Before timing, each library signs the workload with a frozen clock and must return botocore's signature; a different one is reported and not timed, and
// an error stops the run (admission.mjs). The timed call returns the signature, with the adapter's input building in it. Sigflint is timed twice, as two
// controls that show the noise, and on S3 twice more: with a URL parsed before the call, and with each request in another second. See timing.mjs.
import { readFileSync } from 'node:fs';
import { loadAdapters, CREDS } from './adapters.mjs';
import { admission, FIXED_ISO } from './admission.mjs';
import { loadClientAdapters } from './adapters-clients.mjs';
import { header, presign } from './adapters-more.mjs';
import { timeTogether } from './timing.mjs';
/** @typedef {import('./adapters.mjs').Case & { sig: string, canonical: string }} CorpusCase */
/** @typedef {import('./request-more.mjs').MCase} MCase */
/** @typedef {{ arm: string, workload: string, call: () => string | Promise<string>, isSync: boolean }} Operation */

const [artifacts, roundArg = '1'] = process.argv.slice(2);
const isBun = typeof Bun !== 'undefined';
const runtime = isBun ? `bun ${Bun.version}` : `node ${process.versions.node}`;
const entry = `${artifacts}/${isBun ? 'bun' : 'node'}.js`;
const CONTROLS = ['sigflint-A', 'sigflint-B'];
/** @param {string} name */
const corpusOf = (name) =>
  JSON.parse(readFileSync(new URL(`../test/${name}.json`, import.meta.url), 'utf8'));
/** @param {object} row */
const emit = (row) => console.log(JSON.stringify({ runtime, round: Number(roundArg), ...row }));

/** @type {Operation[]} */
const operations = [];
/**
 * Adds a library's workload when its signature is the reference one.
 * @param {string[]} arms
 * @param {{ workload: string, call: () => any, isSync: boolean, sig: string, stamp: string, own?: () => any }} candidate see admission.mjs for the last three
 */
async function admit(arms, { workload, call, isSync, ...reference }) {
  let status;
  try {
    status = await admission(call, reference);
  } catch (e) {
    throw new Error(`${arms[0]} failed on ${workload}`, { cause: e });
  }
  if (status !== 'ok' && arms[0]?.startsWith('sigflint')) {
    throw new Error(`${arms[0]} signs ${workload} wrongly`);
  }
  for (const arm of arms) {
    if (status === 'ok') {
      operations.push({ arm, workload, call, isSync });
    } else {
      emit({ arm, workload, status });
    }
  }
}

// S3 header signing
/** @type {CorpusCase[]} */
const corpus = corpusOf('corpus');
const ids = [
  'sigflint',
  'sigflint-parsed',
  'aws4fetch',
  'aws4',
  'smithy',
  'aws-sig',
  'wdl',
  'minio',
];
const adapters = [...(await loadAdapters(entry, null, ids)), ...(await loadClientAdapters())];
const sigflint = /** @type {import('./adapters.mjs').Adapter} */ (adapters[0]);
for (const workload of ['bench-download', 'bench-part-put', 'bench-encode', 'bench-body-1k']) {
  const c = /** @type {CorpusCase} */ (corpus.find((x) => x.id === workload));
  // loaded again for each request, because it counts its calls from the first
  const apart = await loadAdapters(entry, null, ['sigflint-apart']);
  for (const a of [...adapters, ...apart]) {
    if (a.unsupported(c)) {
      emit({ arm: a.id, workload, status: 'unsupported' });
      continue;
    }
    await admit(a.id === 'sigflint' ? CONTROLS : [a.id], {
      workload,
      call: () => a.sign(c),
      isSync: a.kind === 'sync',
      sig: c.sig,
      stamp: FIXED_ISO,
      // the one that moves its own clock is checked at the first time only
      own: a.id === 'sigflint-apart' ? undefined : () => sigflint.sign(c),
    });
  }
}

// other services and presigned URLs
const library = await import(entry);
/** @param {MCase} c */
const credentials = (c) => (c.token ? { ...CREDS, sessionToken: c.token } : CREDS);
/** @param {MCase} c */
const request = (c) => ({
  method: c.method,
  url: new URL(c.href),
  service: c.service,
  region: c.region,
  body: c.body ?? undefined,
  unsignedPayload: c.unsigned,
  signHeaders: c.headers,
  expires: c.expires,
});
/** @type {Record<string, (c: MCase) => string>} */
const mine = {
  header: (c) => library.getAuthHeaders(request(c), credentials(c)).authorization.slice(-64),
  presign: (c) => library.presign(request(c), credentials(c)).slice(-64),
};
/** @type {Record<string, Record<string, (c: MCase) => any>>} */
const others = { header, presign };
for (const [workload, kind, file, id] of /** @type {[string, string, string, string][]} */ ([
  ['any-post-json', 'header', 'corpus-general', 'g-post-json-0009'],
  ['any-token', 'header', 'corpus-general', 'g-token-0003'],
  ['any-query', 'header', 'corpus-general', 'g-query-action-0018'],
  ['presign-any', 'presign', 'corpus-presign', 'p-execute-api-0031'],
  ['presign-s3', 'presign', 'corpus-presign', 'p-s3-0003'],
])) {
  const c = /** @type {MCase} */ (corpusOf(file).find((/** @type {MCase} */ x) => x.id === id));
  const stamp = c.stamp.replace(
    /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/,
    '$1-$2-$3T$4:$5:$6.000Z',
  );
  const sign = /** @type {(c: MCase) => string} */ (mine[kind]);
  const own = () => sign(c);
  await admit(CONTROLS, { workload, call: own, isSync: true, sig: c.sig, stamp, own });
  for (const [arm, other] of Object.entries(/** @type {typeof header} */ (others[kind]))) {
    await admit([arm], {
      workload,
      call: () => other(c),
      isSync: other.constructor.name !== 'AsyncFunction',
      sig: c.sig,
      stamp,
      own,
    });
  }
}

// Workloads no other library here offers. test/v4a.test.js and test/stream.test.js check their output against the references.
const v4aHref = 'https://execute-api.us-east-1.amazonaws.com/a/b?x=1';
const v4a = {
  method: 'POST',
  service: 'execute-api',
  region: 'us-east-1',
  regionSet: '*',
  body: '{"a":1}',
  signHeaders: { 'content-type': 'application/json' },
};
const link = { ...v4a, method: 'GET', body: undefined, signHeaders: undefined, expires: 3600 };
const seed = library.getAuthHeaders(
  {
    method: 'PUT',
    url: new URL('https://bkt.s3.us-east-1.amazonaws.com/k'),
    region: 'us-east-1',
    signHeaders: { 'x-amz-content-sha256': 'STREAMING-AWS4-HMAC-SHA256-PAYLOAD-TRAILER' },
  },
  CREDS,
);
const data = new Uint8Array(65536).fill(97);
const message = new Uint8Array(4096).fill(98);
for (const arm of CONTROLS) {
  const chunks = library.chunkSigner(seed, CREDS);
  const events = library.eventSigner(seed, CREDS);
  for (const [workload, call] of /** @type {[string, () => string][]} */ ([
    [
      'sigv4a-header',
      () => library.getAuthHeadersV4a({ ...v4a, url: new URL(v4aHref) }, CREDS).authorization,
    ],
    ['sigv4a-presign', () => library.presignV4a({ ...link, url: new URL(v4aHref) }, CREDS)],
    ['chunk-64k', () => (chunks.chunk(data), 'x')],
    ['chunk-end-trailer', () => (chunks.end({ 'x-amz-checksum-crc32': 'AAAAAA==' }), 'x')],
    ['event-4k', () => (events.sign(message), 'x')],
  ])) {
    operations.push({ arm, workload, call, isSync: true });
  }
}

for (const { operation, ...timing } of await timeTogether(operations)) {
  emit({ arm: operation.arm, workload: operation.workload, status: 'ok', ...timing });
}
