# Changelog

## Unreleased

### Added

- The documentation has an overview, a first-request page, a troubleshooting page and a feature comparison.
- The documentation is also a website: [docs.bompus.com/sigflint](https://docs.bompus.com/sigflint/).

## 1.2.1 - 2026-12-23

Valid requests are signed the same way as in 1.2.0.

### Fixed

- A line break in the name of a `signHeaders` entry now throws a `TypeError`, as one in its value already did. It used to give a signature that no server accepts.

### Changed

- Bundles grow by 0.1 kB minified: `getAuthHeaders` is now 6.5 kB on Node.js and 6.1 kB on Bun; `sigflint/web` is 6.2 kB.
- Speed, memory and size were measured again, on a busier computer than for 1.2.0, so every library's signatures per second are lower. Sigflint is 1.06 to 1.35 times as fast as `fast-s3`, the closest library, with no clear difference on the part upload or the 1 KiB upload on Node.js, or on the GET that needs encoding on Bun.

## 1.2.0 - 2026-12-23

Valid requests are signed the same way as in 1.1.0.

### Added

- `body` can be a `Uint8Array` (a Node `Buffer` is one) as well as text. It was already hashed correctly, but the types and the documentation allowed only text.

### Changed

- **More input that cannot work is now refused.** A `secretAccessKey` with a line break in it, and `signHeaders` or `chunkSigner` trailers that are a `Headers` object or a `Map` or have an `undefined` value, throw a `TypeError`; in `sigflint/web` the promise rejects with it, except that `chunkSigner` and `eventSigner` refuse such a key at once. These calls used to return a signature that did not cover the request you meant, so a test against a server that ignores signatures can start to fail.
- Bundles grow by 0.1 to 0.3 kB minified: `getAuthHeaders` is now 6.4 kB on Node.js and 6.0 kB on Bun and in `sigflint/web`.
- Speed, memory and size were measured again. Sigflint is 1.04 to 1.33 times as fast as `fast-s3`, the closest library (1.04 to 1.32 in the run for 1.1.0), with no clear difference on the 1 KiB upload on Node.js or the GET that needs encoding on Bun.

## 1.1.0 - 2026-12-22

Signatures of valid requests are the same as in 1.0.7. Speeds compare the two versions on Node.js 26.15.1 and Bun 1.5.0, with the URL parsed before the call.

### Changed

- **A request that cannot work is now refused.** A `url` given as text and an empty or missing `accessKeyId` or `secretAccessKey` throw a `TypeError`; in `sigflint/web` the promise rejects with it. `chunkSigner` and `eventSigner` check only `secretAccessKey`, and throw at once in `sigflint/web` too. These calls used to return a signature that the service rejects, so a test against a server that ignores signatures can start to fail.
- Presigned URLs sign about 3 times as fast, and with a long session token used again about 7 times on Node.js and 12 times on Bun. The encoded token is now kept in memory between calls (see `SECURITY.md`).
- Signing headers is 1.1 to 1.2 times as fast when several requests are signed in the same second, and up to 1.5 times for services other than S3 whose path needs no clean-up. A request that changes region on every call takes about 3% longer. One that is alone in its second takes about 6% longer on Bun and 7% less time on Node.js.
- Event-stream messages of 4 KiB sign about 3 times as fast on Node.js and 4 times on Bun, using the runtime's own CRC-32 where it has one. Messages of 100 bytes sign about 1.7 and 2.1 times as fast.
- In `sigflint/web`, chunks and event messages signed at the same time are hashed side by side, about 1.8 times as fast for 64 KiB chunks.
- On Bun, importing Sigflint and signing the first request takes about 2 ms less, because `node:crypto` loads only when SigV4a is used.
- Bundles grow: `getAuthHeaders` by 0.4 kB minified on Node.js, 0.7 kB on Bun and 0.5 kB in `sigflint/web`; with `presign` added, by 0.9 to 1.2 kB.
- The package no longer ships seven type files that no import could reach.
- The benchmark has a new method, described in `bench/protocol.md`. Every library runs in the same process, Sigflint's own URL parsing is counted, and `@platformatic/fast-s3` is included. Its signer is the fastest of the other libraries: Sigflint is 1.04 to 1.32 times as fast, except that the 1 KiB upload on Node.js shows no clear difference.
- The README, `docs/benchmarks.md` and their charts give signing speed as signatures per second, one at a time, instead of microseconds per signature.
- The banners, social preview, charts and documentation write the project name as Sigflint. The package name stays `sigflint`.
- The README banner and social preview use larger text and say that Sigflint signs AWS requests for JavaScript and TypeScript.

### Fixed

- `docs/benchmarks.md` and the README overstated Sigflint's lead. The benchmark had charged most of the other libraries for hashing an empty body, and `lean-s3`, `s3-lite-client` and `tiny-oss` also for parsing a date, on every call, and it had not counted Sigflint's URL parsing. On the plain S3 GET on Node.js, `lean-s3` takes 2.1 times as long as Sigflint, not 3.1 times. Every figure was measured again.

## 1.0.7 - 2026-12-21

### Changed

- Simplified SigV4a key sharing and path and query encoding, reducing built bundle sizes.
- Refreshed speed, memory, import and size benchmarks in `docs/benchmarks.md` on Node 26.15.1 and Bun 1.5.0.

### Fixed

- TypeScript now rejects SigV4a headers passed directly to `chunkSigner` or `eventSigner` while still accepting `Record<string, string>`.
- `getAuthHeadersV4a` and `presignV4a` declarations in `sigflint/web` now require `regionSet`, matching `sigflint` and runtime checks.

## 1.0.6 - 2026-12-10

### Changed

- Avoided creating a 64-character chunk-signature placeholder at import time in `sigflint/web`, cutting `getAuthHeaders`-only web bundles by 22 bytes.
- Refreshed benchmark charts and tables in `docs/benchmarks.md` for Node 26.14.0 and Bun 1.4.5.

## 1.0.5 - 2026-11-06

### Fixed

- A rejected `eventSigner.sign()` call in `sigflint/web` no longer leaves later calls on that signer rejecting.
- `chunk()` and `sign()` in `sigflint/web` now read input buffers immediately when called instead of when queued, preventing corruption when callers reuse buffers.

## 1.0.4 - 2026-11-01

### Changed

- Refreshed `docs/benchmarks.md` using Tinybench and Hyperfine on Node 26.13.0 and Bun 1.4.4 (documentation only; code unchanged since 1.0.2).
- Added four S3 client signing cores (`s3mini`, `tiny-oss`, `lean-s3`, `s3-lite-client`), session-token cases and payload-opt-out presign cases to `docs/benchmarks.md`.
- Documented Cloudflare R2's handling of raw `+` in S3 paths in `README.md` and `docs/guide.md`.

### Fixed

- Corrected the `aws-sig` and `@wdl-dev/aws-sigv4` benchmark adapters that had understated their match counts in 1.0.3.

## 1.0.3 - 2026-10-29

### Changed

- Documented installing and running with Bun (`bun add sigflint`, `bun run`) alongside npm.

## 1.0.2 - 2026-10-29

### Changed

- Switched Node and Bun distribution bundles from esbuild to `bun build`, with unchanged public APIs and types.
- Added parameter types to generated internal helper declarations instead of `any`.
- Refreshed `docs/benchmarks.md` on Node 26.12.1 and Bun 1.4.4.

## 1.0.1 - 2026-10-18

### Fixed

- Lowercase HTTP `method` values (such as `'get'`) are now uppercased when signing to match botocore and `fetch` (pass `'PATCH'` uppercase for Node's `fetch`).
- `chunkSigner.end(trailers)` now throws a `TypeError` when a trailer name or value contains a line break instead of signing it as an extra trailer line.

### Changed

- Clarified `docs/guide.md` on writing `%2B` for a literal `+` in S3 paths and on `dist/` versus `src/` export-condition bundling.

## 1.0.0 - 2026-10-16

### Added

- Initial release of zero-dependency AWS SigV4 and SigV4a request signing for Node.js 22.12+, Bun, Deno, Cloudflare Workers and browsers.
- Header signing (`getAuthHeaders`), presigned URLs (`presign`), multi-region SigV4a (`getAuthHeadersV4a`, `presignV4a`), aws-chunked uploads (`chunkSigner`) and event streams (`eventSigner`).
- Session token (`sessionToken`) and `unsignedPayload` support, shared signing-key caching, and strict input validation for headers, URLs, expiry ranges and empty chunks.
- Tree-shakeable exports with automatic WebCrypto selection (always `await` results) and an explicit `sigflint/web` entry point.
