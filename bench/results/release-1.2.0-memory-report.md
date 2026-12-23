Rows 2028, accepted 1800, rejected or error 0

ncc = no clear change: the ratio is the ratio of medians only (the gap is within twice the reporting band, the ranges overlap, or fewer than two rounds support it).

### heap bytes allocated per call

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(6%, 2 x A/A range), absolute floor 64 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 6.0%) | 2.4 KiB | 28.9 KiB (12.26x; more) | 9.4 KiB (3.98x; more) | 17.2 KiB (7.30x; more) | 69.9 KiB (29.61x; more) | 58.1 KiB (24.64x; more) | 7.9 KiB (3.36x; more) | - | 47.8 KiB (20.27x; more) | 5.3 KiB (2.23x; more) | 48.6 KiB (20.62x; more) | 3.3 KiB (1.41x; more) | 2.4 KiB (1.00x; ncc) |
| bench-part-put (band 6.0%) | 3.3 KiB | 32.1 KiB (9.69x; more) | 12.6 KiB (3.81x; more) | 19.3 KiB (5.83x; more) | - | 60.0 KiB (18.10x; more) | 9.1 KiB (2.74x; more) | 29.5 KiB (8.91x; more) | 49.8 KiB (15.03x; more) | 5.6 KiB (1.69x; more) | 51.1 KiB (15.43x; more) | 3.7 KiB (1.12x; ncc) | 3.3 KiB (1.00x; ncc) |
| bench-encode (band 6.0%) | 5.0 KiB | 32.2 KiB (6.41x; more) | 13.2 KiB (2.63x; more) | - | - | 63.2 KiB (12.57x; more) | - | - | 50.8 KiB (10.10x; more) | 6.3 KiB (1.25x; more) | 51.7 KiB (10.30x; more) | 4.7 KiB (0.93x; ncc) | 5.0 KiB (1.00x; ncc) |
| bench-body-1k (band 6.0%) | 3.7 KiB | 29.6 KiB (8.07x; more) | 9.4 KiB (2.57x; more) | 18.1 KiB (4.93x; more) | 89.4 KiB (24.41x; more) | 58.7 KiB (16.01x; more) | 8.2 KiB (2.25x; more) | - | 48.4 KiB (13.22x; more) | - | 49.1 KiB (13.40x; more) | 3.8 KiB (1.04x; ncc) | 3.7 KiB (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(6%, 2 x A/A range), absolute floor 64 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 6.0%) | 1.1 KiB | 12.1 KiB (10.91x; more) | 5.3 KiB (4.77x; more) | 11.7 KiB (10.61x; more) | 45.2 KiB (40.95x; more) | 25.8 KiB (23.34x; more) | 4.4 KiB (3.95x; more) | - | 42.9 KiB (38.85x; more) | 2.5 KiB (2.31x; more) | 14.0 KiB (12.68x; more) | 2.3 KiB (2.07x; more) | 1.1 KiB (1.00x; ncc) |
| bench-part-put (band 6.0%) | 2.1 KiB | 13.5 KiB (6.40x; more) | 6.1 KiB (2.90x; more) | 12.3 KiB (5.80x; more) | - | 25.5 KiB (12.04x; more) | 4.7 KiB (2.21x; more) | 8.7 KiB (4.11x; more) | 43.4 KiB (20.49x; more) | 2.7 KiB (1.26x; more) | 15.5 KiB (7.30x; more) | 2.4 KiB (1.14x; more) | 2.1 KiB (1.00x; ncc) |
| bench-encode (band 6.0%) | 4.0 KiB | 14.1 KiB (3.52x; more) | 6.7 KiB (1.67x; more) | - | - | 29.3 KiB (7.31x; more) | - | - | 44.5 KiB (11.11x; more) | 3.3 KiB (0.83x; less) | 16.9 KiB (4.22x; more) | 3.1 KiB (0.77x; less) | 4.0 KiB (1.00x; ncc) |
| bench-body-1k (band 6.0%) | 2.0 KiB | 14.2 KiB (6.96x; more) | 6.4 KiB (3.14x; more) | 13.1 KiB (6.45x; more) | 61.9 KiB (30.43x; more) | 27.3 KiB (13.42x; more) | 5.5 KiB (2.72x; more) | - | 44.5 KiB (21.87x; more) | - | 16.2 KiB (7.97x; more) | 4.1 KiB (2.04x; more) | 2.0 KiB (1.00x; ncc) |

### heap retained per 10,000 calls, second pass (forced GC)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 64.0 KiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 29.5%) | 54.2 KiB | 176.5 KiB (3.26x; ncc) | 60.6 KiB (1.12x; ncc) | 55.9 KiB (1.03x; ncc) | 52.9 KiB (0.98x; ncc) | 110.8 KiB (2.04x; ncc) | 64.4 KiB (1.19x; ncc) | - | 37.6 KiB (0.69x; ncc) | 38.4 KiB (0.71x; ncc) | 82.1 KiB (1.51x; ncc) | 24.6 KiB (0.45x; ncc) | 46.2 KiB (0.85x; ncc) |
| bench-part-put (band 29.4%) | 50.8 KiB | 1.3 KiB (0.03x; ncc) | -20.7 KiB (ncc) | 20.8 KiB (0.41x; ncc) | - | -4.7 KiB (ncc) | 7.6 KiB (0.15x; ncc) | 64.9 KiB (1.28x; ncc) | -24.7 KiB (ncc) | 128 B (0.00x; ncc) | 27.1 KiB (0.53x; ncc) | 9.7 KiB (0.19x; ncc) | 50.6 KiB (1.00x; ncc) |
| bench-encode (band 22.2%) | 10.9 KiB | -5.3 KiB (ncc) | -62.1 KiB (ncc) | - | - | 18.7 KiB (1.72x; ncc) | - | - | 3.3 KiB (0.30x; ncc) | 5.7 KiB (0.53x; ncc) | 20.2 KiB (1.86x; ncc) | 12.4 KiB (1.14x; ncc) | 10.6 KiB (0.98x; ncc) |
| bench-body-1k (band 29.6%) | 34.7 KiB | 48.4 KiB (1.39x; ncc) | 42.4 KiB (1.22x; ncc) | 26.2 KiB (0.76x; ncc) | 23.0 KiB (0.66x; ncc) | 78.9 KiB (2.27x; ncc) | 21.2 KiB (0.61x; ncc) | - | 37.3 KiB (1.07x; ncc) | - | 28.0 KiB (0.81x; ncc) | 12.5 KiB (0.36x; ncc) | 34.7 KiB (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 64.0 KiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 3.0%) | 10.3 KiB | -718 B (ncc) | 642 B (0.06x; ncc) | 660 B (0.06x; ncc) | 2.4 KiB (0.23x; ncc) | 3.4 KiB (0.33x; ncc) | 833 B (0.08x; ncc) | - | 988 B (0.09x; ncc) | 986 B (0.09x; ncc) | 1.0 KiB (0.10x; ncc) | 995 B (0.09x; ncc) | 10.3 KiB (1.00x; ncc) |
| bench-part-put (band 3.0%) | 2.7 KiB | 3.5 KiB (1.29x; ncc) | 7.3 KiB (2.67x; ncc) | -4.9 KiB (ncc) | - | 224 B (0.08x; ncc) | 1.7 KiB (0.63x; ncc) | 628 B (0.22x; ncc) | 144 B (0.05x; ncc) | 144 B (0.05x; ncc) | 3.9 KiB (1.43x; ncc) | 7.4 KiB (2.71x; ncc) | 2.7 KiB (1.00x; ncc) |
| bench-encode (band 3.0%) | 2.4 KiB | -120 B (ncc) | 20.5 KiB (8.55x; ncc) | - | - | 31.1 KiB (12.97x; ncc) | - | - | -200 B (ncc) | 24.6 KiB (10.27x; ncc) | -120 B (ncc) | -424 B (ncc) | 2.4 KiB (1.00x; ncc) |
| bench-body-1k (band 830.2%) | 1.2 KiB | 3.2 KiB (2.57x; ncc) | 6.5 KiB (5.20x; ncc) | 9.1 KiB (7.31x; ncc) | -179 B (ncc) | 1.9 KiB (1.57x; ncc) | -11 B (ncc) | - | 2.2 KiB (1.81x; ncc) | - | 2.4 KiB (1.91x; ncc) | 5.0 KiB (4.05x; ncc) | 6.4 KiB (5.15x; ncc) |

### collections per 10,000 calls

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.00

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 40.0%) | 5.00 | 89.00 (17.80x; more) | 23.00 (4.60x; more) | 43.00 (8.60x; more) | 23.00 (4.60x; more) | 136 (27.20x; more) | 9.00 (1.80x; ncc) | - | 118 (23.60x; more) | 13.00 (2.60x; more) | 151 (30.20x; more) | 8.00 (1.60x; ncc) | 6.00 (1.20x; ncc) |
| bench-part-put (band 3.0%) | 8.00 | 46.00 (5.75x; more) | 31.00 (3.88x; more) | 48.00 (6.00x; more) | - | 91.00 (11.38x; more) | 11.00 (1.38x; ncc) | 89.00 (11.13x; more) | 122 (15.25x; more) | 13.00 (1.63x; more) | 78.00 (9.75x; more) | 9.00 (1.13x; ncc) | 8.00 (1.00x; ncc) |
| bench-encode (band 3.0%) | 12.00 | 47.00 (3.92x; more) | 32.00 (2.67x; more) | - | - | 95.00 (7.92x; more) | - | - | 125 (10.42x; more) | 15.00 (1.25x; ncc) | 79.00 (6.58x; more) | 12.00 (1.00x; ncc) | 12.00 (1.00x; ncc) |
| bench-body-1k (band 3.0%) | 9.00 | 44.00 (4.89x; more) | 23.00 (2.56x; more) | 45.00 (5.00x; more) | 29.00 (3.22x; more) | 87.00 (9.67x; more) | 10.00 (1.11x; ncc) | - | 59.00 (6.56x; more) | - | 74.00 (8.22x; more) | 9.00 (1.00x; ncc) | 9.00 (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.00

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 3.0%) | 1.00 | 13.00 (13.00x; more) | 6.00 (6.00x; more) | 11.00 (11.00x; more) | 44.00 (44.00x; more) | 25.00 (25.00x; more) | 6.00 (6.00x; more) | - | 43.00 (43.00x; more) | 3.00 (3.00x; ncc) | 16.00 (16.00x; more) | 2.00 (2.00x; ncc) | 1.00 (1.00x; ncc) |
| bench-part-put (band 3.0%) | 2.00 | 14.00 (7.00x; more) | 6.00 (3.00x; ncc) | 11.00 (5.50x; more) | - | 24.00 (12.00x; more) | 6.00 (3.00x; ncc) | 8.00 (4.00x; more) | 43.00 (21.50x; more) | 3.00 (1.50x; ncc) | 16.00 (8.00x; more) | 2.00 (1.00x; ncc) | 2.00 (1.00x; ncc) |
| bench-encode (band 3.0%) | 4.00 | 15.00 (3.75x; more) | 7.00 (1.75x; ncc) | - | - | 27.00 (6.75x; more) | - | - | 44.00 (11.00x; more) | 4.00 (1.00x; ncc) | 18.00 (4.50x; more) | 3.00 (0.75x; ncc) | 4.00 (1.00x; ncc) |
| bench-body-1k (band 3.0%) | 2.00 | 14.00 (7.00x; more) | 7.00 (3.50x; more) | 12.00 (6.00x; more) | 57.00 (28.50x; more) | 26.00 (13.00x; more) | 7.00 (3.50x; more) | - | 40.00 (20.00x; more) | - | 16.00 (8.00x; more) | 4.00 (2.00x; ncc) | 2.00 (1.00x; ncc) |

### GC pause per 10,000 calls

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 121.2%) | 0.41 ms | 10.71 ms (26.13x; more) | 3.22 ms (7.86x; more) | 12.51 ms (30.51x; more) | 23.02 ms (56.15x; more) | 40.13 ms (97.90x; more) | 13.53 ms (33.00x; more) | - | 4.93 ms (12.03x; more) | 0.97 ms (2.36x; ncc) | 34.97 ms (85.30x; more) | 0.45 ms (1.11x; ncc) | 0.44 ms (1.08x; ncc) |
| bench-part-put (band 131.4%) | 0.32 ms | 7.61 ms (23.64x; more) | 3.38 ms (10.51x; more) | 12.87 ms (40.00x; more) | - | 36.24 ms (112.62x; more) | 14.49 ms (45.04x; more) | 9.42 ms (29.28x; more) | 5.31 ms (16.51x; more) | 0.85 ms (2.64x; ncc) | 34.98 ms (108.71x; more) | 0.38 ms (1.18x; ncc) | 0.32 ms (0.99x; ncc) |
| bench-encode (band 69.6%) | 0.45 ms | 6.66 ms (14.65x; more) | 3.24 ms (7.12x; more) | - | - | 41.76 ms (91.91x; more) | - | - | 5.40 ms (11.88x; more) | 0.99 ms (2.19x; ncc) | 37.62 ms (82.79x; more) | 0.51 ms (1.12x; ncc) | 0.47 ms (1.04x; ncc) |
| bench-body-1k (band 53.9%) | 0.35 ms | 6.13 ms (17.37x; more) | 2.46 ms (6.96x; more) | 11.13 ms (31.54x; more) | 22.85 ms (64.77x; more) | 39.45 ms (111.84x; more) | 14.02 ms (39.74x; more) | - | 3.83 ms (10.85x; more) | - | 35.72 ms (101.27x; more) | 0.39 ms (1.10x; ncc) | 0.34 ms (0.96x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 83.2%) | 0.53 ms | 6.60 ms (12.47x; more) | 2.82 ms (5.32x; more) | 7.56 ms (14.28x; more) | 17.60 ms (33.23x; more) | 14.67 ms (27.71x; more) | 3.52 ms (6.64x; more) | - | 28.64 ms (54.09x; more) | 1.45 ms (2.73x; ncc) | 13.00 ms (24.55x; more) | 0.98 ms (1.85x; ncc) | 0.65 ms (1.22x; ncc) |
| bench-part-put (band 109.6%) | 1.06 ms | 4.78 ms (4.50x; more) | 2.94 ms (2.78x; ncc) | 6.88 ms (6.49x; more) | - | 12.14 ms (11.45x; more) | 3.33 ms (3.14x; ncc) | 4.43 ms (4.18x; more) | 27.99 ms (26.40x; more) | 1.36 ms (1.28x; ncc) | 12.25 ms (11.56x; more) | 1.18 ms (1.11x; ncc) | 1.02 ms (0.96x; ncc) |
| bench-encode (band 90.0%) | 1.58 ms | 5.94 ms (3.75x; more) | 2.81 ms (1.77x; ncc) | - | - | 15.49 ms (9.78x; more) | - | - | 24.84 ms (15.69x; more) | 2.30 ms (1.45x; ncc) | 13.45 ms (8.50x; more) | 1.60 ms (1.01x; ncc) | 1.83 ms (1.16x; ncc) |
| bench-body-1k (band 130.2%) | 0.78 ms | 6.55 ms (8.34x; more) | 2.73 ms (3.48x; ncc) | 7.02 ms (8.95x; more) | 15.75 ms (20.08x; more) | 17.77 ms (22.65x; more) | 3.48 ms (4.44x; more) | - | 25.62 ms (32.66x; more) | - | 13.11 ms (16.71x; more) | 1.83 ms (2.34x; ncc) | 0.67 ms (0.85x; ncc) |

### CPU time per call (user+system, whole process)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 0.10 µs

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 30.5%) | 2.40 µs | 33.84 µs (14.12x; more) | 8.11 µs (3.38x; more) | 13.27 µs (5.54x; more) | 62.09 µs (25.91x; more) | 78.33 µs (32.68x; more) | 12.64 µs (5.27x; more) | - | 72.13 µs (30.09x; more) | 3.87 µs (1.62x; more) | 74.00 µs (30.87x; more) | 2.87 µs (1.20x; ncc) | 2.32 µs (0.97x; ncc) |
| bench-part-put (band 6.7%) | 2.28 µs | 32.62 µs (14.31x; more) | 9.96 µs (4.37x; more) | 13.18 µs (5.78x; more) | - | 73.29 µs (32.15x; more) | 12.54 µs (5.50x; more) | 27.86 µs (12.22x; more) | 68.11 µs (29.88x; more) | 3.67 µs (1.61x; more) | 68.31 µs (29.97x; more) | 2.64 µs (1.16x; more) | 2.23 µs (0.98x; ncc) |
| bench-encode (band 9.6%) | 3.47 µs | 32.25 µs (9.29x; more) | 10.56 µs (3.04x; more) | - | - | 86.55 µs (24.92x; more) | - | - | 73.68 µs (21.22x; more) | 5.22 µs (1.50x; more) | 74.22 µs (21.37x; more) | 3.18 µs (0.92x; ncc) | 3.45 µs (0.99x; ncc) |
| bench-body-1k (band 10.2%) | 2.87 µs | 31.70 µs (11.06x; more) | 8.31 µs (2.90x; more) | 13.08 µs (4.57x; more) | 70.18 µs (24.50x; more) | 76.56 µs (26.72x; more) | 13.38 µs (4.67x; more) | - | 74.96 µs (26.16x; more) | - | 69.18 µs (24.14x; more) | 3.20 µs (1.12x; ncc) | 2.78 µs (0.97x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 0.10 µs

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bench-download (band 24.7%) | 2.19 µs | 26.90 µs (12.26x; more) | 9.65 µs (4.40x; more) | 13.65 µs (6.22x; more) | 43.31 µs (19.74x; more) | 66.55 µs (30.33x; more) | 6.00 µs (2.74x; more) | - | 30.20 µs (13.76x; more) | 5.57 µs (2.54x; more) | 64.94 µs (29.60x; more) | 2.78 µs (1.27x; ncc) | 2.19 µs (1.00x; ncc) |
| bench-part-put (band 13.7%) | 2.01 µs | 22.00 µs (10.92x; more) | 9.89 µs (4.91x; more) | 10.25 µs (5.09x; more) | - | 73.77 µs (36.61x; more) | 4.11 µs (2.04x; more) | 28.14 µs (13.97x; more) | 28.08 µs (13.94x; more) | 2.83 µs (1.41x; more) | 65.80 µs (32.66x; more) | 1.59 µs (0.79x; ncc) | 1.99 µs (0.99x; ncc) |
| bench-encode (band 21.3%) | 2.21 µs | 21.42 µs (9.71x; more) | 6.95 µs (3.15x; more) | - | - | 71.05 µs (32.21x; more) | - | - | 25.07 µs (11.37x; more) | 3.01 µs (1.37x; ncc) | 60.30 µs (27.33x; more) | 2.10 µs (0.95x; ncc) | 2.44 µs (1.11x; ncc) |
| bench-body-1k (band 15.2%) | 1.58 µs | 21.60 µs (13.65x; more) | 4.04 µs (2.55x; more) | 6.46 µs (4.08x; more) | 45.40 µs (28.69x; more) | 69.16 µs (43.70x; more) | 3.74 µs (2.36x; more) | - | 25.79 µs (16.29x; more) | - | 62.71 µs (39.62x; more) | 2.26 µs (1.43x; more) | 1.64 µs (1.03x; ncc) |

### peak RSS of the whole process

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.0 MiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 3.0%) | 81.4 MiB | 99.4 MiB (1.22x; more) | 82.5 MiB (1.01x; ncc) | 86.6 MiB (1.06x; more) | 209.9 MiB (2.58x; more) | 97.9 MiB (1.20x; more) | 95.4 MiB (1.17x; more) | 81.8 MiB (1.01x; ncc) | 94.2 MiB (1.16x; more) | 81.3 MiB (1.00x; ncc) | 97.3 MiB (1.20x; more) | 82.4 MiB (1.01x; ncc) | 81.3 MiB (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 2.0 MiB

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 4.0%) | 80.8 MiB | 81.8 MiB (1.01x; ncc) | 91.5 MiB (1.13x; more) | 91.2 MiB (1.13x; more) | 90.2 MiB (1.12x; more) | 90.5 MiB (1.12x; more) | 84.0 MiB (1.04x; ncc) | 80.1 MiB (0.99x; ncc) | 80.2 MiB (0.99x; ncc) | 85.8 MiB (1.06x; ncc) | 77.7 MiB (0.96x; ncc) | 80.8 MiB (1.00x; ncc) | 81.9 MiB (1.01x; ncc) |

### start-up cost: import + first signature (command time minus the no-library control)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 66.4%) | 3.30 ms | 23.18 ms (7.04x; more) | 2.99 ms (0.91x; ncc) | 14.57 ms (4.42x; more) | 8.07 ms (2.45x; more) | 21.79 ms (6.61x; more) | 18.26 ms (5.54x; more) | 8.38 ms (2.54x; more) | 2.02 ms (0.61x; ncc) | 2.67 ms (0.81x; ncc) | 19.88 ms (6.03x; more) | 6.35 ms (1.93x; ncc) | 3.69 ms (1.12x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 1.00 ms

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 58.3%) | 1.84 ms | 2.23 ms (1.21x; ncc) | 4.09 ms (2.22x; more) | 11.13 ms (6.04x; more) | 3.10 ms (1.68x; ncc) | 3.32 ms (1.80x; ncc) | 15.14 ms (8.21x; more) | 2.88 ms (1.56x; ncc) | 1.79 ms (0.97x; ncc) | 2.90 ms (1.57x; ncc) | 2.28 ms (1.24x; ncc) | 3.51 ms (1.90x; ncc) | 1.72 ms (0.93x; ncc) |

### heap per cached signing key (slope 0 to 1,000 entries)

node: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 5 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 3.0%) | 361 B | - | - | - | - | - | - | - | - | - | - | - | 361 B (1.00x; ncc) |

bun: median over rounds (n per cell in the JSON); verdict vs sigflint-A, band = max(3%, 2 x A/A range), absolute floor 5 B

| workload | sigflint-A | aws4fetch | aws4 | smithy | aws-sig | wdl | minio | s3mini | tiny-oss | lean-s3 | s3-lite-client | fast-s3 | sigflint-B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| - (band 3.0%) | 266 B | - | - | - | - | - | - | - | - | - | - | - | 266 B (1.00x; ncc) |
