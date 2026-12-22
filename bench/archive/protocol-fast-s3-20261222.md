# Side-by-side measurements with fast-s3 on Node 26.15.1 and Bun 1.5.0

Declared 2026-12-22, before the run that counts. It replaces the method of [the 1.0.7 note](protocol-release-1.0.7.md) and the ones it repeats.

## Why measure again

[@platformatic/fast-s3](https://github.com/platformatic/fast-s3) 0.2.0 was published on 2026-12-18. An informal check put its signing core ahead of `lean-s3`, which the README named as the fastest of the other libraries, and level with or ahead of Sigflint 1.0.7 on part uploads and presigned URLs. `src/` has changed since 1.0.7 to speed up presigned URLs, signed headers and event streams.

## What is measured

- **Candidate:** `dist/node.js` (`b8f6a3a595f66c02c29469ef27cb944d8bc8cf5236b9192d626afd097a998a26`) and `dist/bun.js` (`9cc65f2e12d012e12315851f56d4bb6b7045df7e565c7ad1771cced22d5cff67`), built from `src/` tree `263739b326a6e4a72c4b1892c77dbc29302adc5d` with `bun run build` on Bun 1.5.0. `package.json` still says 1.0.7; this code is not released.
- **Libraries:** the ten of the 1.0.7 note and `fast-s3`, at the versions in `bench/bun.lock`. Sigflint runs twice, as two controls.
- **fast-s3's input:** its package exports only the client, so the adapter loads the `Signer` class from the installed package by file, keeps one per region as its client does, and gives it a decoded key, sorted decoded query pairs and lowercase header names, encoding the key and query with the package's own functions. `lean-s3` is given the same decoded input. Sigflint parses the URL inside the timed call.
- **Not timed:** fast-s3's presigned URLs. Its API always adds `X-Amz-Content-Sha256` (and `x-amz-checksum-mode` for `getObject`), so its signature differs from the reference and the correctness gate excludes it, as it does `lean-s3`.

## Method

`bun bench/measure.mjs <artifact dir> <results dir>`.

- **Speed:** all libraries run in one process per runtime, in turn, in blocks of about 4 ms, each timed by Tinybench 6.2.5, 60 blocks for each library and workload after a warm-up; the order turns and flips on every pass. A process's figure is the time per call of the fastest tenth of a library's blocks, and a round's figure is a library's best of 3 processes spread over the run; 2 rounds. Each library must first return botocore's signature.
- **Memory:** `memory.mjs` as before, one process per library, runtime and round, 3 rounds. Allocation processes run 4 at a time, because allocated bytes do not depend on load; the ones that also give CPU and collection times run alone.
- **Import:** cold starts of every library in turn, each timed by Hyperfine 2.0.0, 10 per round after one discarded, 3 rounds, less the same process without a library.
- **Load:** the run takes the host's benchmark lock but does not wait for a quiet machine. The earlier method ran one library at a time, minutes apart, and spent most of its time waiting for a quiet machine.

## Checks made before the run

- Against the earlier method on the same code, `aws4`, `fast-s3`, `lean-s3`, `aws-sig` and `smithy` agree within about 15%, and `minio` is about 20% faster here.
- Libraries built on WebCrypto (`aws4fetch`, `wdl`, `s3-lite-client`, `s3mini`) hand each call to another thread, so machine load slows them more than the rest, by up to 2 times in the median. Other work can only add time, which is why the fastest tenth and the best process are used, for every library alike. At the same moment the earlier method gave the same figures for `aws4fetch` and `wdl` (28.8 and 78.2 µs against 27.2 and 77.1), so what is left is load.

## Adapter correction

Until this run the adapters of `fast-s3`, `lean-s3`, `s3-lite-client` and `tiny-oss` parsed the signing date with a regular expression on every timed call, and those of the libraries that take a payload hash from their caller hashed an empty body with `createHash`. Neither is the library's work, and Sigflint was charged for neither. The date is now parsed once per case, an empty body uses the constant every client has, and other bodies use the one-shot `crypto.hash`. The earlier figures for every other library except `@wdl-dev/aws-sigv4` and `s3mini` were therefore slower than they should have been, and are not comparable with these.

## Runs that do not count

A complete run of this method at 15:22 MST on 2026-12-22 used timing loops written here instead of Tinybench and Hyperfine. It was replaced by one that uses them, before anything was released. Across all speed rows the median difference between the two is under 1%; one row, `aws4fetch` on the DynamoDB request on Node, differs by 35%. A run in between was stopped by its time limit, because Tinybench does not run a finished task again until it is reset. Before that, three runs with the earlier method were stopped: the first after 4 units because `src/` was about to change, the second after part A because fast-s3's times exposed the adapter fault, and the third after 6 units, to change the method. Units of the third were used only for the check above.

## Result for the WebCrypto libraries

Against the 1.0.7 run, which waited for a quiet machine, `wdl`, `s3-lite-client` and `s3mini` came out within 14% either way, and `aws4fetch` 6 to 22% slower. No library's place in the comparison depends on that.
