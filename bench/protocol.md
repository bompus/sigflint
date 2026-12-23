# How the benchmarks are measured

`bun bench/measure.mjs <artifact dir> <new results dir>` runs everything on Node.js and Bun. The runs it replaced are in git history: see [`bench/` at v1.1.0](https://github.com/bompus/sigflint/tree/v1.1.0/bench).

## Speed

Every library runs in the same process, so whatever else the machine does slows all of them alike. Each gets 60 blocks of about 4 ms per request type, timed by Tinybench, after a warm-up; the order is shuffled on every pass with a fixed seed. A library's time in a process is the time per call of its fastest tenth of blocks. Other work on the machine can only add time, and it adds most to a library that hands each call to another thread, as those built on WebCrypto do. The rule favours the other libraries, because it also hides garbage-collection pauses, and Sigflint allocates less than they do.

There are six processes per runtime. A figure is the median over them, and a comparison is the median of the ratios inside each process. Two identical copies of Sigflint run in every process. The noise band is the larger of 3% and the widest gap between those copies in any process. A difference is called clear when all six processes agree on which is faster and, by the median ratio, the slower one takes longer than the other by more than the band.

Before it is timed, each library must return botocore's signature for the request, with the clock frozen. A wrong signature is reported and not timed; a call the library does not offer is reported as such. It then signs once more at a later time, where the signature must be Sigflint's for that time, or the reference again for a library that is given a fixed date. This stops the run when an adapter mixes the running clock with a fixed date (`admission.mjs`), as does any other error.

### What is inside a timed call

A call starts from what a caller of that library holds, and ends with the signature.

| Library | Starts from |
|---|---|
| Sigflint | a URL string: `new URL()` is part of the call, because every request has its own URL. A second row gives it a `URL` made before the call, and a third signs each request one second after the last |
| `aws4fetch`, `aws-sig`, `@wdl-dev/aws-sigv4` | a URL string |
| `aws4`, `minio`, `@smithy/signature-v4` | host, path and query, taken from the URL before the call |
| `fast-s3`, `lean-s3`, `s3mini`, `tiny-oss` | a decoded key and decoded query, which they encode as their clients do |
| `s3-lite-client` | a decoded key and an encoded query, as its client passes them to its signer |

Each reads the clock as its client does, except that `@smithy/signature-v4`, `aws-sig`, `@wdl-dev/aws-sigv4`, `minio` and `tiny-oss` are given a date on S3 requests and so do a little less work than a real call. `s3-lite-client` is given the hash of an empty body, which its client computes. Those favour the other libraries.

`fast-s3` exports only its client, so its signer is loaded by file. Its presigned URLs are not timed: it always adds a parameter, so its signature is not the reference one.

## Memory

[`memory-protocol.md`](memory-protocol.md) defines the metrics. One process per library, runtime and round, three rounds. Allocation processes run four at a time, because allocated bytes do not depend on load; the ones that also give CPU and collection times run alone.

## Import and first signature

Hyperfine 2 times cold starts of every library in turn: ten per round after one that only fills the file cache, three rounds. The figure is the fastest tenth of a library's starts less that of the same process without a library, which reads the same request and a `package.json`, freezes the clock and loads the same adapter files. The request is in a small file of its own. `node:crypto` counts for the libraries that load it.

## What a run leaves

`speed-raw.jsonl`, `memory-raw.jsonl`, `memory-calibration-final.jsonl`, and `run.json` with the hashes of the two measured builds and of those files. It is written last, so a run that stopped has none. `check-benchmarked.mjs` refuses results whose hashes differ and summaries, charts or tables that do not follow from them. Its `--record` refuses code that does not build to the measured files, or bundle sizes of other code, and `--built` lets the publish workflow compare the build it is about to publish.
