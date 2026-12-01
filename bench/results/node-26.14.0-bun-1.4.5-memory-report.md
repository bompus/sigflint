Rows 2695, accepted 2320, rejected or error 0

ncc = no clear change: the ratio is the ratio of medians only (the gap is within twice the reporting band, the ranges overlap, or fewer than two rounds support it).

### heap bytes allocated per call

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(6%, 2 x A/A range), absolute floor 64 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 6.0%) | 2.6 KiB | 29.3 KiB (11.44x; more) | 9.8 KiB (3.81x; more) | 17.9 KiB (6.97x; more) | 70.3 KiB (27.42x; more) | 58.1 KiB (22.68x; more) | 8.3 KiB (3.26x; more) | - | 47.9 KiB (18.71x; more) | 6.2 KiB (2.43x; more) | 48.7 KiB (19.01x; more) | 2.6 KiB (1.00x; ncc) |
| bench-part-put (band 6.0%) | 4.0 KiB | 32.1 KiB (8.12x; more) | 12.5 KiB (3.17x; more) | 20.0 KiB (5.06x; more) | - | 60.0 KiB (15.17x; more) | 8.9 KiB (2.25x; more) | 29.5 KiB (7.46x; more) | 49.3 KiB (12.47x; more) | 6.2 KiB (1.57x; more) | 50.8 KiB (12.85x; more) | 4.0 KiB (1.00x; ncc) |
| bench-encode (band 6.0%) | 5.5 KiB | 32.8 KiB (5.95x; more) | 13.5 KiB (2.45x; more) | - | - | 63.2 KiB (11.48x; more) | - | - | - | 7.1 KiB (1.29x; more) | 51.8 KiB (9.42x; more) | 5.5 KiB (1.00x; ncc) |
| bench-body-1k (band 6.0%) | 4.0 KiB | 29.7 KiB (7.37x; more) | 9.6 KiB (2.37x; more) | 18.3 KiB (4.53x; more) | 90.5 KiB (22.43x; more) | 58.7 KiB (14.54x; more) | 8.4 KiB (2.09x; more) | - | 48.5 KiB (12.03x; more) | - | 48.7 KiB (12.09x; more) | 4.0 KiB (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(6%, 2 x A/A range), absolute floor 64 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 6.0%) | 1.4 KiB | 14.7 KiB (10.43x; more) | 6.5 KiB (4.59x; more) | 13.4 KiB (9.49x; more) | 47.9 KiB (34.05x; more) | 28.4 KiB (20.17x; more) | 7.1 KiB (5.03x; more) | - | 46.3 KiB (32.88x; more) | 3.4 KiB (2.40x; more) | 17.1 KiB (12.18x; more) | 1.4 KiB (1.00x; ncc) |
| bench-part-put (band 6.0%) | 2.7 KiB | 15.4 KiB (5.68x; more) | 7.9 KiB (2.92x; more) | 13.7 KiB (5.04x; more) | - | 27.4 KiB (10.11x; more) | 7.1 KiB (2.61x; more) | 12.5 KiB (4.60x; more) | 45.9 KiB (16.95x; more) | 3.6 KiB (1.34x; more) | 17.6 KiB (6.50x; more) | 2.7 KiB (1.00x; ncc) |
| bench-encode (band 6.0%) | 4.3 KiB | 16.6 KiB (3.86x; more) | 8.5 KiB (1.98x; more) | - | - | 30.7 KiB (7.15x; more) | - | - | - | 4.3 KiB (1.00x; ncc) | 18.7 KiB (4.36x; more) | 4.3 KiB (1.00x; ncc) |
| bench-body-1k (band 6.0%) | 2.6 KiB | 16.5 KiB (6.35x; more) | 7.7 KiB (2.94x; more) | 14.9 KiB (5.74x; more) | 67.1 KiB (25.83x; more) | 29.5 KiB (11.35x; more) | 8.6 KiB (3.29x; more) | - | 47.6 KiB (18.30x; more) | - | 18.0 KiB (6.94x; more) | 2.6 KiB (1.00x; ncc) |

### heap retained per 10,000 calls, second pass (forced GC)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 64.0 KiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 1483.8%) | 29.2 KiB | 191.4 KiB (6.55x; ncc) | 42.7 KiB (1.46x; ncc) | 58.6 KiB (2.00x; ncc) | 70.9 KiB (2.43x; ncc) | 107.4 KiB (3.67x; ncc) | 56.7 KiB (1.94x; ncc) | - | 49.4 KiB (1.69x; ncc) | 45.2 KiB (1.55x; ncc) | 95.3 KiB (3.26x; ncc) | 29.5 KiB (1.01x; ncc) |
| bench-part-put (band 110.0%) | 37.3 KiB | 1.4 KiB (0.04x; ncc) | -30.4 KiB (ncc) | 14.6 KiB (0.39x; ncc) | - | 60.3 KiB (1.61x; ncc) | 1016 B (0.03x; ncc) | 64.6 KiB (1.73x; ncc) | -16.6 KiB (ncc) | 3.7 KiB (0.10x; ncc) | 43.4 KiB (1.16x; ncc) | 24.1 KiB (0.65x; ncc) |
| bench-encode (band 398.1%) | 15.6 KiB | 5.1 KiB (0.33x; ncc) | 36.2 KiB (2.32x; ncc) | - | - | 56.2 KiB (3.61x; ncc) | - | - | - | -7.2 KiB (ncc) | 22.5 KiB (1.44x; ncc) | 15.5 KiB (1.00x; ncc) |
| bench-body-1k (band 74.2%) | 13.0 KiB | 61.9 KiB (4.77x; ncc) | 41.3 KiB (3.18x; ncc) | -30.4 KiB (ncc) | 14.1 KiB (1.08x; ncc) | 110.0 KiB (8.48x; ncc) | -8.3 KiB (ncc) | - | 22.4 KiB (1.73x; ncc) | - | 21.7 KiB (1.68x; ncc) | 12.8 KiB (0.98x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 64.0 KiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 26.0%) | 862 B | 4.0 KiB (4.79x; ncc) | -4.0 KiB (ncc) | 13.6 KiB (16.15x; ncc) | -590 B (ncc) | -1.8 KiB (ncc) | 19.9 KiB (23.68x; ncc) | - | -172 B (ncc) | 10.7 KiB (12.77x; ncc) | 563 B (0.65x; ncc) | 862 B (1.00x; ncc) |
| bench-part-put (band 49.7%) | 9.2 KiB | 5.5 KiB (0.60x; ncc) | 29.3 KiB (3.18x; ncc) | 23.8 KiB (2.58x; ncc) | - | 10.8 KiB (1.18x; ncc) | 4.5 KiB (0.49x; ncc) | -1.3 KiB (ncc) | 3.6 KiB (0.39x; ncc) | 1.7 KiB (0.18x; ncc) | 13.6 KiB (1.48x; ncc) | 9.2 KiB (1.00x; ncc) |
| bench-encode (band 218.6%) | 2.7 KiB | -2.0 KiB (ncc) | 13.5 KiB (4.99x; ncc) | - | - | 602 B (0.22x; ncc) | - | - | - | 5.2 KiB (1.93x; ncc) | -1.0 KiB (ncc) | 2.7 KiB (1.00x; ncc) |
| bench-body-1k (band 85.3%) | 2.1 KiB | -83 B (ncc) | 1.2 KiB (0.58x; ncc) | 2.9 KiB (1.40x; ncc) | 3.6 KiB (1.78x; ncc) | 868 B (0.41x; ncc) | -52 B (ncc) | - | -51 B (ncc) | - | -387 B (ncc) | 2.1 KiB (1.00x; ncc) |

### collections per 10,000 calls

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.00

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 3.0%) | 6.00 | 90.00 (15.00x; more) | 24.00 (4.00x; more) | 45.00 (7.50x; more) | 49.00 (8.17x; more) | 173 (28.83x; more) | 19.00 (3.17x; more) | - | 118 (19.67x; more) | 15.00 (2.50x; more) | 151 (25.17x; more) | 6.00 (1.00x; ncc) |
| bench-part-put (band 3.0%) | 10.00 | 48.00 (4.80x; more) | 31.00 (3.10x; more) | 49.00 (4.90x; more) | - | 91.00 (9.10x; more) | 22.00 (2.20x; more) | 89.00 (8.90x; more) | 122 (12.20x; more) | 14.00 (1.40x; ncc) | 77.00 (7.70x; more) | 10.00 (1.00x; ncc) |
| bench-encode (band 14.3%) | 14.00 | 48.00 (3.43x; more) | 33.00 (2.36x; more) | - | - | 95.00 (6.79x; more) | - | - | - | 18.00 (1.29x; ncc) | 79.00 (5.64x; more) | 14.00 (1.00x; ncc) |
| bench-body-1k (band 3.0%) | 10.00 | 44.00 (4.40x; more) | 23.00 (2.30x; more) | 45.00 (4.50x; more) | 62.00 (6.20x; more) | 87.00 (8.70x; more) | 20.00 (2.00x; more) | - | 119 (11.90x; more) | - | 74.00 (7.40x; more) | 10.00 (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.00

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 3.0%) | 3.00 | 27.00 (9.00x; more) | 14.00 (4.67x; more) | 24.00 (8.00x; more) | 80.00 (26.67x; more) | 47.00 (15.67x; more) | 16.00 (5.33x; more) | - | 79.00 (26.33x; more) | 9.00 (3.00x; more) | 31.00 (10.33x; more) | 3.00 (1.00x; ncc) |
| bench-part-put (band 3.0%) | 5.00 | 26.00 (5.20x; more) | 14.00 (2.80x; more) | 23.00 (4.60x; more) | - | 43.00 (8.60x; more) | 15.00 (3.00x; more) | 20.00 (4.00x; more) | 75.00 (15.00x; more) | 8.00 (1.60x; ncc) | 30.00 (6.00x; more) | 5.00 (1.00x; ncc) |
| bench-encode (band 3.0%) | 7.00 | 29.00 (4.14x; more) | 17.00 (2.43x; more) | - | - | 49.00 (7.00x; more) | - | - | - | 9.00 (1.29x; ncc) | 33.00 (4.71x; more) | 7.00 (1.00x; ncc) |
| bench-body-1k (band 3.0%) | 5.00 | 29.00 (5.80x; more) | 15.00 (3.00x; more) | 26.00 (5.20x; more) | 110 (22.00x; more) | 47.00 (9.40x; more) | 18.00 (3.60x; more) | - | 79.00 (15.80x; more) | - | 33.00 (6.60x; more) | 5.00 (1.00x; ncc) |

### GC pause per 10,000 calls

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 114.9%) | 0.36 ms | 16.54 ms (45.44x; more) | 3.23 ms (8.88x; more) | 16.85 ms (46.29x; more) | 29.26 ms (80.38x; more) | 40.09 ms (110.14x; more) | 17.71 ms (48.66x; more) | - | 7.66 ms (21.06x; more) | 1.81 ms (4.98x; ncc) | 41.28 ms (113.42x; more) | 0.40 ms (1.09x; ncc) |
| bench-part-put (band 129.5%) | 0.42 ms | 7.47 ms (17.86x; more) | 2.50 ms (5.98x; more) | 10.45 ms (24.98x; more) | - | 23.49 ms (56.14x; more) | 12.55 ms (30.00x; more) | 9.71 ms (23.22x; more) | 5.40 ms (12.90x; more) | 0.88 ms (2.10x; ncc) | 19.87 ms (47.49x; more) | 0.40 ms (0.97x; ncc) |
| bench-encode (band 68.5%) | 0.51 ms | 9.61 ms (18.81x; more) | 3.22 ms (6.31x; more) | - | - | 27.70 ms (54.20x; more) | - | - | - | 1.86 ms (3.65x; ncc) | 38.88 ms (76.06x; more) | 0.56 ms (1.09x; ncc) |
| bench-body-1k (band 51.5%) | 0.41 ms | 5.65 ms (13.88x; more) | 2.90 ms (7.12x; more) | 15.45 ms (37.96x; more) | 28.68 ms (70.49x; more) | 34.88 ms (85.73x; more) | 19.25 ms (47.32x; more) | - | 7.97 ms (19.58x; more) | - | 38.58 ms (94.81x; more) | 0.40 ms (0.98x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 160.7%) | 1.19 ms | 7.41 ms (6.23x; more) | 5.59 ms (4.70x; more) | 10.83 ms (9.12x; more) | 30.48 ms (25.64x; more) | 21.31 ms (17.93x; more) | 7.96 ms (6.70x; more) | - | 34.56 ms (29.08x; more) | 3.60 ms (3.03x; ncc) | 13.86 ms (11.66x; more) | 0.96 ms (0.81x; ncc) |
| bench-part-put (band 103.7%) | 1.70 ms | 7.80 ms (4.58x; more) | 5.07 ms (2.98x; ncc) | 9.65 ms (5.67x; more) | - | 16.10 ms (9.46x; more) | 7.29 ms (4.28x; more) | 7.80 ms (4.58x; more) | 32.06 ms (18.84x; more) | 3.06 ms (1.80x; ncc) | 13.99 ms (8.22x; more) | 1.52 ms (0.89x; ncc) |
| bench-encode (band 48.3%) | 2.11 ms | 8.42 ms (3.98x; more) | 6.44 ms (3.05x; more) | - | - | 15.36 ms (7.27x; more) | - | - | - | 3.35 ms (1.59x; ncc) | 13.82 ms (6.54x; more) | 2.21 ms (1.05x; ncc) |
| bench-body-1k (band 50.6%) | 1.45 ms | 6.64 ms (4.59x; more) | 5.36 ms (3.70x; more) | 11.15 ms (7.70x; more) | 41.41 ms (28.61x; more) | 18.37 ms (12.70x; more) | 8.28 ms (5.72x; more) | - | 33.64 ms (23.24x; more) | - | 15.02 ms (10.38x; more) | 1.44 ms (0.99x; ncc) |

### CPU time per call (user+system, whole process)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 0.10 µs

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 35.2%) | 2.32 µs | 47.34 µs (20.36x; more) | 8.54 µs (3.67x; more) | 15.03 µs (6.46x; more) | 65.82 µs (28.31x; more) | 85.51 µs (36.78x; more) | 14.16 µs (6.09x; more) | - | 78.79 µs (33.89x; more) | 5.27 µs (2.27x; more) | 76.47 µs (32.89x; more) | 2.24 µs (0.96x; ncc) |
| bench-part-put (band 6.7%) | 2.24 µs | 39.56 µs (17.63x; more) | 9.48 µs (4.22x; more) | 13.17 µs (5.87x; more) | - | 74.67 µs (33.28x; more) | 12.75 µs (5.68x; more) | 26.88 µs (11.98x; more) | 73.69 µs (32.84x; more) | 4.53 µs (2.02x; more) | 68.18 µs (30.38x; more) | 2.22 µs (0.99x; ncc) |
| bench-encode (band 34.5%) | 2.83 µs | 38.25 µs (13.53x; more) | 10.12 µs (3.58x; more) | - | - | 78.30 µs (27.70x; more) | - | - | - | 6.51 µs (2.30x; more) | 73.18 µs (25.89x; more) | 2.64 µs (0.93x; ncc) |
| bench-body-1k (band 11.0%) | 2.62 µs | 38.51 µs (14.70x; more) | 8.05 µs (3.07x; more) | 14.15 µs (5.40x; more) | 74.24 µs (28.33x; more) | 78.48 µs (29.95x; more) | 14.22 µs (5.43x; more) | - | 76.78 µs (29.30x; more) | - | 69.48 µs (26.52x; more) | 2.63 µs (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 0.10 µs

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 9.5%) | 2.01 µs | 28.07 µs (13.93x; more) | 11.47 µs (5.69x; more) | 17.05 µs (8.46x; more) | 46.38 µs (23.02x; more) | 70.54 µs (35.02x; more) | 8.83 µs (4.38x; more) | - | 31.46 µs (15.62x; more) | 7.06 µs (3.50x; more) | 67.03 µs (33.28x; more) | 2.08 µs (1.03x; ncc) |
| bench-part-put (band 29.2%) | 2.00 µs | 24.49 µs (12.24x; more) | 8.76 µs (4.38x; more) | 10.88 µs (5.44x; more) | - | 68.47 µs (34.24x; more) | 5.37 µs (2.68x; more) | 30.30 µs (15.15x; more) | 27.89 µs (13.95x; more) | 3.16 µs (1.58x; ncc) | 67.29 µs (33.65x; more) | 1.89 µs (0.95x; ncc) |
| bench-encode (band 13.1%) | 3.72 µs | 24.07 µs (6.46x; more) | 8.75 µs (2.35x; more) | - | - | 67.57 µs (18.14x; more) | - | - | - | 3.92 µs (1.05x; ncc) | 62.32 µs (16.74x; more) | 3.71 µs (1.00x; ncc) |
| bench-body-1k (band 9.0%) | 2.12 µs | 21.14 µs (9.95x; more) | 5.09 µs (2.40x; more) | 8.22 µs (3.87x; more) | 52.39 µs (24.66x; more) | 70.18 µs (33.03x; more) | 7.12 µs (3.35x; more) | - | 28.76 µs (13.54x; more) | - | 65.24 µs (30.71x; more) | 2.09 µs (0.98x; ncc) |

### peak RSS of the whole process

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.0 MiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 5.6%) | 82.9 MiB | 100.8 MiB (1.22x; more) | 82.1 MiB (0.99x; ncc) | 83.9 MiB (1.01x; ncc) | 139.2 MiB (1.68x; more) | 98.0 MiB (1.18x; more) | 85.4 MiB (1.03x; ncc) | 82.9 MiB (1.00x; ncc) | 84.3 MiB (1.02x; ncc) | 81.0 MiB (0.98x; ncc) | 97.6 MiB (1.18x; more) | 83.2 MiB (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.0 MiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 4.8%) | 81.5 MiB | 80.9 MiB (0.99x; ncc) | 85.5 MiB (1.05x; ncc) | 91.0 MiB (1.12x; more) | 96.8 MiB (1.19x; more) | 91.7 MiB (1.13x; more) | 86.0 MiB (1.06x; ncc) | 86.6 MiB (1.06x; ncc) | 76.9 MiB (0.94x; ncc) | 76.8 MiB (0.94x; ncc) | 80.2 MiB (0.98x; ncc) | 81.2 MiB (1.00x; ncc) |

### start-up cost: import + first signature (command time minus the no-library control)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 232.7%) | 1.35 ms | 18.18 ms (13.44x; more) | 1.97 ms (1.46x; ncc) | 10.69 ms (7.90x; more) | 7.82 ms (5.78x; more) | 18.18 ms (13.44x; more) | 16.25 ms (12.01x; more) | 7.64 ms (5.65x; ncc) | 3.28 ms (2.43x; ncc) | 1.37 ms (1.01x; ncc) | 16.90 ms (12.50x; more) | 1.97 ms (1.45x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 52.8%) | 1.80 ms | 2.48 ms (1.38x; ncc) | 2.43 ms (1.35x; ncc) | 10.42 ms (5.80x; more) | 3.56 ms (1.98x; ncc) | 3.78 ms (2.10x; ncc) | 15.32 ms (8.53x; more) | 3.83 ms (2.13x; more) | 2.04 ms (1.14x; ncc) | 1.13 ms (0.63x; ncc) | 3.42 ms (1.91x; ncc) | 1.95 ms (1.08x; ncc) |

### heap per cached signing key (slope 0 to 1,000 entries)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 5 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 3.0%) | 341 B | - | - | - | - | - | - | - | - | - | - | 342 B (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 5 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 3.0%) | 359 B | - | - | - | - | - | - | - | - | - | - | 359 B (1.00x; ncc) |
