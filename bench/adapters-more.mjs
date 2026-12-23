// Other services and presigned URLs: one adapter per library, used by speed-together.mjs (timed) and compat-more.mjs (correctness).
// They sign at the current clock, which the correctness check freezes, and reuse clients across calls.
import { createRequire } from 'node:module';
import { CREDS } from './adapters.mjs';
import { Unsupported } from './admission.mjs';
import {
  creds,
  hdrs,
  urlOf,
  sigFromUrl,
  withExpires,
  smithyFor,
  smithyReq,
} from './request-more.mjs';
/** @typedef {import('./request-more.mjs').MCase} MCase */
/** @typedef {import('./request-more.mjs').Signer} Signer */
const require = createRequire(import.meta.url);
const amz = () => new Date().toISOString().replace(/[-:]|\.\d{3}/g, '');

const fetchClients = new Map();
/** @param {MCase} c */
const fetchClient = (c) => {
  const k = `${c.service}|${c.region}|${c.token ?? ''}`;
  if (!fetchClients.has(k)) {
    fetchClients.set(k, new AwsClient({ ...creds(c), service: c.service, region: c.region }));
  }
  return fetchClients.get(k);
};
const aws4 = (await import('aws4')).default;
const { AwsClient } = await import('aws4fetch');
const { signedHeaders, signedQuery } = await import('aws-sig');
const { signAwsRequest } = await import('@wdl-dev/aws-sigv4');
const minio = require('minio/dist/main/signing.js');

// header signing: returns the 64-hex signature
/** @type {Record<string, Signer>} */
const header = {
  aws4(c) {
    const u = urlOf(c);
    const o = aws4.sign(
      {
        host: u.host,
        path: u.pathname + u.search,
        method: c.method,
        headers: hdrs(c),
        body: c.body ?? undefined,
        service: c.service,
        region: c.region,
      },
      creds(c),
    );
    return o.headers.Authorization.slice(-64);
  },
  async aws4fetch(c) {
    const r = await fetchClient(c).sign(c.href, {
      method: c.method,
      headers: hdrs(c),
      body: c.body ?? undefined,
      aws: { allHeaders: true },
    });
    return r.headers.get('authorization').slice(-64);
  },
  async smithy(c) {
    const r = await smithyFor(c).sign(smithyReq(c), {});
    return r.headers.authorization.slice(-64);
  },
  'aws-sig'(c) {
    const s = signedHeaders(
      {
        method: c.method,
        url: c.href,
        region: c.region,
        service: c.service,
        body: c.body ?? undefined,
        headers: { host: urlOf(c).host, 'X-Amz-Date': amz(), ...hdrs(c) },
      },
      { ...creds(c), region: c.region, service: c.service },
    );
    return s.headers[
      /** @type {string} */ (
        Object.keys(s.headers).find((h) => h.toLowerCase() === 'authorization')
      )
    ].slice(-64);
  },
  async wdl(c) {
    const r = await signAwsRequest({
      ...creds(c),
      service: c.service,
      region: c.region,
      method: c.method,
      url: c.href,
      headers: c.headers,
      // bytes, not a string: a string body makes wdl add (and sign) a Content-Type header
      body: c.body ? new TextEncoder().encode(c.body) : undefined,
      signAllHeaders: true,
      unsignedPayload: c.unsigned,
    });
    return /** @type {string} */ (r.headers.get('authorization')).slice(-64);
  },
  minio(c) {
    if (c.service !== 's3') {
      throw new Unsupported('S3 only');
    }
    const u = urlOf(c);
    const h = {
      host: u.host,
      'x-amz-date': amz(),
      'x-amz-content-sha256': 'UNSIGNED-PAYLOAD',
      ...c.headers,
    };
    return minio
      .signV4(
        // signV4 reads method, path and headers; it does not use protocol
        /** @type {Parameters<typeof minio.signV4>[0]} */ (
          /** @type {unknown} */ ({ method: c.method, path: u.pathname + u.search, headers: h })
        ),
        CREDS.accessKeyId,
        CREDS.secretAccessKey,
        c.region,
        new Date(),
        'UNSIGNED-PAYLOAD',
      )
      .slice(-64);
  },
};
// presigned URLs: returns the X-Amz-Signature value
/** @type {Record<string, Signer>} */
const presign = {
  aws4(c) {
    const u = urlOf(c);
    const o = aws4.sign(
      {
        host: u.host,
        path: withExpires(u.pathname + u.search, c.expires),
        method: c.method,
        headers: hdrs(c),
        service: c.service,
        region: c.region,
        signQuery: true,
        // the payload opt-out header carries the hash and is not signed, as the reference signs without it
        extraHeadersToIgnore: c.unsigned ? { 'x-amz-content-sha256': true } : undefined,
      },
      creds(c),
    );
    return sigFromUrl(o.path);
  },
  async aws4fetch(c) {
    const r = await fetchClient(c).sign(withExpires(c.href, c.expires), {
      method: c.method,
      headers: hdrs(c),
      aws: { signQuery: true, allHeaders: true },
    });
    return sigFromUrl(r.url);
  },
  async smithy(c) {
    // S3 presigns with an unsigned payload; any other service does when the caller opts out. The header carries the
    // payload hash to the signer and is left unhoisted and unsigned, as the reference signs only `host`.
    const unsigned = c.service === 's3' || c.unsigned;
    const u = urlOf(c);
    const r = await smithyFor(c).presign(
      smithyReq(
        c,
        unsigned
          ? { headers: { host: u.host, ...c.headers, 'x-amz-content-sha256': 'UNSIGNED-PAYLOAD' } }
          : {},
      ),
      {
        expiresIn: c.expires,
        unhoistableHeaders: new Set(['x-amz-content-sha256', ...Object.keys(c.headers)]),
        unsignableHeaders: new Set(unsigned ? ['x-amz-content-sha256'] : []),
      },
    );
    return r.query['X-Amz-Signature'];
  },
  'aws-sig'(c) {
    // aws-sig always hashes the body and offers no payload-hash option
    if (c.service !== 's3' && c.unsigned) {
      throw new Unsupported('no payload opt-out');
    }
    const s = signedQuery(
      {
        method: c.method,
        url: withExpires(c.href, c.expires),
        region: c.region,
        service: c.service,
        headers: hdrs(c),
      },
      { ...creds(c), region: c.region, service: c.service },
    );
    return sigFromUrl(s.url);
  },
  wdl() {
    throw new Unsupported('no presigning');
  },
  minio(c) {
    if (c.service !== 's3') {
      throw new Unsupported('S3 only');
    }
    const u = urlOf(c);
    return sigFromUrl(
      minio.presignSignatureV4(
        /** @type {Parameters<typeof minio.presignSignatureV4>[0]} */ ({
          protocol: u.protocol,
          host: u.host,
          path: u.pathname + u.search,
          headers: { host: u.host, ...c.headers },
          method: c.method,
        }),
        CREDS.accessKeyId,
        CREDS.secretAccessKey,
        /** @type {string | undefined} */ (c.token ?? null),
        c.region,
        new Date(),
        c.expires,
      ),
    );
  },
};

export { header, presign };
