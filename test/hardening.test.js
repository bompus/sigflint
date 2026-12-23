// Inputs that used to produce a signature the service rejects, or a wrong one without an error. They now fail loudly or sign correctly. Each case runs on the
// synchronous entry, the built file and the WebCrypto entry.
import { createHash, createHmac } from 'node:crypto';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { entries } from './entry.js';
import { scalarFrom } from '../src/v4a.js';
import { credentials, now } from './helpers.js';

const url = new URL('https://examplebucket.s3.amazonaws.com/test.txt');
const request = { method: 'GET', url, region: 'us-east-1', now };
/** @param {Uint8Array} bytes */
const text = (bytes) => new TextDecoder().decode(bytes);

/**
 * The signatures of a GET of /test.txt, as headers and as a presigned URL, computed step by step with nothing kept between calls.
 * @param {{ service: string, region: string, now: number }} r
 * @param {{ accessKeyId: string, secretAccessKey: string, sessionToken: string | undefined }} c
 */
function reference(r, c) {
  const datetime = new Date(r.now).toISOString().replace(/[-:]|\.\d+/g, '');
  const scope = [datetime.slice(0, 8), r.region, r.service, 'aws4_request'];
  const sha = (/** @type {string} */ s) => createHash('sha256').update(s).digest('hex');
  const key = scope.reduce(
    (/** @type {string | Buffer} */ k, part) => createHmac('sha256', k).update(part).digest(),
    `AWS4${c.secretAccessKey}`,
  );
  const sign = (/** @type {string[]} */ lines) =>
    createHmac('sha256', key)
      .update(`AWS4-HMAC-SHA256\n${datetime}\n${scope.join('/')}\n${sha(lines.join('\n'))}`)
      .digest('hex');
  const s3 = r.service === 's3';
  const list = [
    ['host', url.host],
    ...(s3 ? [['x-amz-content-sha256', sha('')]] : []),
    ['x-amz-date', datetime],
    ...(c.sessionToken ? [['x-amz-security-token', c.sessionToken]] : []),
  ];
  const names = list.map(([name]) => name).join(';');
  const query = [
    ['X-Amz-Algorithm', 'AWS4-HMAC-SHA256'],
    ['X-Amz-Credential', `${c.accessKeyId}/${scope.join('/')}`],
    ['X-Amz-Date', datetime],
    ['X-Amz-Expires', '3600'],
    ...(c.sessionToken ? [['X-Amz-Security-Token', c.sessionToken]] : []),
    ['X-Amz-SignedHeaders', 'host'],
  ].map(([name, value]) => `${name}=${encodeURIComponent(value ?? '')}`);
  return {
    header: sign(['GET', '/test.txt', '', ...list.map((h) => h.join(':')), '', names, sha('')]),
    link: sign([
      ...['GET', '/test.txt', query.join('&'), `host:${url.host}`, '', 'host'],
      s3 ? 'UNSIGNED-PAYLOAD' : sha(''),
    ]),
  };
}

for (const [
  name,
  { getAuthHeaders, presign, getAuthHeadersV4a, presignV4a, chunkSigner, eventSigner },
] of entries) {
  /**
   * @param {() => unknown} fn
   * @param {new (...args: any[]) => Error} type
   * @param {RegExp} pattern
   */
  const rejects = async (fn, type, pattern) =>
    assert.rejects(
      async () => fn(),
      (error) => error instanceof type && pattern.test(error.message),
    );
  const chunkedHeaders = () =>
    getAuthHeaders(
      {
        method: 'PUT',
        url,
        region: 'us-east-1',
        now,
        body: 'x',
        signHeaders: { 'content-encoding': 'aws-chunked' },
      },
      credentials,
    );

  test(`${name}: a trailer name in capitals is signed with its value`, async () => {
    const lower = text(
      await chunkSigner(await chunkedHeaders(), credentials).end({
        'x-amz-checksum-crc32c': 'sOO8/Q==',
      }),
    );
    const upper = text(
      await chunkSigner(await chunkedHeaders(), credentials).end({
        'X-Amz-Checksum-CRC32C': 'sOO8/Q==',
      }),
    );
    assert.equal(upper, lower);
    assert.match(upper, /\r\nx-amz-checksum-crc32c:sOO8\/Q==\r\n/);
  });

  test(`${name}: signHeaders cannot replace the date or the authorization, or be named __proto__`, async () => {
    for (const header of ['x-amz-date', 'X-Amz-Date', 'authorization', '__proto__']) {
      const signHeaders = JSON.parse(`{"${header}":"v"}`); // an own property, even for __proto__
      await rejects(
        () => getAuthHeaders({ ...request, signHeaders }, credentials),
        TypeError,
        /signHeaders/,
      );
      await rejects(
        () => presign({ ...request, signHeaders }, credentials),
        TypeError,
        /signHeaders/,
      );
    }
  });

  test(`${name}: a line break in a signed header value is refused`, async () => {
    await rejects(
      () =>
        getAuthHeaders(
          { ...request, signHeaders: { 'x-foo': 'a\nx-amz-date:19700101T000000Z' } },
          credentials,
        ),
      TypeError,
      /line break/,
    );
    await rejects(
      () => presign({ ...request, signHeaders: { 'x-foo': 'a\r\nb' } }, credentials),
      TypeError,
      /line break/,
    );
  });

  test(`${name}: a line break in a signed header name is refused`, async () => {
    for (const header of ['x-a\nb', 'x-a\rb', 'x-a\r\nx-amz-date:19700101T000000Z']) {
      for (const sign of [getAuthHeaders, presign]) {
        await rejects(
          () => sign({ ...request, signHeaders: { 'x-foo': 'v', [header]: 'v' } }, credentials),
          TypeError,
          /line break/,
        );
      }
    }
  });

  test(`${name}: a lowercase method signs as the uppercase one, as botocore does`, async () => {
    for (const method of ['get', 'Put', 'delete']) {
      const lower = { ...request, method };
      const upper = { ...request, method: method.toUpperCase() };
      assert.deepEqual(
        await getAuthHeaders(lower, credentials),
        await getAuthHeaders(upper, credentials),
      );
      assert.equal(await presign(lower, credentials), await presign(upper, credentials));
    }
  });

  test(`${name}: a line break in a trailer name or value is refused`, async () => {
    for (const trailers of /** @type {Record<string, string>[]} */ ([
      { 'x-amz-checksum-crc32c': 'a\nx-evil:1' },
      { 'x-amz-checksum-crc32c': 'a\r\nx-evil:1' },
      { 'x-a\nx-evil': '1' },
    ])) {
      const signer = chunkSigner(await chunkedHeaders(), credentials);
      await rejects(() => signer.end(trailers), TypeError, /line break/);
    }
  });

  test(`${name}: a refused trailer does not move the chunk chain, so end() can be retried`, async () => {
    const good = { 'x-amz-checksum-crc32c': 'sOO8/Q==' };
    const signer = chunkSigner(await chunkedHeaders(), credentials);
    await signer.chunk(new Uint8Array([1, 2, 3]));
    await rejects(() => signer.end({ 'x-amz-checksum-crc32c': 'a\nb' }), TypeError, /line break/);
    const retried = await signer.end(good);
    const fresh = chunkSigner(await chunkedHeaders(), credentials);
    await fresh.chunk(new Uint8Array([1, 2, 3]));
    assert.deepEqual(retried, await fresh.end(good));
  });

  test(`${name}: presign signs own signHeaders only and refuses a URL it cannot sign`, async () => {
    const inherited = Object.create({ 'x-inherited': 'yes' });
    inherited['x-own'] = '1';
    const signed = new URL(
      await presign({ ...request, signHeaders: inherited }, credentials),
    ).searchParams.get('X-Amz-SignedHeaders');
    assert.equal(signed, 'host;x-own');
    await rejects(
      () => presign({ ...request, url: new URL('s3://bucket/key') }, credentials),
      TypeError,
      /http or https/,
    );
    const done = await presign(request, credentials);
    await rejects(
      () => presign({ ...request, url: new URL(done) }, credentials),
      TypeError,
      /already presigned/,
    );
  });

  test(`${name}: expires must be a whole number of seconds up to seven days`, async () => {
    // the string is not a valid type; the test checks that it is refused at run time
    for (const expires of /** @type {any[]} */ (['60&x-evil=1', 0, -1, 1.5, 604801, NaN])) {
      await rejects(() => presign({ ...request, expires }, credentials), RangeError, /expires/);
    }
    for (const expires of [1, 3600, 604800]) {
      assert.match(
        await presign({ ...request, expires }, credentials),
        new RegExp(`X-Amz-Expires=${expires}&`),
      );
    }
  });

  test(`${name}: a region and service with slashes do not share a cached signing key`, async () => {
    /**
     * @param {string} region
     * @param {string} service
     */
    const sign = async (region, service) =>
      (
        await getAuthHeaders(
          { method: 'GET', url: new URL('https://x.example.com/'), region, service, now },
          credentials,
        )
      ).authorization ?? '';
    const first = await sign('a/b', 'c');
    const second = await sign('a', 'b/c');
    assert.notEqual(second.slice(-64), first.slice(-64));
    assert.equal(await sign('a/b', 'c'), first);
  });

  test(`${name}: a SigV4a authorization cannot start a chunk or event stream`, async () => {
    const v4a = await getAuthHeadersV4a({ ...request, regionSet: '*' }, credentials);
    // @ts-expect-error Exercise the runtime guard for JavaScript callers.
    await rejects(() => chunkSigner(v4a, credentials), TypeError, /getAuthHeaders/);
    // @ts-expect-error Exercise the runtime guard for JavaScript callers.
    await rejects(() => eventSigner(v4a, credentials), TypeError, /getAuthHeaders/);
  });

  test(`${name}: an empty chunk is not sent and does not end the upload`, async () => {
    const signer = chunkSigner(await chunkedHeaders(), credentials);
    const empty = await signer.chunk(new Uint8Array(0));
    assert.equal(empty.length, 0);
    const reference = await chunkSigner(await chunkedHeaders(), credentials).chunk(
      new Uint8Array([1, 2, 3]),
    );
    assert.deepEqual(await signer.chunk(new Uint8Array([1, 2, 3])), reference);
  });

  test(`${name}: a refused chunk leaves the chunk signer usable and the chain where it was`, async () => {
    const part = new Uint8Array([1, 2, 3]);
    const fresh = await chunkSigner(await chunkedHeaders(), credentials).chunk(part);
    const signer = chunkSigner(await chunkedHeaders(), credentials);
    const refused = /** @type {Uint8Array} */ (/** @type {unknown} */ ({ length: 3 }));
    await rejects(() => signer.chunk(refused), TypeError, /./);
    assert.deepEqual(await signer.chunk(part), fresh);
    // a call made straight after a refused one, without waiting for it, is not refused with it
    const second = chunkSigner(await chunkedHeaders(), credentials);
    const [first, next] = await Promise.allSettled([
      Promise.resolve().then(() => second.chunk(refused)),
      Promise.resolve().then(() => second.chunk(part)),
    ]);
    assert.equal(first.status, 'rejected');
    assert.deepEqual(next.status === 'fulfilled' && next.value, fresh);
  });

  test(`${name}: a refused event leaves the event signer usable and the chain where it was`, async () => {
    const message = new Uint8Array([1, 2, 3]);
    const seed = () => getAuthHeaders({ ...request, service: 'transcribe' }, credentials);
    const fresh = await eventSigner(await seed(), credentials).sign(message, now);
    for (const [refusedMessage, at] of /** @type {[Uint8Array, number][]} */ ([
      [message, NaN],
      [/** @type {Uint8Array} */ (/** @type {unknown} */ (null)), now],
    ])) {
      const signer = eventSigner(await seed(), credentials);
      await rejects(() => signer.sign(refusedMessage, at), Error, /./);
      assert.deepEqual(await signer.sign(message, now), fresh);
    }
    // a refused event takes its turn in the queue: the call made straight after it, without waiting, is not refused with it
    const signer = eventSigner(await seed(), credentials);
    const [first, next] = await Promise.allSettled([
      Promise.resolve().then(() => signer.sign(message, NaN)),
      Promise.resolve().then(() => signer.sign(message, now)),
    ]);
    assert.equal(first.status, 'rejected');
    assert.deepEqual(next.status === 'fulfilled' && next.value, fresh);
  });

  test(`${name}: a chunk is signed as the caller passed it, even if the buffer is reused straight away`, async () => {
    const buffer = new Uint8Array([1, 2, 3]);
    const expected = await chunkSigner(await chunkedHeaders(), credentials).chunk(buffer.slice());
    const pending = chunkSigner(await chunkedHeaders(), credentials).chunk(buffer);
    buffer.fill(9);
    assert.deepEqual(await pending, expected);
  });

  test(`${name}: a chunk that is a view into a larger buffer is signed as its own bytes`, async () => {
    const whole = new Uint8Array(40).map((_, i) => i);
    const part = whole.subarray(10, 30);
    const expected = await chunkSigner(await chunkedHeaders(), credentials).chunk(part.slice());
    assert.deepEqual(await chunkSigner(await chunkedHeaders(), credentials).chunk(part), expected);
    assert.deepEqual(
      await chunkSigner(await chunkedHeaders(), credentials).chunk(Buffer.from(part)),
      expected,
    );
  });

  // the synchronous entries hash whatever node:crypto or Bun accepts (a string, a wider typed array); only the WebCrypto entry checks the type before framing
  test(
    `${name}: a chunk that is not bytes is refused, even one that claims to be a Uint8Array`,
    { skip: name !== 'web' },
    async () => {
      const claims = { [Symbol.toStringTag]: 'Uint8Array', length: 3 };
      const signer = chunkSigner(await chunkedHeaders(), credentials);
      for (const data of [claims, new DataView(new ArrayBuffer(3)), new Uint16Array(3), 'abc']) {
        await rejects(() => signer.chunk(/** @type {any} */ (data)), TypeError, /./);
      }
    },
  );

  test(`${name}: an event is signed as the caller passed it, even if the buffer is reused straight away`, async () => {
    const buffer = new Uint8Array([1, 2, 3]);
    const seed = () => getAuthHeaders({ ...request, service: 'transcribe' }, credentials);
    const expected = await eventSigner(await seed(), credentials).sign(buffer.slice(), now);
    const pending = eventSigner(await seed(), credentials).sign(buffer, now);
    buffer.fill(9);
    assert.deepEqual(await pending, expected);
  });

  test(`${name}: an event signed at a fractional millisecond time is the same as at the whole millisecond`, async () => {
    const message = new Uint8Array([1, 2, 3]);
    const a = await eventSigner(
      await getAuthHeaders({ ...request, service: 'transcribe' }, credentials),
      credentials,
    ).sign(message, now + 5.7);
    const b = await eventSigner(
      await getAuthHeaders({ ...request, service: 'transcribe' }, credentials),
      credentials,
    ).sign(message, now + 5);
    assert.deepEqual(a, b);
  });

  test(`${name}: a URL given as text and a missing key are refused, not signed`, async () => {
    const asText = { ...request, url: /** @type {URL} */ (/** @type {unknown} */ (url.href)) };
    const v4a = { ...request, regionSet: '*' };
    for (const sign of [
      (/** @type {typeof request} */ r, /** @type {typeof credentials} */ c) =>
        getAuthHeaders(r, c),
      (/** @type {typeof request} */ r, /** @type {typeof credentials} */ c) => presign(r, c),
      (/** @type {typeof request} */ r, /** @type {typeof credentials} */ c) =>
        getAuthHeadersV4a({ ...v4a, ...r }, c),
    ]) {
      await rejects(
        () => sign(asText, credentials),
        TypeError,
        /request\.url must be a URL object/,
      );
      for (const key of ['accessKeyId', 'secretAccessKey']) {
        for (const value of [undefined, '']) {
          await sign(request, { ...credentials, [key]: 'undefined' }); // now kept as the last key, which must not stand in for a missing one
          await rejects(
            () => sign(request, { ...credentials, [key]: value }),
            TypeError,
            new RegExp(`credentials\\.${key} is missing`),
          );
        }
      }
    }
    const headers = await chunkedHeaders();
    for (const signer of [chunkSigner, eventSigner]) {
      await rejects(
        () => signer(headers, { ...credentials, secretAccessKey: '' }),
        TypeError,
        /credentials\.secretAccessKey is missing/,
      );
    }
  });

  test(`${name}: what is kept from earlier calls never changes a signature, in any order of calls`, async () => {
    /** @type {{ request: typeof request & { service: string }, credentials: typeof credentials & { sessionToken: string | undefined } }[]} */
    const requests = [];
    for (const service of ['s3', 'sqs']) {
      for (const region of ['us-east-1', 'eu-west-1']) {
        for (const at of [now, now + 1000, now + 86400000]) {
          for (const key of ['A', 'B']) {
            for (const sessionToken of [undefined, `token+${key}`]) {
              requests.push({
                request: { ...request, service, region, now: at },
                credentials: {
                  accessKeyId: `ID${key}`,
                  secretAccessKey: `secret${key}`,
                  sessionToken,
                },
              });
            }
          }
        }
      }
    }
    const sign = async (/** @type {(typeof requests)[number]} */ r) => [
      await getAuthHeaders(r.request, r.credentials),
      await presign(r.request, r.credentials),
    ];
    const expected = requests.map((r) => reference(r.request, r.credentials));
    let at = 1;
    for (let i = 0; i < 2000; i++) {
      at = (at * 48271) % 2147483647; // the same order in every run
      const r = at % requests.length;
      const [headers, link] = /** @type {[Record<string, string>, string]} */ (
        await sign(/** @type {(typeof requests)[number]} */ (requests[r]))
      );
      assert.match(headers.authorization ?? '', new RegExp(`Signature=${expected[r]?.header}$`));
      assert.match(link, new RegExp(`X-Amz-Signature=${expected[r]?.link}$`));
    }
  });

  test(`${name}: a body of bytes is signed as the same bytes given as text`, async () => {
    const bytes = new TextEncoder().encode('Grüße');
    const view = Uint8Array.from([1, ...bytes, 2]).subarray(1, 1 + bytes.length); // part of a larger buffer
    const post = { ...request, method: 'POST', service: 'sqs' };
    for (const [asText, asBytes] of /** @type {[string, Uint8Array][]} */ ([
      ['Grüße', bytes],
      ['Grüße', view],
      ['', new Uint8Array(0)],
    ])) {
      for (const sign of [getAuthHeaders, presign]) {
        assert.deepEqual(
          await sign({ ...post, body: asBytes }, credentials),
          await sign({ ...post, body: asText }, credentials),
        );
      }
    }
    const binary = Uint8Array.from([0xff, 0xfe, 0, 0x80]); // not UTF-8
    const headers = await getAuthHeaders({ ...request, method: 'PUT', body: binary }, credentials);
    assert.equal(
      headers['x-amz-content-sha256'],
      createHash('sha256').update(binary).digest('hex'),
    );
    const reused = Uint8Array.from(bytes);
    const pending = getAuthHeaders({ ...post, body: reused }, credentials);
    reused.fill(0); // the caller may reuse its buffer once the call returns
    assert.deepEqual(await pending, await getAuthHeaders({ ...post, body: bytes }, credentials));
  });

  test(`${name}: a secret key with a line break and headers that would be lost are refused`, async () => {
    const v4a = { ...request, regionSet: '*' };
    for (const sign of [getAuthHeaders, presign, getAuthHeadersV4a, presignV4a]) {
      for (const end of ['\n', '\r\n']) {
        const secretAccessKey = credentials.secretAccessKey + end;
        await rejects(
          () => sign(v4a, { ...credentials, secretAccessKey }),
          TypeError,
          /credentials\.secretAccessKey has a line break/,
        );
      }
      const lost = [new Headers({ 'x-amz-acl': 'private' }), new Map([['x-amz-acl', 'private']])];
      for (const signHeaders of /** @type {any[]} */ (lost)) {
        await rejects(
          () => sign({ ...v4a, signHeaders }, credentials),
          TypeError,
          /headers must be a plain object/,
        );
      }
      const signHeaders = /** @type {any} */ ({ 'X-Amz-Acl': undefined });
      await rejects(
        () => sign({ ...v4a, signHeaders }, credentials),
        TypeError,
        /signHeaders x-amz-acl is undefined/,
      );
      await sign({ ...v4a, signHeaders: { entries: 'a header of that name' } }, credentials);
    }
    const signer = chunkSigner(await chunkedHeaders(), credentials);
    const trailers = { 'x-amz-checksum-crc32c': 'sOO8/Q==' };
    await rejects(
      () => signer.end(/** @type {any} */ (new Headers(trailers))),
      TypeError,
      /headers must be a plain object/,
    );
    await rejects(
      () => signer.end(/** @type {any} */ ({ 'x-amz-checksum-crc32c': undefined })),
      TypeError,
      /a trailer cannot be undefined/,
    );
    await signer.end(trailers);
  });

  test(`${name}: a lone carriage return is refused like any other line break`, async () => {
    await rejects(
      () => getAuthHeaders({ ...request, signHeaders: { 'x-amz-meta-a': 'a\rb' } }, credentials),
      TypeError,
      /line break/,
    );
    const signer = chunkSigner(await chunkedHeaders(), credentials);
    await rejects(() => signer.end({ 'x-amz\rmeta': 'v' }), TypeError, /line break/);
  });

  test(`${name}: several trailers are sent in name order with trimmed values`, async () => {
    const end = async (/** @type {Record<string, string>} */ trailers) =>
      text(await chunkSigner(await chunkedHeaders(), credentials).end(trailers));
    const sent = await end({ 'x-b': ' 2 ', 'X-A': '1' });
    assert.match(sent, /\r\nx-a:1\r\nx-b:2\r\nx-amz-trailer-signature:/);
    assert.equal(sent, await end({ 'x-a': '1', 'x-b': '2' }));
  });

  test(`${name}: a URL that already has a signature or an algorithm is not presigned again`, async () => {
    for (const query of ['X-Amz-Signature=ab', 'X-Amz-Algorithm=AWS4-HMAC-SHA256']) {
      await rejects(
        () => presign({ ...request, url: new URL(`${url}?${query}`) }, credentials),
        TypeError,
        /already presigned/,
      );
    }
  });
}

test('a string to sign too long for the one-shot HMAC gets the same signature from every entry', async () => {
  const long = { ...request, region: 'r'.repeat(1000) };
  const signatures = await Promise.all(
    entries.map(async ([, entry]) => (await entry.getAuthHeaders(long, credentials)).authorization),
  );
  assert.equal(new Set(signatures).size, 1);
});

test('a SigV4a scalar above the curve order minus two is refused, so the next one is derived', () => {
  const limit = Uint8Array.from(
    Buffer.from('ffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc63254f', 'hex'),
  );
  const above = limit.slice();
  above[31] = /** @type {number} */ (above[31]) + 1;
  assert.equal(
    Buffer.from(/** @type {Uint8Array} */ (scalarFrom(limit))).toString('hex'),
    'ffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632550',
  );
  assert.equal(scalarFrom(above), undefined);
});
