# Benchmarks, tests and limits

How Sigflint compares with the other libraries, and how it is checked. The summary is in the [README](../README.md). Tables put Sigflint first as the reference, then alternatives alphabetically by displayed name; the speed, size and memory charts put Sigflint first, then the others best to worst. Correctness rows stay grouped by input method.

The speed, memory, import and size figures below describe the unminified Node and Bun builds of Sigflint 1.2.1, built with Bun 1.5.0. Speed, memory and import were measured again on 2026-12-23 on Node.js 26.15.1 and Bun 1.5.0, with a method that runs every library in the same process ([how](../bench/protocol.md)). Other programs kept the computer busy during this run (load average 19 to 56 on 24 logical CPUs), so signatures per second are lower than in the run for 1.2.0: about 5% on Node and 12% on Bun for Sigflint, and about as much for most other libraries. On Node, `aws4fetch`, `@wdl-dev/aws-sigv4`, `s3-lite-client` and `s3mini` lost about a quarter, so Sigflint's lead over those four is larger here than on a quieter computer. Versions of this page up to 1.0.7 used another method, charged some libraries for work their clients do not do on every call, and did not count Sigflint's own URL parsing, so their figures are not comparable with these.

Speed is the median of six processes per runtime; memory and import use three rounds. Two identical copies of Sigflint run in every comparison to show the noise.

## Runtimes

<!-- BEGIN runtimes -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="runtimes-dark.svg">
  <img alt="Grid: which runtimes each library runs on" src="runtimes-light.svg">
</picture>

| Library | Node.js | Bun | Deno | Workers + nodejs_compat | Workers, no flag |
|---|:-:|:-:|:-:|:-:|:-:|
| **Sigflint** | ✓ | ✓ | ✓ | ✓ | ✓ |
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

Runtimes: node 26.15.1, bun 1.5.0, deno 2.9.6; Workers are bundled with esbuild 0.28.2 and run in local workerd 1.20261217.1 through Miniflare 5.20261217.1 (run 2026-12-26; see bench/results/compat-environment.json). ✗ cells: smithy on Workers + nodejs_compat: Hash.bind is not a function; aws4 on Workers, no flag: does not load (bundle error); smithy on Workers, no flag: Hash.bind is not a function; minio on Workers, no flag: does not load (bundle error); lean-s3 on Workers, no flag: does not load (needs a node: module); fast-s3 on Workers, no flag: does not load (needs a node: module).
<!-- END runtimes -->

Each library signed one S3 GET on each runtime and was checked against botocore's signature. These are signing-path checks, not full client integration tests. “Workers” runs in local workerd through Miniflare, not on Cloudflare's network. With `nodejs_compat`, Node modules are workerd's own; the extra polyfills that wrangler adds are left out. s3mini and tiny-oss use an unsigned payload, checked against a separately computed botocore reference. tiny-oss and lean-s3 use pinned source signing cores; s3-lite-client uses its locked package core. These three are compiled with Bun, with `node:` imports preserved and no polyfills. Other rows use the same entry points as the correctness comparison. The smithy “web hash” row supplies `@aws-crypto/sha256-js`; its default row supplies the Node hash implementation. Sigflint selects Bun's hasher, Node/Deno's `node:crypto`, or Workers' WebCrypto implementation through package export conditions.

## Correctness

<!-- BEGIN correctness -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="correctness-dark.svg">
  <img alt="Bar chart: how many requests each library signs the same as botocore" src="correctness-light.svg">
</picture>

Matches against botocore with the same key and clock. Compare libraries within an input method. Counts show matches / supported requests. The common decoded-key column does not apply to serialized-URL inputs. Versions identify the recorded runs.

| Library | Input method | Version | Ordinary matches / supported | Unsupported ordinary | Edge matches / tested | Common decoded-key matches / 578 |
|---|---|---|--:|--:|--:|--:|
| **Sigflint** | Serialized URL | 1.2.1 | 1,520 / 1,520 | 0 | 1,838 / 1,838 | Not applicable |
| aws4 | Serialized URL | 1.13.2 | 1,264 / 1,520 | 0 | 424 / 1,838 | Not applicable |
| aws4fetch | Serialized URL | 1.0.20 | 1,408 / 1,520 | 0 | 790 / 1,838 | Not applicable |
| aws-sig | Serialized URL | 2.1.0 | 379 / 1,520 | 0 | 65 / 1,838 | Not applicable |
| minio | Serialized URL | 8.0.7 | 526 / 1,520 | 0 | 40 / 1,838 | Not applicable |
| @smithy/signature-v4 | Serialized URL | 5.7.6 | 904 / 1,520 | 0 | 333 / 1,838 | Not applicable |
| @wdl-dev/aws-sigv4 | Serialized URL | 3.0.4 | 1,174 / 1,520 | 0 | 234 / 1,838 | Not applicable |
| **Sigflint** | Decoded key | 1.2.1 | 1,520 / 1,520 | 0 | 1,252 / 1,252 (588 unsupported) | 578 / 578 |
| fast-s3 | Decoded key | 0.2.0 | 1,519 / 1,520 | 0 | 1,252 / 1,252 (588 unsupported) | 578 / 578 |
| lean-s3 | Decoded key | 0.12.0 source | 1,293 / 1,520 | 0 | 1,013 / 1,252 (588 unsupported) | 458 / 578 |
| s3-lite-client | Decoded key | 1.0.1 | 1,519 / 1,520 | 0 | 1,252 / 1,252 (588 unsupported) | 578 / 578 |
| s3mini | Decoded key | 1.0.3 | 494 / 578 | 942 | 567 / 645 (1,195 unsupported) | 494 / 578 |
| tiny-oss | Decoded key | 1.2.1 source | 1,431 / 1,519 | 1 | 1,138 / 1,252 (588 unsupported) | 534 / 578 |
<!-- END correctness -->

The reference is botocore's S3 signer (`S3SigV4Auth`), version 1.45.8, run with a fixed clock on the same requests after `conformance/oracle.py` has normalized each path and query, plus the four example signatures printed in the S3 documentation. “Ordinary requests” are valid S3 requests: keys and queries with spaces, unicode, reserved characters, repeated and unsorted parameters. “Edge cases” are requests a strict reading of the specification covers but most libraries do not: a stray `%` or invalid UTF-8 in the URL, a raw `+` in the path, a query pair with an empty name, and headers some libraries never sign (`date`, `range`). The 316 requests with a session token are edge cases too: each library is given the token as it takes one (a credentials option, or the `x-amz-security-token` header that the SDKs send), and Sigflint passes all 316. The `aws-sig` and `@wdl-dev/aws-sigv4` adapters are given the request body whatever the method: `aws-sig` hashes the body it is given and ignores the hash header, and `@wdl-dev/aws-sigv4` adds and signs a Content-Type when its body is a string, so it gets bytes. An earlier version dropped the body of GET and HEAD requests for both, which understated them (ordinary matches 226 and 666, now 379 and 1,174). The decoded-key adapters exercise the token cases their libraries can express. `npm test` checks the shipped code against the same corpus (`test/corpus.json`, 3,360 requests).

When a caller asks for an unsigned payload over plain HTTP, botocore signs the body anyway (since 1.44.23), and Sigflint signs what the caller asked for. For the 26 such requests among the 1,622 to other services, the reference is therefore made with `x-amz-content-sha256: UNSIGNED-PAYLOAD` given as a header, which botocore signs as it is.

Some of the other libraries expect the caller to canonicalize the path and query first. When the harness hands `@smithy/signature-v4` botocore's canonical path and query, it matches 1,519 of the 1,520 ordinary requests; `minio` matches 1,320 of them (`bench/results/screen-node.json`). The serialized-URL rows above show what each library produces when given the URL as an application has it.

<a id="s3-client-signing-cores"></a>

### Input methods and supported requests

The table and chart above include both input methods and the decoded-key edge screen. The serialized-URL screen tests
URL parsing as well as signing. The decoded-key screen ran on Bun 1.5.0 on
2026-12-26 with `bun bench/compat-clients.mjs` (run `bun bench/compat/build-clients.mjs` first, which compiles the pinned lean-s3 and tiny-oss source cores and s3mini's key escaper). It uses decoded keys and query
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
[lean-s3 583f297a](https://github.com/nikeee/lean-s3/tree/583f297a1a57717ec0b186335572db5c70d4e7f6) (0.12.0)
and [tiny-oss 8b8f928d](https://github.com/Alex1990/tiny-oss/tree/8b8f928df07b4bc78f439addfb26d9740c916356) (1.2.1)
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
| **Sigflint** | 1,622 / 1,622 | 696 / 696 | 127 / 127 | 777 / 777 |
| aws4 | 930 / 1,622 | 696 / 696 | 127 / 127 | 777 / 777 |
| aws4fetch | 1,371 / 1,371 (251 unsupported) | 696 / 696 | 0 / 127 | 777 / 777 |
| aws-sig | 776 / 1,622 | 183 / 696 | 0 / 0 (127 unsupported) | 0 / 777 |
| fast-s3 | 0 / 0 (1,622 unsupported) | 0 / 0 (696 unsupported) | 0 / 0 (127 unsupported) | 0 / 121 (656 unsupported) |
| lean-s3 | 0 / 0 (1,622 unsupported) | 0 / 0 (696 unsupported) | 0 / 0 (127 unsupported) | 0 / 128 (649 unsupported) |
| minio | 0 / 0 (1,622 unsupported) | 0 / 0 (696 unsupported) | 0 / 0 (127 unsupported) | 598 / 777 |
| s3-lite-client | 0 / 0 (1,622 unsupported) | 0 / 0 (696 unsupported) | 0 / 0 (127 unsupported) | 673 / 673 (104 unsupported) |
| s3mini | 0 / 0 (1,622 unsupported) | 0 / 0 (696 unsupported) | 0 / 0 (127 unsupported) | 263 / 337 (440 unsupported) |
| @smithy/signature-v4 | 1,622 / 1,622 | 696 / 696 | 127 / 127 | 777 / 777 |
| tiny-oss | 1,301 / 1,301 (321 unsupported) | 0 / 0 (696 unsupported) | 0 / 0 (127 unsupported) | 274 / 453 (324 unsupported) |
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

Signatures per second, one at a time (higher is better), median of 6 processes. Sigflint first, then the other libraries alphabetically. “URL already parsed” is Sigflint given a `URL` object made before the call; every other figure for it includes `new URL()`. In “each request in another second”, every call signs one second after the last, so it gets nothing from what Sigflint keeps within a second. “wrong signature” means the library’s result differed from botocore’s for that request, so it was not timed; “cannot sign” means the library does not offer that request.

**Node 26.15.1**

| Library | GET, plain key ↑ | part upload (query, headers) ↑ | GET, key and query to encode ↑ | PUT, 1 KiB body ↑ |
|---|--:|--:|--:|--:|
| **Sigflint** | **917,000** | **705,000** | **497,000** | **531,000** |
| Sigflint, each request in another second | 550,000 | 463,000 | 358,000 | 376,000 |
| Sigflint, URL already parsed | 1,020,000 | 778,000 | 558,000 | 567,000 |
| aws4 | 180,000 | 136,000 | 122,000 | 166,000 |
| aws4fetch | 28,500 | 26,800 | 25,400 | 25,200 |
| aws-sig | 18,500 | wrong signature | wrong signature | 15,000 |
| fast-s3 | 798,000 | 681,000 | 470,000 | 534,000 |
| lean-s3 | 434,000 | 377,000 | 288,000 | wrong signature |
| minio | 129,000 | 121,000 | wrong signature | 117,000 |
| s3-lite-client | 12,500 | 13,300 | 12,200 | 11,900 |
| s3mini | cannot sign | 33,100 | cannot sign | cannot sign |
| @smithy/signature-v4 | 124,000 | 107,000 | wrong signature | 110,000 |
| tiny-oss | 36,100 | 35,100 | 34,000 | 34,400 |
| @wdl-dev/aws-sigv4 | 10,600 | 12,200 | 10,500 | 9,660 |

**Bun 1.5.0**

| Library | GET, plain key ↑ | part upload (query, headers) ↑ | GET, key and query to encode ↑ | PUT, 1 KiB body ↑ |
|---|--:|--:|--:|--:|
| **Sigflint** | **1,270,000** | **936,000** | **528,000** | **682,000** |
| Sigflint, each request in another second | 858,000 | 711,000 | 435,000 | 545,000 |
| Sigflint, URL already parsed | 1,430,000 | 1,010,000 | 559,000 | 725,000 |
| aws4 | 298,000 | 217,000 | 172,000 | 264,000 |
| aws4fetch | 47,100 | 44,700 | 41,500 | 43,500 |
| aws-sig | 29,200 | wrong signature | wrong signature | 21,200 |
| fast-s3 | 957,000 | 835,000 | 524,000 | 556,000 |
| lean-s3 | 583,000 | 482,000 | 333,000 | wrong signature |
| minio | 366,000 | 304,000 | wrong signature | 285,000 |
| s3-lite-client | 20,400 | 18,400 | 17,800 | 18,700 |
| s3mini | cannot sign | 56,000 | cannot sign | cannot sign |
| @smithy/signature-v4 | 196,000 | 164,000 | wrong signature | 160,000 |
| tiny-oss | 41,000 | 40,600 | 38,900 | 39,800 |
| @wdl-dev/aws-sigv4 | 16,000 | 16,600 | 16,700 | 16,000 |

Each library is compared with Sigflint inside each process. A difference is clear when all 6 processes agree on which is faster and the median ratio is outside the band, which is the larger of 3% and the widest gap between two identical copies of Sigflint in any process (here 3% to 19%). Not clear: fast-s3 on Node 26.15.1, part upload (query, headers); fast-s3 on Node 26.15.1, PUT, 1 KiB body; fast-s3 on Bun 1.5.0, GET, key and query to encode. Every other difference is.

<!-- END speed -->

**Deno 2.9.6**, signatures per second, one at a time (higher is better)

| Library | GET, plain key ↑ | part upload (query, headers) ↑ | GET, key and query to encode ↑ | PUT, 1 KiB body ↑ |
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

Other-service and presigned-URL signing run in the same six processes, with the same rule.

**Node 26.15.1**, signatures per second, one at a time (in brackets, how many times as fast Sigflint is):

<!-- BEGIN pic-speed-more-node -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="speed-more-node-dark.svg">
  <img alt="Bar chart: other-service and presigned-URL signatures per second, one at a time, on Node.js" src="speed-more-node-light.svg">
</picture>
<!-- END pic-speed-more-node -->

<!-- BEGIN speed-more-node-table -->
| Library | DynamoDB POST, JSON body ↑ | API Gateway GET, session token ↑ | SQS, query parameters ↑ | presigned URL, API Gateway ↑ | presigned URL, S3 ↑ |
|---|--:|--:|--:|--:|--:|
| **Sigflint** | **678,000** | **839,000** | **641,000** | **536,000** | **470,000** |
| aws4 | wrong signature | 190,000 (4.2×) | 155,000 (4.1×) | 108,000 (5.0×) | 117,000 (3.9×) |
| aws4fetch | 21,400 (32.0×) | 22,100 (37.5×) | 21,000 (30.0×) | 16,800 (31.7×) | 20,700 (22.1×) |
| aws-sig | 17,900 (37.2×) | wrong signature | 18,000 (34.5×) | wrong signature | wrong signature |
| fast-s3 | Not measured | Not measured | Not measured | Not measured | Not measured |
| lean-s3 | Not measured | Not measured | Not measured | Not measured | Not measured |
| minio | cannot sign | cannot sign | cannot sign | cannot sign | 103,000 (4.5×) |
| s3-lite-client | Not measured | Not measured | Not measured | Not measured | Not measured |
| s3mini | Not measured | Not measured | Not measured | Not measured | Not measured |
| @smithy/signature-v4 | 101,000 (6.7×) | 116,000 (7.3×) | 105,000 (5.9×) | 87,500 (6.0×) | 84,700 (5.3×) |
| tiny-oss | Not measured | Not measured | Not measured | Not measured | Not measured |
| @wdl-dev/aws-sigv4 | wrong signature | 11,600 (73.0×) | 10,700 (59.6×) | cannot sign | cannot sign |
<!-- END speed-more-node-table -->

**Bun 1.5.0**, signatures per second, one at a time (in brackets, how many times as fast Sigflint is):

<!-- BEGIN pic-speed-more-bun -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="speed-more-bun-dark.svg">
  <img alt="Bar chart: other-service and presigned-URL signatures per second, one at a time, on Bun" src="speed-more-bun-light.svg">
</picture>
<!-- END pic-speed-more-bun -->

<!-- BEGIN speed-more-bun-table -->
| Library | DynamoDB POST, JSON body ↑ | API Gateway GET, session token ↑ | SQS, query parameters ↑ | presigned URL, API Gateway ↑ | presigned URL, S3 ↑ |
|---|--:|--:|--:|--:|--:|
| **Sigflint** | **988,000** | **1,200,000** | **796,000** | **632,000** | **532,000** |
| aws4 | wrong signature | 361,000 (3.3×) | 247,000 (3.2×) | 150,000 (4.2×) | 162,000 (3.4×) |
| aws4fetch | 46,400 (22.5×) | 42,300 (27.0×) | 38,700 (19.8×) | 33,900 (17.5×) | 38,800 (13.9×) |
| aws-sig | 29,300 (34.6×) | wrong signature | 28,800 (27.3×) | wrong signature | wrong signature |
| fast-s3 | Not measured | Not measured | Not measured | Not measured | Not measured |
| lean-s3 | Not measured | Not measured | Not measured | Not measured | Not measured |
| minio | cannot sign | cannot sign | cannot sign | cannot sign | 258,000 (2.1×) |
| s3-lite-client | Not measured | Not measured | Not measured | Not measured | Not measured |
| s3mini | Not measured | Not measured | Not measured | Not measured | Not measured |
| @smithy/signature-v4 | 149,000 (6.7×) | 170,000 (7.0×) | 160,000 (5.0×) | 122,000 (5.1×) | 121,000 (4.4×) |
| tiny-oss | Not measured | Not measured | Not measured | Not measured | Not measured |
| @wdl-dev/aws-sigv4 | wrong signature | 19,300 (64.8×) | 18,300 (42.5×) | cannot sign | cannot sign |
<!-- END speed-more-bun-table -->

<!-- BEGIN speed-more-notes -->
“Wrong signature” means the result differed from botocore's for that request, so it was not timed; for `aws4` that is the headers it adds and signs itself (see above). “Cannot sign” means the library offers no such call: `minio` signs S3 only and `@wdl-dev/aws-sigv4` has no presigned URLs. Noise bands: Node 3% to 7%, Bun 3% to 13%. Every difference here is clear.

  Only Sigflint offers SigV4a (`@smithy/signature-v4` also offers chunked uploads and event streams, which were not timed here). Calls per second, one at a time, Node / Bun: SigV4a headers 56,100 / 64,000, SigV4a presigned URL 57,100 / 64,000, one 64 KiB chunk 55,700 / 47,200, the last chunk with a trailer 487,000 / 956,000, a 4 KiB event 307,000 / 410,000. SigV4a is dominated by the ECDSA signature. Two identical copies differ by more than 10% on Bun chunks and Bun events, so read those figures as approximate.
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

| Library | Heap allocated per call ↓ | Collections per 10,000 calls ↓ | GC pause per 10,000 calls ↓ | Peak memory of the process ↓ | Import + first signature ↓ |
|---|--:|--:|--:|--:|--:|
| **Sigflint** | **2.4 KiB** | **6** | **0.6 ms** | **81.6 MiB** | **4.55 ms** |
| aws4 | 9.4 KiB (4.0×) | 23 (3.8×) | 3.4 ms (no clear change) | 80.9 MiB (no clear change) | 5.69 ms (no clear change) |
| aws4fetch | 28.9 KiB (12×) | 89 (15×) | 20.6 ms (35×) | 96.0 MiB (1.2×) | 26.10 ms (5.7×) |
| aws-sig | 69.9 KiB (30×) | 23 (3.8×) | 43.2 ms (74×) | 206.8 MiB (2.5×) | 9.17 ms (no clear change) |
| fast-s3 | 3.3 KiB (1.4×) | 8 (no clear change) | 1.1 ms (no clear change) | 82.0 MiB (no clear change) | 6.61 ms (no clear change) |
| lean-s3 | 5.3 KiB (2.2×) | 13 (2.2×) | 1.8 ms (no clear change) | 80.3 MiB (no clear change) | 4.32 ms (no clear change) |
| minio | 7.9 KiB (3.4×) | 9 (no clear change) | 16.2 ms (28×) | 95.1 MiB (1.2×) | 22.88 ms (5.0×) |
| s3-lite-client | 48.7 KiB (21×) | 152 (25×) | 59.1 ms (101×) | 96.5 MiB (1.2×) | 26.60 ms (5.8×) |
| s3mini | Not measured | Not measured | Not measured | 82.2 MiB (no clear change) | 9.53 ms (no clear change) |
| @smithy/signature-v4 | 17.2 KiB (7.3×) | 43 (7.2×) | 13.6 ms (23×) | 84.9 MiB (no clear change) | 16.75 ms (3.7×) |
| tiny-oss | 47.8 KiB (20×) | 118 (20×) | 9.3 ms (no clear change) | 94.0 MiB (1.2×) | 1.42 ms (no clear change) |
| @wdl-dev/aws-sigv4 | 58.1 KiB (25×) | 142 (24×) | 66.2 ms (113×) | 97.4 MiB (1.2×) | 25.61 ms (5.6×) |

**Bun 1.5.0**, plain GET of one key:

| Library | Heap allocated per call ↓ | Collections per 10,000 calls ↓ | GC pause per 10,000 calls ↓ | Peak memory of the process ↓ | Import + first signature ↓ |
|---|--:|--:|--:|--:|--:|
| **Sigflint** | **1.1 KiB** | **1** | **0.4 ms** | **81.6 MiB** | **1.45 ms** |
| aws4 | 5.3 KiB (4.8×) | 6 (6.0×) | 3.6 ms (8.1×) | 90.2 MiB (1.1×) | 3.92 ms (no clear change) |
| aws4fetch | 12.0 KiB (11×) | 13 (13×) | 8.8 ms (20×) | 81.5 MiB (no clear change) | 1.80 ms (no clear change) |
| aws-sig | 45.2 KiB (41×) | 44 (44×) | 41.9 ms (94×) | 90.7 MiB (1.1×) | 2.96 ms (no clear change) |
| fast-s3 | 2.3 KiB (2.1×) | 2 (no clear change) | 2.1 ms (no clear change) | 79.7 MiB (no clear change) | 4.37 ms (no clear change) |
| lean-s3 | 2.5 KiB (2.3×) | 3 (no clear change) | 2.5 ms (5.7×) | 81.3 MiB (no clear change) | 3.28 ms (no clear change) |
| minio | 4.4 KiB (4.0×) | 6 (6.0×) | 3.4 ms (7.6×) | 83.8 MiB (no clear change) | 15.26 ms (11×) |
| s3-lite-client | 14.7 KiB (13×) | 16 (16×) | 15.4 ms (35×) | 77.3 MiB (no clear change) | 1.66 ms (no clear change) |
| s3mini | Not measured | Not measured | Not measured | 81.0 MiB (no clear change) | 2.30 ms (no clear change) |
| @smithy/signature-v4 | 11.7 KiB (11×) | 11 (11×) | 12.5 ms (28×) | 89.5 MiB (1.1×) | 10.69 ms (7.4×) |
| tiny-oss | 42.9 KiB (39×) | 43 (43×) | 34.8 ms (78×) | 78.1 MiB (no clear change) | 1.69 ms (no clear change) |
| @wdl-dev/aws-sigv4 | 25.8 KiB (23×) | 25 (25×) | 23.4 ms (53×) | 90.2 MiB (1.1×) | 2.51 ms (no clear change) |

Median of 3 rounds, one fresh process per library, runtime and round (for import, the fastest tenth of 10 timed fresh processes). “(×)” is the library's value divided by Sigflint's; “no clear change” means the ranges over the rounds overlap, or the gap between the medians is within twice the reporting band. In the 68 allocation comparisons with a clear increase, the libraries that sign the workload correctly allocate 1.1 to 41 times as much heap per call as Sigflint; 4 measured comparisons without a clear increase are left out of that range: fast-s3 on node bench-encode (0.93×), fast-s3 on node bench-body-1k (1.03×), lean-s3 on bun bench-encode (0.83×), fast-s3 on bun bench-encode (0.77×). Peak memory of the process is the peak across every workload that library signs correctly, which are not the same four for every library (one that signs a workload wrongly, or cannot, skips it), so it is not a plain-GET figure. s3mini cannot sign the plain GET, so it has no heap, collection or pause cell, and its import-plus-first-signature cell comes from signing a part upload instead. Reporting bands (the larger of the metric's floor and twice the larger spread of the two Sigflint control arms): heap per call 6%; GC pause 92% to 1226%; peak memory 3% to 4%; import + first signature 125% to 234%. A multiplier followed by “no clear change” is the ratio of medians only; every other multiplier is more than twice its band, with ranges that do not overlap.
<!-- END memory -->

What is counted: managed JavaScript heap per `getAuthHeaders` call (excluding native hash state), GC pause over 10,000 calls, peak process RSS, and fresh-process import and first-signature time. Import plus the first signature takes a median 4.55 ms on Node and 1.45 ms on Bun, after taking off the time of the same process without the library. The table reports only comparisons that clear the preset band; an inconclusive result does not establish equality.

Over the three rounds, 72 of 72 retained-heap comparisons, 12 of 22 peak-RSS comparisons and 15 of 22 import-plus-first-signature comparisons are not settled. Signing-key retention is measured separately in the raw cache rows; no other library's cache is measured.

Bun's peak RSS includes the file-backed pages of the `bun` executable, and on this machine their count depends on the page-cache state of that file: two copies of the same Bun 1.5.0 build peak at 13.0 and 28.7 MiB on an empty script. Compare Bun's peak RSS only between libraries in the same run, not across runs or Bun builds. In a [same-session run of Bun 1.4.5 against 1.5.0](../bench/archive/protocol-bun-1.4.5-1.5.0-confirm.md), Node was ahead of Bun 1.5.0 for aws4 by 2.5 MiB, which stays suspected only for that reason, and the smithy gap was noise.

All figures use three rounds on the shipped built files, with ten fresh import processes per arm and round, timed by Hyperfine. No process failed. Raw values are in [`bench/results/memory-raw.jsonl`](../bench/results/memory-raw.jsonl); medians, ranges and verdicts are in [`bench/results/memory-summary.json`](../bench/results/memory-summary.json) and the [memory report](../bench/results/release-1.2.1-memory-report.md).

## Size

<!-- BEGIN size -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="size-dark.svg">
  <img alt="Bar chart: bundled, minified and gzipped size of each library" src="size-light.svg">
</picture>

| Library | Source, all signers (bytes) ↓ | Bundled + minified (bytes) ↓ | + gzip ↓ | + brotli ↓ | Direct dependencies ↓ | Installed on disk (bytes) ↓ |
|---|--:|--:|--:|--:|--:|--:|
| **Sigflint** | 49,132 | 6,496 | 3,044 | 2,786 | 0 |  |
| aws4 |  | 9,025 | 3,234 | 2,985 | 0 | 23,399 |
| aws4fetch |  | 7,428 | 2,912 | 2,633 | 0 | 65,541 |
| aws-sig |  | 9,937 | 4,152 | 3,836 | 0 | 270,403 |
| fast-s3 |  | 3,697 | 1,739 | 1,562 | 2 | 2,785,717 |
| lean-s3 |  | 2,445 | 1,229 | 1,115 |  |  |
| minio |  | 331,126 | 83,404 | 74,781 | 13 | 2,092,892 |
| s3-lite-client |  | 2,442 | 1,176 | 1,037 | 0 | 308,520 |
| s3mini |  | 32,926 | 10,190 | 9,283 | 0 | 276,956 |
| @smithy/signature-v4 |  | 172,237 | 55,165 | 47,781 | 3 | 107,404 |
| tiny-oss |  | 6,736 | 3,116 | 2,698 |  |  |
| @wdl-dev/aws-sigv4 |  | 15,979 | 5,451 | 5,006 | 0 | 82,832 |


fast-s3: signing core only, including SigV4a, which the package does not export; the whole client is on disk. lean-s3: signing core from the pinned source, as compiled by compat/build-clients.mjs. s3-lite-client: signing function only, as compiled by compat/build-clients.mjs. s3mini: the whole client class: its signer is not exported. tiny-oss: signing core from the pinned source, as compiled by compat/build-clients.mjs.
<!-- END size -->

What a bundle contains depends on what it imports. Minified size of the Sigflint `node` entry with only the named signers imported (`bench/tiers.mjs`, `bun build --minify` on Bun 1.5.0; the other libraries' rows above are the header signer only):

<!-- BEGIN pic-size-tiers -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="size-tiers-dark.svg">
  <img alt="Bar chart: gzipped and minified size of Sigflint for each combination of signers" src="size-tiers-light.svg">
</picture>
<!-- END pic-size-tiers -->

| Imports | Minified | gzip |
|---|--:|--:|
| `getAuthHeaders` | 6,496 | 3,044 |
| `getAuthHeaders`, `presign` | 8,634 | 3,822 |
| `getAuthHeadersV4a` | 6,947 | 3,258 |
| `presignV4a` | 7,570 | 3,585 |
| `chunkSigner` | 3,186 | 1,640 |
| `eventSigner` | 3,522 | 1,828 |
| all six | 13,653 | 5,668 |

The Bun and web entries are 6,136 / 2,876 and 6,152 / 2,886 bytes for `getAuthHeaders`. Node and Bun load one built file (`dist/`, made by `npm run build`) rather than six modules. The `workerd`, `worker` and `browser` conditions and bundlers that do not pick the `node` or `bun` condition get the per-signer modules in `src/`; a bundler that does pick `node` gets the built file and drops unused signers just as well. The package sets `"sideEffects": false`; the path/query encoding tables and the Node one-shot HMAC check are built on first use, while the WebCrypto entry's `TextEncoder` and 256-entry hex table are annotated `/* @__PURE__ */` at module scope and its 64-character chunk-signature placeholder is created inside `chunk()`. Tree shaking was checked with Bun, esbuild, Rollup, Rolldown and webpack.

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

- Method: `bun bench/measure.mjs`, described in [`bench/protocol.md`](../bench/protocol.md). It says how speed is timed, when a difference counts as clear, what is inside each library's timed call, and which simplifications favour which library. Every figure uses the libraries pinned in `bench/bun.lock`.
- Input: Sigflint, `aws4fetch`, `aws-sig` and `@wdl-dev/aws-sigv4` start from a URL string, so parsing it is part of their timed call. `aws4`, `minio` and `@smithy/signature-v4` are given the host, path and query, and `fast-s3`, `lean-s3`, `s3mini` and `tiny-oss` a decoded key and query, and `s3-lite-client` a decoded key and an encoded query, all prepared before the call. The row “URL already parsed” gives Sigflint a `URL` made before the call.
- Requests in the same second: Sigflint keeps the date, credential scope and other fixed text of the last second, region and service. The benchmark's clock stays within one second for thousands of calls, so its figures include that saving in full. A program that signs less than one request per second, or changes region on every call, does not get it. The table row “each request in another second” shows Sigflint without it. `fast-s3` and `lean-s3` keep the formatted date of the last second too, and `@smithy/signature-v4`, `aws-sig`, `@wdl-dev/aws-sigv4`, `minio` and `tiny-oss` are given a fixed date on S3 requests. A plain GET signed alone in its second takes about 1.7 times as long on Node and 1.5 times on Bun as one that shares it with many others.
- Memory: three rounds, one process per library, runtime and round. Allocation is counted differently on Node (heap growth between collections) and Bun (the engine's collector log), so Node and Bun numbers are not compared with each other. Metrics are defined in [`bench/memory-protocol.md`](../bench/memory-protocol.md).
- The requests are synthetic and all signed on one day, so each library's signing-key cache behaves as it would within a day. Nothing here measures a network request, and a single signature takes a small fraction of a millisecond beside it.
- Machine: native Linux, normal priority, all available CPUs, no CPU pinning, shared with other work during the run (load average about 19 to 56 on 24 logical CPUs). All current speed, memory and import measurements use Node 26.15.1 and Bun 1.5.0, and the size figures use Bun 1.5.0's bundler on the same `src/` tree. The runtime grid ran on 2026-12-22 on the runtimes it names.
- Raw results: [`speed-raw.jsonl`](../bench/results/speed-raw.jsonl) and [`memory-raw.jsonl`](../bench/results/memory-raw.jsonl), with the hashes of the measured builds in [`run.json`](../bench/results/run.json). `bun run check:docs` fails when a chart, table or headline figure does not follow from them.
- Not timed: `Bun.S3Client.presign` (a different request) and `@aws-lite/client` (wraps `aws4`).
- Not tested: real AWS. Two other live servers were tried, each with a few requests; see [live servers](#live-servers).
- Node against Bun: every metric that both runtimes measure the same way is paired in the [paired runtime analysis](../bench/results/release-1.2.1-node-bun.md). Different allocation and GC instruments do not establish a cross-runtime comparison.
- CPU time: on the plain GET, 10,000 calls of `aws4` use 80 ms of CPU on Node and 110 ms on Bun, those of `lean-s3` 44 and 59 ms, those of `fast-s3` 29 and 40 ms, and those of Sigflint 24 and 25 ms. The figure is the user plus system time of the whole process, so it includes the runtime's background threads and JIT compilation. These are medians of three processes on a busy computer, and Bun's extra time for `lean-s3` and `fast-s3` did not repeat in a separate, quieter run with 20 processes per runtime: there `lean-s3` used 42 ms on Node and 45 ms on Bun, with overlapping ranges, and `fast-s3` 35 and 31 ms ([record](../bench/results/cpu-lean-fast-s3-20261224.md)). For `aws4`, an earlier experiment traced the gap to warm-up compilation ([record](../bench/results/ftl-off-cpu-20261201.md)), reported as [oven-sh/bun#46815](https://github.com/oven-sh/bun/issues/46815).
- Reproduce: follow [a release run, in order](../bench/README.md#a-release-run-in-order).
