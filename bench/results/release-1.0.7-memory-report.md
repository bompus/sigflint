Rows 2695, accepted 2320, rejected or error 0

ncc = no clear change: the ratio is the ratio of medians only (the gap is within twice the reporting band, the ranges overlap, or fewer than two rounds support it).

### heap bytes allocated per call

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(6%, 2 x A/A range), absolute floor 64 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 6.0%) | 2.6 KiB | 29.3 KiB (11.44x; more) | 9.8 KiB (3.81x; more) | 17.9 KiB (6.97x; more) | 70.3 KiB (27.41x; more) | 58.1 KiB (22.67x; more) | 8.3 KiB (3.25x; more) | - | 47.9 KiB (18.70x; more) | 6.2 KiB (2.43x; more) | 48.7 KiB (19.00x; more) | 2.6 KiB (1.00x; ncc) |
| bench-part-put (band 6.0%) | 4.0 KiB | 32.1 KiB (8.13x; more) | 12.5 KiB (3.17x; more) | 20.0 KiB (5.06x; more) | - | 60.0 KiB (15.17x; more) | 8.9 KiB (2.25x; more) | 29.5 KiB (7.46x; more) | 49.3 KiB (12.47x; more) | 6.2 KiB (1.57x; more) | 50.8 KiB (12.85x; more) | 4.0 KiB (1.00x; ncc) |
| bench-encode (band 6.0%) | 5.5 KiB | 32.8 KiB (5.96x; more) | 13.5 KiB (2.45x; more) | - | - | 63.2 KiB (11.48x; more) | - | - | - | 7.1 KiB (1.29x; more) | 51.8 KiB (9.42x; more) | 5.5 KiB (1.00x; ncc) |
| bench-body-1k (band 6.0%) | 4.0 KiB | 29.7 KiB (7.37x; more) | 9.6 KiB (2.37x; more) | 18.3 KiB (4.54x; more) | 90.5 KiB (22.43x; more) | 58.7 KiB (14.54x; more) | 8.4 KiB (2.09x; more) | - | 48.5 KiB (12.03x; more) | - | 48.8 KiB (12.09x; more) | 4.0 KiB (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(6%, 2 x A/A range), absolute floor 64 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 6.0%) | 1.4 KiB | 13.3 KiB (9.51x; more) | 5.4 KiB (3.83x; more) | 12.8 KiB (9.13x; more) | 48.3 KiB (34.48x; more) | 27.5 KiB (19.60x; more) | 5.5 KiB (3.93x; more) | - | 46.2 KiB (32.97x; more) | 3.8 KiB (2.73x; more) | 15.5 KiB (11.05x; more) | 1.4 KiB (1.00x; ncc) |
| bench-part-put (band 6.0%) | 2.7 KiB | 14.2 KiB (5.23x; more) | 6.8 KiB (2.52x; more) | 13.7 KiB (5.05x; more) | - | 26.4 KiB (9.78x; more) | 5.5 KiB (2.02x; more) | 8.6 KiB (3.18x; more) | 45.8 KiB (16.92x; more) | 3.6 KiB (1.34x; more) | 16.9 KiB (6.26x; more) | 2.7 KiB (1.00x; ncc) |
| bench-encode (band 6.0%) | 4.3 KiB | 15.7 KiB (3.67x; more) | 7.8 KiB (1.82x; more) | - | - | 30.4 KiB (7.11x; more) | - | - | - | 4.3 KiB (1.01x; ncc) | 17.4 KiB (4.08x; more) | 4.3 KiB (1.00x; ncc) |
| bench-body-1k (band 6.0%) | 2.6 KiB | 14.0 KiB (5.43x; more) | 5.4 KiB (2.08x; more) | 13.5 KiB (5.21x; more) | 66.1 KiB (25.53x; more) | 28.6 KiB (11.05x; more) | 5.0 KiB (1.94x; more) | - | 46.1 KiB (17.80x; more) | - | 16.1 KiB (6.23x; more) | 2.6 KiB (1.00x; ncc) |

### heap retained per 10,000 calls, second pass (forced GC)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 64.0 KiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 1497.1%) | 31.6 KiB | 191.2 KiB (6.05x; ncc) | 46.6 KiB (1.47x; ncc) | 58.2 KiB (1.84x; ncc) | 72.0 KiB (2.28x; ncc) | 107.4 KiB (3.39x; ncc) | 58.2 KiB (1.84x; ncc) | - | 49.6 KiB (1.57x; ncc) | 48.5 KiB (1.53x; ncc) | 94.8 KiB (3.00x; ncc) | 29.5 KiB (0.93x; ncc) |
| bench-part-put (band 38.8%) | 46.0 KiB | 1.9 KiB (0.04x; ncc) | -27.1 KiB (ncc) | 14.6 KiB (0.32x; ncc) | - | 60.2 KiB (1.31x; ncc) | 1016 B (0.02x; ncc) | 64.7 KiB (1.41x; ncc) | -24.4 KiB (ncc) | 3.7 KiB (0.08x; ncc) | 43.4 KiB (0.94x; ncc) | 46.0 KiB (1.00x; ncc) |
| bench-encode (band 3035.2%) | 15.6 KiB | 6.3 KiB (0.40x; ncc) | 34.9 KiB (2.24x; ncc) | - | - | 56.2 KiB (3.61x; ncc) | - | - | - | -7.2 KiB (ncc) | 22.5 KiB (1.44x; ncc) | -1.4 KiB (ncc) |
| bench-body-1k (band 3.6%) | 13.0 KiB | 61.1 KiB (4.71x; ncc) | 45.7 KiB (3.52x; ncc) | -30.4 KiB (ncc) | 14.0 KiB (1.08x; ncc) | 110.1 KiB (8.49x; ncc) | -8.3 KiB (ncc) | - | 21.7 KiB (1.67x; ncc) | - | 21.7 KiB (1.67x; ncc) | 13.0 KiB (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 64.0 KiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 3.0%) | 5.4 KiB | -4.5 KiB (ncc) | 603 B (0.11x; ncc) | -998 B (ncc) | 1.3 KiB (0.24x; ncc) | -1.2 KiB (ncc) | -476 B (ncc) | - | -313 B (ncc) | -315 B (ncc) | -1.3 KiB (ncc) | 5.4 KiB (1.00x; ncc) |
| bench-part-put (band 22.1%) | 14.7 KiB | 397 B (0.03x; ncc) | 8.1 KiB (0.55x; ncc) | 92 B (0.01x; ncc) | - | 397 B (0.03x; ncc) | 2.3 KiB (0.16x; ncc) | -1.2 KiB (ncc) | 317 B (0.02x; ncc) | 327 B (0.02x; ncc) | 2.5 KiB (0.17x; ncc) | 14.7 KiB (1.00x; ncc) |
| bench-encode (band 3.0%) | 2.5 KiB | 1.6 KiB (0.66x; ncc) | 20.9 KiB (8.49x; ncc) | - | - | 29.6 KiB (11.99x; ncc) | - | - | - | 31.1 KiB (12.62x; ncc) | -51 B (ncc) | 2.5 KiB (1.00x; ncc) |
| bench-body-1k (band 3.0%) | 5.0 KiB | -83 B (ncc) | 6.7 KiB (1.36x; ncc) | 12.8 KiB (2.59x; ncc) | 991 B (0.19x; ncc) | 2.0 KiB (0.41x; ncc) | -131 B (ncc) | - | -132 B (ncc) | - | -1.7 KiB (ncc) | 5.0 KiB (1.00x; ncc) |

### collections per 10,000 calls

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.00

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 3.0%) | 6.00 | 90.00 (15.00x; more) | 24.00 (4.00x; more) | 45.00 (7.50x; more) | 49.00 (8.17x; more) | 172 (28.67x; more) | 19.00 (3.17x; more) | - | 118 (19.67x; more) | 15.00 (2.50x; more) | 151 (25.17x; more) | 6.00 (1.00x; ncc) |
| bench-part-put (band 3.0%) | 10.00 | 47.00 (4.70x; more) | 31.00 (3.10x; more) | 49.00 (4.90x; more) | - | 91.00 (9.10x; more) | 22.00 (2.20x; more) | 89.00 (8.90x; more) | 122 (12.20x; more) | 14.00 (1.40x; ncc) | 77.00 (7.70x; more) | 10.00 (1.00x; ncc) |
| bench-encode (band 14.3%) | 14.00 | 48.00 (3.43x; more) | 33.00 (2.36x; more) | - | - | 95.00 (6.79x; more) | - | - | - | 18.00 (1.29x; ncc) | 79.00 (5.64x; more) | 14.00 (1.00x; ncc) |
| bench-body-1k (band 3.0%) | 10.00 | 44.00 (4.40x; more) | 23.00 (2.30x; more) | 45.00 (4.50x; more) | 62.00 (6.20x; more) | 87.00 (8.70x; more) | 20.00 (2.00x; more) | - | 119 (11.90x; more) | - | 74.00 (7.40x; more) | 10.00 (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.00

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 3.0%) | 3.00 | 25.00 (8.33x; more) | 12.00 (4.00x; more) | 23.00 (7.67x; more) | 81.00 (27.00x; more) | 46.00 (15.33x; more) | 14.00 (4.67x; more) | - | 79.00 (26.33x; more) | 9.00 (3.00x; more) | 29.00 (9.67x; more) | 3.00 (1.00x; ncc) |
| bench-part-put (band 3.0%) | 5.00 | 25.00 (5.00x; more) | 13.00 (2.60x; more) | 22.00 (4.40x; more) | - | 42.00 (8.40x; more) | 12.00 (2.40x; more) | 14.00 (2.80x; more) | 75.00 (15.00x; more) | 8.00 (1.60x; ncc) | 29.00 (5.80x; more) | 5.00 (1.00x; ncc) |
| bench-encode (band 3.0%) | 8.00 | 28.00 (3.50x; more) | 15.00 (1.88x; more) | - | - | 48.00 (6.00x; more) | - | - | - | 10.00 (1.25x; ncc) | 32.00 (4.00x; more) | 8.00 (1.00x; ncc) |
| bench-body-1k (band 3.0%) | 5.00 | 26.00 (5.20x; more) | 12.00 (2.40x; more) | 23.00 (4.60x; more) | 109 (21.80x; more) | 46.00 (9.20x; more) | 13.00 (2.60x; more) | - | 77.00 (15.40x; more) | - | 30.00 (6.00x; more) | 5.00 (1.00x; ncc) |

### GC pause per 10,000 calls

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 161.7%) | 0.34 ms | 14.75 ms (43.71x; more) | 3.34 ms (9.89x; more) | 17.44 ms (51.68x; more) | 29.49 ms (87.35x; more) | 39.29 ms (116.38x; more) | 18.26 ms (54.09x; more) | - | 7.92 ms (23.46x; more) | 1.78 ms (5.29x; ncc) | 47.98 ms (142.12x; more) | 0.33 ms (0.99x; ncc) |
| bench-part-put (band 117.3%) | 0.46 ms | 7.90 ms (17.27x; more) | 2.52 ms (5.50x; more) | 10.94 ms (23.90x; more) | - | 30.59 ms (66.86x; more) | 12.46 ms (27.23x; more) | 9.35 ms (20.45x; more) | 5.34 ms (11.67x; more) | 0.89 ms (1.95x; ncc) | 32.01 ms (69.97x; more) | 0.44 ms (0.95x; ncc) |
| bench-encode (band 55.7%) | 0.52 ms | 13.34 ms (25.73x; more) | 3.36 ms (6.47x; more) | - | - | 36.59 ms (70.58x; more) | - | - | - | 1.94 ms (3.73x; ncc) | 41.57 ms (80.17x; more) | 0.50 ms (0.96x; ncc) |
| bench-body-1k (band 62.4%) | 0.44 ms | 11.06 ms (24.94x; more) | 2.92 ms (6.58x; more) | 16.82 ms (37.92x; more) | 30.02 ms (67.70x; more) | 35.53 ms (80.13x; more) | 19.05 ms (42.96x; more) | - | 8.18 ms (18.44x; more) | - | 43.83 ms (98.83x; more) | 0.41 ms (0.92x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 90.8%) | 1.10 ms | 7.91 ms (7.19x; more) | 4.67 ms (4.24x; more) | 10.09 ms (9.18x; more) | 31.08 ms (28.26x; more) | 18.09 ms (16.45x; more) | 6.35 ms (5.77x; more) | - | 34.12 ms (31.03x; more) | 3.37 ms (3.06x; more) | 14.34 ms (13.04x; more) | 1.16 ms (1.06x; ncc) |
| bench-part-put (band 70.0%) | 1.46 ms | 8.22 ms (5.63x; more) | 5.04 ms (3.45x; more) | 9.53 ms (6.54x; more) | - | 15.92 ms (10.91x; more) | 4.76 ms (3.27x; more) | 7.07 ms (4.85x; more) | 33.26 ms (22.80x; more) | 2.79 ms (1.92x; ncc) | 14.75 ms (10.11x; more) | 1.49 ms (1.02x; ncc) |
| bench-encode (band 75.1%) | 2.50 ms | 6.45 ms (2.58x; more) | 5.15 ms (2.06x; ncc) | - | - | 15.91 ms (6.37x; more) | - | - | - | 3.57 ms (1.43x; ncc) | 12.56 ms (5.03x; more) | 2.44 ms (0.98x; ncc) |
| bench-body-1k (band 152.4%) | 1.48 ms | 6.85 ms (4.64x; more) | 3.63 ms (2.46x; ncc) | 8.47 ms (5.73x; more) | 40.66 ms (27.53x; more) | 21.35 ms (14.45x; more) | 4.87 ms (3.30x; ncc) | - | 32.82 ms (22.22x; more) | - | 11.27 ms (7.63x; more) | 1.62 ms (1.09x; ncc) |

### CPU time per call (user+system, whole process)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 0.10 µs

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 33.8%) | 2.23 µs | 46.96 µs (21.09x; more) | 8.80 µs (3.95x; more) | 14.98 µs (6.73x; more) | 66.22 µs (29.75x; more) | 85.77 µs (38.53x; more) | 13.80 µs (6.20x; more) | - | 77.99 µs (35.04x; more) | 5.47 µs (2.46x; more) | 77.02 µs (34.60x; more) | 2.34 µs (1.05x; ncc) |
| bench-part-put (band 5.7%) | 2.29 µs | 40.53 µs (17.67x; more) | 9.45 µs (4.12x; more) | 13.36 µs (5.82x; more) | - | 75.48 µs (32.90x; more) | 12.35 µs (5.38x; more) | 26.59 µs (11.59x; more) | 73.45 µs (32.01x; more) | 4.52 µs (1.97x; more) | 68.45 µs (29.84x; more) | 2.29 µs (1.00x; ncc) |
| bench-encode (band 34.6%) | 2.74 µs | 39.48 µs (14.38x; more) | 10.17 µs (3.71x; more) | - | - | 79.19 µs (28.85x; more) | - | - | - | 6.43 µs (2.34x; more) | 72.62 µs (26.46x; more) | 2.70 µs (0.99x; ncc) |
| bench-body-1k (band 12.1%) | 2.66 µs | 37.95 µs (14.28x; more) | 7.89 µs (2.97x; more) | 14.16 µs (5.33x; more) | 74.59 µs (28.07x; more) | 79.53 µs (29.93x; more) | 13.89 µs (5.23x; more) | - | 76.26 µs (28.70x; more) | - | 70.32 µs (26.47x; more) | 2.60 µs (0.98x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 0.10 µs

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 16.8%) | 1.93 µs | 27.73 µs (14.38x; more) | 10.64 µs (5.52x; more) | 15.04 µs (7.80x; more) | 44.49 µs (23.08x; more) | 63.97 µs (33.18x; more) | 7.59 µs (3.94x; more) | - | 30.94 µs (16.05x; more) | 6.98 µs (3.62x; more) | 64.12 µs (33.26x; more) | 1.95 µs (1.01x; ncc) |
| bench-part-put (band 14.5%) | 1.97 µs | 22.86 µs (11.60x; more) | 10.08 µs (5.11x; more) | 10.68 µs (5.42x; more) | - | 66.59 µs (33.79x; more) | 4.68 µs (2.38x; more) | 26.35 µs (13.37x; more) | 28.98 µs (14.70x; more) | 3.67 µs (1.86x; more) | 62.95 µs (31.94x; more) | 1.98 µs (1.00x; ncc) |
| bench-encode (band 57.7%) | 2.89 µs | 24.07 µs (8.34x; more) | 7.87 µs (2.73x; more) | - | - | 61.52 µs (21.30x; more) | - | - | - | 3.79 µs (1.31x; ncc) | 60.71 µs (21.02x; more) | 2.44 µs (0.85x; ncc) |
| bench-body-1k (band 15.5%) | 2.01 µs | 20.51 µs (10.20x; more) | 4.18 µs (2.08x; more) | 7.45 µs (3.70x; more) | 52.41 µs (26.07x; more) | 67.77 µs (33.70x; more) | 4.13 µs (2.06x; more) | - | 27.98 µs (13.91x; more) | - | 54.58 µs (27.14x; more) | 2.02 µs (1.00x; ncc) |

### peak RSS of the whole process

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.0 MiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 3.8%) | 82.3 MiB | 100.5 MiB (1.22x; more) | 81.9 MiB (1.00x; ncc) | 83.6 MiB (1.02x; ncc) | 138.6 MiB (1.68x; more) | 98.3 MiB (1.19x; more) | 84.8 MiB (1.03x; ncc) | 82.5 MiB (1.00x; ncc) | 84.6 MiB (1.03x; ncc) | 81.1 MiB (0.99x; ncc) | 97.5 MiB (1.19x; more) | 82.5 MiB (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.0 MiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 3.5%) | 65.9 MiB | 71.7 MiB (1.09x; more) | 81.1 MiB (1.23x; more) | 79.4 MiB (1.20x; more) | 82.0 MiB (1.24x; more) | 80.3 MiB (1.22x; more) | 74.4 MiB (1.13x; more) | 71.9 MiB (1.09x; more) | 70.3 MiB (1.07x; ncc) | 73.6 MiB (1.12x; more) | 68.0 MiB (1.03x; ncc) | 66.1 MiB (1.00x; ncc) |

### start-up cost: import + first signature (command time minus the no-library control)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 165.0%) | 1.93 ms | 18.72 ms (9.69x; more) | 2.09 ms (1.08x; ncc) | 11.32 ms (5.86x; more) | 7.78 ms (4.03x; ncc) | 18.94 ms (9.80x; more) | 16.75 ms (8.67x; more) | 7.66 ms (3.96x; ncc) | 2.74 ms (1.42x; ncc) | 1.25 ms (0.65x; ncc) | 17.79 ms (9.21x; more) | 2.09 ms (1.08x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 74.1%) | 1.76 ms | 2.24 ms (1.27x; ncc) | 2.13 ms (1.21x; ncc) | 9.56 ms (5.44x; more) | 3.09 ms (1.76x; ncc) | 3.35 ms (1.90x; ncc) | 14.03 ms (7.98x; more) | 3.41 ms (1.94x; ncc) | 2.02 ms (1.15x; ncc) | 1.41 ms (0.80x; ncc) | 3.08 ms (1.75x; ncc) | 1.73 ms (0.99x; ncc) |

### heap per cached signing key (slope 0 to 1,000 entries)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 5 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 3.0%) | 342 B | - | - | - | - | - | - | - | - | - | - | 342 B (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 5 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 3.4%) | 360 B | - | - | - | - | - | - | - | - | - | - | 358 B (0.99x; ncc) |
