# Changelog

## Unreleased

### Changed

- Signing headers and presigned URLs takes 6 to 17% less time when several requests are signed in the same second. A bundle with `getAuthHeaders` grows by about 0.5 kB minified (0.7 kB for Bun), and on Node.js requests that change region on every call take about 5% longer.
- On Bun, importing Sigflint and signing the first request is about 2 ms quicker, because `node:crypto` loads only when SigV4a is used.
- A `url` given as text and an empty or missing `accessKeyId` or `secretAccessKey` now throw a `TypeError`. They used to return a signature that the service rejects.
- Presigned URLs sign about 2.5 times as fast on Node.js and Bun when the URL has no query, about 1.6 times with an encoded one, and about 5 times with a long session token used again, which is now kept in memory between calls (see `SECURITY.md`). The signatures are the same. A bundle with `presign` grows by about 0.3 kB minified.
- Event-stream messages of 4 KiB sign about 2.5 times as fast on Node.js and 3.5 times on Bun, using the runtime's own CRC-32 where it has one.
- Small event-stream messages (100 bytes) sign about 1.3 times as fast on Node.js and 1.1 times on Bun.
- Requests to services other than S3 whose path needs no clean-up sign about 1.3 times as fast.
- In `sigflint/web`, chunks and event messages signed at the same time are hashed side by side, about 1.8 times as fast for 64 KiB chunks. The bytes are the same.
- The package no longer ships seven type files that no import could reach.
- The comparison includes `@platformatic/fast-s3`, whose signer is the fastest of the other libraries: Sigflint is 1.0 to 1.3 times as fast.
- The benchmark runs the libraries side by side and takes about 10 minutes instead of waiting for a quiet machine.
- The README, `docs/benchmarks.md` and their charts give signing speed as signatures per second, one at a time, instead of microseconds per signature.
- The banners, social preview, charts and documentation write the project name as Sigflint. The package name stays `sigflint`.
- The README banner and social preview use larger text and say that Sigflint signs AWS requests for JavaScript and TypeScript.

### Fixed

- The benchmark had charged most of the other libraries for hashing an empty body, and `lean-s3`, `s3-lite-client` and `tiny-oss` also for parsing a date, on every call, so `docs/benchmarks.md` and the README overstated Sigflint's lead. On the plain S3 GET on Node, `lean-s3` takes 2.3 times as long as Sigflint, not 3.1 times. Every figure was measured again.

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
