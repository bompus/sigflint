Rows 2175, accepted 1938, rejected or error 0

ncc = no clear change: the ratio is the ratio of medians only (the gap is within twice the reporting band, the ranges overlap, or fewer than two rounds support it).

### heap bytes allocated per call

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(6%, 2 x A/A range), absolute floor 64 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 6.0%) | 2.8 KiB | 28.9 KiB (10.52x; more) | 9.4 KiB (3.41x; more) | 17.5 KiB (6.36x; more) | 69.9 KiB (25.41x; more) | 58.1 KiB (21.14x; more) | 7.9 KiB (2.88x; more) | - | 47.5 KiB (17.29x; more) | 5.6 KiB (2.03x; more) | 48.0 KiB (17.47x; more) | 3.3 KiB (1.21x; more) | 2.8 KiB (1.00x; ncc) |
| bench-part-put (band 6.0%) | 3.5 KiB | 32.1 KiB (9.05x; more) | 12.6 KiB (3.55x; more) | 20.1 KiB (5.66x; more) | - | 59.9 KiB (16.90x; more) | 9.1 KiB (2.56x; more) | 29.5 KiB (8.30x; more) | 49.3 KiB (13.90x; more) | 5.9 KiB (1.66x; more) | 50.5 KiB (14.25x; more) | 3.7 KiB (1.03x; ncc) | 3.5 KiB (1.00x; ncc) |
| bench-encode (band 6.0%) | 5.5 KiB | 32.2 KiB (5.89x; more) | 13.2 KiB (2.42x; more) | - | - | 63.2 KiB (11.55x; more) | - | - | - | 6.6 KiB (1.20x; more) | 51.2 KiB (9.35x; more) | 4.6 KiB (0.84x; less) | 5.5 KiB (1.00x; ncc) |
| bench-body-1k (band 6.0%) | 4.0 KiB | 29.3 KiB (7.42x; more) | 9.4 KiB (2.39x; more) | 18.2 KiB (4.60x; more) | 89.4 KiB (22.62x; more) | 58.7 KiB (14.84x; more) | 8.2 KiB (2.08x; more) | - | 48.3 KiB (12.21x; more) | - | 48.5 KiB (12.27x; more) | 3.7 KiB (0.95x; ncc) | 4.0 KiB (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(6%, 2 x A/A range), absolute floor 64 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 6.0%) | 1.2 KiB | 12.1 KiB (9.73x; more) | 5.3 KiB (4.23x; more) | 11.7 KiB (9.38x; more) | 44.5 KiB (35.69x; more) | 25.6 KiB (20.54x; more) | 4.4 KiB (3.50x; more) | - | 43.3 KiB (34.72x; more) | 3.3 KiB (2.68x; more) | 14.0 KiB (11.24x; more) | 2.3 KiB (1.83x; more) | 1.2 KiB (1.00x; ncc) |
| bench-part-put (band 6.0%) | 2.3 KiB | 13.7 KiB (5.92x; more) | 6.1 KiB (2.66x; more) | 12.3 KiB (5.33x; more) | - | 25.2 KiB (10.91x; more) | 4.7 KiB (2.02x; more) | 8.4 KiB (3.63x; more) | 42.8 KiB (18.56x; more) | 3.5 KiB (1.53x; more) | 15.6 KiB (6.76x; more) | 2.4 KiB (1.05x; ncc) | 2.3 KiB (1.00x; ncc) |
| bench-encode (band 6.0%) | 4.3 KiB | 14.2 KiB (3.28x; more) | 6.7 KiB (1.55x; more) | - | - | 28.2 KiB (6.50x; more) | - | - | - | 3.5 KiB (0.81x; less) | 16.3 KiB (3.76x; more) | 3.1 KiB (0.71x; less) | 4.3 KiB (1.00x; ncc) |
| bench-body-1k (band 6.0%) | 2.2 KiB | 14.3 KiB (6.45x; more) | 6.4 KiB (2.89x; more) | 13.1 KiB (5.91x; more) | 63.0 KiB (28.46x; more) | 27.1 KiB (12.26x; more) | 5.5 KiB (2.49x; more) | - | 43.8 KiB (19.77x; more) | - | 16.1 KiB (7.29x; more) | 4.1 KiB (1.87x; more) | 2.2 KiB (1.00x; ncc) |

### heap retained per 10,000 calls, second pass (forced GC)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 64.0 KiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 90.8%) | 46.6 KiB | 181.9 KiB (3.91x; more) | 54.9 KiB (1.18x; ncc) | 61.1 KiB (1.31x; ncc) | 53.4 KiB (1.15x; ncc) | 106.6 KiB (2.29x; ncc) | 47.0 KiB (1.01x; ncc) | - | 32.7 KiB (0.70x; ncc) | 34.0 KiB (0.73x; ncc) | 86.3 KiB (1.85x; ncc) | 6.8 KiB (0.15x; ncc) | 46.6 KiB (1.00x; ncc) |
| bench-part-put (band 26.6%) | 50.1 KiB | -184 B (ncc) | -25.5 KiB (ncc) | 6.4 KiB (0.13x; ncc) | - | 60.0 KiB (1.20x; ncc) | 8.8 KiB (0.18x; ncc) | 64.5 KiB (1.29x; ncc) | -16.9 KiB (ncc) | 11.9 KiB (0.24x; ncc) | 46.4 KiB (0.93x; ncc) | -40 B (ncc) | 50.2 KiB (1.00x; ncc) |
| bench-encode (band 3.0%) | 38.8 KiB | 10.8 KiB (0.28x; ncc) | -58.2 KiB (ncc) | - | - | 55.6 KiB (1.43x; ncc) | - | - | - | 18.5 KiB (0.48x; ncc) | 22.5 KiB (0.58x; ncc) | 14.1 KiB (0.36x; ncc) | 38.8 KiB (1.00x; ncc) |
| bench-body-1k (band 3.0%) | 31.2 KiB | 65.4 KiB (2.10x; ncc) | 39.2 KiB (1.26x; ncc) | -42.6 KiB (ncc) | 38.8 KiB (1.24x; ncc) | 108.6 KiB (3.48x; ncc) | 22.3 KiB (0.72x; ncc) | - | 5.7 KiB (0.18x; ncc) | - | 29.7 KiB (0.95x; ncc) | 496 B (0.02x; ncc) | 31.3 KiB (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 64.0 KiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 3.0%) | 5.7 KiB | -3.3 KiB (ncc) | -504 B (ncc) | -1.2 KiB (ncc) | 1.1 KiB (0.19x; ncc) | -3.5 KiB (ncc) | -319 B (ncc) | - | -163 B (ncc) | -165 B (ncc) | -1.3 KiB (ncc) | -161 B (ncc) | 5.7 KiB (1.00x; ncc) |
| bench-part-put (band 837.0%) | 4.1 KiB | 397 B (0.09x; ncc) | 7.4 KiB (1.79x; ncc) | -6.3 KiB (ncc) | - | -1.2 KiB (ncc) | 1.7 KiB (0.42x; ncc) | 810 B (0.19x; ncc) | 317 B (0.07x; ncc) | 317 B (0.07x; ncc) | 3.2 KiB (0.77x; ncc) | 7.2 KiB (1.74x; ncc) | 4.1 KiB (1.00x; ncc) |
| bench-encode (band 263.6%) | 2.5 KiB | 3.2 KiB (1.30x; ncc) | 21.0 KiB (8.50x; ncc) | - | - | -51 B (ncc) | - | - | - | 31.7 KiB (12.85x; ncc) | -51 B (ncc) | -355 B (ncc) | 2.5 KiB (1.00x; ncc) |
| bench-body-1k (band 160.0%) | 6.4 KiB | -83 B (ncc) | 6.7 KiB (1.05x; ncc) | 6.7 KiB (1.05x; ncc) | -546 B (ncc) | 214 B (0.03x; ncc) | -131 B (ncc) | - | 11.6 KiB (1.81x; ncc) | - | -83 B (ncc) | 4.9 KiB (0.76x; ncc) | 6.4 KiB (1.00x; ncc) |

### collections per 10,000 calls

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.00

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 28.6%) | 7.00 | 89.00 (12.71x; more) | 23.00 (3.29x; more) | 44.00 (6.29x; more) | 23.00 (3.29x; more) | 172 (24.57x; more) | 19.00 (2.71x; more) | - | 117 (16.71x; more) | 14.00 (2.00x; more) | 150 (21.43x; more) | 8.00 (1.14x; ncc) | 7.00 (1.00x; ncc) |
| bench-part-put (band 3.0%) | 9.00 | 52.00 (5.78x; more) | 31.00 (3.44x; more) | 49.00 (5.44x; more) | - | 91.00 (10.11x; more) | 22.00 (2.44x; more) | 89.00 (9.89x; more) | 121 (13.44x; more) | 14.00 (1.56x; more) | 77.00 (8.56x; more) | 9.00 (1.00x; ncc) | 9.00 (1.00x; ncc) |
| bench-encode (band 14.3%) | 14.00 | 47.00 (3.36x; more) | 32.00 (2.29x; more) | - | - | 95.00 (6.79x; more) | - | - | - | 16.00 (1.14x; ncc) | 78.00 (5.57x; more) | 11.00 (0.79x; ncc) | 14.00 (1.00x; ncc) |
| bench-body-1k (band 3.0%) | 10.00 | 44.00 (4.40x; more) | 23.00 (2.30x; more) | 45.00 (4.50x; more) | 29.00 (2.90x; more) | 87.00 (8.70x; more) | 20.00 (2.00x; more) | - | 119 (11.90x; more) | - | 73.00 (7.30x; more) | 9.00 (0.90x; ncc) | 10.00 (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.00

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 3.0%) | 1.00 | 12.00 (12.00x; more) | 6.00 (6.00x; more) | 11.00 (11.00x; more) | 40.00 (40.00x; more) | 23.00 (23.00x; more) | 6.00 (6.00x; more) | - | 40.00 (40.00x; more) | 4.00 (4.00x; ncc) | 14.00 (14.00x; more) | 2.00 (2.00x; ncc) | 1.00 (1.00x; ncc) |
| bench-part-put (band 3.0%) | 2.00 | 13.00 (6.50x; more) | 6.00 (3.00x; ncc) | 11.00 (5.50x; more) | - | 21.00 (10.50x; more) | 6.00 (3.00x; ncc) | 7.00 (3.50x; more) | 38.00 (19.00x; more) | 4.00 (2.00x; ncc) | 14.00 (7.00x; more) | 2.00 (1.00x; ncc) | 2.00 (1.00x; ncc) |
| bench-encode (band 3.0%) | 4.00 | 14.00 (3.50x; more) | 7.00 (1.75x; ncc) | - | - | 25.00 (6.25x; more) | - | - | - | 4.00 (1.00x; ncc) | 16.00 (4.00x; more) | 3.00 (0.75x; ncc) | 4.00 (1.00x; ncc) |
| bench-body-1k (band 3.0%) | 2.00 | 14.00 (7.00x; more) | 6.00 (3.00x; ncc) | 12.00 (6.00x; more) | 56.00 (28.00x; more) | 24.00 (12.00x; more) | 7.00 (3.50x; more) | - | 39.00 (19.50x; more) | - | 16.00 (8.00x; more) | 4.00 (2.00x; ncc) | 2.00 (1.00x; ncc) |

### GC pause per 10,000 calls

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 78.0%) | 0.35 ms | 11.61 ms (33.27x; more) | 2.26 ms (6.48x; ncc) | 11.84 ms (33.93x; more) | 24.08 ms (68.98x; more) | 38.99 ms (111.69x; more) | 11.76 ms (33.68x; more) | - | 5.17 ms (14.82x; more) | 1.01 ms (2.89x; ncc) | 38.65 ms (110.72x; more) | 0.57 ms (1.64x; ncc) | 0.36 ms (1.04x; ncc) |
| bench-part-put (band 116.8%) | 0.41 ms | 6.55 ms (15.96x; more) | 2.63 ms (6.41x; more) | 11.28 ms (27.47x; more) | - | 31.73 ms (77.29x; more) | 13.05 ms (31.78x; more) | 9.94 ms (24.20x; more) | 5.24 ms (12.76x; more) | 0.95 ms (2.31x; ncc) | 30.35 ms (73.92x; more) | 0.38 ms (0.91x; ncc) | 0.37 ms (0.91x; ncc) |
| bench-encode (band 77.6%) | 0.58 ms | 8.65 ms (14.93x; more) | 2.59 ms (4.47x; more) | - | - | 37.23 ms (64.27x; more) | - | - | - | 0.98 ms (1.69x; ncc) | 31.49 ms (54.37x; more) | 0.44 ms (0.76x; ncc) | 0.59 ms (1.02x; ncc) |
| bench-body-1k (band 41.3%) | 0.42 ms | 6.79 ms (16.15x; more) | 2.18 ms (5.18x; ncc) | 12.05 ms (28.66x; more) | 24.36 ms (57.95x; more) | 37.51 ms (89.22x; more) | 14.88 ms (35.39x; more) | - | 5.04 ms (11.98x; more) | - | 32.03 ms (76.18x; more) | 0.38 ms (0.92x; ncc) | 0.44 ms (1.05x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 225.7%) | 0.42 ms | 6.72 ms (15.99x; more) | 3.19 ms (7.58x; more) | 7.29 ms (17.36x; more) | 13.99 ms (33.30x; more) | 16.70 ms (39.75x; more) | 4.40 ms (10.47x; more) | - | 25.20 ms (59.97x; more) | 2.43 ms (5.79x; more) | 11.26 ms (26.81x; more) | 1.04 ms (2.47x; ncc) | 0.42 ms (1.00x; ncc) |
| bench-part-put (band 217.8%) | 0.81 ms | 8.16 ms (10.12x; more) | 2.60 ms (3.23x; ncc) | 6.43 ms (7.99x; more) | - | 12.44 ms (15.44x; more) | 2.95 ms (3.67x; ncc) | 3.89 ms (4.82x; ncc) | 25.75 ms (31.96x; more) | 1.86 ms (2.31x; ncc) | 11.23 ms (13.94x; more) | 1.54 ms (1.91x; ncc) | 0.84 ms (1.04x; ncc) |
| bench-encode (band 149.8%) | 1.41 ms | 5.59 ms (3.95x; ncc) | 3.49 ms (2.47x; ncc) | - | - | 14.20 ms (10.05x; more) | - | - | - | 1.76 ms (1.24x; ncc) | 9.63 ms (6.82x; more) | 1.68 ms (1.19x; ncc) | 1.59 ms (1.12x; ncc) |
| bench-body-1k (band 75.4%) | 1.21 ms | 6.50 ms (5.36x; more) | 3.01 ms (2.49x; ncc) | 6.73 ms (5.55x; more) | 25.69 ms (21.20x; more) | 16.67 ms (13.76x; more) | 3.27 ms (2.70x; more) | - | 25.56 ms (21.09x; more) | - | 12.23 ms (10.10x; more) | 2.29 ms (1.89x; ncc) | 0.95 ms (0.78x; ncc) |

### CPU time per call (user+system, whole process)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 0.10 µs

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 41.8%) | 2.31 µs | 34.77 µs (15.03x; more) | 7.48 µs (3.23x; more) | 13.46 µs (5.82x; more) | 63.31 µs (27.37x; more) | 81.47 µs (35.22x; more) | 12.47 µs (5.39x; more) | - | 72.62 µs (31.40x; more) | 3.78 µs (1.63x; ncc) | 73.46 µs (31.76x; more) | 2.70 µs (1.17x; ncc) | 2.18 µs (0.94x; ncc) |
| bench-part-put (band 16.0%) | 2.29 µs | 31.91 µs (13.96x; more) | 9.58 µs (4.19x; more) | 13.48 µs (5.90x; more) | - | 70.33 µs (30.76x; more) | 12.33 µs (5.39x; more) | 26.45 µs (11.57x; more) | 72.71 µs (31.80x; more) | 3.82 µs (1.67x; more) | 66.02 µs (28.88x; more) | 1.78 µs (0.78x; ncc) | 2.22 µs (0.97x; ncc) |
| bench-encode (band 13.3%) | 3.19 µs | 33.28 µs (10.45x; more) | 10.20 µs (3.20x; more) | - | - | 77.93 µs (24.47x; more) | - | - | - | 4.66 µs (1.46x; more) | 68.93 µs (21.64x; more) | 2.47 µs (0.78x; ncc) | 3.14 µs (0.99x; ncc) |
| bench-body-1k (band 11.8%) | 2.66 µs | 31.93 µs (12.02x; more) | 7.74 µs (2.91x; more) | 13.17 µs (4.96x; more) | 70.89 µs (26.69x; more) | 74.79 µs (28.16x; more) | 13.02 µs (4.90x; more) | - | 77.31 µs (29.11x; more) | - | 66.76 µs (25.13x; more) | 2.89 µs (1.09x; ncc) | 2.68 µs (1.01x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 0.10 µs

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 15.4%) | 1.93 µs | 28.82 µs (14.92x; more) | 9.80 µs (5.07x; more) | 13.55 µs (7.01x; more) | 40.63 µs (21.03x; more) | 69.39 µs (35.92x; more) | 6.02 µs (3.12x; more) | - | 27.17 µs (14.06x; more) | 6.19 µs (3.21x; more) | 65.86 µs (34.09x; more) | 3.10 µs (1.61x; more) | 1.96 µs (1.02x; ncc) |
| bench-part-put (band 31.3%) | 1.96 µs | 28.21 µs (14.39x; more) | 10.24 µs (5.23x; more) | 10.21 µs (5.21x; more) | - | 62.57 µs (31.93x; more) | 4.03 µs (2.06x; more) | 25.84 µs (13.18x; more) | 25.37 µs (12.95x; more) | 3.32 µs (1.69x; more) | 65.78 µs (33.56x; more) | 1.65 µs (0.84x; ncc) | 1.93 µs (0.99x; ncc) |
| bench-encode (band 33.9%) | 2.22 µs | 22.29 µs (10.05x; more) | 7.14 µs (3.22x; more) | - | - | 64.07 µs (28.88x; more) | - | - | - | 3.33 µs (1.50x; ncc) | 55.84 µs (25.17x; more) | 2.13 µs (0.96x; ncc) | 2.40 µs (1.08x; ncc) |
| bench-body-1k (band 15.1%) | 1.74 µs | 21.81 µs (12.56x; more) | 4.06 µs (2.34x; more) | 6.51 µs (3.75x; more) | 48.48 µs (27.92x; more) | 64.01 µs (36.87x; more) | 3.91 µs (2.25x; more) | - | 24.66 µs (14.21x; more) | - | 56.30 µs (32.43x; more) | 2.22 µs (1.28x; ncc) | 1.73 µs (1.00x; ncc) |

### peak RSS of the whole process

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.0 MiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 3.0%) | 81.0 MiB | 100.1 MiB (1.24x; more) | 81.1 MiB (1.00x; ncc) | 83.9 MiB (1.04x; ncc) | 211.1 MiB (2.61x; more) | 97.8 MiB (1.21x; more) | 85.5 MiB (1.06x; ncc) | 82.7 MiB (1.02x; ncc) | 84.5 MiB (1.04x; ncc) | 80.9 MiB (1.00x; ncc) | 96.6 MiB (1.19x; more) | 80.9 MiB (1.00x; ncc) | 80.9 MiB (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.0 MiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 6.4%) | 73.3 MiB | 78.6 MiB (1.07x; ncc) | 90.4 MiB (1.23x; more) | 88.0 MiB (1.20x; more) | 89.2 MiB (1.22x; more) | 85.7 MiB (1.17x; more) | 80.4 MiB (1.10x; ncc) | 77.8 MiB (1.06x; ncc) | 76.6 MiB (1.05x; ncc) | 80.8 MiB (1.10x; ncc) | 74.1 MiB (1.01x; ncc) | 77.1 MiB (1.05x; ncc) | 75.6 MiB (1.03x; ncc) |

### start-up cost: import + first signature (command time minus the no-library control)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 272.0%) | 2.56 ms | 19.39 ms (7.57x; more) | 2.67 ms (1.04x; ncc) | 12.73 ms (4.97x; ncc) | 9.07 ms (3.54x; ncc) | 20.12 ms (7.86x; more) | 17.58 ms (6.87x; more) | 7.45 ms (2.91x; ncc) | 3.40 ms (1.33x; ncc) | 2.17 ms (0.85x; ncc) | 18.08 ms (7.06x; more) | 2.90 ms (1.13x; ncc) | 2.82 ms (1.10x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 37.1%) | 1.98 ms | 2.18 ms (1.10x; ncc) | 2.44 ms (1.23x; ncc) | 9.73 ms (4.92x; more) | 3.48 ms (1.76x; ncc) | 3.38 ms (1.71x; ncc) | 14.11 ms (7.13x; more) | 3.09 ms (1.56x; ncc) | 1.86 ms (0.94x; ncc) | 1.21 ms (0.61x; ncc) | 3.02 ms (1.53x; ncc) | 2.25 ms (1.14x; ncc) | 1.96 ms (0.99x; ncc) |

### heap per cached signing key (slope 0 to 1,000 entries)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 5 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 3.0%) | 354 B | - | - | - | - | - | - | - | - | - | - | - | 354 B (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 5 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 3.0%) | 360 B | - | - | - | - | - | - | - | - | - | - | - | 358 B (0.99x; ncc) |
