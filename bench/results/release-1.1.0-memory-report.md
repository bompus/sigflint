Rows 2028, accepted 1800, rejected or error 0

ncc = no clear change: the ratio is the ratio of medians only (the gap is within twice the reporting band, the ranges overlap, or fewer than two rounds support it).

### heap bytes allocated per call

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(6%, 2 x A/A range), absolute floor 64 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 6.0%) | 2.4 KiB | 28.9 KiB (12.26x; more) | 9.4 KiB (3.98x; more) | 17.2 KiB (7.30x; more) | 69.9 KiB (29.61x; more) | 58.1 KiB (24.64x; more) | 7.9 KiB (3.36x; more) | - | 47.8 KiB (20.27x; more) | 5.3 KiB (2.23x; more) | 48.7 KiB (20.62x; more) | 3.3 KiB (1.41x; more) | 2.3 KiB (0.99x; ncc) |
| bench-part-put (band 6.0%) | 3.3 KiB | 32.1 KiB (9.70x; more) | 12.6 KiB (3.81x; more) | 19.3 KiB (5.83x; more) | - | 59.9 KiB (18.10x; more) | 9.1 KiB (2.74x; more) | 29.5 KiB (8.91x; more) | 49.8 KiB (15.03x; more) | 5.6 KiB (1.69x; more) | 51.1 KiB (15.43x; more) | 3.7 KiB (1.12x; ncc) | 3.3 KiB (1.00x; ncc) |
| bench-encode (band 6.0%) | 5.0 KiB | 32.2 KiB (6.41x; more) | 13.2 KiB (2.64x; more) | - | - | 63.2 KiB (12.57x; more) | - | - | 50.8 KiB (10.10x; more) | 6.3 KiB (1.25x; more) | 51.7 KiB (10.30x; more) | 4.7 KiB (0.93x; ncc) | 5.0 KiB (1.00x; ncc) |
| bench-body-1k (band 6.0%) | 3.7 KiB | 29.5 KiB (8.08x; more) | 9.4 KiB (2.58x; more) | 18.1 KiB (4.95x; more) | 89.4 KiB (24.47x; more) | 58.7 KiB (16.05x; more) | 8.2 KiB (2.25x; more) | - | 48.5 KiB (13.25x; more) | - | 49.1 KiB (13.43x; more) | 3.8 KiB (1.04x; ncc) | 3.7 KiB (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(6%, 2 x A/A range), absolute floor 64 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 6.0%) | 1.1 KiB | 12.1 KiB (10.91x; more) | 5.3 KiB (4.77x; more) | 11.7 KiB (10.60x; more) | 45.2 KiB (40.95x; more) | 25.8 KiB (23.34x; more) | 4.4 KiB (3.95x; more) | - | 42.9 KiB (38.86x; more) | 2.5 KiB (2.31x; more) | 14.0 KiB (12.68x; more) | 2.3 KiB (2.08x; more) | 1.1 KiB (1.00x; ncc) |
| bench-part-put (band 6.0%) | 2.1 KiB | 13.5 KiB (6.41x; more) | 6.1 KiB (2.90x; more) | 12.3 KiB (5.81x; more) | - | 25.5 KiB (12.07x; more) | 4.7 KiB (2.22x; more) | 8.7 KiB (4.12x; more) | 43.4 KiB (20.54x; more) | 2.7 KiB (1.27x; more) | 16.3 KiB (7.69x; more) | 2.4 KiB (1.14x; more) | 2.1 KiB (1.00x; ncc) |
| bench-encode (band 6.0%) | 4.0 KiB | 14.1 KiB (3.52x; more) | 6.7 KiB (1.67x; more) | - | - | 28.3 KiB (7.08x; more) | - | - | 44.4 KiB (11.11x; more) | 3.3 KiB (0.83x; less) | 16.9 KiB (4.23x; more) | 3.1 KiB (0.78x; less) | 4.0 KiB (1.00x; ncc) |
| bench-body-1k (band 6.0%) | 2.0 KiB | 14.2 KiB (6.98x; more) | 6.4 KiB (3.14x; more) | 13.1 KiB (6.47x; more) | 62.0 KiB (30.52x; more) | 27.3 KiB (13.45x; more) | 5.5 KiB (2.73x; more) | - | 44.5 KiB (21.90x; more) | - | 16.2 KiB (7.99x; more) | 4.1 KiB (2.04x; more) | 2.0 KiB (1.00x; ncc) |

### heap retained per 10,000 calls, second pass (forced GC)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 64.0 KiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 3.4%) | 46.8 KiB | 176.7 KiB (3.78x; more) | 66.1 KiB (1.41x; ncc) | 71.5 KiB (1.53x; ncc) | 52.9 KiB (1.13x; ncc) | 110.7 KiB (2.37x; ncc) | 57.5 KiB (1.23x; ncc) | - | 38.0 KiB (0.81x; ncc) | 45.7 KiB (0.98x; ncc) | 75.6 KiB (1.62x; ncc) | 24.6 KiB (0.53x; ncc) | 46.8 KiB (1.00x; ncc) |
| bench-part-put (band 3.0%) | 49.9 KiB | 1.3 KiB (0.03x; ncc) | -20.8 KiB (ncc) | 23.0 KiB (0.46x; ncc) | - | -4.6 KiB (ncc) | 7.6 KiB (0.15x; ncc) | 65.0 KiB (1.30x; ncc) | -24.7 KiB (ncc) | 24 B (0.00x; ncc) | 35.4 KiB (0.71x; ncc) | 9.8 KiB (0.20x; ncc) | 49.9 KiB (1.00x; ncc) |
| bench-encode (band 246.3%) | 10.0 KiB | -5.4 KiB (ncc) | -62.4 KiB (ncc) | - | - | 20.1 KiB (2.02x; ncc) | - | - | 3.3 KiB (0.33x; ncc) | 10.3 KiB (1.04x; ncc) | 28.1 KiB (2.82x; ncc) | 12.4 KiB (1.24x; ncc) | 9.9 KiB (1.00x; ncc) |
| bench-body-1k (band 54.4%) | 33.7 KiB | 48.6 KiB (1.44x; ncc) | 43.8 KiB (1.30x; ncc) | 27.4 KiB (0.81x; ncc) | 22.5 KiB (0.67x; ncc) | 85.4 KiB (2.54x; ncc) | 21.4 KiB (0.64x; ncc) | - | 37.3 KiB (1.11x; ncc) | - | 28.0 KiB (0.83x; ncc) | 12.5 KiB (0.37x; ncc) | 33.7 KiB (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 64.0 KiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 3.0%) | 10.9 KiB | -718 B (ncc) | 644 B (0.06x; ncc) | -1005 B (ncc) | 2.4 KiB (0.22x; ncc) | 3.4 KiB (0.31x; ncc) | 833 B (0.07x; ncc) | - | 988 B (0.09x; ncc) | 999 B (0.09x; ncc) | 1.0 KiB (0.09x; ncc) | 990 B (0.09x; ncc) | 10.9 KiB (1.00x; ncc) |
| bench-part-put (band 4.3%) | 2.7 KiB | 3.1 KiB (1.16x; ncc) | 7.3 KiB (2.70x; ncc) | 12.5 KiB (4.63x; ncc) | - | 800 B (0.29x; ncc) | 1.6 KiB (0.59x; ncc) | 645 B (0.23x; ncc) | 144 B (0.05x; ncc) | 144 B (0.05x; ncc) | 3.9 KiB (1.45x; ncc) | 7.4 KiB (2.74x; ncc) | 2.7 KiB (1.00x; ncc) |
| bench-encode (band 3.0%) | 2.4 KiB | -120 B (ncc) | 20.9 KiB (8.72x; ncc) | - | - | -120 B (ncc) | - | - | -200 B (ncc) | 24.7 KiB (10.29x; ncc) | -120 B (ncc) | -424 B (ncc) | 2.4 KiB (1.00x; ncc) |
| bench-body-1k (band 161.2%) | 6.4 KiB | 1.1 KiB (0.17x; ncc) | 6.9 KiB (1.08x; ncc) | 9.1 KiB (1.43x; ncc) | 332 B (0.05x; ncc) | 2.0 KiB (0.32x; ncc) | -11 B (ncc) | - | 2.2 KiB (0.35x; ncc) | - | 2.4 KiB (0.37x; ncc) | 5.0 KiB (0.79x; ncc) | 6.4 KiB (1.00x; ncc) |

### collections per 10,000 calls

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.00

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 33.3%) | 6.00 | 89.00 (14.83x; more) | 23.00 (3.83x; more) | 43.00 (7.17x; more) | 23.00 (3.83x; more) | 132 (22.00x; more) | 9.00 (1.50x; ncc) | - | 118 (19.67x; more) | 13.00 (2.17x; more) | 151 (25.17x; more) | 8.00 (1.33x; ncc) | 6.00 (1.00x; ncc) |
| bench-part-put (band 3.0%) | 8.00 | 46.00 (5.75x; more) | 31.00 (3.88x; more) | 48.00 (6.00x; more) | - | 91.00 (11.38x; more) | 11.00 (1.38x; ncc) | 89.00 (11.13x; more) | 122 (15.25x; more) | 13.00 (1.63x; more) | 78.00 (9.75x; more) | 9.00 (1.13x; ncc) | 8.00 (1.00x; ncc) |
| bench-encode (band 3.0%) | 12.00 | 47.00 (3.92x; more) | 32.00 (2.67x; more) | - | - | 95.00 (7.92x; more) | - | - | 125 (10.42x; more) | 16.00 (1.33x; ncc) | 79.00 (6.58x; more) | 12.00 (1.00x; ncc) | 12.00 (1.00x; ncc) |
| bench-body-1k (band 3.0%) | 9.00 | 44.00 (4.89x; more) | 23.00 (2.56x; more) | 45.00 (5.00x; more) | 29.00 (3.22x; more) | 87.00 (9.67x; more) | 10.00 (1.11x; ncc) | - | 59.00 (6.56x; more) | - | 74.00 (8.22x; more) | 9.00 (1.00x; ncc) | 9.00 (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.00

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 3.0%) | 1.00 | 13.00 (13.00x; more) | 6.00 (6.00x; more) | 11.00 (11.00x; more) | 44.00 (44.00x; more) | 25.00 (25.00x; more) | 6.00 (6.00x; more) | - | 43.00 (43.00x; more) | 3.00 (3.00x; ncc) | 16.00 (16.00x; more) | 2.00 (2.00x; ncc) | 1.00 (1.00x; ncc) |
| bench-part-put (band 3.0%) | 2.00 | 14.00 (7.00x; more) | 6.00 (3.00x; ncc) | 11.00 (5.50x; more) | - | 24.00 (12.00x; more) | 6.00 (3.00x; ncc) | 8.00 (4.00x; more) | 43.00 (21.50x; more) | 3.00 (1.50x; ncc) | 16.00 (8.00x; more) | 2.00 (1.00x; ncc) | 2.00 (1.00x; ncc) |
| bench-encode (band 3.0%) | 4.00 | 15.00 (3.75x; more) | 7.00 (1.75x; ncc) | - | - | 28.00 (7.00x; more) | - | - | 44.00 (11.00x; more) | 4.00 (1.00x; ncc) | 18.00 (4.50x; more) | 3.00 (0.75x; ncc) | 4.00 (1.00x; ncc) |
| bench-body-1k (band 3.0%) | 2.00 | 14.00 (7.00x; more) | 7.00 (3.50x; more) | 12.00 (6.00x; more) | 57.00 (28.50x; more) | 26.00 (13.00x; more) | 7.00 (3.50x; more) | - | 40.00 (20.00x; more) | - | 16.00 (8.00x; more) | 4.00 (2.00x; ncc) | 2.00 (1.00x; ncc) |

### GC pause per 10,000 calls

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 113.6%) | 0.29 ms | 9.99 ms (34.78x; more) | 2.11 ms (7.33x; ncc) | 11.47 ms (39.94x; more) | 22.69 ms (79.00x; more) | 31.90 ms (111.09x; more) | 12.98 ms (45.19x; more) | - | 4.52 ms (15.73x; more) | 0.85 ms (2.97x; ncc) | 38.13 ms (132.77x; more) | 0.40 ms (1.38x; ncc) | 0.45 ms (1.57x; ncc) |
| bench-part-put (band 32.9%) | 0.31 ms | 7.40 ms (23.75x; more) | 2.43 ms (7.79x; more) | 12.71 ms (40.76x; more) | - | 24.98 ms (80.13x; more) | 16.06 ms (51.52x; more) | 9.82 ms (31.50x; more) | 4.85 ms (15.56x; more) | 0.83 ms (2.67x; ncc) | 26.60 ms (85.33x; more) | 0.38 ms (1.23x; ncc) | 0.32 ms (1.02x; ncc) |
| bench-encode (band 79.1%) | 0.43 ms | 9.08 ms (21.20x; more) | 2.50 ms (5.84x; more) | - | - | 21.36 ms (49.90x; more) | - | - | 5.30 ms (12.38x; more) | 0.89 ms (2.09x; ncc) | 29.99 ms (70.06x; more) | 0.48 ms (1.13x; ncc) | 0.52 ms (1.21x; ncc) |
| bench-body-1k (band 17.0%) | 0.34 ms | 6.83 ms (20.03x; more) | 2.01 ms (5.90x; ncc) | 12.36 ms (36.24x; more) | 22.51 ms (65.99x; more) | 31.13 ms (91.26x; more) | 14.44 ms (42.34x; more) | - | 3.02 ms (8.84x; more) | - | 30.42 ms (89.17x; more) | 0.35 ms (1.04x; ncc) | 0.35 ms (1.02x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 132.7%) | 0.63 ms | 5.84 ms (9.28x; more) | 2.63 ms (4.18x; more) | 7.21 ms (11.44x; more) | 12.88 ms (20.45x; more) | 16.28 ms (25.83x; more) | 3.04 ms (4.83x; more) | - | 27.29 ms (43.31x; more) | 1.57 ms (2.49x; ncc) | 11.99 ms (19.03x; more) | 1.07 ms (1.70x; ncc) | 0.61 ms (0.97x; ncc) |
| bench-part-put (band 90.4%) | 1.14 ms | 4.51 ms (3.97x; more) | 2.20 ms (1.94x; ncc) | 6.44 ms (5.67x; more) | - | 12.53 ms (11.04x; more) | 3.27 ms (2.88x; more) | 4.39 ms (3.87x; more) | 23.42 ms (20.63x; more) | 1.27 ms (1.12x; ncc) | 11.24 ms (9.90x; more) | 0.98 ms (0.86x; ncc) | 1.52 ms (1.34x; ncc) |
| bench-encode (band 78.6%) | 1.45 ms | 4.99 ms (3.45x; more) | 2.60 ms (1.80x; ncc) | - | - | 11.43 ms (7.90x; more) | - | - | 26.15 ms (18.06x; more) | 1.76 ms (1.21x; ncc) | 10.08 ms (6.96x; more) | 1.67 ms (1.15x; ncc) | 1.28 ms (0.88x; ncc) |
| bench-body-1k (band 142.8%) | 0.66 ms | 4.82 ms (7.29x; more) | 3.33 ms (5.04x; more) | 6.25 ms (9.45x; more) | 12.56 ms (19.00x; more) | 13.59 ms (20.55x; more) | 3.55 ms (5.37x; more) | - | 26.37 ms (39.89x; more) | - | 10.31 ms (15.60x; more) | 1.78 ms (2.69x; ncc) | 0.98 ms (1.49x; ncc) |

### CPU time per call (user+system, whole process)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 0.10 µs

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 65.0%) | 2.42 µs | 34.18 µs (14.10x; more) | 7.54 µs (3.11x; more) | 12.97 µs (5.35x; more) | 61.41 µs (25.33x; more) | 78.86 µs (32.53x; more) | 12.71 µs (5.24x; more) | - | 77.13 µs (31.82x; more) | 3.92 µs (1.62x; ncc) | 72.85 µs (30.05x; more) | 2.70 µs (1.11x; ncc) | 2.64 µs (1.09x; ncc) |
| bench-part-put (band 10.7%) | 2.21 µs | 32.38 µs (14.62x; more) | 9.33 µs (4.21x; more) | 12.92 µs (5.84x; more) | - | 70.18 µs (31.70x; more) | 12.99 µs (5.86x; more) | 26.37 µs (11.91x; more) | 71.04 µs (32.08x; more) | 3.57 µs (1.61x; more) | 67.07 µs (30.29x; more) | 2.56 µs (1.16x; ncc) | 2.18 µs (0.99x; ncc) |
| bench-encode (band 11.7%) | 3.36 µs | 32.81 µs (9.76x; more) | 10.06 µs (2.99x; more) | - | - | 75.46 µs (22.44x; more) | - | - | 73.24 µs (21.78x; more) | 5.04 µs (1.50x; more) | 67.04 µs (19.94x; more) | 3.12 µs (0.93x; ncc) | 3.30 µs (0.98x; ncc) |
| bench-body-1k (band 27.4%) | 2.77 µs | 31.57 µs (11.41x; more) | 7.63 µs (2.76x; more) | 13.14 µs (4.75x; more) | 69.17 µs (25.00x; more) | 72.68 µs (26.27x; more) | 13.53 µs (4.89x; more) | - | 73.14 µs (26.43x; more) | - | 64.89 µs (23.45x; more) | 3.16 µs (1.14x; ncc) | 2.75 µs (0.99x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 0.10 µs

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 55.5%) | 1.94 µs | 29.17 µs (15.01x; more) | 9.62 µs (4.95x; more) | 12.70 µs (6.54x; more) | 42.47 µs (21.86x; more) | 78.24 µs (40.26x; more) | 5.82 µs (3.00x; more) | - | 29.64 µs (15.25x; more) | 5.47 µs (2.81x; more) | 68.66 µs (35.33x; more) | 2.63 µs (1.35x; ncc) | 2.09 µs (1.08x; ncc) |
| bench-part-put (band 30.4%) | 1.99 µs | 26.20 µs (13.16x; more) | 9.36 µs (4.70x; more) | 9.26 µs (4.65x; more) | - | 73.32 µs (36.84x; more) | 4.05 µs (2.04x; more) | 27.15 µs (13.64x; more) | 26.70 µs (13.41x; more) | 2.81 µs (1.41x; ncc) | 56.52 µs (28.39x; more) | 1.56 µs (0.78x; ncc) | 2.07 µs (1.04x; ncc) |
| bench-encode (band 84.2%) | 2.34 µs | 27.76 µs (11.87x; more) | 6.78 µs (2.90x; more) | - | - | 64.48 µs (27.58x; more) | - | - | 25.23 µs (10.79x; more) | 2.84 µs (1.21x; ncc) | 53.56 µs (22.91x; more) | 2.29 µs (0.98x; ncc) | 2.33 µs (1.00x; ncc) |
| bench-body-1k (band 10.0%) | 1.60 µs | 21.61 µs (13.53x; more) | 3.88 µs (2.43x; more) | 6.45 µs (4.04x; more) | 44.48 µs (27.86x; more) | 69.12 µs (43.28x; more) | 3.83 µs (2.40x; more) | - | 25.73 µs (16.11x; more) | - | 52.40 µs (32.81x; more) | 2.17 µs (1.36x; more) | 1.63 µs (1.02x; ncc) |

### peak RSS of the whole process

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.0 MiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 3.0%) | 81.6 MiB | 100.3 MiB (1.23x; more) | 83.2 MiB (1.02x; ncc) | 86.9 MiB (1.06x; more) | 211.1 MiB (2.59x; more) | 99.1 MiB (1.21x; more) | 96.1 MiB (1.18x; more) | 83.0 MiB (1.02x; ncc) | 94.2 MiB (1.15x; more) | 81.3 MiB (1.00x; ncc) | 98.3 MiB (1.20x; more) | 82.7 MiB (1.01x; ncc) | 81.9 MiB (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.0 MiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 5.2%) | 81.6 MiB | 82.1 MiB (1.01x; ncc) | 91.4 MiB (1.12x; more) | 90.3 MiB (1.11x; more) | 92.4 MiB (1.13x; more) | 90.0 MiB (1.10x; ncc) | 84.2 MiB (1.03x; ncc) | 82.2 MiB (1.01x; ncc) | 80.0 MiB (0.98x; ncc) | 86.9 MiB (1.07x; ncc) | 77.2 MiB (0.95x; ncc) | 80.0 MiB (0.98x; ncc) | 81.6 MiB (1.00x; ncc) |

### start-up cost: import + first signature (command time minus the no-library control)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 114.1%) | 3.63 ms | 23.35 ms (6.43x; more) | 3.97 ms (1.09x; ncc) | 14.80 ms (4.07x; more) | 8.19 ms (2.25x; ncc) | 23.98 ms (6.60x; more) | 17.43 ms (4.80x; more) | 8.28 ms (2.28x; ncc) | 1.64 ms (0.45x; ncc) | 2.79 ms (0.77x; ncc) | 19.16 ms (5.27x; more) | 6.67 ms (1.84x; ncc) | 3.44 ms (0.95x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 59.8%) | 1.47 ms | 2.51 ms (1.71x; ncc) | 4.18 ms (2.84x; more) | 11.41 ms (7.75x; more) | 3.17 ms (2.15x; ncc) | 3.40 ms (2.31x; ncc) | 14.81 ms (10.07x; more) | 3.23 ms (2.20x; ncc) | 1.62 ms (1.10x; ncc) | 3.00 ms (2.04x; ncc) | 2.58 ms (1.76x; ncc) | 3.78 ms (2.57x; more) | 1.80 ms (1.23x; ncc) |

### heap per cached signing key (slope 0 to 1,000 entries)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 5 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 3.0%) | 361 B | - | - | - | - | - | - | - | - | - | - | - | 361 B (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 5 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 3.0%) | 266 B | - | - | - | - | - | - | - | - | - | - | - | 266 B (1.00x; ncc) |
