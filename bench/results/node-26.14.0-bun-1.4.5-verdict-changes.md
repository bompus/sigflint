# Rows whose verdict changed between two pairings

Rows in both tables: 231; only in the later table: 0; only in the earlier one: 0. A verdict is "ahead" or "ahead in the median" with the ranges disjoint or overlapping, as `pair-node-bun.mjs` states it; 18 rows differ.

| part / metric / workload / library | earlier verdict | later verdict | Node median (min-max) | Bun median (min-max) |
|---|---|---|---|---|
| B / speed ns / presign-s3 / sigflint | Bun ahead in median, ranges overlap | Bun ahead, ranges disjoint | 3,091 (3,081-3,124) → 3,155 (3,105-3,216) | 2,992 (2,966-3,196) → 3,009 (2,963-3,044) |
| C/D / cpuUs / bench-download / sigflint-A | Bun ahead in median, ranges overlap | Bun ahead, ranges disjoint | 2.30 (1.96-2.31) → 2.32 (2.21-2.45) | 2.00 (1.98-2.04) → 2.01 (1.95-2.04) |
| C/D / cpuUs / bench-download / smithy | Node ahead, ranges disjoint | Node ahead in median, ranges overlap | 15.01 (14.75-15.31) → 15.03 (14.90-15.07) | 17.18 (16.90-18.61) → 17.05 (14.55-18.27) |
| C/D / cpuUs / bench-part-put / s3-lite-client | Node ahead in median, ranges overlap | Bun ahead in median, ranges overlap | 66.54 (65.05-67.72) → 68.18 (65.73-73.52) | 68.71 (59.35-69.91) → 67.29 (59.62-73.03) |
| C/D / cpuUs / bench-encode / wdl | Bun ahead in median, ranges overlap | Bun ahead, ranges disjoint | 75.93 (71.19-81.71) → 78.30 (74.18-81.02) | 64.81 (56.95-76.00) → 67.57 (62.94-72.35) |
| C/D / cpuUs / bench-body-1k / s3-lite-client | Bun ahead, ranges disjoint | Bun ahead in median, ranges overlap | 68.79 (66.66-70.65) → 69.48 (64.51-74.99) | 56.93 (53.38-64.24) → 65.24 (54.55-65.92) |
| C/D / gcMs / bench-part-put / s3mini | Bun ahead in median, ranges overlap (the two runtimes use different instruments, so the direction is not a result) | Bun ahead, ranges disjoint (the two runtimes use different instruments, so the direction is not a result) | 9.70 (9.17-10.61) → 9.71 (9.08-9.91) | 7.82 (6.93-10.21) → 7.80 (7.20-8.80) |
| C/D / gcMs / bench-body-1k / aws4fetch | Bun ahead, ranges disjoint (the two runtimes use different instruments, so the direction is not a result) | Node ahead in median, ranges overlap (the two runtimes use different instruments, so the direction is not a result) | 13.96 (12.07-16.02) → 5.65 (4.79-13.77) | 8.42 (5.95-11.47) → 6.64 (6.44-12.23) |
| C/D / maxRss / - / sigflint-A | Bun ahead, ranges disjoint | Bun ahead in median, ranges overlap | 117,260,288 (115,519,488-117,841,920) → 86,966,272 (86,179,840-87,142,400) | 77,361,152 (71,806,976-77,635,584) → 85,442,560 (84,250,624-86,298,624) |
| C/D / maxRss / - / aws4 | Bun ahead, ranges disjoint | Node ahead, ranges disjoint | 115,281,920 (115,040,256-115,830,784) → 86,093,824 (85,889,024-87,097,344) | 78,225,408 (76,480,512-81,805,312) → 89,616,384 (88,567,808-91,201,536) |
| C/D / maxRss / - / smithy | Bun ahead, ranges disjoint | Node ahead, ranges disjoint | 116,408,320 (115,449,856-116,891,648) → 87,928,832 (87,273,472-88,571,904) | 85,159,936 (84,357,120-88,080,384) → 95,457,280 (92,397,568-98,766,848) |
| C/D / maxRss / - / minio | Bun ahead, ranges disjoint | Node ahead in median, ranges overlap | 118,202,368 (117,706,752-118,439,936) → 89,534,464 (87,740,416-89,702,400) | 78,581,760 (77,242,368-84,205,568) → 90,157,056 (89,604,096-92,348,416) |
| C/D / maxRss / - / s3mini | Bun ahead, ranges disjoint | Node ahead, ranges disjoint | 112,963,584 (112,250,880-113,139,712) → 86,933,504 (86,134,784-87,785,472) | 81,240,064 (78,573,568-85,291,008) → 90,755,072 (89,763,840-91,811,840) |
| C/D / firstMs / - / sigflint-A | Bun ahead in median, ranges overlap | Node ahead in median, ranges overlap | 2.12 (1.69-2.80) → 1.35 (0.84-2.41) | 1.43 (1.38-2.04) → 1.80 (1.63-1.90) |
| C/D / firstMs / - / aws4 | Bun ahead in median, ranges overlap | Node ahead in median, ranges overlap | 3.23 (2.81-4.27) → 1.97 (0.56-3.15) | 2.46 (1.56-2.93) → 2.43 (2.39-2.68) |
| C/D / firstMs / - / smithy | Bun ahead, ranges disjoint | Bun ahead in median, ranges overlap | 11.31 (11.04-11.60) → 10.69 (9.40-12.15) | 10.21 (9.62-10.43) → 10.42 (10.29-11.66) |
| C/D / firstMs / - / minio | Bun ahead, ranges disjoint | Bun ahead in median, ranges overlap | 16.65 (15.88-18.32) → 16.25 (15.58-17.62) | 15.15 (14.48-15.74) → 15.32 (14.80-15.72) |
| C/D / firstMs / - / tiny-oss | Bun ahead in median, ranges overlap | Bun ahead, ranges disjoint | 2.93 (2.75-3.85) → 3.28 (2.43-3.76) | 1.88 (1.03-3.05) → 2.04 (1.77-2.19) |
