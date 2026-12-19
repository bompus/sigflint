Rows 2695, accepted 2320, rejected or error 0

ncc = no clear change: the ratio is the ratio of medians only (the gap is within twice the reporting band, the ranges overlap, or fewer than two rounds support it).

### heap bytes allocated per call

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(6%, 2 x A/A range), absolute floor 64 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 6.0%) | 2.6 KiB | 29.3 KiB (11.44x; more) | 9.8 KiB (3.81x; more) | 17.9 KiB (6.97x; more) | 70.3 KiB (27.41x; more) | 58.1 KiB (22.67x; more) | 8.3 KiB (3.25x; more) | - | 47.9 KiB (18.70x; more) | 6.2 KiB (2.43x; more) | 48.7 KiB (19.00x; more) | 2.6 KiB (1.00x; ncc) |
| bench-part-put (band 6.0%) | 4.0 KiB | 32.1 KiB (8.13x; more) | 12.5 KiB (3.17x; more) | 20.0 KiB (5.06x; more) | - | 60.0 KiB (15.17x; more) | 8.9 KiB (2.25x; more) | 29.5 KiB (7.47x; more) | 49.3 KiB (12.47x; more) | 6.2 KiB (1.57x; more) | 50.8 KiB (12.85x; more) | 4.0 KiB (1.00x; ncc) |
| bench-encode (band 6.0%) | 5.5 KiB | 32.8 KiB (5.96x; more) | 13.5 KiB (2.45x; more) | - | - | 63.2 KiB (11.48x; more) | - | - | - | 7.1 KiB (1.29x; more) | 51.8 KiB (9.42x; more) | 5.5 KiB (1.00x; ncc) |
| bench-body-1k (band 6.0%) | 4.0 KiB | 29.7 KiB (7.36x; more) | 9.5 KiB (2.36x; more) | 18.3 KiB (4.54x; more) | 90.5 KiB (22.43x; more) | 58.7 KiB (14.54x; more) | 8.4 KiB (2.09x; more) | - | 48.5 KiB (12.03x; more) | - | 48.7 KiB (12.09x; more) | 4.0 KiB (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(6%, 2 x A/A range), absolute floor 64 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 6.0%) | 1.4 KiB | 13.3 KiB (9.48x; more) | 5.4 KiB (3.82x; more) | 12.8 KiB (9.11x; more) | 48.4 KiB (34.41x; more) | 27.5 KiB (19.55x; more) | 5.5 KiB (3.92x; more) | - | 46.3 KiB (32.91x; more) | 3.8 KiB (2.72x; more) | 15.5 KiB (11.03x; more) | 1.4 KiB (1.00x; ncc) |
| bench-part-put (band 6.0%) | 2.7 KiB | 14.1 KiB (5.24x; more) | 6.8 KiB (2.53x; more) | 13.7 KiB (5.06x; more) | - | 27.0 KiB (9.98x; more) | 5.5 KiB (2.02x; more) | 8.6 KiB (3.18x; more) | 45.8 KiB (16.93x; more) | 3.6 KiB (1.34x; more) | 16.9 KiB (6.26x; more) | 2.7 KiB (1.00x; ncc) |
| bench-encode (band 6.0%) | 4.3 KiB | 15.6 KiB (3.66x; more) | 7.8 KiB (1.82x; more) | - | - | 30.3 KiB (7.09x; more) | - | - | - | 4.3 KiB (1.01x; ncc) | 17.9 KiB (4.18x; more) | 4.3 KiB (1.00x; ncc) |
| bench-body-1k (band 6.0%) | 2.6 KiB | 14.0 KiB (5.41x; more) | 5.4 KiB (2.07x; more) | 13.5 KiB (5.20x; more) | 66.1 KiB (25.47x; more) | 28.6 KiB (11.01x; more) | 5.0 KiB (1.93x; more) | - | 46.1 KiB (17.75x; more) | - | 16.1 KiB (6.21x; more) | 2.6 KiB (1.00x; ncc) |

### heap retained per 10,000 calls, second pass (forced GC)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 64.0 KiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 1343.0%) | 29.4 KiB | 196.0 KiB (6.67x; ncc) | 47.1 KiB (1.60x; ncc) | 58.5 KiB (1.99x; ncc) | 70.5 KiB (2.40x; ncc) | 107.6 KiB (3.66x; ncc) | 58.1 KiB (1.98x; ncc) | - | 50.4 KiB (1.72x; ncc) | 54.6 KiB (1.86x; ncc) | 94.5 KiB (3.21x; ncc) | 29.3 KiB (1.00x; ncc) |
| bench-part-put (band 452.6%) | 20.4 KiB | 1.9 KiB (0.09x; ncc) | -22.9 KiB (ncc) | 4.4 KiB (0.22x; ncc) | - | 60.3 KiB (2.96x; ncc) | 1016 B (0.05x; ncc) | 64.6 KiB (3.17x; ncc) | -16.7 KiB (ncc) | 3.8 KiB (0.18x; ncc) | 43.8 KiB (2.15x; ncc) | 37.3 KiB (1.83x; ncc) |
| bench-encode (band 2507.0%) | 15.4 KiB | 5.5 KiB (0.36x; ncc) | 34.1 KiB (2.22x; ncc) | - | - | 56.2 KiB (3.66x; ncc) | - | - | - | -7.2 KiB (ncc) | 22.5 KiB (1.46x; ncc) | -1.6 KiB (ncc) |
| bench-body-1k (band 3.3%) | 12.9 KiB | 61.9 KiB (4.79x; ncc) | 46.0 KiB (3.56x; ncc) | -43.1 KiB (ncc) | 14.0 KiB (1.08x; ncc) | 110.0 KiB (8.51x; ncc) | -8.3 KiB (ncc) | - | 16.9 KiB (1.30x; ncc) | - | 21.7 KiB (1.68x; ncc) | 12.9 KiB (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 64.0 KiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 3.0%) | 5.4 KiB | -3.3 KiB (ncc) | -354 B (ncc) | -1.8 KiB (ncc) | 1.3 KiB (0.23x; ncc) | -1.2 KiB (ncc) | -476 B (ncc) | - | -313 B (ncc) | -315 B (ncc) | -2.0 KiB (ncc) | 5.4 KiB (1.00x; ncc) |
| bench-part-put (band 3.0%) | 14.7 KiB | 396 B (0.03x; ncc) | 8.1 KiB (0.55x; ncc) | -5.0 KiB (ncc) | - | 397 B (0.03x; ncc) | 2.3 KiB (0.16x; ncc) | -1.2 KiB (ncc) | 317 B (0.02x; ncc) | 327 B (0.02x; ncc) | 3.1 KiB (0.21x; ncc) | 14.7 KiB (1.00x; ncc) |
| bench-encode (band 3.0%) | 2.5 KiB | 1.9 KiB (0.78x; ncc) | 21.0 KiB (8.51x; ncc) | - | - | 30.4 KiB (12.32x; ncc) | - | - | - | 30.9 KiB (12.55x; ncc) | -51 B (ncc) | 2.5 KiB (1.00x; ncc) |
| bench-body-1k (band 3.0%) | 5.0 KiB | -83 B (ncc) | 6.8 KiB (1.36x; ncc) | 8.4 KiB (1.69x; ncc) | 991 B (0.19x; ncc) | 2.0 KiB (0.41x; ncc) | -131 B (ncc) | - | -131 B (ncc) | - | -83 B (ncc) | 5.0 KiB (1.00x; ncc) |

### collections per 10,000 calls

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.00

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 3.0%) | 6.00 | 90.00 (15.00x; more) | 24.00 (4.00x; more) | 44.00 (7.33x; more) | 49.00 (8.17x; more) | 172 (28.67x; more) | 19.00 (3.17x; more) | - | 118 (19.67x; more) | 15.00 (2.50x; more) | 151 (25.17x; more) | 6.00 (1.00x; ncc) |
| bench-part-put (band 3.0%) | 10.00 | 47.00 (4.70x; more) | 31.00 (3.10x; more) | 49.00 (4.90x; more) | - | 91.00 (9.10x; more) | 22.00 (2.20x; more) | 89.00 (8.90x; more) | 122 (12.20x; more) | 14.00 (1.40x; ncc) | 77.00 (7.70x; more) | 10.00 (1.00x; ncc) |
| bench-encode (band 14.3%) | 14.00 | 48.00 (3.43x; more) | 33.00 (2.36x; more) | - | - | 95.00 (6.79x; more) | - | - | - | 18.00 (1.29x; ncc) | 79.00 (5.64x; more) | 14.00 (1.00x; ncc) |
| bench-body-1k (band 3.0%) | 10.00 | 44.00 (4.40x; more) | 23.00 (2.30x; more) | 45.00 (4.50x; more) | 62.00 (6.20x; more) | 87.00 (8.70x; more) | 20.00 (2.00x; more) | - | 119 (11.90x; more) | - | 74.00 (7.40x; more) | 10.00 (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.00

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 3.0%) | 3.00 | 25.00 (8.33x; more) | 12.00 (4.00x; more) | 23.00 (7.67x; more) | 81.00 (27.00x; more) | 46.00 (15.33x; more) | 14.00 (4.67x; more) | - | 79.00 (26.33x; more) | 9.00 (3.00x; more) | 29.00 (9.67x; more) | 3.00 (1.00x; ncc) |
| bench-part-put (band 3.0%) | 5.00 | 25.00 (5.00x; more) | 13.00 (2.60x; more) | 23.00 (4.60x; more) | - | 42.00 (8.40x; more) | 12.00 (2.40x; more) | 14.00 (2.80x; more) | 75.00 (15.00x; more) | 8.00 (1.60x; ncc) | 29.00 (5.80x; more) | 5.00 (1.00x; ncc) |
| bench-encode (band 3.0%) | 8.00 | 28.00 (3.50x; more) | 15.00 (1.88x; more) | - | - | 48.00 (6.00x; more) | - | - | - | 10.00 (1.25x; ncc) | 32.00 (4.00x; more) | 8.00 (1.00x; ncc) |
| bench-body-1k (band 3.0%) | 5.00 | 26.00 (5.20x; more) | 12.00 (2.40x; more) | 23.00 (4.60x; more) | 109 (21.80x; more) | 47.00 (9.40x; more) | 13.00 (2.60x; more) | - | 77.00 (15.40x; more) | - | 30.00 (6.00x; more) | 5.00 (1.00x; ncc) |

### GC pause per 10,000 calls

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 110.2%) | 0.37 ms | 16.44 ms (44.43x; more) | 3.33 ms (9.00x; more) | 16.18 ms (43.73x; more) | 28.86 ms (77.98x; more) | 37.75 ms (102.01x; more) | 17.17 ms (46.40x; more) | - | 8.66 ms (23.41x; more) | 1.82 ms (4.93x; ncc) | 42.88 ms (115.88x; more) | 0.31 ms (0.85x; ncc) |
| bench-part-put (band 30.1%) | 0.40 ms | 7.24 ms (18.08x; more) | 2.62 ms (6.55x; more) | 12.05 ms (30.09x; more) | - | 22.60 ms (56.42x; more) | 14.79 ms (36.92x; more) | 10.21 ms (25.49x; more) | 5.35 ms (13.35x; more) | 0.92 ms (2.29x; ncc) | 27.60 ms (68.91x; more) | 0.42 ms (1.04x; ncc) |
| bench-encode (band 88.4%) | 0.53 ms | 12.19 ms (23.06x; more) | 3.34 ms (6.31x; more) | - | - | 34.49 ms (65.24x; more) | - | - | - | 1.95 ms (3.69x; ncc) | 37.83 ms (71.57x; more) | 0.54 ms (1.02x; ncc) |
| bench-body-1k (band 41.3%) | 0.40 ms | 11.11 ms (27.85x; more) | 2.92 ms (7.31x; more) | 17.62 ms (44.18x; more) | 28.79 ms (72.18x; more) | 36.77 ms (92.17x; more) | 19.11 ms (47.90x; more) | - | 8.51 ms (21.34x; more) | - | 40.47 ms (101.44x; more) | 0.41 ms (1.03x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 243.1%) | 1.29 ms | 8.70 ms (6.76x; more) | 4.80 ms (3.73x; ncc) | 10.80 ms (8.39x; more) | 30.49 ms (23.70x; more) | 21.83 ms (16.97x; more) | 5.91 ms (4.60x; ncc) | - | 34.49 ms (26.81x; more) | 3.24 ms (2.52x; ncc) | 14.14 ms (10.99x; more) | 0.93 ms (0.72x; ncc) |
| bench-part-put (band 93.1%) | 1.74 ms | 8.17 ms (4.70x; more) | 4.90 ms (2.81x; ncc) | 9.37 ms (5.38x; more) | - | 13.89 ms (7.98x; more) | 4.95 ms (2.85x; ncc) | 6.12 ms (3.52x; more) | 33.29 ms (19.12x; more) | 3.26 ms (1.87x; ncc) | 10.99 ms (6.31x; more) | 1.77 ms (1.02x; ncc) |
| bench-encode (band 185.4%) | 2.53 ms | 6.30 ms (2.49x; ncc) | 5.39 ms (2.13x; ncc) | - | - | 15.03 ms (5.94x; more) | - | - | - | 3.32 ms (1.31x; ncc) | 13.57 ms (5.36x; more) | 2.31 ms (0.91x; ncc) |
| bench-body-1k (band 126.7%) | 1.56 ms | 5.08 ms (3.26x; ncc) | 4.04 ms (2.59x; ncc) | 8.58 ms (5.52x; more) | 38.52 ms (24.76x; more) | 14.77 ms (9.49x; more) | 4.86 ms (3.12x; ncc) | - | 34.24 ms (22.01x; more) | - | 13.20 ms (8.48x; more) | 1.68 ms (1.08x; ncc) |

### CPU time per call (user+system, whole process)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 0.10 µs

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 19.0%) | 2.32 µs | 46.73 µs (20.17x; more) | 8.55 µs (3.69x; more) | 14.85 µs (6.41x; more) | 65.67 µs (28.35x; more) | 85.02 µs (36.70x; more) | 13.95 µs (6.02x; more) | - | 76.77 µs (33.14x; more) | 5.70 µs (2.46x; more) | 76.91 µs (33.20x; more) | 2.24 µs (0.97x; ncc) |
| bench-part-put (band 5.4%) | 2.24 µs | 38.94 µs (17.38x; more) | 9.37 µs (4.18x; more) | 13.34 µs (5.95x; more) | - | 78.77 µs (35.16x; more) | 12.81 µs (5.72x; more) | 26.46 µs (11.81x; more) | 70.60 µs (31.52x; more) | 4.46 µs (1.99x; more) | 68.17 µs (30.43x; more) | 2.27 µs (1.02x; ncc) |
| bench-encode (band 28.9%) | 2.75 µs | 37.88 µs (13.79x; more) | 10.11 µs (3.68x; more) | - | - | 79.68 µs (29.00x; more) | - | - | - | 6.39 µs (2.33x; more) | 73.05 µs (26.59x; more) | 2.73 µs (0.99x; ncc) |
| bench-body-1k (band 8.5%) | 2.61 µs | 37.94 µs (14.51x; more) | 7.90 µs (3.02x; more) | 14.22 µs (5.44x; more) | 74.41 µs (28.46x; more) | 78.44 µs (30.00x; more) | 13.92 µs (5.32x; more) | - | 75.91 µs (29.03x; more) | - | 68.47 µs (26.19x; more) | 2.63 µs (1.01x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 0.10 µs

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 29.7%) | 1.91 µs | 25.83 µs (13.52x; more) | 10.50 µs (5.49x; more) | 14.85 µs (7.77x; more) | 44.66 µs (23.37x; more) | 69.91 µs (36.58x; more) | 7.19 µs (3.76x; more) | - | 30.99 µs (16.21x; more) | 6.83 µs (3.57x; more) | 65.12 µs (34.07x; more) | 1.97 µs (1.03x; ncc) |
| bench-part-put (band 34.3%) | 2.02 µs | 22.64 µs (11.19x; more) | 10.06 µs (4.98x; more) | 10.84 µs (5.36x; more) | - | 69.47 µs (34.35x; more) | 4.75 µs (2.35x; more) | 26.02 µs (12.87x; more) | 29.22 µs (14.45x; more) | 3.76 µs (1.86x; more) | 56.63 µs (28.00x; more) | 1.98 µs (0.98x; ncc) |
| bench-encode (band 40.6%) | 2.86 µs | 22.22 µs (7.78x; more) | 7.83 µs (2.74x; more) | - | - | 58.56 µs (20.50x; more) | - | - | - | 3.93 µs (1.37x; ncc) | 63.80 µs (22.33x; more) | 2.60 µs (0.91x; ncc) |
| bench-body-1k (band 17.8%) | 2.03 µs | 20.58 µs (10.12x; more) | 4.16 µs (2.05x; more) | 7.24 µs (3.56x; more) | 51.17 µs (25.15x; more) | 61.77 µs (30.36x; more) | 4.16 µs (2.05x; more) | - | 27.84 µs (13.68x; more) | - | 62.37 µs (30.65x; more) | 1.96 µs (0.96x; ncc) |

### peak RSS of the whole process

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.0 MiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 6.8%) | 83.1 MiB | 100.1 MiB (1.20x; more) | 81.8 MiB (0.98x; ncc) | 83.4 MiB (1.00x; ncc) | 138.5 MiB (1.67x; more) | 98.2 MiB (1.18x; more) | 85.1 MiB (1.02x; ncc) | 82.3 MiB (0.99x; ncc) | 83.9 MiB (1.01x; ncc) | 80.2 MiB (0.96x; ncc) | 97.5 MiB (1.17x; more) | 82.4 MiB (0.99x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.0 MiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 29.3%) | 68.9 MiB | 75.3 MiB (1.09x; ncc) | 84.6 MiB (1.23x; ncc) | 83.7 MiB (1.21x; ncc) | 85.6 MiB (1.24x; ncc) | 83.8 MiB (1.22x; ncc) | 77.4 MiB (1.12x; ncc) | 74.7 MiB (1.08x; ncc) | 72.6 MiB (1.05x; ncc) | 76.3 MiB (1.11x; ncc) | 71.1 MiB (1.03x; ncc) | 69.0 MiB (1.00x; ncc) |

### start-up cost: import + first signature (command time minus the no-library control)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 97.0%) | 2.33 ms | 19.39 ms (8.33x; more) | 2.24 ms (0.96x; ncc) | 11.55 ms (4.96x; more) | 8.28 ms (3.55x; more) | 18.99 ms (8.16x; more) | 17.07 ms (7.33x; more) | 8.19 ms (3.52x; more) | 3.63 ms (1.56x; ncc) | 2.16 ms (0.93x; ncc) | 17.87 ms (7.68x; more) | 2.15 ms (0.92x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 76.0%) | 1.66 ms | 2.58 ms (1.55x; ncc) | 2.21 ms (1.33x; ncc) | 9.66 ms (5.82x; more) | 3.24 ms (1.95x; ncc) | 3.42 ms (2.06x; ncc) | 14.35 ms (8.64x; more) | 3.31 ms (1.99x; ncc) | 2.16 ms (1.30x; ncc) | 1.40 ms (0.84x; ncc) | 2.91 ms (1.75x; ncc) | 1.82 ms (1.10x; ncc) |

### heap per cached signing key (slope 0 to 1,000 entries)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 5 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 8.2%) | 342 B | - | - | - | - | - | - | - | - | - | - | 342 B (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 5 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 4.2%) | 359 B | - | - | - | - | - | - | - | - | - | - | 357 B (0.99x; ncc) |
