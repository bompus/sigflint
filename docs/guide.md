# Guide

More than the basics in the [README](../README.md): other services, presigned URLs, SigV4a, chunked uploads, event streams, and the full API.

## Usage

### Other services

Pass `service` (the default is `s3`). Other services send `x-amz-content-sha256` only when you ask for an unsigned payload, and normalise the path the way their canonical request requires.

```js
const url = new URL('https://dynamodb.us-west-2.amazonaws.com/');
const body = JSON.stringify({ TableName: 'cats', Key: { id: { S: '1' } } });
const headers = await getAuthHeaders(
  { method: 'POST', url, service: 'dynamodb', region: 'us-west-2', body, signHeaders: { 'content-type': 'application/x-amz-json-1.0', 'x-amz-target': 'DynamoDB_20120810.GetItem' } },
  credentials,
);
await fetch(url, { method: 'POST', headers, body });
```

### Presigned URLs

```js
import { presign } from 'sigflint';

const link = await presign(
  { method: 'GET', url: new URL('https://my-bucket.s3.us-east-1.amazonaws.com/photos/cat.jpg'), region: 'us-east-1', expires: 900 },
  credentials,
);
```

`expires` is the lifetime in seconds (default 3600). The signed headers are `host` and any headers you list in `signHeaders`. The URL's own query parameters are kept. For services other than S3, Sigflint signs the body hash by default.

S3 presigned URLs always use `UNSIGNED-PAYLOAD`. To avoid computing a hash that S3 presigning discards, omit `body` from the request you pass to `presign` or `presignV4a`. If the request already includes a body, set `unsignedPayload: true` to skip hashing it. Either way, send the body with the upload.

```js
const uploadUrl = await presign(
  { method: 'PUT', url: new URL('https://my-bucket.s3.us-east-1.amazonaws.com/notes.txt'), region: 'us-east-1' },
  credentials,
);
await fetch(uploadUrl, { method: 'PUT', body: 'Hello from sigflint!' });
```

### SigV4a (multi-region)

```js
import { getAuthHeadersV4a, presignV4a } from 'sigflint';

const headers = await getAuthHeadersV4a({ method: 'GET', url, region: 'us-east-1', regionSet: '*' }, credentials); // or 'us-east-1,us-west-2'
const link = await presignV4a({ method: 'GET', url, regionSet: 'us-east-1,us-west-2' }, credentials);
```

The signature is ECDSA P-256 and the credential scope has no region; `regionSet` is signed as `x-amz-region-set` (a query parameter in a presigned URL) and is required. It is a separate export so a bundle that does not import it does not contain it.

Only SigV4 headers can start a chunk or event stream. TypeScript distinguishes `SigV4Headers` from `SigV4aHeaders` using an optional `sigflint:algorithm` marker that exists only in the types. If you store headers as `AuthHeaders` or `Record<string, string>`, TypeScript loses that distinction. Both stream signers still check the signature at runtime.

### Chunked uploads

Send an upload with `x-amz-content-sha256: STREAMING-AWS4-HMAC-SHA256-PAYLOAD` (or `...-PAYLOAD-TRAILER`) in `signHeaders`, then sign the body piece by piece. Every chunk is signed with the signature before it, so sign them in order.

```js
import { getAuthHeaders, chunkSigner } from 'sigflint';

const headers = await getAuthHeaders({ method: 'PUT', url, region, signHeaders: { 'x-amz-content-sha256': 'STREAMING-AWS4-HMAC-SHA256-PAYLOAD', 'content-encoding': 'aws-chunked', 'x-amz-decoded-content-length': String(total) } }, credentials);
const signer = chunkSigner(headers, credentials);
const frames = [await signer.chunk(part1), await signer.chunk(part2), await signer.end()]; // the bytes to send, in order
```

TypeScript 5.7 and later may refuse a frame as a `fetch` body, because its type does not say which kind of buffer holds it. The bytes are always in an `ArrayBuffer`, so `frame as Uint8Array<ArrayBuffer>` is safe.

`end(trailers)` takes trailing headers such as `{ 'x-amz-checksum-crc32c': '...' }` and signs them (use the `-PAYLOAD-TRAILER` form).

### Event streams

```js
import { eventSigner } from 'sigflint';

const signer = eventSigner(headers, credentials); // headers from the request that opened the stream
const frame = await signer.sign(encodedMessage);  // the signed event to send
```

### Always `await`

On Node.js, Bun and Deno `getAuthHeaders` and `presign` return their result directly, and the chunk and event signers' methods return bytes. In Cloudflare Workers and browsers they return promises, because the only SHA-256 and HMAC there is WebCrypto, which has only promises. The package picks the right one when you import it (the `workerd`, `worker` and `browser` export conditions select the WebCrypto code, with or without `nodejs_compat`), so `await` the result and the same code runs everywhere. The TypeScript type is `headers | Promise<headers>` (and likewise for the others), so forgetting the `await` is a compile error rather than a request with no signature.

`sigflint/web` selects the WebCrypto code on any runtime. On Node and Bun it is slower than the default, which uses the runtime's synchronous hash and HMAC, so import it only where you need it. (`bench/archive/await-cost.mjs` measures the cost of the `await` itself; the result is not part of the committed benchmarks.)

## API

### `getAuthHeaders(request, credentials)`

Returns an object of headers to send with the request (or, in Workers and browsers, a promise of it): `authorization`, `x-amz-date`, `x-amz-content-sha256` (S3, or when `unsignedPayload` is set), `x-amz-security-token` when you passed a session token, and any extra headers you asked it to sign (names lowercased). The request, including the `URL`, is not modified.

`request`

| Field | Type | |
|---|---|---|
| `method` | `string` | `GET`, `HEAD`, `PUT`, `POST`, `DELETE`; any case, it is signed in upper case |
| `url` | `URL` | the full request URL, host included |
| `service` | `string` | for example `s3` (the default), `dynamodb`, `sqs`, `execute-api` |
| `region` | `string` | for example `us-west-2`. Pass it: the default is an empty string, which AWS refuses and Cloudflare R2 takes as `auto` |
| `body` | `string` or `Uint8Array` | hashed into `x-amz-content-sha256`. A Node `Buffer` is a `Uint8Array`; wrap an `ArrayBuffer` in `new Uint8Array(buffer)`. In `sigflint/web`, bytes in a `SharedArrayBuffer` are refused, because WebCrypto does not read shared memory: pass a copy (`Uint8Array.from(bytes)`). Missing or empty means the hash of an empty body |
| `unsignedPayload` | `boolean` | send `UNSIGNED-PAYLOAD` instead of hashing the body |
| `signHeaders` | `Record<string, string>` | extra headers to sign and return, such as `x-amz-acl` or `content-type`. `x-amz-date` and `authorization` are set by the signer and are refused here |
| `now` | `number` | signing time in milliseconds since the epoch. Default: the current time |
| `expires` | `number` | `presign` and `presignV4a` only: lifetime in whole seconds, 1 to 604800 (7 days). Default 3600 |
| `regionSet` | `string` | `getAuthHeadersV4a` and `presignV4a` only, required: `us-east-1,us-west-2` or `*` |

`credentials`

| Field | Type | |
|---|---|---|
| `accessKeyId` | `string` | |
| `secretAccessKey` | `string` | |
| `sessionToken` | `string` (optional) | temporary credentials; signed and returned as `x-amz-security-token` |

### The other exports

| Export | Returns |
|---|---|
| `presign(request, credentials)` | the presigned URL, as a string |
| `getAuthHeadersV4a(request, credentials)` | the headers, signed with SigV4a |
| `presignV4a(request, credentials)` | the SigV4a presigned URL |
| `chunkSigner(authHeaders, credentials)` | `{ chunk(data), end(trailers?) }`: the bytes to send for each chunk, then the last chunk. `authHeaders` is what `getAuthHeaders` returned for the upload |
| `eventSigner(authHeaders, credentials)` | `{ sign(message, now?) }`: the signed event for each encoded message, in order |

Types are included (`.d.ts`, generated from the source).

### Input it refuses

These throw instead of returning a signature the service would reject:

- A `url` that is not a `URL` object, for example a string (`TypeError`).
- An `accessKeyId` or `secretAccessKey` that is missing or empty, for example from an environment variable that is not set (`TypeError`). `chunkSigner` and `eventSigner` check only `secretAccessKey`, because the access key id is not part of what they sign.
- A `secretAccessKey` with a line break in it, for example from a file read without trimming (`TypeError`).
- `signHeaders` given as a `Headers` object or a `Map`, whose headers would not be signed (`TypeError`). Pass `Object.fromEntries(headers)`.
- `signHeaders` that name `x-amz-date`, `authorization` or `__proto__`, whose value is `undefined`, or whose name or value holds a line break (`TypeError`).
- `end(trailers)` with a `Headers` object or a `Map`, or with a trailer that is `undefined` or whose name or value holds a line break (`TypeError`).
- `presign` and `presignV4a` with a URL that is not `http:` or `https:`, or that already carries `X-Amz-Signature` or `X-Amz-Algorithm` (`TypeError`), or an `expires` outside 1 to 604800 (`RangeError`).
- `chunkSigner` and `eventSigner` given the headers of a SigV4a signature (`TypeError`): chunks and events are signed with SigV4 only.
- `getAuthHeadersV4a` and `presignV4a` without `regionSet` (`TypeError`). In `getAuthHeadersV4a`, `regionSet` replaces an `x-amz-region-set` in `signHeaders`, whatever its value.

`chunk(data)` with an empty `data` returns it unchanged (zero bytes) and signs nothing, because a zero-length chunk ends the upload; call `end()` for that. Trailer names are lowercased before they are signed.

A call that is refused (a trailer with a line break, a `now` that is not a time, a message that is not a `Uint8Array`) throws, or on the promise-returning entry rejects, and leaves the signer where it was: the next call is signed with the signature before the refused one. The bytes you pass are read when you call, so you can reuse the buffer straight away.

### How it reads the URL

- **Paths.** For S3, percent-escapes are decoded and every byte except `A-Z a-z 0-9 - . _ ~ /` is encoded again, once. A raw `+` in the path is signed as a space (`%20`). That is this library's reading of how S3 treats it: the test corpus follows the same rule, botocore does not check it independently, and it has not been tried against AWS S3. Cloudflare R2 agrees: it accepted a raw `+` signed as `%20` and answered `SignatureDoesNotMatch` to the same URL signed as `%2B` (four read-only `GET` requests to a bucket that no longer exists, so each ended in an error after the signature check; which object a raw `+` then names was not tested). A local `s3s-fs` 0.17.0 server reads a raw `+` as a plus sign and rejected Sigflint's signature for it. To mean a literal plus, write `%2B`: it is signed as a plus, and that server accepted it from Sigflint and from botocore. `%20` is a space. An escape that is not valid (`%zz`, a lone `%`) is signed as a literal `%`. For every other service the path is normalised (empty segments dropped, `.` and `..` resolved) and encoded a second time, as the specification says.
- **Queries.** Names and values are decoded and encoded the same way, sorted by name and then value, and a name with no value is written as `name=`. Repeated names keep every value.
- **Headers.** Names are lowercased, values trimmed with runs of spaces collapsed, and the list sorted.

The signing key for each secret, date and region is derived once and kept (up to 1,000 of them), so a repeated call costs one hash and one HMAC over short strings (plus a hash of the body, when there is one).

## Deployment platforms

Hosting providers use different JavaScript engines and APIs. Sharing the word “edge” does not mean they run Cloudflare Workers. The [runtime grid](benchmarks.md#runtimes) checks local Node, Bun, Deno and workerd, not deployments on every provider below.

The following entry points follow the providers' documented runtimes. Provider deployments have not been tested. Use a supported Node version (22.12 or later) or a runtime with the WebCrypto APIs required by `sigflint/web`; always await the returned result.

| Platform | Documented runtime | Entry point and verification limit |
|---|---|---|
| [AWS Lambda and Lambda@Edge](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/lambda-at-edge-function-restrictions.html) | Node.js | `sigflint` on a supported Node version; local Node tested |
| [Bunny Edge Scripting](https://docs.bunny.net/scripting/runtime) | Restricted Deno runtime | `sigflint/web` is the WebCrypto entry to validate on this host; local Deno tested |
| [Cloudflare Workers](https://developers.cloudflare.com/workers/runtime-apis/web-crypto/) | workerd | `sigflint` or `sigflint/web`; local workerd tested with and without `nodejs_compat` |
| [Deno Deploy](https://docs.deno.com/deploy/) | Deno | `sigflint/web` avoids Node-specific export resolution; local Deno tested |
| [Google Cloud Run functions](https://cloud.google.com/functions/docs/runtime-support) | Node.js | `sigflint` on a supported Node version; local Node tested |
| [Microsoft Azure Functions](https://learn.microsoft.com/en-us/azure/azure-functions/functions-versions) | Node.js | `sigflint` on a supported Node version; local Node tested |
| [Netlify Edge Functions](https://docs.netlify.com/build/edge-functions/api/) | Deno | `sigflint/web`; local Deno tested |
| [Supabase Edge Functions](https://supabase.com/docs/guides/functions) | Deno-compatible edge runtime | `sigflint/web`; local Deno tested |
| [Vercel Functions](https://vercel.com/docs/functions/runtimes/node-js) | Node.js | `sigflint` on a supported Node version; local Node tested |

Vercel's [standalone Edge Functions are deprecated](https://vercel.com/docs/functions/runtimes/edge/edge-functions); its edge Routing Middleware remains supported. Existing middleware that provides standard WebCrypto can use the `sigflint/web` entry, but has not been tested here.

Fly.io and other container hosts can run a supported Node or Bun version; the container's runtime determines compatibility. [Fastly Compute](https://www.fastly.com/documentation/guides/compute/javascript/) and [Akamai EdgeWorkers](https://techdocs.akamai.com/edgeworkers/docs/crypto) have distinct runtime APIs and still need platform-specific checks before being listed as compatible. In particular, Akamai exposes crypto through its own module interface.

AWS CloudFront Functions is different from Lambda@Edge. Its [restricted JavaScript runtime](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/functions-javascript-runtime-20.html) is neither full Node nor the WebCrypto environment used by this package; it is not a supported deployment target.
