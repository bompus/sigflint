# Feature comparison

What each AWS Signature Version 4 library in the benchmark cohort supports, read from its package metadata and source on 2026-12-29. [Benchmarks](benchmarks.md) measures correctness, speed, memory and bundle size for the same libraries pinned in `bench/bun.lock`. Each table lists Sigflint first, then the other libraries in alphabetical order by displayed name.

## Kind and package

| Library | Version | Kind | Services | Direct deps, license |
| --- | --- | --- | --- | --- |
| **Sigflint** | 1.2.1 | Standalone signer | All AWS services | 0, MIT |
| aws4 | 1.13.2 | Standalone signer | All AWS services | 0, MIT |
| aws4fetch | 1.0.20 | Standalone signer and `fetch` wrapper | All AWS services | 0, MIT |
| aws-sig | 2.1.0 | Standalone signer | All AWS services | 0, MIT |
| fast-s3 (`@platformatic/fast-s3`) | 0.2.0 | Full S3 client (signer not exported) | S3 only | 2, Apache-2.0 |
| lean-s3 | 0.12.0 (`583f297a`) | Full S3 client (signer not exported) | S3 only | 2, MIT |
| minio | 8.0.7 | Full S3 client | S3 only | 13, Apache-2.0 |
| s3-lite-client (`@bradenmacdonald/s3-lite-client`) | 1.0.1 | Full S3 client (signer not exported) | S3 only | 0, MIT |
| s3mini | 1.0.3 | Full S3 client (signer not exported) | S3 only | 0, MIT |
| @smithy/signature-v4 | 5.7.6 | Standalone signer (AWS SDK v3) | All AWS services | 3, Apache-2.0 |
| tiny-oss | 1.2.1 (`8b8f928d`) | Full S3 and OSS client (signer not exported) | S3 and OSS | 1, MIT |
| @wdl-dev/aws-sigv4 | 3.0.4 | Standalone signer and `fetch` wrapper | All AWS services | 0, Apache-2.0 |

## Signing features

| Library | Header signing | Presigned URLs | SigV4a multi-region | Chunked and event streams |
| --- | --- | --- | --- | --- |
| **Sigflint** | Yes | Yes | Yes | Both |
| aws4 | Yes | Yes (`signQuery`) | No | No |
| aws4fetch | Yes | Yes (`signQuery`) | No | No |
| aws-sig | Yes | Query params | No | No |
| fast-s3 | Internal | Yes | Internal | No (0.2.0) |
| lean-s3 | Internal | Yes | No | No |
| minio | Internal | Yes | No | No |
| s3-lite-client | Internal | Yes | No | No |
| s3mini | Internal | Yes | No | No |
| @smithy/signature-v4 | Yes | Yes | Wrapper + SigV4a impl | Event streams; chunk signing via private `signEvent` |
| tiny-oss | Internal | Yes | No | No |
| @wdl-dev/aws-sigv4 | Yes | No | No | No |

Notes on specific rows:

- `aws-sig` signs query parameters without setting `X-Amz-Expires` by default.
- `fast-s3` 0.2.0 is the version locked in `bench/bun.lock`. Later releases of `@platformatic/fast-s3` added signed chunked uploads.
- `@aws-sdk/signature-v4-multi-region` wraps `@smithy/signature-v4` for SigV4 and delegates SigV4a to a separate implementation: `@aws-sdk/signature-v4-crt` (native CRT, Node.js only) or the AWS SDK's JS SigV4a signer.
- `@smithy/signature-v4` exposes event-stream signing publicly; `conformance/streams/gen-stream.mjs` also generates chunk signatures by calling its `signEvent` method (marked private in its type declarations) with empty headers, rather than a public chunked-upload helper.

## Runtimes and bundle size

Runtime checks come from [Benchmarks § Runtimes](benchmarks.md#runtimes), and sizes come from [Benchmarks § Size](benchmarks.md#size) (header signer bundled and minified with Bun 1.5.0).

| Library | Node, Bun, Deno | Workers, no flag | Header signer, min + gzip (bytes) ↓ | Tree-shakes by signer |
| --- | --- | --- | --: | --- |
| **Sigflint** | Yes | Yes | 3,044 | Yes (`sideEffects: false`) |
| aws4 | Yes | No | 3,234 | No |
| aws4fetch | Yes | Yes | 2,912 | No |
| aws-sig | Yes | Yes | 4,152 | No |
| fast-s3 | Yes | No | 1,739 | No |
| lean-s3 | Yes | No | 1,229 | No |
| minio | Yes | No | 83,404 | No |
| s3-lite-client | Yes | Yes | 1,176 | No |
| s3mini | Yes | Yes | 10,190 | No |
| @smithy/signature-v4 | Yes | With web hash | 55,165 | No |
| tiny-oss | Yes | Yes | 3,116 | No |
| @wdl-dev/aws-sigv4 | Yes | Yes | 5,451 | No |

Sizes for `fast-s3`, `lean-s3`, `s3-lite-client` and `tiny-oss` measure only their internal signing core, which those packages do not export; `s3mini` measures the full client class.

## When another library fits better

- Use the [AWS SDK for JavaScript v3](https://github.com/aws/aws-sdk-js-v3) or a full S3 client (`fast-s3`, `lean-s3`, `minio`, `s3-lite-client`, `s3mini`) when you want multipart uploads, retries, XML parsing or credential-chain lookup. Sigflint only signs requests.
- Use `aws4fetch` or `@wdl-dev/aws-sigv4` when you want a `fetch` wrapper with built-in retry handling rather than plain headers or a signed URL.
- Use `Sigflint` when you need a standalone, zero-dependency signer across Node, Bun, Deno, Workers and browsers. It also covers presigned URLs, SigV4a, chunked uploads and event streams in a small bundle; see the [Guide](guide.md) for every signer.
