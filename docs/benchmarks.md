# Benchmarks, tests and limits

How sigflint compares with the other libraries, and how it is checked. The summary is in the [README](../README.md). Tables put sigflint first as the reference, then alternatives alphabetically by displayed name; the speed, size and memory charts put sigflint first, then the others best to worst. Correctness rows stay grouped by input method.

The speed, memory, import and size figures below describe the unminified Node and Bun builds of sigflint 1.0.7 (`src/` tree `8936136d`), built with Bun 1.5.0. Speed, memory and import were measured again on 2026-12-21 on Node.js 26.15.1 and Bun 1.5.0, with the same Tinybench and Hyperfine runners as the 2026-12-18 run on the 1.0.6 builds (`bench/archive/protocol-node-26.15.1-bun-1.5.0.md`), the 2026-12-01 run on Node.js 26.14.0 and Bun 1.4.5 (whose pooled records are in `bench/results/node-26.14.0-bun-1.4.5-pooled/`) and the 2026-11-01 run on Node.js 26.13.0 and Bun 1.4.4 (`bench/results/release-1.0.4*`). The size figures were measured on 2026-12-21 with Bun 1.5.0's bundler on the same `src/` tree. Those runners replaced the hand-written timers used for releases before 1.0.4, so these figures are not comparable with those of the earlier releases. Builds, checks and publishing use Bun 1.5.0.

The speed matrices use two fresh processes per library and runtime; memory and import use five rounds. A/A controls and reporting bands accompany the results. Raw evidence and reproducible protocols are linked under Methodology and limits.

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
| lean-s3 | ✓ | ✓ | ✓ | ✓ | ✗ |
| minio | ✓ | ✓ | ✓ | ✓ | ✗ |
| s3-lite-client | ✓ | ✓ | ✓ | ✓ | ✓ |
| s3mini | ✓ | ✓ | ✓ | ✓ | ✓ |
| @smithy/signature-v4 | ✓ | ✓ | ✓ | ✗ | ✗ |
| @smithy/signature-v4 (web hash) | ✓ | ✓ | ✓ | ✓ | ✓ |
| tiny-oss | ✓ | ✓ | ✓ | ✓ | ✓ |
| @wdl-dev/aws-sigv4 | ✓ | ✓ | ✓ | ✓ | ✓ |

Runtimes: node 26.13.0, bun 1.4.4, deno 2.9.6; Workers run in local workerd through wrangler 4.156.0, workerd 1.20261023.1 (run 2026-10-31; see bench/results/compat-environment.json). ✗ cells: smithy on Workers + nodejs_compat: Hash.bind is not a function; aws4 on Workers, no flag: does not load (bundle error); smithy on Workers, no flag: Hash.bind is not a function; minio on Workers, no flag: does not load (bundle error); lean-s3 on Workers, no flag: does not load (needs a node: module).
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
| lean-s3 | Decoded key | 0.11.2 source | 1,293 / 1,520 | 0 | 1,013 / 1,252 (588 unsupported) | 458 / 578 |
| s3-lite-client | Decoded key | 1.0.1 | 1,519 / 1,520 | 0 | 1,252 / 1,252 (588 unsupported) | 578 / 578 |
| s3mini | Decoded key | 1.0.3 | 494 / 578 | 942 | 567 / 645 (1,195 unsupported) | 494 / 578 |
| tiny-oss | Decoded key | 1.2.0 source | 993 / 1,519 | 1 | 513 / 1,252 (588 unsupported) | 316 / 578 |
<!-- END correctness -->

The reference is botocore's S3 signer (`S3SigV4Auth`), run with a fixed clock on the same requests after `conformance/oracle.py` has normalized each path and query, plus the four example signatures printed in the S3 documentation. “Ordinary requests” are valid S3 requests: keys and queries with spaces, unicode, reserved characters, repeated and unsorted parameters. “Edge cases” are requests a strict reading of the specification covers but most libraries do not: a stray `%` or invalid UTF-8 in the URL, a raw `+` in the path, a query pair with an empty name, and headers some libraries never sign (`date`, `range`). The 316 requests with a session token are edge cases too: each library is given the token as it takes one (a credentials option, or the `x-amz-security-token` header that the SDKs send), and sigflint passes all 316. The `aws-sig` and `@wdl-dev/aws-sigv4` adapters are given the request body whatever the method: `aws-sig` hashes the body it is given and ignores the hash header, and `@wdl-dev/aws-sigv4` adds and signs a Content-Type when its body is a string, so it gets bytes. An earlier version dropped the body of GET and HEAD requests for both, which understated them (ordinary matches 226 and 666, now 379 and 1,174). The decoded-key adapters exercise token cases their libraries can express; the older serialized-URL adapters do not wire token support. `npm test` checks the shipped code against the same corpus (`test/corpus.json`, 3,360 requests).

Some of the other libraries expect the caller to canonicalize the path and query first. When the harness hands `@smithy/signature-v4` botocore's canonical path and query, it matches 1,519 of the 1,520 ordinary requests; `minio` matches 1,320 of them (`bench/results/screen-node.json`). The serialized-URL rows above show what each library produces when given the URL as an application has it.

<a id="s3-client-signing-cores"></a>

### Input methods and supported requests

The table and chart above include both input methods and the decoded-key edge screen. The serialized-URL screen tests
URL parsing as well as signing. The decoded-key screen ran on Bun 1.5.0 on
2026-12-21 with `bun bench/compat-clients.mjs` (run `bun bench/compat/build-clients.mjs` first, which compiles the pinned lean-s3 and tiny-oss source cores and s3mini's key escaper). It uses decoded keys and query
pairs from normalized canonical requests, so it does not test arbitrary URL
parsing or complete client operations. Both screens use sigflint 1.0.7. These
are distinct input methods, not directly comparable rankings.

s3mini cannot express the other 942 ordinary requests because its signing path
uses unsigned payloads. tiny-oss's core also accepts a payload hash; its row
uses that option for signed bodies and excludes one header it never signs. The common decoded-key column uses exactly the same 578 requests in each
decoded-key row; it does not apply to serialized-URL rows. sigflint also matches every request in each client's supported subset.
No adapter errors occurred. The seeded corpus contains many unusual characters
and repeated spaces, so these fractions are not production failure rates.
A different signature can also mean a client deliberately signs a different
set of headers, rather than a rejected request.

The adapters invoke each library's own signing code. s3mini's internal `_sign`
receives a key encoded by its own helper. lean-s3 receives its caller-prepared,
sorted query string and uses its own URL builder and header preparation.
Consequently this screen does not test lean-s3's operation-specific query
builders. s3-lite-client receives a decoded key and encoded query, as its caller
supplies them. tiny-oss uses its own path escaping and query canonicalization.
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
because their npm entry points do not expose the signing cores. The other two
use their locked npm packages. All four dependencies are benchmark-only.
[The raw results](../bench/results/client-correctness.json) include every
differing case ID and the unsupported counts. Reproduce after installing the
root and `bench/` dependencies. The comparison was run by sigflint's maintainer.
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
service option. The other three clients expose S3 signing only. Sigflint's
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
does not send requests to a service. s3mini cannot presign an empty key or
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

Signatures per second, one at a time (higher is better), median of 2 processes. sigflint first, then the other libraries alphabetically. “wrong signature” means the library’s result differed from botocore’s for that request, so it was not timed; a blank means the library does not offer that API.

**Node 26.15.1**

| Library | GET, plain key | part upload (query, headers) | GET, key and query to encode | PUT, 1 KiB body |
|---|--:|--:|--:|--:|
| **sigflint** | **948,000** | **733,000** | **550,000** | **568,000** |
| aws4 | 212,000 | 174,000 | 142,000 | 200,000 |
| aws4fetch | 39,000 | 39,200 | 37,700 | 36,600 |
| aws-sig | 19,900 | wrong signature | wrong signature | 16,400 |
| lean-s3 | 305,000 | 316,000 | 234,000 | wrong signature |
| minio | 104,000 | 110,000 | wrong signature | 98,800 |
| s3-lite-client | 15,000 | 15,900 | 15,200 | 15,500 |
| s3mini | cannot sign | 41,400 | cannot sign | cannot sign |
| @smithy/signature-v4 | 119,000 | 117,000 | wrong signature | 109,000 |
| tiny-oss | 19,800 | 21,400 | wrong signature | 19,900 |
| @wdl-dev/aws-sigv4 | 14,100 | 15,000 | 13,600 | 14,700 |

**Bun 1.5.0**

| Library | GET, plain key | part upload (query, headers) | GET, key and query to encode | PUT, 1 KiB body |
|---|--:|--:|--:|--:|
| **sigflint** | **1,530,000** | **1,050,000** | **635,000** | **781,000** |
| aws4 | 344,000 | 262,000 | 200,000 | 324,000 |
| aws4fetch | 58,800 | 57,900 | 52,900 | 62,500 |
| aws-sig | 33,300 | wrong signature | wrong signature | 24,000 |
| lean-s3 | 585,000 | 528,000 | 360,000 | wrong signature |
| minio | 387,000 | 359,000 | wrong signature | 332,000 |
| s3-lite-client | 20,100 | 18,700 | 18,100 | 19,000 |
| s3mini | cannot sign | 60,500 | cannot sign | cannot sign |
| @smithy/signature-v4 | 215,000 | 180,000 | wrong signature | 180,000 |
| tiny-oss | 46,100 | 45,800 | wrong signature | 44,700 |
| @wdl-dev/aws-sigv4 | 19,800 | 22,300 | 19,500 | 18,600 |

Reporting band (the larger of 3% and twice the larger run-to-run range of the two sigflint control arms): node 26.15.1 bench-download: 17%; node 26.15.1 bench-part-put: 11%; node 26.15.1 bench-encode: 3%; node 26.15.1 bench-body-1k: 8%; bun 1.5.0 bench-download: 8%; bun 1.5.0 bench-part-put: 6%; bun 1.5.0 bench-encode: 10%; bun 1.5.0 bench-body-1k: 13%. Every gap between sigflint and another library is far outside its band.

<!-- END speed -->

**Deno 2.9.6**, signatures per second, one at a time (higher is better)

| Library | GET, plain key | part upload (query, headers) | GET, key and query to encode | PUT, 1 KiB body |
|---|--:|--:|--:|--:|
| **sigflint** | **608,000** | **495,000** | **408,000** | **377,000** |
| aws4 | 160,000 | 125,000 | 105,000 | 129,000 |
| aws4fetch | 29,800 | 29,000 | 27,200 | 27,100 |
| aws-sig | 19,700 | wrong signature | wrong signature | wrong signature |
| lean-s3 | Not measured | Not measured | Not measured | Not measured |
| minio | 37,700 | 34,500 | wrong signature | 24,200 |
| s3-lite-client | Not measured | Not measured | Not measured | Not measured |
| s3mini | Not measured | Not measured | Not measured | Not measured |
| @smithy/signature-v4 | 74,300 | 79,100 | wrong signature | 52,300 |
| tiny-oss | Not measured | Not measured | Not measured | Not measured |
| @wdl-dev/aws-sigv4 | 11,200 | 11,500 | 11,100 | wrong signature |

The Deno table comes from a separate run and its own declaration, [protocol-deno.md](../bench/archive/protocol-deno.md): 3 rounds, the same eight arms, the per-process CPU gate only, with no host admission and no Node process paired against each Deno one. Its two control arms agree within 1.3%, and every gap against another library is far wider than that. It was measured on 2026-10-30 with the earlier hand-written timer, not Tinybench, so it is not directly comparable with the Node and Bun figures above and was not measured again for them. The chart above covers Node.js and Bun; Deno is in the table only.

### Other services and presigned URLs

Other-service and presigned-URL signing use the same fresh-process method and A/A control, two rounds on each runtime.

**Node 26.15.1**, signatures per second, one at a time (in brackets, how many times as fast sigflint is):

<!-- BEGIN pic-speed-more-node -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="speed-more-node-dark.svg">
  <img alt="Bar chart: other-service and presigned-URL signatures per second, one at a time, on Node.js" src="speed-more-node-light.svg">
</picture>
<!-- END pic-speed-more-node -->

<!-- BEGIN speed-more-node-table -->
| Request | sigflint | aws4 | aws4fetch | aws-sig | lean-s3 | minio | s3-lite-client | s3mini | @smithy/signature-v4 | tiny-oss | @wdl-dev/aws-sigv4 |
| --- | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: |
| DynamoDB POST, JSON body | **736,000** | wrong signature | 31,500 (23.4×) | 20,100 (36.6×) | Not measured | wrong signature | Not measured | Not measured | 101,000 (7.3×) | Not measured | wrong signature |
| API Gateway GET, session token | **825,000** | 237,000 (3.5×) | 31,800 (25.9×) | wrong signature | Not measured | wrong signature | Not measured | Not measured | 121,000 (6.8×) | Not measured | 12,400 (66.8×) |
| SQS, query parameters | **654,000** | 182,000 (3.6×) | 34,800 (18.8×) | 19,800 (33.0×) | Not measured | wrong signature | Not measured | Not measured | 106,000 (6.2×) | Not measured | 13,600 (48.0×) |
| presigned URL, API Gateway | **336,000** | 105,000 (3.2×) | 28,300 (11.9×) | wrong signature | Not measured | wrong signature | Not measured | Not measured | 94,700 (3.6×) | Not measured | wrong signature |
| presigned URL, S3 | **313,000** | 103,000 (3.0×) | 29,000 (10.8×) | wrong signature | Not measured | 88,800 (3.5×) | Not measured | Not measured | 92,300 (3.4×) | Not measured | wrong signature |
<!-- END speed-more-node-table -->

**Bun 1.5.0**, signatures per second, one at a time (in brackets, how many times as fast sigflint is):

<!-- BEGIN pic-speed-more-bun -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="speed-more-bun-dark.svg">
  <img alt="Bar chart: other-service and presigned-URL signatures per second, one at a time, on Bun" src="speed-more-bun-light.svg">
</picture>
<!-- END pic-speed-more-bun -->

<!-- BEGIN speed-more-bun-table -->
| Request | sigflint | aws4 | aws4fetch | aws-sig | lean-s3 | minio | s3-lite-client | s3mini | @smithy/signature-v4 | tiny-oss | @wdl-dev/aws-sigv4 |
| --- | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: |
| DynamoDB POST, JSON body | **1,100,000** | wrong signature | 53,600 (20.6×) | 33,100 (33.3×) | Not measured | wrong signature | Not measured | Not measured | 155,000 (7.1×) | Not measured | wrong signature |
| API Gateway GET, session token | **1,310,000** | 424,000 (3.1×) | 54,600 (24.0×) | wrong signature | Not measured | wrong signature | Not measured | Not measured | 174,000 (7.5×) | Not measured | 20,200 (64.8×) |
| SQS, query parameters | **873,000** | 278,000 (3.1×) | 49,900 (17.5×) | 32,200 (27.1×) | Not measured | wrong signature | Not measured | Not measured | 143,000 (6.1×) | Not measured | 18,200 (48.0×) |
| presigned URL, API Gateway | **400,000** | 146,000 (2.7×) | 43,600 (9.2×) | wrong signature | Not measured | wrong signature | Not measured | Not measured | 121,000 (3.3×) | Not measured | wrong signature |
| presigned URL, S3 | **362,000** | 145,000 (2.5×) | 47,600 (7.6×) | wrong signature | Not measured | 234,000 (1.5×) | Not measured | Not measured | 116,000 (3.1×) | Not measured | wrong signature |
<!-- END speed-more-bun-table -->

<!-- BEGIN speed-more-notes -->
“Wrong signature” means the result differed from botocore's for that request, so it was not timed; for `aws4` that is the headers it adds and signs itself (see above), and `minio` signs S3 only. Reporting bands: Node 3.7% to 12.5%, Bun 3.0% to 18.4%. All measured library comparisons are outside their bands and have non-overlapping ranges.

  Only sigflint offers SigV4a (`@smithy/signature-v4` also offers chunked uploads and event streams, which were not timed here). Calls per second, one at a time, Node / Bun: SigV4a headers 59,400 / 65,700, SigV4a presigned URL 54,100 / 58,600, one 64 KiB chunk 27,100 / 57,700, the last chunk with a trailer 457,000 / 1,190,000, a 4 KiB event 114,000 / 123,000. SigV4a is dominated by the ECDSA signature.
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
| **sigflint** | **2.6 KiB** | **6** | **0.3 ms** | **82.3 MiB** | **1.93 ms** |
| aws4 | 9.8 KiB (3.8×) | 24 (4.0×) | 3.3 ms (9.9×) | 81.9 MiB (no clear change) | 2.09 ms (no clear change) |
| aws4fetch | 29.3 KiB (11×) | 90 (15×) | 14.8 ms (44×) | 100.5 MiB (1.2×) | 18.72 ms (9.7×) |
| aws-sig | 70.3 KiB (27×) | 49 (8.2×) | 29.5 ms (87×) | 138.6 MiB (1.7×) | 7.78 ms (no clear change) |
| lean-s3 | 6.2 KiB (2.4×) | 15 (2.5×) | 1.8 ms (no clear change) | 81.1 MiB (no clear change) | 1.25 ms (no clear change) |
| minio | 8.3 KiB (3.3×) | 19 (3.2×) | 18.3 ms (54×) | 84.8 MiB (no clear change) | 16.75 ms (8.7×) |
| s3-lite-client | 48.7 KiB (19×) | 151 (25×) | 48.0 ms (142×) | 97.5 MiB (1.2×) | 17.79 ms (9.2×) |
| s3mini | Not measured | Not measured | Not measured | 82.5 MiB (no clear change) | 7.66 ms (no clear change) |
| @smithy/signature-v4 | 17.9 KiB (7.0×) | 45 (7.5×) | 17.4 ms (52×) | 83.6 MiB (no clear change) | 11.32 ms (5.9×) |
| tiny-oss | 47.9 KiB (19×) | 118 (20×) | 7.9 ms (23×) | 84.6 MiB (no clear change) | 2.74 ms (no clear change) |
| @wdl-dev/aws-sigv4 | 58.1 KiB (23×) | 172 (29×) | 39.3 ms (116×) | 98.3 MiB (1.2×) | 18.94 ms (9.8×) |

**Bun 1.5.0**, plain GET of one key:

| Library | Heap allocated per call | Collections per 10,000 calls | GC pause per 10,000 calls | Peak memory of the process | Import + first signature |
|---|--:|--:|--:|--:|--:|
| **sigflint** | **1.4 KiB** | **3** | **1.1 ms** | **65.9 MiB** | **1.76 ms** |
| aws4 | 5.4 KiB (3.8×) | 12 (4.0×) | 4.7 ms (4.2×) | 81.1 MiB (1.2×) | 2.13 ms (no clear change) |
| aws4fetch | 13.3 KiB (9.5×) | 25 (8.3×) | 7.9 ms (7.2×) | 71.7 MiB (1.1×) | 2.24 ms (no clear change) |
| aws-sig | 48.3 KiB (34×) | 81 (27×) | 31.1 ms (28×) | 82.0 MiB (1.2×) | 3.09 ms (no clear change) |
| lean-s3 | 3.8 KiB (2.7×) | 9 (3.0×) | 3.4 ms (3.1×) | 73.6 MiB (1.1×) | 1.41 ms (no clear change) |
| minio | 5.5 KiB (3.9×) | 14 (4.7×) | 6.3 ms (5.8×) | 74.4 MiB (1.1×) | 14.03 ms (8.0×) |
| s3-lite-client | 15.5 KiB (11×) | 29 (9.7×) | 14.3 ms (13×) | 68.0 MiB (no clear change) | 3.08 ms (no clear change) |
| s3mini | Not measured | Not measured | Not measured | 71.9 MiB (1.1×) | 3.41 ms (no clear change) |
| @smithy/signature-v4 | 12.8 KiB (9.1×) | 23 (7.7×) | 10.1 ms (9.2×) | 79.4 MiB (1.2×) | 9.56 ms (5.4×) |
| tiny-oss | 46.2 KiB (33×) | 79 (26×) | 34.1 ms (31×) | 70.3 MiB (no clear change) | 2.02 ms (no clear change) |
| @wdl-dev/aws-sigv4 | 27.5 KiB (20×) | 46 (15×) | 18.1 ms (16×) | 80.3 MiB (1.2×) | 3.35 ms (no clear change) |

Median of 5 rounds, one fresh process per library, runtime and round (for import, each round is the median of 5 timed fresh processes). “(×)” is the library's value divided by sigflint's; “no clear change” means the gap is inside the reporting band, the ranges over the rounds overlap, or the gap is within twice the band (a comparison still unsettled at the cap is shown this way even where its median gap is outside the band, as with the retained-heap comparisons). In the 61 allocation comparisons with a clear increase, the libraries that sign the workload correctly allocate 1.3 to 34 times as much heap per call as sigflint; 1 measured comparison without a clear increase is left out of that range: lean-s3 on bun bench-encode (1.01×). Peak memory of the process is the peak across every workload that library signs correctly, which are not the same four for every library (one that signs a workload wrongly, or cannot, skips it), so it is not a plain-GET figure. s3mini cannot sign the plain GET, so it has no heap, collection or pause cell, and its import-plus-first-signature cell comes from signing a part upload instead. Reporting bands (the larger of the metric's floor and twice the larger spread of the two sigflint control arms): heap per call 6%; GC pause 56% to 162%; peak memory 3% to 4%; import + first signature 74% to 165%. A multiplier followed by “no clear change” is the ratio of medians only; every other multiplier is more than twice its band, with ranges that do not overlap.
<!-- END memory -->

What is counted: managed JavaScript heap per `getAuthHeaders` call (excluding native hash state), GC pause over 10,000 calls, peak process RSS, and fresh-process import and first-signature time. Import plus the first signature takes a median 1.93 ms on Node and 1.76 ms on Bun, after taking off the time of the same process without the library. The table reports only comparisons that clear the preset band; an inconclusive result does not establish equality.

At the five-round cap, 62 of 62 retained-heap comparisons, 8 of 20 peak-RSS comparisons and 13 of 20 import-plus-first-signature comparisons remain unsettled. For the plain GET on Node, `aws4fetch` retains about 191 KiB per 10,000 calls against sigflint's 32 KiB; this is not shown to be a leak. Signing-key retention is measured separately in the raw cache rows; no other library's cache is measured.

Bun's peak RSS includes the file-backed pages of the `bun` executable, and on this machine their count depends on the page-cache state of that file: two copies of the same Bun 1.5.0 build peak at 13.0 and 28.7 MiB on an empty script. Compare Bun's peak RSS only between libraries in the same run, not across runs or Bun builds. In a [same-session run of Bun 1.4.5 against 1.5.0](../bench/archive/protocol-bun-1.4.5-1.5.0-confirm.md), Node was ahead of Bun 1.5.0 for aws4 by 2.5 MiB, which stays suspected only for that reason, and the smithy gap was noise.

All figures use five rounds on the shipped built files with five timed fresh import processes per arm and round (Hyperfine). No accepted memory or import process was rejected or failed. Raw values are in [`bench/results/memory-raw.jsonl`](../bench/results/memory-raw.jsonl); medians, ranges and verdicts are in [`bench/results/release-1.0.7-memory-report.md`](../bench/results/release-1.0.7-memory-report.md). The protocol is the [measurement protocol note](../bench/archive/protocol-release-1.0.7.md), which repeats the [2026-12-18 note](../bench/archive/protocol-node-26.15.1-bun-1.5.0.md) and the [2026-12-01 note](../bench/archive/protocol-node-26.14.0-bun-1.4.5.md), follows the [release 1.0.4 protocol](../bench/archive/protocol-release-1.0.4.md) and retains the metric definitions and floors of [`bench/memory-protocol.md`](../bench/memory-protocol.md). This run's allocation calibration is in [`bench/results/memory-calibration-final.jsonl`](../bench/results/memory-calibration-final.jsonl): slopes 8.64 bytes per element on Node and 8.32 on Bun, both within 10% of the expected 8 bytes. Allocation and GC instruments differ across runtimes.

## Size

<!-- BEGIN size -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="size-dark.svg">
  <img alt="Bar chart: bundled, minified and gzipped size of each library" src="size-light.svg">
</picture>

| Library | Source, all signers (bytes) | Bundled + minified (bytes) | + gzip | + brotli | Direct dependencies | Installed on disk (bytes) |
|---|--:|--:|--:|--:|--:|--:|
| **sigflint** | 42,079 | 5,659 | 2,775 | 2,559 | 0 |  |
| aws4 |  | 9,025 | 3,234 | 2,985 | 0 | 23,399 |
| aws4fetch |  | 7,428 | 2,912 | 2,633 | 0 | 65,541 |
| aws-sig |  | 9,937 | 4,152 | 3,836 | 0 | 270,403 |
| lean-s3 |  | 2,362 | 1,180 | 1,073 |  |  |
| minio |  | 331,126 | 83,404 | 74,781 | 13 | 2,092,892 |
| s3-lite-client |  | 2,442 | 1,176 | 1,037 | 0 | 308,520 |
| s3mini |  | 32,926 | 10,190 | 9,283 | 0 | 276,956 |
| @smithy/signature-v4 |  | 172,237 | 55,165 | 47,781 | 3 | 107,404 |
| tiny-oss |  | 6,685 | 3,098 | 2,683 |  |  |
| @wdl-dev/aws-sigv4 |  | 15,979 | 5,451 | 5,006 | 0 | 82,832 |


lean-s3: signing core from the pinned source, as compiled by compat/build-clients.mjs. s3-lite-client: signing function only, as compiled by compat/build-clients.mjs. s3mini: the whole client class: its signer is not exported. tiny-oss: signing core from the pinned source, as compiled by compat/build-clients.mjs.
<!-- END size -->

What a bundle contains depends on what it imports. Minified size of the sigflint `node` entry (`src/` tree `8936136d`) with only the named signers imported (`bench/tiers.mjs`, `bun build --minify` on Bun 1.5.0; the other libraries' rows above are the header signer only):

<!-- BEGIN pic-size-tiers -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="size-tiers-dark.svg">
  <img alt="Bar chart: gzipped and minified size of sigflint for each combination of signers" src="size-tiers-light.svg">
</picture>
<!-- END pic-size-tiers -->

| Imports | Minified | gzip |
|---|--:|--:|
| `getAuthHeaders` | 5,659 | 2,775 |
| `getAuthHeaders`, `presign` | 7,283 | 3,351 |
| `getAuthHeadersV4a` | 5,954 | 2,924 |
| `presignV4a` | 5,978 | 2,969 |
| `chunkSigner` | 2,912 | 1,523 |
| `eventSigner` | 3,121 | 1,616 |
| all six | 12,084 | 5,043 |

The Bun and web entries are 5,018 / 2,526 and 5,218 / 2,599 bytes for `getAuthHeaders`. Node and Bun load one built file (`dist/`, made by `npm run build`) rather than six modules. The `workerd`, `worker` and `browser` conditions and bundlers that do not pick the `node` or `bun` condition get the per-signer modules in `src/`; a bundler that does pick `node` gets the built file and drops unused signers just as well. The package sets `"sideEffects": false`; the path/query encoding tables and the Node one-shot HMAC check are built on first use, while the WebCrypto entry's `TextEncoder` and 256-entry hex table are annotated `/* @__PURE__ */` at module scope and its 64-character chunk-signature placeholder is created inside `chunk()`. Tree shaking was checked with `bun build` and `esbuild`; other bundlers were not.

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

- A local `s3s-fs` 0.17.0 test server on loopback, once, with header-signed requests (create a bucket, `PUT`, `GET`, list). It accepted them, except that it rejected sigflint's signature for a raw `+` in the path.
- Cloudflare R2, with four read-only `GET` requests, only to see whether its signature check accepts a raw `+` signed as a space. It does.

The two servers disagree on that character, so write `%2B` when you mean a plus ([how the path is read](guide.md#how-it-reads-the-url)). SigV4a, presigned URLs, chunked uploads and event streams have not been sent to any service.

## Methodology and limits

- Correctness and runtime probes use the dependencies pinned in `bench/bun.lock` (until 2026-11-05 in `bench/package-lock.json`, which stays in git history; the [lock change note](../bench/results/lockfile-change-20261105.md) says what moved). The speed, memory and import figures of 2026-12-21 use `bench/bun.lock` and `bench/package.json` at the commit that adds the [measurement protocol note](../bench/archive/protocol-release-1.0.7.md) (Smithy `signature-v4` 5.7.5; the [2026-12-01 note](../bench/archive/protocol-node-26.14.0-bun-1.4.5.md) says why no freeze file was used); the correctness screens (`screen.mjs`, `compat-clients.mjs`) and size figures (`sizes.mjs`) were refreshed on 2026-12-21 after updating `@smithy/signature-v4` to 5.7.6, `@aws-crypto/sha256-js` to 6.0.1, `tinybench` to 6.2.5 and `wrangler` to 4.176.2; the 1.0.4 figures of 2026-11-01 used the lock recorded in `bench/results/release-1.0.4-freeze.json`. `bench/frozen/versions.txt` names the older cohort of the frozen regression baseline, which was not run. A dependency update does not remeasure the timed figures.
- Speed: two rounds per library and runtime for both matrices, a count chosen before the run to keep the benchmark short; the protocol extends to five only for comparisons it cannot settle, and none of the speed comparisons needed it. Each arm, round and runtime pair is one admitted unit. Runtime and library order are reversed on even rounds. Sigflint runs twice as an A/A noise control. Each process validates its signature before timing at least 10 batches of 1,000 calls in about half a second. The band is the larger of 3% and twice the larger A/A spread. Every library-against-sigflint speed gap is far outside its band. Protocol: the [measurement protocol note](../bench/archive/protocol-release-1.0.7.md), which repeats the [2026-12-18 note](../bench/archive/protocol-node-26.15.1-bun-1.5.0.md) and the [2026-12-01 note](../bench/archive/protocol-node-26.14.0-bun-1.4.5.md), and follows the [release 1.0.4 protocol](../bench/archive/protocol-release-1.0.4.md).
- Memory: 5 rounds (two measured first, three added for the comparisons that two rounds left unsettled, as the protocol declares), each process under a 2 GB cgroup cap; allocation is counted differently on Node (heap growth between collections) and Bun (the engine's collector log), checked against a known allocator to within 10%, so Node and Bun numbers are not compared with each other. The protocol was written before the run ([`bench/memory-protocol.md`](../bench/memory-protocol.md)).
- The requests are synthetic and the signing date is fixed, so each library's signing-key cache behaves as it would within one day. Nothing here measures a network request, and a single signature takes a small fraction of a millisecond beside it.
- Machine: native Linux, normal priority, all available CPUs, no CPU pinning. The shared host lock is held during each part. A fresh admission check passes before and after every unit (one arm and round, or a whole import round); a continuous process-tree/cgroup observer records competing CPU, memory and I/O pressure, swap, OOM and memory-limit events. Every accepted phase passed these resource checks. Each serial phase has a 2 GiB cgroup cap. Observer activity is recorded but is not claimed to be negligible. All current speed, memory and import measurements use Node 26.15.1 and Bun 1.5.0, and the size figures use Bun 1.5.0's bundler on the same `src/` tree (`8936136d`); the correctness screens were run again on the measured artifacts (unchanged counts), and the runtime grid was not repeated and names the runtimes it ran on (Node 26.13.0, Bun 1.4.4).
- Other services and presigned URLs: part B of the [measurement protocol note](../bench/archive/protocol-release-1.0.7.md) (which follows the release 1.0.4 protocol), raw results in `bench/results/speed-more.jsonl`; the workloads were defined by the earlier [`bench/archive/protocol-more.md`](../bench/archive/protocol-more.md).
- Not timed: `Bun.S3Client.presign` (a different request) and `@aws-lite/client` (wraps `aws4`).
- Not tested: real AWS. Two other live servers were tried, each with a few requests; see [live servers](#live-servers).
- Node against Bun: every comparable runtime/workload metric is paired in [paired runtime analysis](../bench/results/release-1.0.7-node-bun.md) (the 2026-12-18 one is [here](../bench/results/node-26.15.1-bun-1.5.0-node-bun.md), the 2026-12-01 one is [here](../bench/results/node-26.14.0-bun-1.4.5-node-bun.md) and the 2026-11-01 one [here](../bench/results/release-1.0.4-node-bun.md)), including the ranges and reporting disposition. Different allocation and GC instruments do not establish a cross-runtime comparison. Upstream follow-up remains separate from this release; unresolved rows are not claimed as explained.
- CPU time and warm-up, in milliseconds of CPU per 10,000 calls: on Bun 1.5.0 the pairing shows Node lower with disjoint ranges for `aws4` on `bench-download` (88.0 against 106.4 ms) and `bench-part-put` (94.5 against 100.8 ms) and for `lean-s3` on `bench-download` (54.7 against 69.8 ms); `sigflint` on `bench-encode` and `smithy` on `bench-download` are lower on Node in the median with overlapping ranges. The CPU figure is the user plus system time of the whole process over the timed window (10,000 calls after 2,000 warm-up calls), so it includes the runtime's background threads and can include JIT compilation while the process is warming up. In a separate stand-alone `aws4` loop experiment on Node 26.14.0, Bun 1.4.4 and Bun 1.4.5 ([FTL-off CPU record](../bench/results/ftl-off-cpu-20261201.md), [oven-sh/bun#46815](https://github.com/oven-sh/bun/issues/46815)), Bun 1.4.5 took 94.7 ms for calls 2,001 to 12,000 against Node's 70.8 ms, dropped to 39.6 ms with `BUN_JSC_useFTLJIT=0` (CPU outside the main thread dropped from 70.55 to 12.60 ms), and in calls 200,001 to 210,000 was lower than Node (36.8 against 50.5 ms). For that `aws4` loop, the first-window difference is warm-up compilation rather than steady-state signing cost; the 2026-12-21 pairing gives each Node-ahead row its reporting disposition. This is one machine and the measured Bun and Node versions, and the `aws4` result is a measured explanation for that loop, not a confirmed engine defect.
- Reproduce: use the cohort and artifacts in the [measurement protocol note](../bench/archive/protocol-release-1.0.7.md) (which repeats the [2026-12-18 note](../bench/archive/protocol-node-26.15.1-bun-1.5.0.md) and the [2026-12-01 note](../bench/archive/protocol-node-26.14.0-bun-1.4.5.md), and follows the [release 1.0.4 protocol](../bench/archive/protocol-release-1.0.4.md)), `bun install --frozen-lockfile` in the repository and in `bench/` (the 1.0.4 cohort itself was installed with `npm ci` from the `package-lock.json` files at tag v1.0.4; they have since moved to `bun.lock` files with the same package versions, see the [lock change note](../bench/results/lockfile-change-20261105.md), which also says how a repeat's new freeze file names the lock files) (Tinybench times each signing operation, in batches of 1,000 calls, at least 10 batches in about a second; Hyperfine 2 on `PATH` times each cold start, as the difference between a library's command time and the same process without the library), then follow the [Reproduction section of the December note](../bench/archive/protocol-node-26.14.0-bun-1.4.5.md#reproduction) (it keeps the [release 1.0.4 reproduction steps](../bench/archive/protocol-release-1.0.4.md#reproduction) only as the historical record they extend): stage the artifacts in a fresh `RESULTS` directory (the default, `bench/results`, holds the recorded run and would be mixed with it) and run `bash bench/run-campaign.sh <artifact dir> 2` with the declared settings (`WINDOW_S=0.5 WARMUP_MS=200 REPS=5`, absolute `RESULTS` and artifact paths, `ADMIT` and `OBSERVER`; the 2026-12-01 run left `FREEZE` unset, see the protocol note). Extend the parts the analyzers leave unsettled (the 2026-12-01 run extended whole parts with all their arms, so each pooled sample has one shape; each campaign's extension is recorded in its `extension-decisions.json`, and the 1.0.4 one also ran all arms in each round), into a new result directory, with `FROM_ROUND=3` and the rounds argument raised to the last round wanted (the cap is 5); an existing result directory skips the units it already holds. A repeat run rebuilds the client bundles, whose bytes differ between builds, so with `FREEZE` set to the recorded freeze it fails at the compiled-bundle hashes, and that record names `bench/package-lock.json`, which was deleted on 2026-11-05. Make a new record for the repeat by copying the recorded one, replacing the lock entries, the source tree, the artifact hashes and the runtime versions, and running `bun bench/check-freeze.mjs <new record> --write` after building the client bundles; the [measurement protocol note](../bench/archive/protocol-node-26.14.0-bun-1.4.5.md) lists each field. The 2026-12-01 run left `FREEZE` unset and recorded the commit and hashes instead. Treat a repeat as a repeat, not an exact reproduction of the frozen bundles. Then run `analyze.mjs`, `analyze-more.mjs`, `analyze-memory.mjs`, `pair-node-bun.mjs`, `sizes.mjs`, `tiers.mjs`, `make-assets.mjs` and `make-memory-assets.mjs`. The driver resumes admitted units without rerunning them. It never waits for the lock or for a quieter host: a held lock exits 3, a refused admission check before a unit exits 6, and a unit whose after-check, observer or rows fail is recorded as not admitted and the driver exits 6 (7 when its rows hold errors); a unit that has started 4 times, an interrupted start included, is skipped on the next run of the driver `run-admitted.sh`, which finishes the other units and exits 9 naming it; `run-campaign.sh` records that as a gap and normally exits 0, so read the last line of `campaign-progress.log` (`DONE gaps: <parts>`), not the exit status; that line covers only the parts of that invocation, so when a result directory is resumed with a subset of parts, also check the earlier gap lines of the same file. Every exit releases the lock. Run it again later, from a one-shot timer for example, to continue. The driver re-runs itself inside one transient systemd scope that carries the memory cap (`CAP`, default 2G), so the driver, its observer and every measured child share one cgroup; the children are not given scopes of their own. `bench/observe-unit.py`, a copy of house-rules' `hr-benchmarking` unit observer (the file names the commit), watches each unit through that cgroup: host and workload memory, pressure and swap limits of the host benchmarking rules once a second with unbroken coverage and a last sample at the stop, competing CPU (host busy cores minus the phase's own CPU), and the phase cgroup's swap, zswap and `memory.events` counters. Its summary and every sample are kept in `results/observer/`. Releases up to 1.0.2 used a host-specific observer outside this repository.
