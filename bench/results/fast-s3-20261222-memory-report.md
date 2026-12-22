Rows 2175, accepted 1938, rejected or error 0

ncc = no clear change: the ratio is the ratio of medians only (the gap is within twice the reporting band, the ranges overlap, or fewer than two rounds support it).

### heap bytes allocated per call

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(6%, 2 x A/A range), absolute floor 64 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 6.0%) | 2.8 KiB | 28.9 KiB (10.52x; more) | 9.4 KiB (3.41x; more) | 17.5 KiB (6.36x; more) | 69.9 KiB (25.41x; more) | 58.1 KiB (21.14x; more) | 7.9 KiB (2.88x; more) | - | 47.5 KiB (17.29x; more) | 5.6 KiB (2.03x; more) | 48.0 KiB (17.47x; more) | 3.3 KiB (1.21x; more) | 2.8 KiB (1.00x; ncc) |
| bench-part-put (band 6.0%) | 3.5 KiB | 32.1 KiB (9.06x; more) | 12.6 KiB (3.55x; more) | 20.1 KiB (5.66x; more) | - | 60.0 KiB (16.90x; more) | 9.1 KiB (2.56x; more) | 29.5 KiB (8.30x; more) | 49.3 KiB (13.90x; more) | 5.9 KiB (1.66x; more) | 50.5 KiB (14.25x; more) | 3.7 KiB (1.03x; ncc) | 3.5 KiB (1.00x; ncc) |
| bench-encode (band 6.0%) | 5.5 KiB | 32.2 KiB (5.89x; more) | 13.2 KiB (2.42x; more) | - | - | 63.2 KiB (11.55x; more) | - | - | - | 6.6 KiB (1.20x; more) | 51.2 KiB (9.35x; more) | 4.6 KiB (0.84x; less) | 5.5 KiB (1.00x; ncc) |
| bench-body-1k (band 6.0%) | 4.0 KiB | 29.4 KiB (7.43x; more) | 9.4 KiB (2.39x; more) | 18.2 KiB (4.60x; more) | 89.4 KiB (22.62x; more) | 58.7 KiB (14.83x; more) | 8.2 KiB (2.08x; more) | - | 48.3 KiB (12.21x; more) | - | 48.5 KiB (12.27x; more) | 3.7 KiB (0.95x; ncc) | 4.0 KiB (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(6%, 2 x A/A range), absolute floor 64 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 6.0%) | 1.2 KiB | 12.1 KiB (9.73x; more) | 5.3 KiB (4.22x; more) | 11.7 KiB (9.38x; more) | 44.5 KiB (35.74x; more) | 25.6 KiB (20.54x; more) | 4.4 KiB (3.49x; more) | - | 43.3 KiB (34.72x; more) | 3.3 KiB (2.68x; more) | 14.0 KiB (11.25x; more) | 2.3 KiB (1.82x; more) | 1.2 KiB (1.00x; ncc) |
| bench-part-put (band 6.0%) | 2.3 KiB | 13.7 KiB (5.92x; more) | 6.1 KiB (2.66x; more) | 12.3 KiB (5.33x; more) | - | 25.2 KiB (10.91x; more) | 4.7 KiB (2.02x; more) | 8.4 KiB (3.63x; more) | 42.8 KiB (18.56x; more) | 3.5 KiB (1.53x; more) | 15.6 KiB (6.76x; more) | 2.4 KiB (1.05x; ncc) | 2.3 KiB (1.00x; ncc) |
| bench-encode (band 6.0%) | 4.3 KiB | 14.2 KiB (3.28x; more) | 6.7 KiB (1.54x; more) | - | - | 28.2 KiB (6.50x; more) | - | - | - | 3.5 KiB (0.81x; less) | 16.3 KiB (3.76x; more) | 3.1 KiB (0.71x; less) | 4.3 KiB (1.00x; ncc) |
| bench-body-1k (band 6.0%) | 2.2 KiB | 14.3 KiB (6.45x; more) | 6.4 KiB (2.88x; more) | 13.1 KiB (5.91x; more) | 62.9 KiB (28.43x; more) | 27.1 KiB (12.25x; more) | 5.5 KiB (2.49x; more) | - | 43.8 KiB (19.78x; more) | - | 16.1 KiB (7.28x; more) | 4.1 KiB (1.87x; more) | 2.2 KiB (1.00x; ncc) |

### heap retained per 10,000 calls, second pass (forced GC)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 64.0 KiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 1860.0%) | 46.6 KiB | 181.8 KiB (3.90x; ncc) | 54.9 KiB (1.18x; ncc) | 61.1 KiB (1.31x; ncc) | 53.5 KiB (1.15x; ncc) | 106.3 KiB (2.28x; ncc) | 46.7 KiB (1.00x; ncc) | - | 32.8 KiB (0.70x; ncc) | 34.4 KiB (0.74x; ncc) | 86.3 KiB (1.85x; ncc) | 6.8 KiB (0.15x; ncc) | 46.4 KiB (1.00x; ncc) |
| bench-part-put (band 30.7%) | 43.5 KiB | -152 B (ncc) | -185.9 KiB (less) | 6.4 KiB (0.15x; ncc) | - | 59.8 KiB (1.37x; ncc) | 8.8 KiB (0.20x; ncc) | 64.4 KiB (1.48x; ncc) | -16.9 KiB (ncc) | 12.2 KiB (0.28x; ncc) | 46.4 KiB (1.07x; ncc) | -40 B (ncc) | 50.2 KiB (1.15x; ncc) |
| bench-encode (band 86.4%) | 38.6 KiB | 10.8 KiB (0.28x; ncc) | -56.3 KiB (ncc) | - | - | 55.8 KiB (1.45x; ncc) | - | - | - | 18.3 KiB (0.48x; ncc) | 22.5 KiB (0.58x; ncc) | 14.2 KiB (0.37x; ncc) | 38.8 KiB (1.01x; ncc) |
| bench-body-1k (band 3.0%) | 31.2 KiB | 65.4 KiB (2.10x; ncc) | 41.0 KiB (1.31x; ncc) | -23.4 KiB (ncc) | 38.8 KiB (1.24x; ncc) | 108.6 KiB (3.48x; ncc) | 22.3 KiB (0.72x; ncc) | - | 5.7 KiB (0.18x; ncc) | - | 29.7 KiB (0.95x; ncc) | 496 B (0.02x; ncc) | 31.3 KiB (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 64.0 KiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 57.4%) | 5.7 KiB | -3.2 KiB (ncc) | 839 B (0.14x; ncc) | -1.6 KiB (ncc) | -323 B (ncc) | -3.5 KiB (ncc) | -319 B (ncc) | - | -163 B (ncc) | -165 B (ncc) | -1.3 KiB (ncc) | -161 B (ncc) | 5.7 KiB (1.00x; ncc) |
| bench-part-put (band 3.0%) | 4.1 KiB | 397 B (0.09x; ncc) | 7.4 KiB (1.79x; ncc) | -6.2 KiB (ncc) | - | 93 B (0.02x; ncc) | 1.7 KiB (0.42x; ncc) | -1.2 KiB (ncc) | 317 B (0.07x; ncc) | 317 B (0.07x; ncc) | 3.2 KiB (0.77x; ncc) | 7.2 KiB (1.74x; ncc) | 4.1 KiB (0.99x; ncc) |
| bench-encode (band 132.0%) | 2.5 KiB | 3.3 KiB (1.32x; ncc) | 21.0 KiB (8.50x; ncc) | - | - | 30.4 KiB (12.31x; ncc) | - | - | - | 31.6 KiB (12.81x; ncc) | -51 B (ncc) | 637 B (0.25x; ncc) | 2.5 KiB (1.00x; ncc) |
| bench-body-1k (band 827.3%) | 1.2 KiB | -83 B (ncc) | 6.7 KiB (5.39x; ncc) | 8.4 KiB (6.72x; ncc) | 1.1 KiB (0.88x; ncc) | 278 B (0.22x; ncc) | -131 B (ncc) | - | 11.6 KiB (9.32x; ncc) | - | -984 B (ncc) | 4.9 KiB (3.89x; ncc) | 6.4 KiB (5.14x; ncc) |

### collections per 10,000 calls

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.00

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 33.3%) | 6.00 | 89.00 (14.83x; more) | 23.00 (3.83x; more) | 44.00 (7.33x; more) | 23.00 (3.83x; more) | 172 (28.67x; more) | 19.00 (3.17x; more) | - | 117 (19.50x; more) | 14.00 (2.33x; more) | 149 (24.83x; more) | 8.00 (1.33x; ncc) | 7.00 (1.17x; ncc) |
| bench-part-put (band 3.0%) | 9.00 | 52.00 (5.78x; more) | 31.00 (3.44x; more) | 49.00 (5.44x; more) | - | 91.00 (10.11x; more) | 22.00 (2.44x; more) | 89.00 (9.89x; more) | 121 (13.44x; more) | 14.00 (1.56x; more) | 77.00 (8.56x; more) | 9.00 (1.00x; ncc) | 9.00 (1.00x; ncc) |
| bench-encode (band 3.0%) | 14.00 | 47.00 (3.36x; more) | 32.00 (2.29x; more) | - | - | 95.00 (6.79x; more) | - | - | - | 16.00 (1.14x; ncc) | 78.00 (5.57x; more) | 11.00 (0.79x; ncc) | 14.00 (1.00x; ncc) |
| bench-body-1k (band 3.0%) | 10.00 | 44.00 (4.40x; more) | 23.00 (2.30x; more) | 45.00 (4.50x; more) | 29.00 (2.90x; more) | 87.00 (8.70x; more) | 20.00 (2.00x; more) | - | 119 (11.90x; more) | - | 73.00 (7.30x; more) | 9.00 (0.90x; ncc) | 10.00 (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.00

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 3.0%) | 1.00 | 12.00 (12.00x; more) | 6.00 (6.00x; more) | 11.00 (11.00x; more) | 40.00 (40.00x; more) | 23.00 (23.00x; more) | 6.00 (6.00x; more) | - | 40.00 (40.00x; more) | 4.00 (4.00x; ncc) | 14.00 (14.00x; more) | 2.00 (2.00x; ncc) | 1.00 (1.00x; ncc) |
| bench-part-put (band 3.0%) | 2.00 | 13.00 (6.50x; more) | 6.00 (3.00x; ncc) | 11.00 (5.50x; more) | - | 21.00 (10.50x; more) | 6.00 (3.00x; ncc) | 7.00 (3.50x; more) | 38.00 (19.00x; more) | 4.00 (2.00x; ncc) | 14.00 (7.00x; more) | 2.00 (1.00x; ncc) | 2.00 (1.00x; ncc) |
| bench-encode (band 3.0%) | 4.00 | 14.00 (3.50x; more) | 7.00 (1.75x; ncc) | - | - | 25.00 (6.25x; more) | - | - | - | 4.00 (1.00x; ncc) | 16.00 (4.00x; more) | 3.00 (0.75x; ncc) | 4.00 (1.00x; ncc) |
| bench-body-1k (band 3.0%) | 2.00 | 14.00 (7.00x; more) | 6.00 (3.00x; ncc) | 12.00 (6.00x; more) | 56.00 (28.00x; more) | 24.00 (12.00x; more) | 7.00 (3.50x; more) | - | 39.00 (19.50x; more) | - | 15.00 (7.50x; more) | 4.00 (2.00x; ncc) | 2.00 (1.00x; ncc) |

### GC pause per 10,000 calls

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 60.0%) | 0.41 ms | 10.67 ms (25.92x; more) | 2.17 ms (5.26x; ncc) | 11.43 ms (27.77x; more) | 27.28 ms (66.24x; more) | 43.47 ms (105.56x; more) | 14.94 ms (36.28x; more) | - | 6.32 ms (15.35x; more) | 1.05 ms (2.55x; ncc) | 26.65 ms (64.72x; more) | 0.39 ms (0.96x; ncc) | 0.39 ms (0.94x; ncc) |
| bench-part-put (band 94.9%) | 0.40 ms | 6.77 ms (16.93x; more) | 2.55 ms (6.37x; more) | 12.99 ms (32.49x; more) | - | 39.00 ms (97.57x; more) | 14.30 ms (35.77x; more) | 10.15 ms (25.39x; more) | 6.05 ms (15.13x; more) | 0.88 ms (2.20x; ncc) | 14.11 ms (35.31x; more) | 0.37 ms (0.91x; ncc) | 0.38 ms (0.95x; ncc) |
| bench-encode (band 55.5%) | 0.60 ms | 7.03 ms (11.70x; more) | 2.58 ms (4.29x; ncc) | - | - | 41.72 ms (69.45x; more) | - | - | - | 0.89 ms (1.49x; ncc) | 32.29 ms (53.76x; more) | 0.42 ms (0.70x; ncc) | 0.56 ms (0.93x; ncc) |
| bench-body-1k (band 55.0%) | 0.40 ms | 10.37 ms (26.18x; more) | 2.17 ms (5.47x; ncc) | 10.53 ms (26.60x; more) | 26.33 ms (66.49x; more) | 41.70 ms (105.29x; more) | 13.70 ms (34.58x; more) | - | 5.62 ms (14.18x; more) | - | 33.83 ms (85.41x; more) | 0.37 ms (0.92x; ncc) | 0.39 ms (0.98x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 122.2%) | 0.36 ms | 7.15 ms (19.98x; more) | 2.60 ms (7.28x; more) | 8.34 ms (23.32x; more) | 21.07 ms (58.89x; more) | 16.07 ms (44.90x; more) | 3.54 ms (9.90x; more) | - | 28.29 ms (79.07x; more) | 2.19 ms (6.11x; ncc) | 11.48 ms (32.09x; more) | 0.94 ms (2.62x; ncc) | 0.40 ms (1.13x; ncc) |
| bench-part-put (band 115.0%) | 1.00 ms | 6.87 ms (6.86x; more) | 3.06 ms (3.06x; ncc) | 6.97 ms (6.96x; more) | - | 14.05 ms (14.03x; more) | 3.16 ms (3.16x; ncc) | 5.03 ms (5.02x; more) | 27.41 ms (27.38x; more) | 1.92 ms (1.91x; ncc) | 11.58 ms (11.56x; more) | 1.26 ms (1.26x; ncc) | 0.91 ms (0.90x; ncc) |
| bench-encode (band 135.5%) | 1.26 ms | 5.40 ms (4.29x; more) | 3.41 ms (2.71x; ncc) | - | - | 17.94 ms (14.25x; more) | - | - | - | 1.73 ms (1.37x; ncc) | 12.28 ms (9.75x; more) | 1.43 ms (1.14x; ncc) | 1.86 ms (1.47x; ncc) |
| bench-body-1k (band 92.4%) | 1.04 ms | 8.29 ms (8.01x; more) | 2.72 ms (2.63x; ncc) | 6.67 ms (6.44x; more) | 34.55 ms (33.35x; more) | 16.66 ms (16.09x; more) | 3.69 ms (3.56x; more) | - | 27.29 ms (26.35x; more) | - | 13.22 ms (12.76x; more) | 2.04 ms (1.97x; ncc) | 0.95 ms (0.92x; ncc) |

### CPU time per call (user+system, whole process)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 0.10 µs

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 22.0%) | 2.39 µs | 34.01 µs (14.20x; more) | 7.45 µs (3.11x; more) | 13.66 µs (5.70x; more) | 63.65 µs (26.58x; more) | 84.27 µs (35.20x; more) | 12.63 µs (5.27x; more) | - | 75.46 µs (31.52x; more) | 4.14 µs (1.73x; more) | 69.84 µs (29.17x; more) | 2.46 µs (1.03x; ncc) | 2.30 µs (0.96x; ncc) |
| bench-part-put (band 6.0%) | 2.20 µs | 33.31 µs (15.11x; more) | 9.35 µs (4.24x; more) | 13.83 µs (6.27x; more) | - | 77.33 µs (35.09x; more) | 12.15 µs (5.51x; more) | 27.45 µs (12.45x; more) | 72.68 µs (32.97x; more) | 3.65 µs (1.66x; more) | 62.36 µs (28.29x; more) | 1.78 µs (0.81x; less) | 2.19 µs (0.99x; ncc) |
| bench-encode (band 7.9%) | 3.09 µs | 32.97 µs (10.66x; more) | 10.21 µs (3.30x; more) | - | - | 81.66 µs (26.40x; more) | - | - | - | 4.41 µs (1.43x; more) | 70.91 µs (22.93x; more) | 2.43 µs (0.79x; less) | 3.05 µs (0.98x; ncc) |
| bench-body-1k (band 15.8%) | 2.62 µs | 33.95 µs (12.98x; more) | 7.69 µs (2.94x; more) | 13.24 µs (5.06x; more) | 72.02 µs (27.53x; more) | 78.86 µs (30.15x; more) | 12.97 µs (4.96x; more) | - | 78.22 µs (29.90x; more) | - | 65.28 µs (24.95x; more) | 2.81 µs (1.07x; ncc) | 2.60 µs (0.99x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 0.10 µs

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 8.3%) | 1.94 µs | 28.89 µs (14.90x; more) | 9.62 µs (4.96x; more) | 13.81 µs (7.12x; more) | 40.40 µs (20.83x; more) | 73.51 µs (37.91x; more) | 5.90 µs (3.04x; more) | - | 27.46 µs (14.16x; more) | 5.88 µs (3.03x; more) | 66.79 µs (34.44x; more) | 2.85 µs (1.47x; more) | 1.95 µs (1.00x; ncc) |
| bench-part-put (band 22.8%) | 1.89 µs | 27.32 µs (14.42x; more) | 9.40 µs (4.96x; more) | 10.52 µs (5.55x; more) | - | 69.10 µs (36.48x; more) | 4.19 µs (2.21x; more) | 26.36 µs (13.92x; more) | 26.52 µs (14.00x; more) | 3.29 µs (1.74x; more) | 60.64 µs (32.02x; more) | 1.76 µs (0.93x; ncc) | 1.91 µs (1.01x; ncc) |
| bench-encode (band 16.8%) | 2.22 µs | 21.53 µs (9.68x; more) | 7.32 µs (3.30x; more) | - | - | 70.39 µs (31.67x; more) | - | - | - | 3.26 µs (1.47x; more) | 65.75 µs (29.58x; more) | 2.39 µs (1.07x; ncc) | 2.38 µs (1.07x; ncc) |
| bench-body-1k (band 15.2%) | 1.65 µs | 27.30 µs (16.52x; more) | 3.84 µs (2.32x; more) | 6.62 µs (4.01x; more) | 48.19 µs (29.16x; more) | 70.24 µs (42.51x; more) | 3.82 µs (2.31x; more) | - | 26.19 µs (15.85x; more) | - | 65.94 µs (39.91x; more) | 2.19 µs (1.33x; more) | 1.69 µs (1.02x; ncc) |

### peak RSS of the whole process

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.0 MiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 3.0%) | 81.0 MiB | 99.7 MiB (1.23x; more) | 80.9 MiB (1.00x; ncc) | 83.0 MiB (1.03x; ncc) | 209.3 MiB (2.58x; more) | 97.7 MiB (1.21x; more) | 85.2 MiB (1.05x; ncc) | 82.1 MiB (1.01x; ncc) | 83.7 MiB (1.03x; ncc) | 81.3 MiB (1.00x; ncc) | 96.6 MiB (1.19x; more) | 81.6 MiB (1.01x; ncc) | 80.6 MiB (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.0 MiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 3.9%) | 75.6 MiB | 77.6 MiB (1.03x; ncc) | 87.9 MiB (1.16x; more) | 89.8 MiB (1.19x; more) | 89.6 MiB (1.19x; more) | 86.5 MiB (1.14x; more) | 80.2 MiB (1.06x; ncc) | 77.4 MiB (1.02x; ncc) | 76.2 MiB (1.01x; ncc) | 82.2 MiB (1.09x; more) | 73.6 MiB (0.97x; ncc) | 77.6 MiB (1.03x; ncc) | 75.4 MiB (1.00x; ncc) |

### start-up cost: import + first signature (command time minus the no-library control)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 89.7%) | 1.87 ms | 18.60 ms (9.93x; more) | 2.52 ms (1.34x; ncc) | 11.71 ms (6.26x; more) | 8.07 ms (4.31x; more) | 20.00 ms (10.69x; more) | 17.31 ms (9.25x; more) | 7.03 ms (3.76x; more) | 2.61 ms (1.40x; ncc) | 1.60 ms (0.85x; ncc) | 16.98 ms (9.07x; more) | 2.10 ms (1.12x; ncc) | 2.71 ms (1.45x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 38.9%) | 1.81 ms | 2.36 ms (1.30x; ncc) | 2.48 ms (1.37x; ncc) | 10.15 ms (5.60x; more) | 3.29 ms (1.82x; ncc) | 3.15 ms (1.74x; ncc) | 14.27 ms (7.88x; more) | 3.37 ms (1.86x; ncc) | 2.00 ms (1.10x; ncc) | 1.28 ms (0.71x; ncc) | 2.56 ms (1.41x; ncc) | 2.22 ms (1.23x; ncc) | 1.83 ms (1.01x; ncc) |

### heap per cached signing key (slope 0 to 1,000 entries)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 5 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 3.0%) | 354 B | - | - | - | - | - | - | - | - | - | - | - | 354 B (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 5 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 5.3%) | 360 B | - | - | - | - | - | - | - | - | - | - | - | 359 B (1.00x; ncc) |
