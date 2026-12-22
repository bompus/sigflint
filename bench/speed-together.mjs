// Speed of every library side by side in one process: <bun|node> speed-together.mjs <s3|more> <artifact dir> [round=1]
// s3: S3 header signing, for results/speed-raw.jsonl. more: other services and presigned URLs, and Sigflint's own SigV4a, chunk and event signers, for
// results/speed-more.jsonl. Prints one JSON line per library and workload.
// Before timing, each library signs the workload with a frozen clock and must return botocore's signature; a different one is reported and not timed. The timed
// call returns the signature, with the adapter's input building in it. Sigflint is timed twice, as two controls that show the noise. See timing.mjs.
import { readFileSync } from 'node:fs';
import { loadAdapters, freezeClock, CREDS } from './adapters.mjs';
import { loadClientAdapters } from './adapters-clients.mjs';
import { header, presign } from './adapters-more.mjs';
import { timeTogether } from './timing.mjs';
/** @typedef {import('./adapters.mjs').Case & { sig: string, canonical: string }} CorpusCase */
/** @typedef {import('./request-more.mjs').MCase} MCase */
/** @typedef {{ arm: string, workload: string, call: () => string | Promise<string>, isSync: boolean }} Operation */

const [part, artifacts, roundArg = '1'] = process.argv.slice(2);
const isBun = typeof Bun !== 'undefined';
const runtime = isBun ? `bun ${Bun.version}` : `node ${process.versions.node}`;
const entry = `${artifacts}/${isBun ? 'bun' : 'node'}.js`;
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
 * @param {{ workload: string, call: () => any, isSync: boolean, sig: string, stamp: string }} candidate
 */
async function admit(arms, { workload, call, isSync, sig, stamp }) {
  const restore = freezeClock(stamp);
  let got;
  try {
    got = await call();
  } catch (e) {
    got = `error: ${/** @type {Error} */ (e).message}`;
  }
  restore();
  for (const arm of arms) {
    if (got === sig) {
      operations.push({ arm, workload, call, isSync });
    } else {
      emit({ arm, workload, status: 'wrong-result' });
    }
  }
}

if (part === 's3') {
  /** @type {CorpusCase[]} */
  const corpus = corpusOf('corpus');
  const expected = Object.fromEntries(
    corpus.map((c) => [c.id, { sig: c.sig, canonical: c.canonical }]),
  );
  const ids = ['sigflint', 'aws4fetch', 'aws4', 'smithy', 'aws-sig', 'wdl', 'minio'];
  const adapters = [...(await loadAdapters(entry, expected, ids)), ...(await loadClientAdapters())];
  for (const workload of ['bench-download', 'bench-part-put', 'bench-encode', 'bench-body-1k']) {
    const c = /** @type {CorpusCase} */ (corpus.find((x) => x.id === workload));
    for (const a of adapters.filter((x) => ids.includes(x.id) || !x.id.includes('-pre'))) {
      const arms = a.id === 'sigflint' ? ['sigflint-A', 'sigflint-B'] : [a.id];
      if (a.unsupported(c)) {
        emit({ arm: a.id, workload, status: 'unsupported' });
        continue;
      }
      const isSync = a.kind === 'sync';
      await admit(arms, {
        workload,
        call: () => a.sign(c),
        isSync,
        sig: c.sig,
        stamp: '2013-05-24T00:00:00.000Z',
      });
    }
  }
} else {
  const own = await import(entry);
  /** @param {MCase} c */
  const credentials = (c) => (c.token ? { ...CREDS, sessionToken: c.token } : CREDS);
  /** @param {MCase} c */
  const request = (c) => ({
    method: c.method,
    url: (c.url ??= new URL(c.href)),
    service: c.service,
    region: c.region,
    body: c.body ?? undefined,
    unsignedPayload: c.unsigned,
    signHeaders: c.headers,
    expires: c.expires,
  });
  /** @type {Record<string, (c: MCase) => string>} */
  const mine = {
    header: (c) => own.getAuthHeaders(request(c), credentials(c)).authorization.slice(-64),
    presign: (c) => own.presign(request(c), credentials(c)).slice(-64),
  };
  /** @type {Record<string, Record<string, ((c: MCase) => any) | undefined>>} */
  const others = { header, presign };
  for (const [workload, kind, corpus, id] of /** @type {[string, string, string, string][]} */ ([
    ['any-post-json', 'header', 'corpus-general', 'g-post-json-0009'],
    ['any-token', 'header', 'corpus-general', 'g-token-0003'],
    ['any-query', 'header', 'corpus-general', 'g-query-action-0018'],
    ['presign-any', 'presign', 'corpus-presign', 'p-execute-api-0031'],
    ['presign-s3', 'presign', 'corpus-presign', 'p-s3-0003'],
  ])) {
    const c = /** @type {MCase} */ (corpusOf(corpus).find((/** @type {MCase} */ x) => x.id === id));
    const stamp = c.stamp.replace(
      /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/,
      '$1-$2-$3T$4:$5:$6.000Z',
    );
    const sign = /** @type {(c: MCase) => string} */ (mine[kind]);
    await admit(['final-1', 'final-2'], {
      workload,
      call: () => sign(c),
      isSync: true,
      sig: c.sig,
      stamp,
    });
    for (const arm of ['aws4', 'aws4fetch', 'smithy', 'aws-sig', 'wdl', 'minio']) {
      const other = others[kind]?.[arm];
      if (other) {
        await admit([arm], { workload, call: () => other(c), isSync: false, sig: c.sig, stamp });
      } else {
        emit({ arm, workload, status: 'unsupported' });
      }
    }
  }
  // Workloads no other library here offers. test/v4a.test.js and test/stream.test.js check their output against the references.
  const v4a = {
    method: 'POST',
    url: new URL('https://execute-api.us-east-1.amazonaws.com/a/b?x=1'),
    service: 'execute-api',
    region: 'us-east-1',
    regionSet: '*',
    body: '{"a":1}',
    signHeaders: { 'content-type': 'application/json' },
  };
  const link = { ...v4a, method: 'GET', body: undefined, signHeaders: undefined, expires: 3600 };
  const seed = own.getAuthHeaders(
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
  for (const arm of ['final-1', 'final-2']) {
    const chunks = own.chunkSigner(seed, CREDS);
    const events = own.eventSigner(seed, CREDS);
    for (const [workload, call] of /** @type {[string, () => string][]} */ ([
      ['sigv4a-header', () => own.getAuthHeadersV4a(v4a, CREDS).authorization],
      ['sigv4a-presign', () => own.presignV4a(link, CREDS)],
      ['chunk-64k', () => (chunks.chunk(data), 'x')],
      ['chunk-end-trailer', () => (chunks.end({ 'x-amz-checksum-crc32': 'AAAAAA==' }), 'x')],
      ['event-4k', () => (events.sign(message), 'x')],
    ])) {
      operations.push({ arm, workload, call, isSync: true });
    }
  }
}

for (const { operation, ...timing } of await timeTogether(operations)) {
  emit({ arm: operation.arm, workload: operation.workload, status: 'ok', ...timing });
}
