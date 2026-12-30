<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/bompus/sigflint/HEAD/docs/assets/banner-dark.svg?v=3">
    <img src="docs/assets/banner-light.svg?v=3" alt="Sigflint: Fast AWS request signing for JavaScript and TypeScript" width="100%">
  </picture>
</h1>

<p align="center">
  <a href="https://github.com/bompus/sigflint/actions/workflows/ci.yml"><img src="https://github.com/bompus/sigflint/actions/workflows/ci.yml/badge.svg" alt="CI status"></a>
  <a href="https://github.com/bompus/sigflint/releases/latest"><img src="https://badgen.net/github/release/bompus/sigflint" alt="Latest GitHub release"></a>
  <a href="https://www.npmjs.com/package/sigflint"><img src="https://badgen.net/npm/v/sigflint" alt="Latest Sigflint version on npm"></a>
  <a href="LICENSE"><img src="https://badgen.net/badge/license/MIT/blue" alt="MIT license"></a>
</p>

<p align="center">
  <a href="https://docs.bompus.com/sigflint/">Documentation</a>&nbsp;·
  <a href="#install">Install</a>&nbsp;·
  <a href="docs/benchmarks.md">Benchmarks</a>&nbsp;·
  <a href="docs/comparison.md">Feature comparison</a>&nbsp;·
  <a href="docs/guide.md#usage">Headers and presigned URLs</a>&nbsp;·
  <a href="docs/guide.md#sigv4a-multi-region">SigV4a</a>&nbsp;·
  <a href="docs/guide.md#chunked-uploads">Chunked uploads and event streams</a>
</p>

Fast AWS Signature Version 4 request signing for every AWS service, with no dependencies. It runs on Node.js, Bun, Deno, Cloudflare Workers and browsers.

Signs about 920,000 S3 GET requests per second on Node, one at a time, 1.16 times as fast as the next fastest library (`fast-s3`), with the same signatures as botocore on 6,582 test requests.

```js
import { getAuthHeaders } from 'sigflint';

const url = new URL('https://my-bucket.s3.us-east-1.amazonaws.com/photos/cat.jpg');
const headers = await getAuthHeaders(
  { method: 'GET', url, region: 'us-east-1' },
  { accessKeyId: process.env.AWS_ACCESS_KEY_ID, secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY },
);
const response = await fetch(url, { headers });
```

It signs requests with the `Authorization` header or as a presigned URL, for S3 and for any other service (`service: 'dynamodb'`, `'sqs'`, `'execute-api'`, ...), and it also does multi-region signatures (SigV4a), chunked uploads and event streams.

**Good fit**

- You call AWS or an S3-compatible service with `fetch` or your own HTTP client, and need only the signature.
- Your code runs on Cloudflare Workers, Deno, Bun or in a browser, or its bundle has to stay small.
- You sign many requests, or need presigned URLs, SigV4a, chunked uploads or event streams.

**Not a fit**

- You want uploads, retries, credential lookup or typed service calls. Use the [AWS SDK](https://github.com/aws/aws-sdk-js-v3).
- You want a stream or `Blob` hashed for you. Sigflint hashes text and `Uint8Array` bodies; for anything else, pass the SHA-256 you already have or sign without it.
- You are on Node.js older than 22.12.

**What you get**

- **Correct.** It returns the same signature as botocore for all 3,360 S3 requests in its test corpus, and for 1,622 requests to other services and 1,600 presigned URLs. For S3, only the four AWS-published examples in that corpus check path and query normalization independently ([why](docs/benchmarks.md#s3-path-and-query-normalization)). SigV4a signatures verify against the AWS CRT's, and every chunk and event signature in the test corpus matches the AWS SDK's. See [how it is tested](docs/benchmarks.md#how-it-is-tested).
- **Fast.** About 470,000 to 920,000 single-region header or presigned-URL signatures per second on Node and 530,000 to 1,300,000 on Bun, one at a time (multi-region SigV4a: about 56,000 to 64,000), and 380,000 to 610,000 S3 header signatures per second on Deno. Sigflint is 1.06 to 1.35 times as fast as `fast-s3`, the closest library (no clear difference on the GET that needs encoding on Bun or the part upload on Node or the 1 KiB upload on Node), and at least 1.6 times as fast as the others, on the requests they sign correctly on Node and Bun. Measured on Node 26.15.1 and Bun 1.5.0 (2026-12-23) and, with an earlier timer, Deno 2.9.6; see [speed](docs/benchmarks.md#speed).
- **Small, and you pay only for what you import.** Signing headers is 6.5 kB minified, 3.0 kB gzipped; presigned URLs, SigV4a, chunked uploads and event streams each add to a bundle only when imported. Nothing to install with it. See [size](docs/benchmarks.md#size).
- **Everywhere.** One import on Node, Bun, Deno and Cloudflare Workers, with or without `nodejs_compat`. See [runtimes](#runtimes).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/bompus/sigflint/HEAD/docs/speed-dark.svg?v=9">
  <img alt="Bar chart: S3 GET signatures per second, one at a time, on Node.js and Bun, for Sigflint and ten other libraries" src="docs/speed-light.svg?v=9">
</picture>

Signatures per second, one at a time; longer bars are better. On Node 26.15.1, Sigflint signs 917,000 plain S3 GETs per second and `fast-s3`, the fastest of the other libraries, 798,000. Sigflint's figure includes parsing the URL and signing many requests in the same second; a request alone in its second takes about [1.7 times as long on Node and 1.5 times on Bun](docs/benchmarks.md#methodology-and-limits). `fast-s3` is the signer inside [`@platformatic/fast-s3`](https://github.com/platformatic/fast-s3), a full S3 client that does not export it.

## Install

With npm:

```sh
npm install sigflint
```

With Bun:

```sh
bun add sigflint
```

Bun loads its own build directly; run your script with `bun run <file>`.

Node.js 22.12 or newer (it is an ES module; Node 22.12 can also `require()` it). Bun and Deno need no build step.

Then [sign a first request](docs/first-request.md). If a service refuses it, see [Troubleshooting](docs/troubleshooting.md).

If Sigflint is useful to you, please [star it on GitHub](https://github.com/bompus/sigflint). It helps other
people find it.

## Usage

Sign a request and send the returned headers with it. The `host` header is signed but not returned; your HTTP client sets it from the URL.

```js
import { getAuthHeaders } from 'sigflint';

const credentials = { accessKeyId, secretAccessKey, sessionToken }; // sessionToken is optional

// upload an object: the body is hashed into x-amz-content-sha256
const url = new URL('https://my-bucket.s3.us-east-1.amazonaws.com/notes/today.json');
const body = JSON.stringify({ done: true });
const headers = await getAuthHeaders(
  { method: 'PUT', url, region: 'us-east-1', body, signHeaders: { 'content-type': 'application/json' } },
  credentials,
);
await fetch(url, { method: 'PUT', headers, body });
```

For a large body or a stream, skip hashing and send `unsignedPayload: true`. S3 accepts that over HTTPS.

```js
const headers = await getAuthHeaders({ method: 'PUT', url, region, unsignedPayload: true }, credentials);
```

For another S3-compatible service, pass its region name and URL (`https://us-sea-1.linodeobjects.com/bucket/key`, `http://127.0.0.1:9000/bucket/key`). These are examples of the form, not endpoints that were tried. Nothing has been sent to AWS S3, and a service that canonicalizes requests differently from S3 may reject the signatures; see [which live servers were tried](docs/benchmarks.md#live-servers). Write `%2B` when you mean a plus in the path ([how the path is read](docs/guide.md#how-it-reads-the-url)).

More in the [guide](docs/guide.md): [other services](docs/guide.md#other-services), [presigned URLs](docs/guide.md#presigned-urls), [SigV4a](docs/guide.md#sigv4a-multi-region), [chunked uploads](docs/guide.md#chunked-uploads), [event streams](docs/guide.md#event-streams), why to always `await`, and the [full API](docs/guide.md#api).

## Runtimes

Node.js 22.12 and later, Bun, Deno, and Cloudflare Workers with or without `nodejs_compat`; browsers get the same WebCrypto code. Node, Bun, Deno and local Workers were checked against botocore's signature for one S3 request. The grid, with the other libraries, is in the [benchmarks](docs/benchmarks.md#runtimes).

For hosting services such as Vercel, Netlify, Supabase and AWS Lambda, see [deployment platforms](docs/guide.md#deployment-platforms). That guide distinguishes runtime compatibility from testing on a hosted service.

## Benchmarks

The [correctness comparison](docs/benchmarks.md#correctness) includes fast-s3, s3mini, tiny-oss, lean-s3 and s3-lite-client, alongside the other libraries, with explicit input methods, supported-request counts and missing measurements.

Correctness, [speed](docs/benchmarks.md#speed), [memory](docs/benchmarks.md#memory) and [size](docs/benchmarks.md#size), the [test corpora](docs/benchmarks.md#how-it-is-tested) and the [methodology and limits](docs/benchmarks.md#methodology-and-limits) are in [docs/benchmarks.md](docs/benchmarks.md), and [Feature comparison](docs/comparison.md) compares signing features, runtimes, bundle sizes and dependencies across all twelve libraries. Every figure there comes from raw results committed in `bench/results/`. The speed, memory and import figures on Node and Bun are for the latest release and are measured again before each one; the Deno speeds are from an older run on 2026-10-30.

## Scope

Sigflint signs requests for every AWS service in header form and as presigned URLs, plus SigV4a, chunked uploads and event streams. Not included, and not promised:

- hashing streams, `Blob`s or `FormData`: pass the body as text or a `Uint8Array`, or use `unsignedPayload`
- an HTTP client, retries, credential providers or region lookup
- anything that is not SigV4 or SigV4a

Open an issue describing the use case if you need one of them.

## Documentation

Read it on [docs.bompus.com](https://docs.bompus.com/sigflint/), with search, or here: the [overview](docs/README.md) lists every page: a first request, the guide and API, troubleshooting and the benchmarks.

## Development

[CONTRIBUTING.md](CONTRIBUTING.md) covers setup, the tests and checks, and how to add a test request.

## Security

See [SECURITY.md](SECURITY.md). Sigflint never logs credentials or writes them anywhere. Its signing-key caches keep secret keys in process memory: each cached signing key (up to 1,000 per cache) is stored under a lookup string that contains the secret access key it was derived from.

## Sponsoring

Sigflint is built and maintained by one person. If it saves you time, you can
sponsor it monthly or once through
[GitHub Sponsors](https://github.com/sponsors/bompus), or leave a tip on
[Ko-fi](https://ko-fi.com/bompus).

## License

[MIT](LICENSE). `CODE_OF_CONDUCT.md` is the Contributor Covenant under CC BY 4.0; see `THIRD_PARTY_NOTICES.md`.
