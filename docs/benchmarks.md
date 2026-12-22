# Benchmarks, tests and limits

How Sigflint compares with the other libraries, and how it is checked. The summary is in the [README](../README.md). Tables put Sigflint first as the reference, then alternatives alphabetically by displayed name; the speed, size and memory charts put Sigflint first, then the others best to worst. Correctness rows stay grouped by input method.

The speed, memory, import and size figures below describe the unminified Node and Bun builds of Sigflint after 1.0.7 (`src/` tree `263739b3`, not released yet), built with Bun 1.5.0. Speed, memory and import were measured again on 2026-12-22 on Node.js 26.15.1 and Bun 1.5.0, with a new method that runs the libraries side by side ([measurement note](../bench/archive/protocol-fast-s3-20261222.md)). The same day the benchmark adapters were corrected: they had charged most of the other libraries for hashing an empty body, and the S3 clients also for parsing a date, on every call. Earlier versions of this page, up to 1.0.7, showed those libraries as slower than they are, so its older figures are not comparable with these.

Speed uses two rounds, each a library's best of three processes; memory and import use three rounds. Two Sigflint controls and reporting bands accompany the results. Raw evidence and the method are linked under Methodology and limits.

## Runtimes

<!-- BEGIN runtimes -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="runtimes-dark.svg">
  <img alt="Grid: which runtimes each library runs on" src="runtimes-light.svg">
</picture>

| Library | Node.js | Bun | Deno | Workers + nodejs_compat | Workers, no flag |
|---|:-:|:-:|:-:|:-:|:-:|
| **sigflint** | ✓ | ✓ | ✓ | ✓ | ✓ |
| **sigflint/web** | ✓ | ✓ | ✓ | ✓ | ✓ |
| aws4 | ✓ | ✓ | ✓ | ✓ | ✗ |
| aws4fetch | ✓ | ✓ | ✓ | ✓ | ✓ |
| aws-sig | ✓ | ✓ | ✓ | ✓ | ✓ |
| fast-s3 | ✓ | ✓ | ✓ | ✓ | ✗ |
| lean-s3 | ✓ | ✓ | ✓ | ✓ | ✗ |
| minio | ✓ | ✓ | ✓ | ✓ | ✗ |
| s3-lite-client | ✓ | ✓ | ✓ | ✓ | ✓ |
| s3mini | ✓ | ✓ | ✓ | ✓ | ✓ |
| @smithy/signature-v4 | ✓ | ✓ | ✓ | ✗ | ✗ |
| @smithy/signature-v4 (web hash) | ✓ | ✓ | ✓ | ✓ | ✓ |
| tiny-oss | ✓ | ✓ | ✓ | ✓ | ✓ |
| @wdl-dev/aws-sigv4 | ✓ | ✓ | ✓ | ✓ | ✓ |

Runtimes: node 26.15.1, bun 1.5.0, deno 2.9.6; Workers run in local workerd through wrangler 4.176.2, workerd 1.20261217.1 (run 2026-12-22; see bench/results/compat-environment.json). ✗ cells: smithy on Workers + nodejs_compat: Hash.bind is not a function; aws4 on Workers, no flag: does not load (bundle error); smithy on Workers, no flag: Hash.bind is not a function; minio on Workers, no flag: does not load (bundle error); lean-s3 on Workers, no flag: does not load (needs a node: module); fast-s3 on Workers, no flag: does not load (needs a node: module).
<!-- END runtimes -->

Each library signed one S3 GET on each runtime and was checked against botocore's signature. These are signing-path checks, not full client integration tests. “Workers” runs in local workerd through wrangler, not on Cloudflare's network. s3mini and tiny-oss use an unsigned payload, checked against a separately computed botocore reference. tiny-oss and lean-s3 use pinned source signing cores; s3-lite-client uses its locked package core. These three are compiled with Bun, with `node:` imports preserved and no polyfills. Other rows use the same entry points as the correctness comparison. The smithy “web hash” row supplies `@aws-crypto/sha256-js`; its default row supplies the Node hash implementation. Sigflint selects Bun's hasher, Node/Deno's `node:crypto`, or Workers' WebCrypto implementation through package export conditions.

## Correctness

<!-- BEGIN correctness -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="correctness-dark.svg">
  <img alt="Bar chart: how many requests each library signs the same as botocore" src="correctness-light.svg">
</picture>

Matches against botocore with the same key and clock. Compare libraries within an input method. Counts show matches / supported requests. The common decoded-key column does not apply to serialized-URL inputs. Versions identify the recorded runs.

| Library | Input method | Version | Ordinary matches / supported | Unsupported ordinary | Edge matches / tested | Common decoded-key matches / 578 |
|---|---|---|--:|--:|--:|--:|
| **sigflint** | Serialized URL | 1.0.7 | 1,520 / 1,520 | 0 | 1,838 / 1,838 | Not applicable |
| aws4 | Serialized URL | 1.13.2 | 1,264 / 1,520 | 0 | 424 / 1,838 | Not applicable |
| aws4fetch | Serialized URL | 1.0.20 | 1,408 / 1,520 | 0 | 790 / 1,838 | Not applicable |
| aws-sig | Serialized URL | 2.1.0 | 379 / 1,520 | 0 | 65 / 1,838 | Not applicable |
| minio | Serialized URL | 8.0.7 | 526 / 1,520 | 0 | 40 / 1,838 | Not applicable |
| @smithy/signature-v4 | Serialized URL | 5.7.6 | 904 / 1,520 | 0 | 333 / 1,838 | Not applicable |
| @wdl-dev/aws-sigv4 | Serialized URL | 3.0.4 | 1,174 / 1,520 | 0 | 234 / 1,838 | Not applicable |
| **sigflint** | Decoded key | 1.0.7 | 1,520 / 1,520 | 0 | 1,252 / 1,252 (588 unsupported) | 578 / 578 |
| fast-s3 | Decoded key | 0.2.0 | 1,519 / 1,520 | 0 | 1,252 / 1,252 (588 unsupported) | 578 / 578 |
| lean-s3 | Decoded key | 0.11.2 source | 1,293 / 1,520 | 0 | 1,013 / 1,252 (588 unsupported) | 458 / 578 |
| s3-lite-client | Decoded key | 1.0.1 | 1,519 / 1,520 | 0 | 1,252 / 1,252 (588 unsupported) | 578 / 578 |
| s3mini | Decoded key | 1.0.3 | 494 / 578 | 942 | 567 / 645 (1,195 unsupported) | 494 / 578 |
| tiny-oss | Decoded key | 1.2.0 source | 993 / 1,519 | 1 | 513 / 1,252 (588 unsupported) | 316 / 578 |
<!-- END correctness -->

The reference is botocore's S3 signer (`S3SigV4Auth`), run with a fixed clock on the same requests after `conformance/oracle.py` has normalized each path and query, plus the four example signatures printed in the S3 documentation. “Ordinary requests” are valid S3 requests: keys and queries with spaces, unicode, reserved characters, repeated and unsorted parameters. “Edge cases” are requests a strict reading of the specification covers but most libraries do not: a stray `%` or invalid UTF-8 in the URL, a raw `+` in the path, a query pair with an empty name, and headers some libraries never sign (`date`, `range`). The 316 requests with a session token are edge cases too: each library is given the token as it takes one (a credentials option, or the `x-amz-security-token` header that the SDKs send), and Sigflint passes all 316. The `aws-sig` and `@wdl-dev/aws-sigv4` adapters are given the request body whatever the method: `aws-sig` hashes the body it is given and ignores the hash header, and `@wdl-dev/aws-sigv4` adds and signs a Content-Type when its body is a string, so it gets bytes. An earlier version dropped the body of GET and HEAD requests for both, which understated them (ordinary matches 226 and 666, now 379 and 1,174). The decoded-key adapters exercise token cases their libraries can express; the older serialized-URL adapters do not wire token support. `npm test` checks the shipped code against the same corpus (`test/corpus.json`, 3,360 requests).

Some of the other libraries expect the caller to canonicalize the path and query first. When the harness hands `@smithy/signature-v4` botocore's canonical path and query, it matches 1,519 of the 1,520 ordinary requests; `minio` matches 1,320 of them (`bench/results/screen-node.json`). The serialized-URL rows above show what each library produces when given the URL as an application has it.

<a id="s3-client-signing-cores"></a>

### Input methods and supported requests

The table and chart above include both input methods and the decoded-key edge screen. The serialized-URL screen tests
URL parsing as well as signing. The decoded-key screen ran on Bun 1.5.0 on
2026-12-22 with `bun bench/compat-clients.mjs` (run `bun bench/compat/build-clients.mjs` first, which compiles the pinned lean-s3 and tiny-oss source cores and s3mini's key escaper). It uses decoded keys and query
pairs from normalized canonical requests, so it does not test arbitrary URL
parsing or complete client operations. Both screens use the Sigflint code described above. These
are distinct input methods, not directly comparable rankings.

s3mini cannot express the other 942 ordinary requests because its signing path
uses unsigned payloads. tiny-oss's core also accepts a payload hash; its row
uses that option for signed bodies and excludes one header it never signs. The common decoded-key column uses exactly the same 578 requests in each
decoded-key row; it does not apply to serialized-URL rows. Sigflint also matches every request in each client's supported subset.
No adapter errors occurred. The seeded corpus contains many unusual characters
and repeated spaces, so these fractions are not production failure rates.
A different signature can also mean a client deliberately signs a different
set of headers, rather than a rejected request.

The adapters invoke each library's own signing code. s3mini's internal `_sign`
receives a key encoded by its own helper. lean-s3 receives its caller-prepared,
sorted query string and uses its own URL builder and header preparation.
Consequently this screen does not test lean-s3's operation-specific query
builders. s3-lite-client receives a decoded key and encoded query, as its caller
supplies them. [`@platformatic/fast-s3`](https://github.com/platformatic/fast-s3) (`fast-s3` in the tables) is a full S3 client that exports only its
client class, so its internal `Signer` is loaded by file. It receives lowercase
header names and the key and sorted query pairs decoded, and escapes them with its own
functions; its one difference is a `cache-control` header, which it leaves
unsigned on purpose. tiny-oss uses its own path escaping and query canonicalization.
The decoded-key edge screen includes session tokens, the two date/region fixtures
and every representable normalized key/query outside the ordinary set.
Malformed byte sequences cannot be supplied through these decoded UTF-8 APIs and
remain visibly unsupported in every decoded-key row, including Sigflint.
Sigflint can sign those byte sequences through its serialized-URL API.
The raw results record every exclusion reason.
The reference path/query normalization is supplied by this repository, as in
the corpus generation, and is not independently validated by this comparison.

The source-only entries are pinned to
[lean-s3 70267217](https://github.com/nikeee/lean-s3/tree/70267217a6ccd813874c9f9938e7fa464178acf6)
and [tiny-oss a0e9b54e](https://github.com/Alex1990/tiny-oss/tree/a0e9b54ee5d59c2f0a03d374680fd138d0a7c3fe)
because their npm entry points do not expose the signing cores. The other three
use their locked npm packages. All five dependencies are benchmark-only.
[The raw results](../bench/results/client-correctness.json) include every
differing case ID and the unsupported counts. Reproduce after installing the
root and `bench/` dependencies. The comparison was run by Sigflint's maintainer.
Their signing speed, memory, import and size are measured in the Speed, Memory
and Size sections below; the other-service and presigned-URL timings do not
include them and mark them Not measured. Runtime results above are separate signing-path checks; they do not measure performance or exercise every client operation.

### Other services and presigned URLs

Requests whose signature equals botocore's, from `bench/compat-more.mjs` and
`bench/compat-clients.mjs`, using the same key and fixed clock. Cells show
matches / supported requests and keep unsupported counts visible. The S3
clients' presign APIs take decoded keys. tiny-oss's other-service header core
accepts a service and payload hash; that row uses a caller-prepared canonical
path and its own query/header canonicalization. Its S3 presign API has no
service option. The other four clients expose S3 signing only. Sigflint's
baseline is checked against botocore for every supported new comparison.

<!-- BEGIN pic-compat-more -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="compat-more-dark.svg">
  <img alt="Bar chart: how many header and presigned-URL requests for other services each library signs the same as botocore" src="compat-more-light.svg">
</picture>
<!-- END pic-compat-more -->

<!-- BEGIN compat-table -->
| Library | Header signing, other services (1,622) | Presigned URLs, other services (696) | Presigned URLs, other services, payload opt-out (127) | Presigned URLs, S3 (777) |
|---|--:|--:|--:|--:|
| **sigflint** | 1,622 / 1,622 | 696 / 696 | 127 / 127 | 777 / 777 |
| aws4 | 930 / 1,622 | 696 / 696 | 127 / 127 | 777 / 777 |
| aws4fetch | 1,371 / 1,371 (251 unsupported) | 696 / 696 | 0 / 127 | 777 / 777 |
| aws-sig | 776 / 1,622 | 183 / 696 | 0 / 0 (127 unsupported) | 0 / 777 |
| fast-s3 | 0 / 0 (1,622 unsupported) | 0 / 0 (696 unsupported) | 0 / 0 (127 unsupported) | 0 / 121 (656 unsupported) |
| lean-s3 | 0 / 0 (1,622 unsupported) | 0 / 0 (696 unsupported) | 0 / 0 (127 unsupported) | 0 / 128 (649 unsupported) |
| minio | 0 / 0 (1,622 unsupported) | 0 / 0 (696 unsupported) | 0 / 0 (127 unsupported) | 598 / 777 |
| s3-lite-client | 0 / 0 (1,622 unsupported) | 0 / 0 (696 unsupported) | 0 / 0 (127 unsupported) | 673 / 673 (104 unsupported) |
| s3mini | 0 / 0 (1,622 unsupported) | 0 / 0 (696 unsupported) | 0 / 0 (127 unsupported) | 263 / 337 (440 unsupported) |
| @smithy/signature-v4 | 1,622 / 1,622 | 696 / 696 | 127 / 127 | 777 / 777 |
| tiny-oss | 1,190 / 1,301 (321 unsupported) | 0 / 0 (696 unsupported) | 0 / 0 (127 unsupported) | 224 / 453 (324 unsupported) |
| @wdl-dev/aws-sigv4 | 906 / 1,399 (223 unsupported) | 0 / 0 (696 unsupported) | 0 / 0 (127 unsupported) | 0 / 0 (777 unsupported) |
<!-- END compat-table -->

lean-s3 adds `X-Amz-Content-Sha256=UNSIGNED-PAYLOAD` to its presigned URL,
so none of its 128 supported requests has the reference's exact signature.
That difference alone does not mean the generated URL is invalid. The screen
does not send requests to a service. fast-s3 adds the same parameter, and
`x-amz-checksum-mode=ENABLED` for `getObject`, so none of its 121 supported
requests matches either, and its presigned URLs are not timed. s3mini cannot presign an empty key or
methods other than GET/PUT. Its session token is passed explicitly as a
security-token header or query parameter. A bound fetch selects s3mini's
JavaScript signer through its supported custom-transport option; otherwise
Bun may delegate presigning to its native S3 client, outside the frozen
JavaScript clock. No transport is called. tiny-oss's
S3 presign API signs only the host header. s3-lite-client deliberately omits
certain headers from signing. Raw results retain these reasons and every
differing ID. The lean-s3 probe uses the installed undici Agent because Bun's
built-in shim lacks Agent.close; the signing code is unchanged.

Read the `aws4` row with care: all 692 differences are headers that `aws4` itself adds and signs (`content-length`, a default `content-type`), which is its documented behaviour, so its signature is valid for the request it sends. The reference does not add them. Presigned URLs for services other than S3 where the caller opts out of payload signing (127 cases) are the table's fourth column. `@smithy/signature-v4` and `aws4` sign all 127 as botocore does once the opt-out header (`x-amz-content-sha256`) is left unsigned: Smithy through its `unhoistableHeaders` and `unsignableHeaders` options, `aws4` through `extraHeadersToIgnore`. `aws4fetch` accepts the opt-out only as that header and signs it too (SignedHeaders adds `x-amz-content-sha256`, which the reference does not sign), so all 127 differ. `aws-sig` always hashes the body and has no payload-hash option, so it is counted as unsupported. An earlier version of this page left the 127 cases out because every library differed; the comparison had not used the opt-out options of Smithy and `aws4`. `aws-sig` differs on special characters, session tokens and unsigned payloads; the cause was not investigated. SigV4a, chunked uploads and event streams have no counterpart in the original URL-input libraries (except `@smithy/signature-v4` for chunks and events, against which they are tested).

## Speed

<!-- BEGIN speed -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="speed-dark.svg">
  <img alt="Bar chart: plain S3 GET signatures per second, one at a time, on Node.js and Bun" src="speed-light.svg">
</picture>

Signatures per second, one at a time (higher is better), median of 2 rounds, each a library’s best of 3 processes. Sigflint first, then the other libraries alphabetically. “wrong signature” means the library’s result differed from botocore’s for that request, so it was not timed; a blank means the library does not offer that API.

**Node 26.15.1**

| Library | GET, plain key | part upload (query, headers) | GET, key and query to encode | PUT, 1 KiB body |
|---|--:|--:|--:|--:|
| **sigflint** | **1,040,000** | **814,000** | **562,000** | **600,000** |
| aws4 | 226,000 | 172,000 | 148,000 | 207,000 |
| aws4fetch | 35,600 | 32,100 | 31,900 | 32,400 |
| aws-sig | 19,900 | wrong signature | wrong signature | 16,200 |
| fast-s3 | 884,000 | 757,000 | 502,000 | 588,000 |
| lean-s3 | 454,000 | 393,000 | 304,000 | wrong signature |
| minio | 147,000 | 138,000 | wrong signature | 132,000 |
| s3-lite-client | 16,100 | 15,500 | 16,200 | 15,900 |
| s3mini | cannot sign | 41,300 | cannot sign | cannot sign |
| @smithy/signature-v4 | 147,000 | 123,000 | wrong signature | 128,000 |
| tiny-oss | 38,900 | 38,000 | wrong signature | 37,500 |
| @wdl-dev/aws-sigv4 | 13,700 | 16,100 | 15,000 | 14,000 |

**Bun 1.5.0**

| Library | GET, plain key | part upload (query, headers) | GET, key and query to encode | PUT, 1 KiB body |
|---|--:|--:|--:|--:|
| **sigflint** | **1,340,000** | **975,000** | **560,000** | **718,000** |
| aws4 | 328,000 | 245,000 | 194,000 | 297,000 |
| aws4fetch | 51,500 | 47,900 | 49,700 | 48,600 |
| aws-sig | 31,200 | wrong signature | wrong signature | 22,700 |
| fast-s3 | 1,060,000 | 944,000 | 574,000 | 616,000 |
| lean-s3 | 602,000 | 504,000 | 358,000 | wrong signature |
| minio | 395,000 | 344,000 | wrong signature | 309,000 |
| s3-lite-client | 20,800 | 19,800 | 21,100 | 20,500 |
| s3mini | cannot sign | 60,300 | cannot sign | cannot sign |
| @smithy/signature-v4 | 215,000 | 174,000 | wrong signature | 182,000 |
| tiny-oss | 44,800 | 44,600 | wrong signature | 43,100 |
| @wdl-dev/aws-sigv4 | 19,200 | 19,700 | 19,600 | 16,400 |

Reporting band (the larger of 3% and twice the larger run-to-run range of the two Sigflint control arms): node 26.15.1 bench-download: 3%; node 26.15.1 bench-part-put: 5%; node 26.15.1 bench-encode: 3%; node 26.15.1 bench-body-1k: 4%; bun 1.5.0 bench-download: 3%; bun 1.5.0 bench-part-put: 6%; bun 1.5.0 bench-encode: 7%; bun 1.5.0 bench-body-1k: 3%. No clear difference from Sigflint (a gap within twice the band, or overlapping ranges): fast-s3 on node 26.15.1 bench-part-put; fast-s3 on node 26.15.1 bench-body-1k; fast-s3 on bun 1.5.0 bench-part-put; fast-s3 on bun 1.5.0 bench-encode. Every other gap is clear.

<!-- END speed -->

**Deno 2.9.6**, signatures per second, one at a time (higher is better)

| Library | GET, plain key | part upload (query, headers) | GET, key and query to encode | PUT, 1 KiB body |
|---|--:|--:|--:|--:|
| **sigflint** | **608,000** | **495,000** | **408,000** | **377,000** |
| aws4 | 160,000 | 125,000 | 105,000 | 129,000 |
| aws4fetch | 29,800 | 29,000 | 27,200 | 27,100 |
| aws-sig | 19,700 | wrong signature | wrong signature | wrong signature |
| fast-s3 | Not measured | Not measured | Not measured | Not measured |
| lean-s3 | Not measured | Not measured | Not measured | Not measured |
| minio | 37,700 | 34,500 | wrong signature | 24,200 |
| s3-lite-client | Not measured | Not measured | Not measured | Not measured |
| s3mini | Not measured | Not measured | Not measured | Not measured |
| @smithy/signature-v4 | 74,300 | 79,100 | wrong signature | 52,300 |
| tiny-oss | Not measured | Not measured | Not measured | Not measured |
| @wdl-dev/aws-sigv4 | 11,200 | 11,500 | 11,100 | wrong signature |

The Deno table comes from a separate run and its own declaration, [protocol-deno.md](../bench/archive/protocol-deno.md): 3 rounds, the same eight arms, the per-process CPU gate only, with no host admission and no Node process paired against each Deno one. Its two control arms agree within 1.3%, and every gap against another library is far wider than that. It was measured on 2026-10-30 with an earlier timer and before the adapter correction, on the code of that date, so it is not directly comparable with the Node and Bun figures above and was not measured again for them. The chart above covers Node.js and Bun; Deno is in the table only.

### Other services and presigned URLs

Other-service and presigned-URL signing use the same method and controls, two rounds on each runtime.

**Node 26.15.1**, signatures per second, one at a time (in brackets, how many times as fast Sigflint is):

<!-- BEGIN pic-speed-more-node -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="speed-more-node-dark.svg">
  <img alt="Bar chart: other-service and presigned-URL signatures per second, one at a time, on Node.js" src="speed-more-node-light.svg">
</picture>
<!-- END pic-speed-more-node -->

<!-- BEGIN speed-more-node-table -->
| Request | sigflint | aws4 | aws4fetch | aws-sig | fast-s3 | lean-s3 | minio | s3-lite-client | s3mini | @smithy/signature-v4 | tiny-oss | @wdl-dev/aws-sigv4 |
| --- | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: |
| DynamoDB POST, JSON body | **762,000** | wrong signature | 23,300 (32.7×) | 19,000 (40.1×) | Not measured | Not measured | wrong signature | Not measured | Not measured | 111,000 (6.8×) | Not measured | wrong signature |
| API Gateway GET, session token | **947,000** | 203,000 (4.7×) | 31,300 (30.3×) | wrong signature | Not measured | Not measured | wrong signature | Not measured | Not measured | 129,000 (7.3×) | Not measured | 14,300 (66.4×) |
| SQS, query parameters | **672,000** | 156,000 (4.3×) | 27,900 (24.0×) | 19,000 (35.4×) | Not measured | Not measured | wrong signature | Not measured | Not measured | 109,000 (6.2×) | Not measured | 12,500 (53.7×) |
| presigned URL, API Gateway | **571,000** | 92,400 (6.2×) | 21,300 (26.9×) | wrong signature | Not measured | Not measured | wrong signature | Not measured | Not measured | 94,900 (6.0×) | Not measured | wrong signature |
| presigned URL, S3 | **492,000** | 90,800 (5.4×) | 20,200 (24.4×) | wrong signature | Not measured | Not measured | 97,300 (5.1×) | Not measured | Not measured | 91,900 (5.4×) | Not measured | wrong signature |
<!-- END speed-more-node-table -->

**Bun 1.5.0**, signatures per second, one at a time (in brackets, how many times as fast Sigflint is):

<!-- BEGIN pic-speed-more-bun -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="speed-more-bun-dark.svg">
  <img alt="Bar chart: other-service and presigned-URL signatures per second, one at a time, on Bun" src="speed-more-bun-light.svg">
</picture>
<!-- END pic-speed-more-bun -->

<!-- BEGIN speed-more-bun-table -->
| Request | sigflint | aws4 | aws4fetch | aws-sig | fast-s3 | lean-s3 | minio | s3-lite-client | s3mini | @smithy/signature-v4 | tiny-oss | @wdl-dev/aws-sigv4 |
| --- | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: |
| DynamoDB POST, JSON body | **1,110,000** | wrong signature | 46,800 (23.8×) | 32,300 (34.4×) | Not measured | Not measured | wrong signature | Not measured | Not measured | 167,000 (6.7×) | Not measured | wrong signature |
| API Gateway GET, session token | **1,340,000** | 403,000 (3.3×) | 50,700 (26.5×) | wrong signature | Not measured | Not measured | wrong signature | Not measured | Not measured | 189,000 (7.1×) | Not measured | 21,200 (63.2×) |
| SQS, query parameters | **850,000** | 271,000 (3.1×) | 46,600 (18.2×) | 31,500 (27.0×) | Not measured | Not measured | wrong signature | Not measured | Not measured | 155,000 (5.5×) | Not measured | 19,100 (44.5×) |
| presigned URL, API Gateway | **666,000** | 143,000 (4.6×) | 39,900 (16.7×) | wrong signature | Not measured | Not measured | wrong signature | Not measured | Not measured | 128,000 (5.2×) | Not measured | wrong signature |
| presigned URL, S3 | **589,000** | 146,000 (4.0×) | 40,600 (14.5×) | wrong signature | Not measured | Not measured | 242,000 (2.4×) | Not measured | Not measured | 126,000 (4.7×) | Not measured | wrong signature |
<!-- END speed-more-bun-table -->

<!-- BEGIN speed-more-notes -->
“Wrong signature” means the result differed from botocore's for that request, so it was not timed; for `aws4` that is the headers it adds and signs itself (see above), and `minio` signs S3 only. Reporting bands: Node 3.0% to 4.7%, Bun 3.0% to 9.1%. All measured library comparisons are outside their bands and have non-overlapping ranges.

  Only Sigflint offers SigV4a (`@smithy/signature-v4` also offers chunked uploads and event streams, which were not timed here). Calls per second, one at a time, Node / Bun: SigV4a headers 60,300 / 67,900, SigV4a presigned URL 61,100 / 67,400, one 64 KiB chunk 57,100 / 53,500, the last chunk with a trailer 559,000 / 1,060,000, a 4 KiB event 314,000 / 454,000. SigV4a is dominated by the ECDSA signature.
<!-- END speed-more-notes -->

## Memory

<!-- BEGIN memory -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="memory-alloc-dark.svg">
  <img alt="Bar chart: heap allocated per signature on Node.js and Bun" src="memory-alloc-light.svg">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="memory-gc-dark.svg">
  <img alt="Bar chart: garbage-collection pause per 10,000 signatures on Node.js and Bun" src="memory-gc-light.svg">
</picture>

**Node 26.15.1**, plain GET of one key:

| Library | Heap allocated per call | Collections per 10,000 calls | GC pause per 10,000 calls | Peak memory of the process | Import + first signature |
|---|--:|--:|--:|--:|--:|
| **sigflint** | **2.8 KiB** | **6** | **0.4 ms** | **81.0 MiB** | **1.87 ms** |
| aws4 | 9.4 KiB (3.4×) | 23 (3.8×) | 2.2 ms (no clear change) | 80.9 MiB (no clear change) | 2.52 ms (no clear change) |
| aws4fetch | 28.9 KiB (11×) | 89 (15×) | 10.7 ms (26×) | 99.7 MiB (1.2×) | 18.60 ms (9.9×) |
| aws-sig | 69.9 KiB (25×) | 23 (3.8×) | 27.3 ms (66×) | 209.3 MiB (2.6×) | 8.07 ms (4.3×) |
| fast-s3 | 3.3 KiB (1.2×) | 8 (no clear change) | 0.4 ms (no clear change) | 81.6 MiB (no clear change) | 2.10 ms (no clear change) |
| lean-s3 | 5.6 KiB (2.0×) | 14 (2.3×) | 1.1 ms (no clear change) | 81.3 MiB (no clear change) | 1.60 ms (no clear change) |
| minio | 7.9 KiB (2.9×) | 19 (3.2×) | 14.9 ms (36×) | 85.2 MiB (no clear change) | 17.31 ms (9.2×) |
| s3-lite-client | 48.0 KiB (17×) | 149 (25×) | 26.6 ms (65×) | 96.6 MiB (1.2×) | 16.98 ms (9.1×) |
| s3mini | Not measured | Not measured | Not measured | 82.1 MiB (no clear change) | 7.03 ms (3.8×) |
| @smithy/signature-v4 | 17.5 KiB (6.4×) | 44 (7.3×) | 11.4 ms (28×) | 83.0 MiB (no clear change) | 11.71 ms (6.3×) |
| tiny-oss | 47.5 KiB (17×) | 117 (20×) | 6.3 ms (15×) | 83.7 MiB (no clear change) | 2.61 ms (no clear change) |
| @wdl-dev/aws-sigv4 | 58.1 KiB (21×) | 172 (29×) | 43.5 ms (106×) | 97.7 MiB (1.2×) | 20.00 ms (11×) |

**Bun 1.5.0**, plain GET of one key:

| Library | Heap allocated per call | Collections per 10,000 calls | GC pause per 10,000 calls | Peak memory of the process | Import + first signature |
|---|--:|--:|--:|--:|--:|
| **sigflint** | **1.2 KiB** | **1** | **0.4 ms** | **75.6 MiB** | **1.81 ms** |
| aws4 | 5.3 KiB (4.2×) | 6 (6.0×) | 2.6 ms (7.3×) | 87.9 MiB (1.2×) | 2.48 ms (no clear change) |
| aws4fetch | 12.1 KiB (9.7×) | 12 (12×) | 7.1 ms (20×) | 77.6 MiB (no clear change) | 2.36 ms (no clear change) |
| aws-sig | 44.5 KiB (36×) | 40 (40×) | 21.1 ms (59×) | 89.6 MiB (1.2×) | 3.29 ms (no clear change) |
| fast-s3 | 2.3 KiB (1.8×) | 2 (no clear change) | 0.9 ms (no clear change) | 77.6 MiB (no clear change) | 2.22 ms (no clear change) |
| lean-s3 | 3.3 KiB (2.7×) | 4 (no clear change) | 2.2 ms (no clear change) | 82.2 MiB (1.1×) | 1.28 ms (no clear change) |
| minio | 4.4 KiB (3.5×) | 6 (6.0×) | 3.5 ms (9.9×) | 80.2 MiB (no clear change) | 14.27 ms (7.9×) |
| s3-lite-client | 14.0 KiB (11×) | 14 (14×) | 11.5 ms (32×) | 73.6 MiB (no clear change) | 2.56 ms (no clear change) |
| s3mini | Not measured | Not measured | Not measured | 77.4 MiB (no clear change) | 3.37 ms (no clear change) |
| @smithy/signature-v4 | 11.7 KiB (9.4×) | 11 (11×) | 8.3 ms (23×) | 89.8 MiB (1.2×) | 10.15 ms (5.6×) |
| tiny-oss | 43.3 KiB (35×) | 40 (40×) | 28.3 ms (79×) | 76.2 MiB (no clear change) | 2.00 ms (no clear change) |
| @wdl-dev/aws-sigv4 | 25.6 KiB (21×) | 23 (23×) | 16.1 ms (45×) | 86.5 MiB (1.1×) | 3.15 ms (no clear change) |

Median of 3 rounds, one fresh process per library, runtime and round (for import, the fastest tenth of 10 timed fresh processes). “(×)” is the library's value divided by Sigflint's; “no clear change” means the gap is inside the reporting band, the ranges over the rounds overlap, or the gap is within twice the band (a comparison still unsettled at the cap is shown this way even where its median gap is outside the band, as with the retained-heap comparisons). In the 64 allocation comparisons with a clear increase, the libraries that sign the workload correctly allocate 1.2 to 36 times as much heap per call as Sigflint; 6 measured comparisons without a clear increase are left out of that range: fast-s3 on node bench-part-put (1.03×), fast-s3 on node bench-encode (0.84×), fast-s3 on node bench-body-1k (0.95×), fast-s3 on bun bench-part-put (1.05×), lean-s3 on bun bench-encode (0.81×), fast-s3 on bun bench-encode (0.71×). Peak memory of the process is the peak across every workload that library signs correctly, which are not the same four for every library (one that signs a workload wrongly, or cannot, skips it), so it is not a plain-GET figure. s3mini cannot sign the plain GET, so it has no heap, collection or pause cell, and its import-plus-first-signature cell comes from signing a part upload instead. Reporting bands (the larger of the metric's floor and twice the larger spread of the two Sigflint control arms): heap per call 6%; GC pause 55% to 135%; peak memory 3% to 4%; import + first signature 39% to 90%. A multiplier followed by “no clear change” is the ratio of medians only; every other multiplier is more than twice its band, with ranges that do not overlap.
<!-- END memory -->

What is counted: managed JavaScript heap per `getAuthHeaders` call (excluding native hash state), GC pause over 10,000 calls, peak process RSS, and fresh-process import and first-signature time. Import plus the first signature takes a median 1.87 ms on Node and 1.81 ms on Bun, after taking off the time of the same process without the library. The table reports only comparisons that clear the preset band; an inconclusive result does not establish equality.

Over the three rounds, 69 of 70 retained-heap comparisons, 13 of 22 peak-RSS comparisons and 13 of 22 import-plus-first-signature comparisons are not settled. For the plain GET on Node, `aws4fetch` retains about 182 KiB per 10,000 calls against Sigflint's 47 KiB; this is not shown to be a leak. Signing-key retention is measured separately in the raw cache rows; no other library's cache is measured.

Bun's peak RSS includes the file-backed pages of the `bun` executable, and on this machine their count depends on the page-cache state of that file: two copies of the same Bun 1.5.0 build peak at 13.0 and 28.7 MiB on an empty script. Compare Bun's peak RSS only between libraries in the same run, not across runs or Bun builds. In a [same-session run of Bun 1.4.5 against 1.5.0](../bench/archive/protocol-bun-1.4.5-1.5.0-confirm.md), Node was ahead of Bun 1.5.0 for aws4 by 2.5 MiB, which stays suspected only for that reason, and the smithy gap was noise.

All figures use three rounds on the shipped built files, with ten timed fresh import processes per arm and round. No process failed. Raw values are in [`bench/results/memory-raw.jsonl`](../bench/results/memory-raw.jsonl); medians, ranges and verdicts are in [`bench/results/memory-summary.json`](../bench/results/memory-summary.json) and the [memory report](../bench/results/fast-s3-20261222-memory-report.md).

## Size

<!-- BEGIN size -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="size-dark.svg">
  <img alt="Bar chart: bundled, minified and gzipped size of each library" src="size-light.svg">
</picture>

| Library | Source, all signers (bytes) | Bundled + minified (bytes) | + gzip | + brotli | Direct dependencies | Installed on disk (bytes) |
|---|--:|--:|--:|--:|--:|--:|
| **sigflint** | 44,460 | 5,526 | 2,670 | 2,462 | 0 |  |
| aws4 |  | 9,025 | 3,234 | 2,985 | 0 | 23,399 |
| aws4fetch |  | 7,428 | 2,912 | 2,633 | 0 | 65,541 |
| aws-sig |  | 9,937 | 4,152 | 3,836 | 0 | 270,403 |
| fast-s3 |  | 3,697 | 1,739 | 1,562 | 2 | 2,785,717 |
| lean-s3 |  | 2,362 | 1,180 | 1,073 |  |  |
| minio |  | 331,126 | 83,404 | 74,781 | 13 | 2,092,892 |
| s3-lite-client |  | 2,442 | 1,176 | 1,037 | 0 | 308,520 |
| s3mini |  | 32,926 | 10,190 | 9,283 | 0 | 276,956 |
| @smithy/signature-v4 |  | 172,237 | 55,165 | 47,781 | 3 | 107,404 |
| tiny-oss |  | 6,685 | 3,098 | 2,683 |  |  |
| @wdl-dev/aws-sigv4 |  | 15,979 | 5,451 | 5,006 | 0 | 82,832 |


fast-s3: signing core only, including SigV4a, which the package does not export; the whole client is on disk. lean-s3: signing core from the pinned source, as compiled by compat/build-clients.mjs. s3-lite-client: signing function only, as compiled by compat/build-clients.mjs. s3mini: the whole client class: its signer is not exported. tiny-oss: signing core from the pinned source, as compiled by compat/build-clients.mjs.
<!-- END size -->

What a bundle contains depends on what it imports. Minified size of the Sigflint `node` entry (`src/` tree `263739b3`) with only the named signers imported (`bench/tiers.mjs`, `bun build --minify` on Bun 1.5.0; the other libraries' rows above are the header signer only):

<!-- BEGIN pic-size-tiers -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="size-tiers-dark.svg">
  <img alt="Bar chart: gzipped and minified size of Sigflint for each combination of signers" src="size-tiers-light.svg">
</picture>
<!-- END pic-size-tiers -->

| Imports | Minified | gzip |
|---|--:|--:|
| `getAuthHeaders` | 5,526 | 2,670 |
| `getAuthHeaders`, `presign` | 7,566 | 3,440 |
| `getAuthHeadersV4a` | 6,006 | 2,916 |
| `presignV4a` | 6,631 | 3,261 |
| `chunkSigner` | 2,812 | 1,488 |
| `eventSigner` | 3,188 | 1,686 |
| all six | 12,601 | 5,264 |

The Bun and web entries are 4,989 / 2,461 and 5,189 / 2,534 bytes for `getAuthHeaders`. Node and Bun load one built file (`dist/`, made by `npm run build`) rather than six modules. The `workerd`, `worker` and `browser` conditions and bundlers that do not pick the `node` or `bun` condition get the per-signer modules in `src/`; a bundler that does pick `node` gets the built file and drops unused signers just as well. The package sets `"sideEffects": false`; the path/query encoding tables and the Node one-shot HMAC check are built on first use, while the WebCrypto entry's `TextEncoder` and 256-entry hex table are annotated `/* @__PURE__ */` at module scope and its 64-character chunk-signature placeholder is created inside `chunk()`. Tree shaking was checked with `bun build` and `esbuild`; other bundlers were not.

## How it is tested

`npm test` signs every request in these files and compares:

| File | Cases | Reference |
|---|--:|---|
| `test/corpus.json` | 3,360 | botocore's S3 signer: the four S3 documentation examples, hand-picked edge cases and 3,300 seeded random requests |
| `test/corpus-general.json` | 1,622 | botocore's `SigV4Auth` for 15 other services: hand-written request shapes and 1,500 seeded random requests |
| `test/corpus-presign.json` | 1,600 | botocore's `SigV4QueryAuth` and `S3SigV4QueryAuth`, half of them S3 |
| `test/corpus-v4a.json` | 662 | the AWS CRT's SigV4a signers (headers and presigned URLs). ECDSA signatures differ on every run, so the test verifies the reference's signature under the public key derived here and checks that ours verifies too and that the other parameters are equal |
| `test/corpus-stream.json` | 60 chunk chains, 60 event chains | the AWS SDK's smithy signer (its event signer signs the same string as a chunk when the headers are empty), every chunk and event in every chain; the two chunked-upload examples in the S3 documentation; event frames are also checked for lengths and checksums |

Each runs against the synchronous source, the built file that Node and Bun load, and the WebCrypto entry. The corpora are generated by `conformance/` (`npm run conformance` rebuilds them with the pinned botocore and awscrt; `node conformance/build.mjs` is the S3 one alone). The generators, the cases and the reference scripts are in the repository. The same tests run on Node 22, 24 and 26, Bun and Deno in CI.

### S3 path and query normalization

For S3, botocore signs each corpus request after this repository's own path and query normalization (`conformance/oracle.py`), so those comparisons do not check that step independently. The four S3 examples published by AWS, which are also in the corpus, do check it.

### Live servers

Signatures are checked against botocore, the AWS CRT, the AWS SDK's signer and the AWS documentation examples. Nothing has been sent to AWS S3, so a service that canonicalizes requests differently from S3 may reject them. Two live servers were tried:

- A local `s3s-fs` 0.17.0 test server on loopback, once, with header-signed requests (create a bucket, `PUT`, `GET`, list). It accepted them, except that it rejected Sigflint's signature for a raw `+` in the path.
- Cloudflare R2, with four read-only `GET` requests, only to see whether its signature check accepts a raw `+` signed as a space. It does.

The two servers disagree on that character, so write `%2B` when you mean a plus ([how the path is read](guide.md#how-it-reads-the-url)). SigV4a, presigned URLs, chunked uploads and event streams have not been sent to any service.

## Methodology and limits

- Method: `bun bench/measure.mjs`, described in the [measurement note](../bench/archive/protocol-fast-s3-20261222.md). Every figure uses the libraries pinned in `bench/bun.lock`.
- Speed: every library runs in the same process, in turn, in blocks of about 4 ms, so whatever else the machine does slows all of them alike. A library's figure is the time per call of its fastest tenth of blocks, from the best of three processes, median of two rounds; the same rule applies to every library. Sigflint runs twice, as two controls. The band is the larger of 3% and twice the controls' larger spread, and a gap counts as clear when it is more than twice the band and the ranges do not overlap. Each library must return botocore's signature before it is timed.
- WebCrypto: `aws4fetch`, `@wdl-dev/aws-sigv4`, `s3-lite-client` and `s3mini` hand each call to another thread, which makes them more sensitive to other work on the machine. Read their speeds as lower bounds; the README makes no claim that rests on them.
- Input: `fast-s3`, `lean-s3`, `s3-lite-client`, `s3mini` and `tiny-oss` receive a decoded key, and the first two decoded and sorted query pairs, prepared before the timed call. Sigflint and the other libraries receive a URL.
- Memory: three rounds, one process per library, runtime and round. Allocation is counted differently on Node (heap growth between collections) and Bun (the engine's collector log), so Node and Bun numbers are not compared with each other. Metrics are defined in [`bench/memory-protocol.md`](../bench/memory-protocol.md).
- The requests are synthetic and the signing date is fixed, so each library's signing-key cache behaves as it would within one day. Nothing here measures a network request, and a single signature takes a small fraction of a millisecond beside it.
- Machine: native Linux, normal priority, all available CPUs, no CPU pinning, shared with other work during the run (load average 6 to 20 on 24 logical CPUs). All current speed, memory and import measurements use Node 26.15.1 and Bun 1.5.0, and the size figures use Bun 1.5.0's bundler on the same `src/` tree. The runtime grid ran on 2026-12-22 on the runtimes it names.
- Other services and presigned URLs: raw results in `bench/results/speed-more.jsonl`; the workloads were defined by the earlier [`bench/archive/protocol-more.md`](../bench/archive/protocol-more.md).
- Not timed: `Bun.S3Client.presign` (a different request) and `@aws-lite/client` (wraps `aws4`).
- Not tested: real AWS. Two other live servers were tried, each with a few requests; see [live servers](#live-servers).
- Node against Bun: every comparable runtime/workload metric is paired in the [paired runtime analysis](../bench/results/fast-s3-20261222-node-bun.md) (the [1.0.7 one](../bench/results/release-1.0.7-node-bun.md) used the earlier method). Different allocation and GC instruments do not establish a cross-runtime comparison. Unresolved rows are not claimed as explained.
- CPU time: on the plain GET, 10,000 calls of `aws4` use 75 ms of CPU on Node and 96 ms on Bun, those of `lean-s3` 41 and 59 ms, and those of `fast-s3` 25 and 29 ms. The figure is the user plus system time of the whole process, so it includes the runtime's background threads and JIT compilation. For `aws4`, an earlier experiment traced the gap to warm-up compilation ([record](../bench/results/ftl-off-cpu-20261201.md), [oven-sh/bun#46815](https://github.com/oven-sh/bun/issues/46815)).
- Reproduce: `bun install --frozen-lockfile` in the repository and in `bench/`, `bun run build`, `bun bench/compat/build-clients.mjs`, then `bun bench/measure.mjs dist <results dir>` (about 10 minutes). Copy the four result files into `bench/results/` and run `analyze.mjs`, `analyze-more.mjs` (with `RESULTS=<absolute path of bench/results>`), `analyze-memory.mjs`, `sizes.mjs`, `tiers.mjs`, `make-assets.mjs` and `make-memory-assets.mjs`; `bun run check:docs` then names every sentence that no longer matches. The earlier method and its scripts are in git history before this change; the [1.0.7 note](../bench/archive/protocol-release-1.0.7.md) describes it.
