# Changelog

## Unreleased

- Speed, memory and import were measured again for all twelve comparison arms on Node 26.15.1 and Bun 1.5.0 (the 2026-12-01 figures were on Node 26.14.0 and Bun 1.4.5), and the charts, tables and README figures were regenerated from the published 1.0.6 builds. An S3 GET takes 0.97 µs on Node and 0.66 µs on Bun (1.00 and 0.65 before). Bun's peak memory figures are lower than before for every library, by 0.6 to 12.6 MiB, but they depend on the page-cache state of the `bun` executable and are not compared across runs. Bun 1.5.0 regressions found on the way were reported upstream: more CPU for part-upload signing (oven-sh/bun#51230) and more heap per parsed URL (oven-sh/bun#51231, which also reports URL getters slower than Node).
- TypeScript now rejects SigV4a headers passed directly to `chunkSigner` or `eventSigner` from either entry point. Both signers still accept headers stored as `Record<string, string>`.

- Simplified SigV4a key sharing and path and query encoding. Compared with 1.0.6, the Node and Bun builds are each 462 bytes smaller. With Bun 1.4.4, the full WebCrypto bundle is 14 bytes smaller minified, 8 bytes smaller with gzip and 4 bytes smaller with Brotli.
- The TypeScript declarations for `getAuthHeadersV4a` and `presignV4a` from `sigflint/web` now require `regionSet`, matching `sigflint` and the runtime checks.

## 1.0.6 - 2026-12-10

- The WebCrypto entry no longer builds a 64-character constant when it is imported, so a bundle that imports only `getAuthHeaders` is 22 bytes smaller again: 5,235 bytes minified, as in 1.0.4 (1.0.5 was 5,257).
- Speed, memory and import were measured again for all twelve comparison arms on Node 26.14.0 and Bun 1.4.5 (the 1.0.4 figures were on Node 26.13.0 and Bun 1.4.4), and the charts, tables and README figures were regenerated. Each runtime's build is byte-identical to its 1.0.4 build. sigflint's speed barely moved (an S3 GET takes 1.00 µs on Node, 0.99 before, and 0.65 µs on Bun, as before; some other libraries moved more, for example the median time per signature of `@wdl-dev/aws-sigv4` on Bun fell by 17% to 23% on the four S3 header workloads, and by 8% and 0.5% on its API Gateway and SQS ones). Memory and import did: sigflint's peak memory fell from 111.8 to 82.9 MiB on Node and rose from 73.8 to 81.5 MiB on Bun, so Bun is no longer clearly below Node (the ranges overlap); import plus first signature fell from 2.12 to 1.35 ms on Node and rose from 1.43 to 1.80 ms on Bun. `bench/results/node-26.14.0-bun-1.4.5-node-bun.md` pairs every row.

## 1.0.5 - 2026-11-06

- In Cloudflare Workers and browsers (the WebCrypto entry), a refused `eventSigner` `sign` call, for example one with a `now` of `NaN` or a `null` message, no longer makes every later call on that signer reject. It now leaves the signer where it was, as the Node, Bun and Deno entries do.
- On the same entry, `chunk(data)` and `sign(message)` now read the buffer when they are called, not when their turn in the queue comes. A caller that reused its buffer straight after the call got a signature for the new bytes; it now gets the one the other entries give.
- The built files that Node and Bun load are byte-identical to those of 1.0.2 to 1.0.4, so the speed, memory and import figures were not measured again. The WebCrypto entry grows (minified) by 22 bytes for `getAuthHeaders`, 331 for `chunkSigner` and 159 for `eventSigner`; `bench/results/release-1.0.5.md` has the new sizes.

## 1.0.4 - 2026-11-01

Documentation only: the code is unchanged since 1.0.2 (`src/` is the same tree and the built files are byte-identical).

- Speed, memory, import and size were measured again for all twelve comparison arms on Node 26.13.0 and Bun 1.4.4, with Tinybench for signing speed and Hyperfine for cold starts instead of hand-written timers. Speed and other-service figures use two rounds, a count chosen before the run; memory and import use five, because two left most comparisons unsettled. The Deno table keeps its earlier timer. Figures from different timers are not comparable.
- The comparison now includes the signing cores of four S3 clients (s3mini, tiny-oss, lean-s3, s3-lite-client): correctness against the botocore corpus with edge cases, session credentials and supported presign APIs, and the runtime grid on Node, Bun, Deno and local Workers. Unsupported requests and missing measurements are shown as such. Every library now gets the 316 requests with a session token, as it takes one, and the 127 presigned URLs for other services that opt out of payload signing. The comparison runs against `@smithy/signature-v4` 5.7.5 and Wrangler 4.156.0.
- Correction to the 1.0.3 comparison, which understated two libraries: its `aws-sig` and `@wdl-dev/aws-sigv4` adapters dropped the body of GET and HEAD requests (ordinary matches are now 379 and 1,174 of 1,520, were 226 and 666), and the `@wdl-dev/aws-sigv4` header adapter for other services passed a string body, so the library added and signed a Content-Type (906 of the 1,399 requests it supports match, was 826).
- Cloudflare R2 agrees with signing a raw `+` in an S3 path as a space. Four read-only `GET` requests: R2 accepted the signature for `+` signed as `%20` and rejected the same URL signed as `%2B`. Which object it then names was not tested. `docs/guide.md` and the README say so.

## 1.0.3 - 2026-10-29

- Document installing with Bun (`bun add sigflint`) and running a script with `bun run`, alongside npm. Documentation only; no code or benchmark change.

## 1.0.2 - 2026-10-29

- Node and Bun load unminified files bundled with Bun instead of esbuild. The files are 24,690 and 23,518 bytes, compared with 24,374 and 23,200 bytes in the published 1.0.1 package. Builds, checks and publishing use Bun 1.4.4.
- Speed, memory, import and size measurements were repeated on the shipped build with Node 26.12.1 and Bun 1.4.4. The five-round comparison against published 1.0.1 found no clear S3 signing-speed change. Charts and tables in `docs/benchmarks.md` show the new figures and limits. Header signing alone is 5,677 bytes minified and 2,769 bytes gzipped for the Node entry.
- Formatting, lint and strict type checks now cover the library, tests, conformance generators and benchmark tools. Bun formats and checks types; TypeScript emits declarations. Public signing APIs and types are unchanged. Generated declarations for internal helpers now have parameter types instead of `any`.

## 1.0.1 - 2026-10-18

- A lowercase `method` (`get`) is signed as upper case (`GET`), as botocore does. `fetch` sends `get`, `put`, `post`, `delete`, `head` and `options` in upper case, so before this the signature did not match and the service answered `SignatureDoesNotMatch`. Node's `fetch` sends `patch` as written, so pass `PATCH` in upper case to both sigflint and `fetch`.
- `end(trailers)` on a chunk signer throws a `TypeError` when a trailer name or value holds a line break. Before, the break was signed as another trailer line.
- Correction to the 1.0.0 entry: a raw `+` in an S3 path is signed as a space, but "as S3 reads it" was not verified. Nothing has been tried against AWS S3, and a local `s3s-fs` 0.17.0 server reads a raw `+` as a plus sign and rejected the signature. Write `%2B` in the URL to mean a plus: that server accepted it from sigflint and from botocore. The signing is unchanged (`docs/guide.md`).
- Correction to the 1.0.0 entry: a bundler that picks the `node` or `bun` condition gets the built file (`dist/`) and drops unused signers just as well; the per-signer modules (`src/`) go to the `workerd`, `worker` and `browser` conditions and to bundlers that match none of them.

## 1.0.0 - 2026-10-16

First version: AWS Signature Version 4 signing for every AWS service.

- `getAuthHeaders(request, credentials)` returns the headers to send, for S3 and, with `request.service`, any other service. It never modifies the request or its URL.
- `presign(request, credentials)` returns a presigned URL.
- `getAuthHeadersV4a` and `presignV4a` sign with SigV4a (ECDSA P-256) for the regions in `request.regionSet`.
- `chunkSigner(authHeaders, credentials)` signs aws-chunked uploads, with signed trailing headers; `eventSigner(authHeaders, credentials)` signs event-stream messages.
- Session tokens (`credentials.sessionToken`) and unsigned payloads (`request.unsignedPayload`).
- Path and query encoding, query sorting and header trimming follow the specification; a raw `+` in an S3 path is a space, as S3 reads it. Other services normalise the path and encode it twice.
- Input that cannot be signed correctly throws: `signHeaders` that name `x-amz-date`, `authorization` or `__proto__` or hold a line break, a presigned URL that is not http or https or is already presigned, an `expires` outside 1 to 604800 seconds, and the headers of a SigV4a signature given to `chunkSigner` or `eventSigner`. An empty chunk is not signed, because it would end the upload.
- No dependencies. Node.js 22.12 and later, Bun, Deno and Cloudflare Workers; the signing-key cache is shared by an entry's signers.
- Each signer is its own module and export, so a bundle holds only what it imports. Node and Bun load one built file (`dist/`) instead of six modules; the `workerd`, `worker` and `browser` conditions and bundlers keep the per-signer modules.
- Cloudflare Workers and browsers get a WebCrypto implementation through the `workerd`, `worker` and `browser` export conditions, with or without `nodejs_compat`. There every signer returns a promise (the chunk and event signers' methods do); the types are `x | Promise<x>`, so always `await`. `sigflint/web` imports that implementation directly.
- Speed, memory and size are measured against six other libraries (`docs/benchmarks.md`, `bench/`).
