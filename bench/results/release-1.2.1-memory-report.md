Rows 2028, accepted 1800, rejected or error 0

ncc = no clear change: the ratio is the ratio of medians only (the gap is within twice the reporting band, the ranges overlap, or fewer than two rounds support it).

### heap bytes allocated per call

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(6%, 2 x A/A range), absolute floor 64 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 6.0%) | 2.4 KiB | 28.9 KiB (12.26x; more) | 9.4 KiB (3.98x; more) | 17.2 KiB (7.30x; more) | 69.9 KiB (29.61x; more) | 58.1 KiB (24.64x; more) | 7.9 KiB (3.35x; more) | - | 47.8 KiB (20.27x; more) | 5.3 KiB (2.23x; more) | 48.7 KiB (20.62x; more) | 3.3 KiB (1.41x; more) | 2.4 KiB (1.00x; ncc) |
| bench-part-put (band 6.0%) | 3.3 KiB | 32.1 KiB (9.68x; more) | 12.6 KiB (3.80x; more) | 19.3 KiB (5.83x; more) | - | 59.9 KiB (18.10x; more) | 9.1 KiB (2.75x; more) | 29.5 KiB (8.90x; more) | 49.8 KiB (15.03x; more) | 5.6 KiB (1.69x; more) | 51.1 KiB (15.43x; more) | 3.7 KiB (1.13x; more) | 3.3 KiB (1.00x; ncc) |
| bench-encode (band 6.0%) | 5.0 KiB | 32.3 KiB (6.43x; more) | 13.2 KiB (2.63x; more) | - | - | 63.2 KiB (12.58x; more) | - | - | 50.8 KiB (10.10x; more) | 6.3 KiB (1.25x; more) | 51.7 KiB (10.30x; more) | 4.7 KiB (0.93x; ncc) | 5.0 KiB (1.00x; ncc) |
| bench-body-1k (band 6.0%) | 3.7 KiB | 29.6 KiB (7.98x; more) | 9.4 KiB (2.55x; more) | 18.2 KiB (4.92x; more) | 89.4 KiB (24.14x; more) | 58.6 KiB (15.83x; more) | 8.2 KiB (2.22x; more) | - | 48.5 KiB (13.08x; more) | - | 49.1 KiB (13.25x; more) | 3.8 KiB (1.03x; ncc) | 3.7 KiB (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(6%, 2 x A/A range), absolute floor 64 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 6.0%) | 1.1 KiB | 12.0 KiB (10.91x; more) | 5.3 KiB (4.77x; more) | 11.7 KiB (10.60x; more) | 45.2 KiB (40.94x; more) | 25.8 KiB (23.36x; more) | 4.4 KiB (3.96x; more) | - | 42.9 KiB (38.87x; more) | 2.5 KiB (2.31x; more) | 14.7 KiB (13.34x; more) | 2.3 KiB (2.07x; more) | 1.1 KiB (1.00x; ncc) |
| bench-part-put (band 6.0%) | 2.1 KiB | 13.6 KiB (6.40x; more) | 6.1 KiB (2.89x; more) | 12.3 KiB (5.80x; more) | - | 25.5 KiB (12.04x; more) | 4.7 KiB (2.21x; more) | 8.7 KiB (4.11x; more) | 43.4 KiB (20.50x; more) | 2.7 KiB (1.26x; more) | 16.3 KiB (7.67x; more) | 2.4 KiB (1.14x; more) | 2.1 KiB (1.00x; ncc) |
| bench-encode (band 6.0%) | 4.0 KiB | 14.1 KiB (3.51x; more) | 6.7 KiB (1.67x; more) | - | - | 28.4 KiB (7.08x; more) | - | - | 44.5 KiB (11.10x; more) | 3.3 KiB (0.83x; less) | 16.9 KiB (4.22x; more) | 3.1 KiB (0.77x; less) | 4.0 KiB (1.00x; ncc) |
| bench-body-1k (band 6.0%) | 2.0 KiB | 14.2 KiB (6.96x; more) | 6.4 KiB (3.13x; more) | 13.1 KiB (6.45x; more) | 61.8 KiB (30.40x; more) | 27.3 KiB (13.43x; more) | 5.5 KiB (2.72x; more) | - | 45.0 KiB (22.10x; more) | - | 16.2 KiB (7.97x; more) | 4.1 KiB (2.04x; more) | 2.0 KiB (1.00x; ncc) |

### heap retained per 10,000 calls, second pass (forced GC)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 64.0 KiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 50.7%) | 50.6 KiB | 176.4 KiB (3.49x; ncc) | 58.1 KiB (1.15x; ncc) | 68.5 KiB (1.35x; ncc) | 49.3 KiB (0.97x; ncc) | 110.9 KiB (2.19x; ncc) | 50.5 KiB (1.00x; ncc) | - | 38.0 KiB (0.75x; ncc) | 41.1 KiB (0.81x; ncc) | 75.8 KiB (1.50x; ncc) | 15.6 KiB (0.31x; ncc) | 52.1 KiB (1.03x; ncc) |
| bench-part-put (band 115.3%) | 50.6 KiB | 3.9 KiB (0.08x; ncc) | -21.9 KiB (ncc) | 41.8 KiB (0.83x; ncc) | - | 6.0 KiB (0.12x; ncc) | 7.6 KiB (0.15x; ncc) | 65.3 KiB (1.29x; ncc) | -16.9 KiB (ncc) | 200 B (0.00x; ncc) | 38.1 KiB (0.75x; ncc) | 9.7 KiB (0.19x; ncc) | 43.2 KiB (0.85x; ncc) |
| bench-encode (band 485.3%) | 17.6 KiB | -6.2 KiB (ncc) | -62.4 KiB (ncc) | - | - | 11.7 KiB (0.66x; ncc) | - | - | 3.2 KiB (0.18x; ncc) | 5.9 KiB (0.34x; ncc) | 26.7 KiB (1.52x; ncc) | 19.2 KiB (1.09x; ncc) | 10.9 KiB (0.62x; ncc) |
| bench-body-1k (band 271.3%) | 24.3 KiB | 59.5 KiB (2.45x; ncc) | 43.8 KiB (1.81x; ncc) | 17.5 KiB (0.72x; ncc) | 31.3 KiB (1.29x; ncc) | 84.6 KiB (3.49x; ncc) | 21.4 KiB (0.88x; ncc) | - | 37.3 KiB (1.54x; ncc) | - | 28.0 KiB (1.15x; ncc) | 12.5 KiB (0.52x; ncc) | 22.9 KiB (0.94x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 64.0 KiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 3.0%) | 10.3 KiB | -718 B (ncc) | 641 B (0.06x; ncc) | 660 B (0.06x; ncc) | 2.4 KiB (0.24x; ncc) | 3.4 KiB (0.33x; ncc) | 834 B (0.08x; ncc) | - | 988 B (0.09x; ncc) | 986 B (0.09x; ncc) | 1.0 KiB (0.10x; ncc) | 990 B (0.09x; ncc) | 10.3 KiB (1.00x; ncc) |
| bench-part-put (band 16.1%) | 2.7 KiB | 3.5 KiB (1.29x; ncc) | 7.3 KiB (2.67x; ncc) | 1.5 KiB (0.53x; ncc) | - | 800 B (0.29x; ncc) | 1.7 KiB (0.63x; ncc) | 628 B (0.22x; ncc) | 144 B (0.05x; ncc) | 144 B (0.05x; ncc) | 3.9 KiB (1.43x; ncc) | 7.4 KiB (2.72x; ncc) | 2.7 KiB (0.99x; ncc) |
| bench-encode (band 216.3%) | 2.4 KiB | -120 B (ncc) | 20.4 KiB (8.52x; ncc) | - | - | -248 B (ncc) | - | - | -200 B (ncc) | 24.6 KiB (10.27x; ncc) | -120 B (ncc) | -424 B (ncc) | 2.4 KiB (1.00x; ncc) |
| bench-body-1k (band 207.1%) | 6.4 KiB | 965 B (0.15x; ncc) | 6.4 KiB (1.01x; ncc) | 66 B (0.01x; ncc) | 333 B (0.05x; ncc) | 2.0 KiB (0.31x; ncc) | -11 B (ncc) | - | 2.2 KiB (0.35x; ncc) | - | 2.3 KiB (0.37x; ncc) | 5.0 KiB (0.79x; ncc) | 6.4 KiB (1.00x; ncc) |

### collections per 10,000 calls

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.00

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 40.0%) | 6.00 | 89.00 (14.83x; more) | 23.00 (3.83x; more) | 43.00 (7.17x; more) | 23.00 (3.83x; more) | 142 (23.67x; more) | 9.00 (1.50x; ncc) | - | 118 (19.67x; more) | 13.00 (2.17x; more) | 152 (25.33x; more) | 8.00 (1.33x; ncc) | 5.00 (0.83x; ncc) |
| bench-part-put (band 3.0%) | 8.00 | 46.00 (5.75x; more) | 31.00 (3.88x; more) | 48.00 (6.00x; more) | - | 91.00 (11.38x; more) | 11.00 (1.38x; ncc) | 89.00 (11.13x; more) | 122 (15.25x; more) | 13.00 (1.63x; more) | 78.00 (9.75x; more) | 9.00 (1.13x; ncc) | 8.00 (1.00x; ncc) |
| bench-encode (band 3.0%) | 12.00 | 48.00 (4.00x; more) | 32.00 (2.67x; more) | - | - | 95.00 (7.92x; more) | - | - | 125 (10.42x; more) | 15.00 (1.25x; ncc) | 79.00 (6.58x; more) | 11.00 (0.92x; ncc) | 12.00 (1.00x; ncc) |
| bench-body-1k (band 3.0%) | 9.00 | 44.00 (4.89x; more) | 23.00 (2.56x; more) | 45.00 (5.00x; more) | 29.00 (3.22x; more) | 87.00 (9.67x; more) | 10.00 (1.11x; ncc) | - | 59.00 (6.56x; more) | - | 75.00 (8.33x; more) | 9.00 (1.00x; ncc) | 9.00 (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.00

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 3.0%) | 1.00 | 13.00 (13.00x; more) | 6.00 (6.00x; more) | 11.00 (11.00x; more) | 44.00 (44.00x; more) | 25.00 (25.00x; more) | 6.00 (6.00x; more) | - | 43.00 (43.00x; more) | 3.00 (3.00x; ncc) | 16.00 (16.00x; more) | 2.00 (2.00x; ncc) | 1.00 (1.00x; ncc) |
| bench-part-put (band 3.0%) | 2.00 | 14.00 (7.00x; more) | 6.00 (3.00x; ncc) | 11.00 (5.50x; more) | - | 24.00 (12.00x; more) | 6.00 (3.00x; ncc) | 8.00 (4.00x; more) | 43.00 (21.50x; more) | 3.00 (1.50x; ncc) | 17.00 (8.50x; more) | 2.00 (1.00x; ncc) | 2.00 (1.00x; ncc) |
| bench-encode (band 3.0%) | 4.00 | 15.00 (3.75x; more) | 7.00 (1.75x; ncc) | - | - | 27.00 (6.75x; more) | - | - | 44.00 (11.00x; more) | 4.00 (1.00x; ncc) | 18.00 (4.50x; more) | 3.00 (0.75x; ncc) | 4.00 (1.00x; ncc) |
| bench-body-1k (band 3.0%) | 2.00 | 15.00 (7.50x; more) | 7.00 (3.50x; more) | 12.00 (6.00x; more) | 57.00 (28.50x; more) | 26.00 (13.00x; more) | 7.00 (3.50x; more) | - | 40.00 (20.00x; more) | - | 16.00 (8.00x; more) | 4.00 (2.00x; ncc) | 2.00 (1.00x; ncc) |

### GC pause per 10,000 calls

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 950.1%) | 0.59 ms | 20.63 ms (35.13x; more) | 3.36 ms (5.73x; ncc) | 13.56 ms (23.08x; more) | 43.19 ms (73.56x; more) | 66.22 ms (112.78x; more) | 16.17 ms (27.54x; more) | - | 9.30 ms (15.84x; ncc) | 1.75 ms (2.99x; ncc) | 59.13 ms (100.69x; more) | 1.13 ms (1.93x; ncc) | 0.44 ms (0.75x; ncc) |
| bench-part-put (band 837.2%) | 0.59 ms | 18.67 ms (31.76x; more) | 3.66 ms (6.23x; ncc) | 15.07 ms (25.64x; more) | - | 55.23 ms (93.97x; more) | 16.66 ms (28.35x; more) | 16.71 ms (28.43x; more) | 11.43 ms (19.44x; more) | 2.49 ms (4.24x; ncc) | 52.20 ms (88.82x; more) | 0.51 ms (0.87x; ncc) | 0.54 ms (0.92x; ncc) |
| bench-encode (band 1225.5%) | 0.70 ms | 16.82 ms (24.10x; ncc) | 3.90 ms (5.59x; ncc) | - | - | 57.21 ms (81.97x; more) | - | - | 29.92 ms (42.86x; more) | 4.35 ms (6.23x; ncc) | 49.31 ms (70.65x; more) | 0.68 ms (0.97x; ncc) | 0.73 ms (1.04x; ncc) |
| bench-body-1k (band 773.9%) | 0.51 ms | 17.22 ms (33.69x; more) | 3.33 ms (6.52x; ncc) | 11.74 ms (22.96x; more) | 40.68 ms (79.60x; more) | 56.36 ms (110.28x; more) | 19.17 ms (37.51x; more) | - | 8.75 ms (17.12x; more) | - | 53.44 ms (104.56x; more) | 0.50 ms (0.99x; ncc) | 0.58 ms (1.13x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 116.8%) | 0.45 ms | 8.79 ms (19.76x; more) | 3.60 ms (8.09x; more) | 12.54 ms (28.17x; more) | 41.93 ms (94.20x; more) | 23.44 ms (52.66x; more) | 3.36 ms (7.56x; more) | - | 34.75 ms (78.07x; more) | 2.54 ms (5.70x; more) | 15.40 ms (34.59x; more) | 2.07 ms (4.65x; ncc) | 0.71 ms (1.58x; ncc) |
| bench-part-put (band 92.3%) | 1.94 ms | 12.21 ms (6.29x; more) | 3.42 ms (1.76x; ncc) | 9.78 ms (5.03x; more) | - | 22.60 ms (11.63x; more) | 4.46 ms (2.30x; ncc) | 5.95 ms (3.06x; more) | 44.02 ms (22.67x; more) | 3.42 ms (1.76x; ncc) | 14.67 ms (7.55x; more) | 1.45 ms (0.75x; ncc) | 1.05 ms (0.54x; ncc) |
| bench-encode (band 204.0%) | 2.05 ms | 13.53 ms (6.60x; more) | 4.37 ms (2.13x; ncc) | - | - | 23.79 ms (11.60x; more) | - | - | 41.43 ms (20.20x; more) | 5.18 ms (2.53x; ncc) | 15.30 ms (7.46x; more) | 2.15 ms (1.05x; ncc) | 1.89 ms (0.92x; ncc) |
| bench-body-1k (band 109.3%) | 1.04 ms | 13.50 ms (13.02x; more) | 4.97 ms (4.79x; more) | 11.54 ms (11.13x; more) | 41.12 ms (39.64x; more) | 24.73 ms (23.84x; more) | 5.68 ms (5.47x; more) | - | 32.99 ms (31.81x; more) | - | 14.65 ms (14.12x; more) | 2.63 ms (2.54x; ncc) | 1.55 ms (1.50x; ncc) |

### CPU time per call (user+system, whole process)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 0.10 µs

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 92.1%) | 2.38 µs | 65.31 µs (27.47x; more) | 8.05 µs (3.39x; more) | 14.62 µs (6.15x; more) | 70.54 µs (29.67x; more) | 175 µs (73.79x; more) | 14.05 µs (5.91x; more) | - | 77.53 µs (32.62x; more) | 4.36 µs (1.83x; ncc) | 118 µs (49.59x; more) | 2.87 µs (1.21x; ncc) | 2.54 µs (1.07x; ncc) |
| bench-part-put (band 137.3%) | 2.30 µs | 67.44 µs (29.35x; more) | 10.35 µs (4.51x; more) | 17.07 µs (7.43x; more) | - | 136 µs (59.27x; more) | 13.38 µs (5.82x; more) | 38.97 µs (16.96x; more) | 74.09 µs (32.24x; more) | 6.67 µs (2.90x; ncc) | 104 µs (45.35x; more) | 2.78 µs (1.21x; ncc) | 2.45 µs (1.07x; ncc) |
| bench-encode (band 117.7%) | 3.61 µs | 61.85 µs (17.13x; more) | 11.10 µs (3.07x; ncc) | - | - | 125 µs (34.69x; more) | - | - | 64.55 µs (17.88x; more) | 8.90 µs (2.46x; ncc) | 143 µs (39.59x; more) | 3.50 µs (0.97x; ncc) | 3.79 µs (1.05x; ncc) |
| bench-body-1k (band 150.0%) | 2.97 µs | 62.96 µs (21.22x; more) | 8.64 µs (2.91x; ncc) | 13.84 µs (4.66x; more) | 78.35 µs (26.40x; more) | 125 µs (42.20x; more) | 15.20 µs (5.12x; more) | - | 66.40 µs (22.38x; more) | - | 146 µs (49.07x; more) | 3.47 µs (1.17x; ncc) | 3.06 µs (1.03x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 0.10 µs

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 44.8%) | 2.51 µs | 33.60 µs (13.40x; more) | 11.01 µs (4.39x; more) | 17.31 µs (6.90x; more) | 66.30 µs (26.44x; more) | 83.96 µs (33.48x; more) | 6.79 µs (2.71x; more) | - | 40.05 µs (15.97x; more) | 5.87 µs (2.34x; more) | 75.55 µs (30.12x; more) | 4.01 µs (1.60x; ncc) | 2.36 µs (0.94x; ncc) |
| bench-part-put (band 26.2%) | 2.08 µs | 36.82 µs (17.70x; more) | 13.49 µs (6.48x; more) | 16.36 µs (7.86x; more) | - | 83.06 µs (39.92x; more) | 5.07 µs (2.44x; more) | 31.52 µs (15.15x; more) | 37.45 µs (18.00x; more) | 5.17 µs (2.48x; more) | 74.88 µs (35.99x; more) | 1.64 µs (0.79x; ncc) | 1.88 µs (0.90x; ncc) |
| bench-encode (band 266.7%) | 2.91 µs | 37.40 µs (12.87x; more) | 9.12 µs (3.14x; ncc) | - | - | 79.12 µs (27.21x; more) | - | - | 34.66 µs (11.92x; more) | 5.72 µs (1.97x; ncc) | 76.73 µs (26.40x; more) | 2.65 µs (0.91x; ncc) | 2.59 µs (0.89x; ncc) |
| bench-body-1k (band 35.0%) | 1.77 µs | 33.82 µs (19.15x; more) | 4.85 µs (2.75x; more) | 7.62 µs (4.32x; more) | 61.15 µs (34.63x; more) | 85.07 µs (48.17x; more) | 4.79 µs (2.71x; more) | - | 32.11 µs (18.18x; more) | - | 70.26 µs (39.78x; more) | 2.59 µs (1.47x; ncc) | 1.88 µs (1.06x; ncc) |

### peak RSS of the whole process

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.0 MiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 3.0%) | 81.6 MiB | 96.0 MiB (1.18x; more) | 80.9 MiB (0.99x; ncc) | 84.9 MiB (1.04x; ncc) | 206.8 MiB (2.53x; more) | 97.4 MiB (1.19x; more) | 95.1 MiB (1.16x; more) | 82.2 MiB (1.01x; ncc) | 94.0 MiB (1.15x; more) | 80.3 MiB (0.98x; ncc) | 96.5 MiB (1.18x; more) | 82.0 MiB (1.00x; ncc) | 81.4 MiB (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.0 MiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 4.0%) | 81.6 MiB | 81.5 MiB (1.00x; ncc) | 90.2 MiB (1.11x; more) | 89.5 MiB (1.10x; more) | 90.7 MiB (1.11x; more) | 90.2 MiB (1.10x; more) | 83.8 MiB (1.03x; ncc) | 81.0 MiB (0.99x; ncc) | 78.1 MiB (0.96x; ncc) | 81.3 MiB (1.00x; ncc) | 77.3 MiB (0.95x; ncc) | 79.7 MiB (0.98x; ncc) | 80.7 MiB (0.99x; ncc) |

### start-up cost: import + first signature (command time minus the no-library control)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 124.6%) | 4.55 ms | 26.10 ms (5.73x; more) | 5.69 ms (1.25x; ncc) | 16.75 ms (3.68x; more) | 9.17 ms (2.01x; ncc) | 25.61 ms (5.63x; more) | 22.88 ms (5.03x; more) | 9.53 ms (2.09x; ncc) | 1.42 ms (0.31x; ncc) | 4.32 ms (0.95x; ncc) | 26.60 ms (5.84x; more) | 6.61 ms (1.45x; ncc) | 4.47 ms (0.98x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 234.0%) | 1.45 ms | 1.80 ms (1.24x; ncc) | 3.92 ms (2.70x; ncc) | 10.69 ms (7.37x; more) | 2.96 ms (2.04x; ncc) | 2.51 ms (1.73x; ncc) | 15.26 ms (10.52x; more) | 2.30 ms (1.59x; ncc) | 1.69 ms (1.17x; ncc) | 3.28 ms (2.26x; ncc) | 1.66 ms (1.14x; ncc) | 4.37 ms (3.01x; ncc) | 0.96 ms (0.66x; ncc) |

### heap per cached signing key (slope 0 to 1,000 entries)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 5 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 3.0%) | 361 B | - | - | - | - | - | - | - | - | - | - | - | 363 B (1.01x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 5 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 3.0%) | 266 B | - | - | - | - | - | - | - | - | - | - | - | 266 B (1.00x; ncc) |
