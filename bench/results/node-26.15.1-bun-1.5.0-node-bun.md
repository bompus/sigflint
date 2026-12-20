# Node and Bun pairing for the admitted-pair re-run

Every workload, metric and library measured on both runtimes, from the raw results in this directory (median, then min-max over the rounds; units are those of the metric: ns, bytes, ms or µs). Verdict: a runtime is ahead when its range is disjoint from the other's; otherwise the direction of the medians is given and the ranges overlap. Disposition (for rows where Node is ahead): see the pairing section of `rerun-3-notes.md`. Reports filed from this run and its [confirmation run](../archive/protocol-bun-1.4.5-1.5.0-confirm.md): [oven-sh/bun#51217](https://github.com/oven-sh/bun/issues/51217) (closed as a duplicate of [oven-sh/bun#46815](https://github.com/oven-sh/bun/issues/46815)), [oven-sh/bun#51230](https://github.com/oven-sh/bun/issues/51230) and [oven-sh/bun#51231](https://github.com/oven-sh/bun/issues/51231); the disposition cells that name them were edited by hand. The Node-against-Bun comparison is not closed: every row marked "no disposition yet" is open, and a row with overlapping ranges needs alternating samples before it is called a gap or noise. Earlier reports, which this run does not change: [oven-sh/bun#45627](https://github.com/oven-sh/bun/issues/45627) (reading properties of a parsed URL) covers part of a sigflint speed gap; [oven-sh/bun#45699](https://github.com/oven-sh/bun/issues/45699) (`crypto.hash`) and [oven-sh/bun#45700](https://github.com/oven-sh/bun/issues/45700) (`encodeURIComponent`) are single calls compared on their own and not shown to explain any sigflint gap.

| part | metric | workload | library | Node | Bun | verdict | disposition |
|---|---|---|---|---|---|---|---|
| A | speed ns | bench-body-1k | tiny-oss | 48,416 (46,569-50,263) | 22,121 (22,073-22,169) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | s3-lite-client | 60,964 (56,841-65,086) | 45,640 (44,281-46,999) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | sigflint-A | 1,681 (1,662-1,700) | 1,279 (1,256-1,301) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | aws4fetch | 26,483 (25,255-27,711) | 16,246 (15,968-16,523) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | aws4 | 5,082 (5,033-5,131) | 3,141 (3,098-3,184) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | smithy | 9,217 (9,074-9,359) | 5,673 (5,506-5,839) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | aws-sig | 60,709 (60,496-60,922) | 40,886 (40,758-41,014) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | wdl | 67,455 (65,585-69,325) | 56,429 (51,277-61,581) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | minio | 10,178 (10,161-10,194) | 3,027 (3,016-3,038) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | sigflint-B | 1,764 (1,743-1,784) | 1,249 (1,235-1,263) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | tiny-oss | 51,521 (51,100-51,942) | 21,249 (21,167-21,331) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | lean-s3 | 3,242 (3,240-3,243) | 1,768 (1,762-1,773) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | s3-lite-client | 76,492 (62,515-90,469) | 51,111 (50,181-52,041) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | sigflint-A | 970 (966-974) | 661 (646-675) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | aws4fetch | 26,566 (26,390-26,741) | 18,711 (16,247-21,175) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | aws4 | 4,815 (4,766-4,863) | 3,004 (2,971-3,037) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | smithy | 8,440 (8,184-8,695) | 4,721 (4,714-4,728) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | aws-sig | 50,341 (48,650-52,031) | 29,961 (29,624-30,298) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | wdl | 72,770 (71,839-73,700) | 57,150 (53,814-60,485) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | minio | 9,602 (9,566-9,637) | 2,549 (2,533-2,565) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | sigflint-B | 1,057 (1,049-1,064) | 654 (653-654) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | lean-s3 | 4,259 (4,238-4,279) | 2,787 (2,757-2,817) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | s3-lite-client | 63,740 (57,819-69,661) | 48,770 (46,301-51,239) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | sigflint-A | 1,828 (1,822-1,833) | 1,617 (1,616-1,618) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | aws4fetch | 26,761 (24,643-28,878) | 17,805 (17,760-17,850) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | aws4 | 7,123 (7,058-7,188) | 5,091 (4,951-5,231) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | wdl | 73,356 (69,459-77,253) | 55,666 (45,391-65,940) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | sigflint-B | 1,861 (1,841-1,880) | 1,555 (1,550-1,559) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | s3mini | 23,933 (23,430-24,436) | 15,636 (13,713-17,558) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | tiny-oss | 45,708 (44,289-47,126) | 21,723 (21,717-21,728) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | lean-s3 | 3,138 (3,130-3,146) | 1,896 (1,893-1,899) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | s3-lite-client | 66,237 (60,794-71,679) | 49,979 (46,334-53,624) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | sigflint-A | 1,273 (1,264-1,282) | 938 (932-943) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | aws4fetch | 24,494 (23,960-25,027) | 17,858 (16,704-19,012) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | aws4 | 5,770 (5,738-5,802) | 3,860 (3,816-3,904) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | smithy | 8,516 (8,475-8,557) | 5,682 (5,564-5,800) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | wdl | 85,763 (73,942-97,583) | 49,690 (43,924-55,455) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | minio | 9,346 (9,338-9,354) | 2,776 (2,768-2,783) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | sigflint-B | 1,335 (1,328-1,341) | 923 (919-926) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-post-json | sigflint | 1,324 (1,298-1,439) | 893 (882-903) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | sigflint | 1,546 (1,525-1,560) | 1,141 (1,127-1,155) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | sigflint | 1,159 (1,148-1,255) | 763 (757-774) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | chunk-64k | sigflint | 37,465 (35,410-38,052) | 17,143 (16,324-17,436) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | chunk-end-trailer | sigflint | 2,180 (2,092-2,210) | 840 (823-882) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | event-4k | sigflint | 8,868 (8,685-8,992) | 8,259 (8,030-8,544) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-any | sigflint | 2,989 (2,977-3,092) | 2,556 (2,510-2,758) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | sigflint | 3,213 (3,144-3,269) | 2,804 (2,699-3,216) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| B | speed ns | sigv4a-header | sigflint | 17,076 (16,712-17,179) | 15,155 (14,892-15,460) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | sigv4a-presign | sigflint | 18,574 (18,197-18,983) | 17,047 (16,666-17,592) | Bun ahead, ranges disjoint | none needed (Node not ahead); its presigner also calls `encodeURIComponent`, reported separately in [oven-sh/bun#45700](https://github.com/oven-sh/bun/issues/45700) (not shown to explain any gap) |
| B | speed ns | any-post-json | aws-sig | 48,536 (48,386-48,686) | 29,868 (29,677-30,059) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | aws-sig | 49,609 (48,722-50,495) | 31,610 (30,843-32,377) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | aws4 | 5,493 (5,468-5,517) | 3,658 (3,558-3,757) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | aws4 | 4,161 (4,159-4,163) | 2,427 (2,414-2,440) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-any | aws4 | 9,423 (9,359-9,486) | 6,818 (6,667-6,968) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | aws4 | 9,660 (9,608-9,711) | 6,714 (6,685-6,743) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-post-json | aws4fetch | 31,570 (31,044-32,095) | 17,985 (16,575-19,395) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | aws4fetch | 30,511 (29,411-31,611) | 18,479 (16,911-20,046) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | aws4fetch | 29,861 (28,398-31,323) | 18,004 (16,337-19,671) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-any | aws4fetch | 37,032 (33,753-40,310) | 21,748 (20,410-23,086) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | aws4fetch | 37,860 (32,621-43,099) | 21,525 (20,587-22,462) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | minio | 11,208 (11,187-11,228) | 4,352 (4,327-4,376) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-post-json | smithy | 9,614 (9,601-9,626) | 6,228 (6,144-6,312) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | smithy | 9,410 (9,397-9,422) | 6,720 (6,482-6,958) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | smithy | 8,155 (8,137-8,173) | 5,848 (5,820-5,875) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-any | smithy | 10,235 (10,115-10,354) | 8,376 (8,280-8,472) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | smithy | 10,734 (10,438-11,029) | 8,765 (8,617-8,912) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | wdl | 67,421 (64,550-70,292) | 55,716 (55,295-56,137) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | wdl | 70,770 (69,914-71,626) | 50,914 (49,270-52,557) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | allocBytes | bench-download | sigflint-A | 2,625 (2,624-2,625) | 1,439 (1,439-1,440) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | aws4fetch | 30,019 (29,917-30,026) | 13,645 (13,642-13,652) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | aws4 | 10,009 (10,009-10,009) | 5,498 (5,487-5,499) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | smithy | 18,299 (18,299-18,299) | 13,108 (13,104-13,119) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | aws-sig | 71,945 (71,942-71,950) | 49,522 (49,490-49,536) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | wdl | 59,519 (59,519-60,241) | 28,136 (28,114-28,198) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | minio | 8,542 (8,539-8,543) | 5,638 (5,611-5,642) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | tiny-oss | 49,092 (49,091-49,092) | 47,372 (47,254-47,487) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | lean-s3 | 6,385 (6,385-6,385) | 3,912 (3,911-3,916) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | s3-lite-client | 49,874 (49,874-50,594) | 15,875 (15,852-15,876) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | sigflint-A | 4,048 (4,048-4,048) | 2,768 (2,767-2,771) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | aws4fetch | 32,895 (32,844-32,909) | 14,489 (14,482-14,515) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | aws4 | 12,843 (12,841-12,845) | 6,990 (6,974-6,999) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | smithy | 20,501 (20,497-20,501) | 13,992 (13,987-14,031) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | wdl | 61,390 (61,389-62,107) | 27,615 (27,070-27,650) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | minio | 9,116 (9,112-9,116) | 5,590 (5,564-5,592) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | s3mini | 30,223 (30,208-30,244) | 8,810 (8,807-8,828) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | tiny-oss | 50,487 (50,486-50,489) | 46,855 (46,359-46,883) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | lean-s3 | 6,363 (6,363-6,363) | 3,720 (3,718-3,724) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | s3-lite-client | 52,015 (52,014-52,735) | 17,320 (17,303-17,338) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | sigflint-A | 5,632 (5,632-5,632) | 4,376 (4,371-4,389) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | aws4fetch | 33,555 (33,535-33,602) | 16,024 (16,008-16,037) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | aws4 | 13,802 (13,799-13,807) | 7,966 (7,963-7,967) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | wdl | 64,672 (64,672-65,395) | 31,028 (30,558-31,153) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | lean-s3 | 7,251 (7,250-7,251) | 4,423 (4,421-4,426) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | s3-lite-client | 53,048 (53,048-53,768) | 18,312 (17,828-18,331) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | sigflint-A | 4,130 (4,130-4,145) | 2,658 (2,650-2,659) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | aws4fetch | 30,379 (30,373-30,429) | 14,375 (14,332-14,876) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | aws4 | 9,762 (9,751-9,794) | 5,502 (5,500-5,508) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | smithy | 18,735 (18,727-18,738) | 13,824 (13,804-13,865) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | aws-sig | 92,653 (92,638-92,662) | 67,703 (67,579-67,805) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | wdl | 60,069 (60,059-60,788) | 29,276 (29,241-29,305) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | minio | 8,635 (8,330-8,668) | 5,140 (5,117-5,143) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | tiny-oss | 49,694 (49,691-49,696) | 47,189 (47,173-47,289) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | s3-lite-client | 49,916 (49,915-50,830) | 16,497 (16,484-16,514) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | cpuUs | bench-download | sigflint-A | 2.32 (2.18-2.40) | 1.91 (1.66-1.94) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | aws4fetch | 46.73 (46.16-48.57) | 25.83 (23.18-27.99) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | aws4 | 8.55 (8.45-8.76) | 10.50 (9.62-10.61) | Node ahead, ranges disjoint | reported: [oven-sh/bun#46815](https://github.com/oven-sh/bun/issues/46815) (aws4 JIT warm-up; [oven-sh/bun#51217](https://github.com/oven-sh/bun/issues/51217), filed with Bun 1.5.0 figures, was closed as its duplicate) and [oven-sh/bun#51230](https://github.com/oven-sh/bun/issues/51230) (the part-upload CPU rose from Bun 1.4.5 to 1.5.0) |
| C/D | cpuUs | bench-download | smithy | 14.85 (14.66-15.23) | 14.85 (14.50-15.28) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | aws-sig | 65.67 (64.41-66.24) | 44.66 (43.06-45.43) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | wdl | 85.02 (83.56-85.41) | 69.91 (61.93-72.34) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | minio | 13.95 (13.48-14.12) | 7.19 (6.78-7.62) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | tiny-oss | 76.77 (73.46-80.42) | 30.99 (30.59-31.77) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | lean-s3 | 5.70 (5.18-5.91) | 6.83 (5.54-6.98) | Node ahead in median, ranges overlap | confirmed by [the confirmation run](../archive/protocol-bun-1.4.5-1.5.0-confirm.md) (Node 5.57 (5.20-5.84) µs, Bun 1.5.0 7.05 (6.88-7.14) µs, ranges disjoint); reported in [oven-sh/bun#51230](https://github.com/oven-sh/bun/issues/51230) (gone with BUN_JSC_useFTLJIT=0) |
| C/D | cpuUs | bench-download | s3-lite-client | 76.91 (73.90-78.13) | 65.12 (60.75-66.28) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | sigflint-A | 2.24 (2.22-2.28) | 2.02 (1.70-2.05) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | aws4fetch | 38.94 (37.72-40.13) | 22.64 (21.27-22.95) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | aws4 | 9.37 (9.13-9.54) | 10.06 (9.95-10.61) | Node ahead, ranges disjoint | reported: [oven-sh/bun#51230](https://github.com/oven-sh/bun/issues/51230) (in its reduced reproduction aws4 part-upload signing uses 7.75 µs of CPU per call on Bun 1.4.5, 10.25 µs on Bun 1.5.0 and 9.01 µs on Node; gone with BUN_JSC_useFTLJIT=0) and [oven-sh/bun#46815](https://github.com/oven-sh/bun/issues/46815) |
| C/D | cpuUs | bench-part-put | smithy | 13.34 (13.21-13.53) | 10.84 (10.54-11.25) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | wdl | 78.77 (75.18-84.97) | 69.47 (58.95-73.06) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | minio | 12.81 (12.61-13.07) | 4.75 (4.65-4.94) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | s3mini | 26.46 (25.75-33.89) | 26.02 (23.27-28.84) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | tiny-oss | 70.60 (70.02-72.00) | 29.22 (28.80-29.49) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | lean-s3 | 4.46 (4.45-4.49) | 3.76 (3.73-3.91) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | s3-lite-client | 68.17 (66.68-73.48) | 56.63 (56.39-67.70) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | sigflint-A | 2.75 (2.49-2.89) | 2.86 (2.34-2.88) | Node ahead in median, ranges overlap | shown to be noise by [the confirmation run](../archive/protocol-bun-1.4.5-1.5.0-confirm.md) (Node 2.75 (2.62-2.92) µs, Bun 1.5.0 2.52 (2.43-2.93) µs, ranges overlap, Bun lower in the median); nothing to file |
| C/D | cpuUs | bench-encode | aws4fetch | 37.88 (35.76-40.57) | 22.22 (21.07-23.20) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | aws4 | 10.11 (10.04-10.25) | 7.83 (7.50-8.01) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | wdl | 79.68 (76.56-81.51) | 58.56 (56.20-70.61) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | lean-s3 | 6.39 (6.30-6.48) | 3.93 (3.88-3.99) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | s3-lite-client | 73.05 (68.09-74.24) | 63.80 (52.78-66.34) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | sigflint-A | 2.61 (2.61-2.68) | 2.03 (1.93-2.09) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | aws4fetch | 37.94 (36.40-38.80) | 20.58 (20.30-21.38) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | aws4 | 7.90 (7.84-8.31) | 4.16 (3.98-4.23) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | smithy | 14.22 (13.92-14.25) | 7.24 (7.16-7.32) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | aws-sig | 74.41 (73.27-75.28) | 51.17 (46.41-53.30) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | wdl | 78.44 (75.80-82.44) | 61.77 (57.85-67.61) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | minio | 13.92 (13.75-14.40) | 4.16 (3.93-4.31) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | tiny-oss | 75.91 (71.91-77.60) | 27.84 (27.41-28.43) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | s3-lite-client | 68.47 (65.95-69.93) | 62.37 (52.35-64.47) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | gcCount | bench-download | sigflint-A | 6.00 (6.00-6.00) | 3.00 (3.00-3.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | aws4fetch | 90.00 (90.00-90.00) | 25.00 (25.00-25.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | aws4 | 24.00 (24.00-24.00) | 12.00 (12.00-12.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | smithy | 44.00 (44.00-45.00) | 23.00 (23.00-23.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | aws-sig | 49.00 (49.00-49.00) | 81.00 (81.00-81.00) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcCount | bench-download | wdl | 172 (171-172) | 46.00 (46.00-46.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | minio | 19.00 (19.00-19.00) | 14.00 (14.00-14.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | tiny-oss | 118 (118-118) | 79.00 (79.00-79.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | lean-s3 | 15.00 (15.00-15.00) | 9.00 (9.00-9.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | s3-lite-client | 151 (151-152) | 29.00 (29.00-29.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | sigflint-A | 10.00 (10.00-10.00) | 5.00 (5.00-5.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | aws4fetch | 47.00 (47.00-48.00) | 25.00 (25.00-25.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | aws4 | 31.00 (31.00-31.00) | 13.00 (13.00-13.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | smithy | 49.00 (49.00-49.00) | 23.00 (22.00-23.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | wdl | 91.00 (91.00-91.00) | 42.00 (42.00-42.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | minio | 22.00 (22.00-22.00) | 12.00 (12.00-12.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | s3mini | 89.00 (89.00-89.00) | 14.00 (14.00-14.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | tiny-oss | 122 (122-122) | 75.00 (75.00-75.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | lean-s3 | 14.00 (14.00-14.00) | 8.00 (8.00-8.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | s3-lite-client | 77.00 (77.00-77.00) | 29.00 (29.00-29.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | sigflint-A | 14.00 (13.00-14.00) | 8.00 (8.00-8.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | aws4fetch | 48.00 (48.00-48.00) | 28.00 (28.00-28.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | aws4 | 33.00 (33.00-33.00) | 15.00 (15.00-15.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | wdl | 95.00 (95.00-95.00) | 48.00 (48.00-49.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | lean-s3 | 18.00 (18.00-18.00) | 10.00 (10.00-10.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | s3-lite-client | 79.00 (79.00-79.00) | 32.00 (32.00-33.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | sigflint-A | 10.00 (10.00-10.00) | 5.00 (5.00-5.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | aws4fetch | 44.00 (44.00-44.00) | 26.00 (26.00-26.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | aws4 | 23.00 (23.00-23.00) | 12.00 (12.00-12.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | smithy | 45.00 (45.00-45.00) | 23.00 (23.00-23.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | aws-sig | 62.00 (62.00-62.00) | 109 (109-109) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcCount | bench-body-1k | wdl | 87.00 (87.00-87.00) | 47.00 (46.00-47.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | minio | 20.00 (20.00-20.00) | 13.00 (13.00-13.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | tiny-oss | 119 (119-119) | 77.00 (77.00-77.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | s3-lite-client | 74.00 (74.00-74.00) | 30.00 (29.00-30.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | sigflint-A | 0.37 (0.29-0.49) | 1.29 (1.09-1.45) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-download | aws4fetch | 16.44 (13.40-17.42) | 8.70 (6.74-9.54) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | aws4 | 3.33 (3.25-3.42) | 4.80 (4.35-4.83) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-download | smithy | 16.18 (15.52-16.97) | 10.80 (10.32-12.12) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | aws-sig | 28.86 (28.27-29.36) | 30.49 (24.66-35.65) | Node ahead in median, ranges overlap | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-download | wdl | 37.75 (30.21-43.28) | 21.83 (12.34-23.32) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | minio | 17.17 (14.35-19.27) | 5.91 (5.58-6.56) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | tiny-oss | 8.66 (7.38-9.50) | 34.49 (32.84-35.98) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-download | lean-s3 | 1.82 (1.80-2.24) | 3.24 (2.51-3.49) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-download | s3-lite-client | 42.88 (27.52-45.43) | 14.14 (12.33-15.60) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | sigflint-A | 0.40 (0.39-0.45) | 1.74 (1.42-2.23) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | aws4fetch | 7.24 (4.95-8.76) | 8.17 (6.32-10.90) | Node ahead in median, ranges overlap | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | aws4 | 2.62 (2.44-2.72) | 4.90 (3.67-6.39) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | smithy | 12.05 (11.10-12.99) | 9.37 (8.60-9.80) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | wdl | 22.60 (17.69-40.04) | 13.89 (10.71-19.17) | Bun ahead in median, ranges overlap | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | minio | 14.79 (13.06-15.56) | 4.95 (4.49-5.53) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | s3mini | 10.21 (9.07-10.92) | 6.12 (5.10-7.15) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | tiny-oss | 5.35 (4.99-5.92) | 33.29 (31.23-36.33) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | lean-s3 | 0.92 (0.85-1.11) | 3.26 (2.86-3.43) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | s3-lite-client | 27.60 (22.21-37.40) | 10.99 (9.22-14.72) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-encode | sigflint-A | 0.53 (0.48-0.71) | 2.53 (2.41-3.13) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-encode | aws4fetch | 12.19 (4.97-14.39) | 6.30 (4.85-11.86) | Bun ahead in median, ranges overlap | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-encode | aws4 | 3.34 (3.26-3.51) | 5.39 (4.75-5.69) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-encode | wdl | 34.49 (32.10-41.58) | 15.03 (12.39-16.02) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-encode | lean-s3 | 1.95 (1.83-2.14) | 3.32 (3.00-4.32) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-encode | s3-lite-client | 37.83 (20.08-48.34) | 13.57 (8.32-15.24) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | sigflint-A | 0.40 (0.38-0.46) | 1.56 (1.47-1.73) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-body-1k | aws4fetch | 11.11 (4.60-13.04) | 5.08 (4.58-10.92) | Bun ahead in median, ranges overlap | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | aws4 | 2.92 (2.87-3.02) | 4.04 (3.62-4.12) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-body-1k | smithy | 17.62 (15.18-18.14) | 8.58 (8.37-9.49) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | aws-sig | 28.79 (28.26-30.39) | 38.52 (25.66-41.81) | Node ahead in median, ranges overlap | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-body-1k | wdl | 36.77 (22.10-38.83) | 14.77 (13.17-17.10) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | minio | 19.11 (16.71-21.69) | 4.86 (4.60-5.33) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | tiny-oss | 8.51 (8.06-8.72) | 34.24 (31.69-36.64) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-body-1k | s3-lite-client | 40.47 (31.21-43.57) | 13.20 (8.17-17.23) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | maxRss | - | sigflint-A | 87,150,592 (86,507,520-87,568,384) | 72,269,824 (62,017,536-72,597,504) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | aws4fetch | 104,923,136 (101,208,064-106,647,552) | 78,979,072 (66,654,208-79,597,568) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | aws4 | 85,745,664 (84,627,456-86,876,160) | 88,743,936 (77,291,520-90,222,592) | Node ahead in median, ranges overlap | suspected only: Node is ahead with disjoint ranges in [the confirmation run](../archive/protocol-bun-1.4.5-1.5.0-confirm.md) (81.1 against 83.6 MiB), but Bun's peak RSS includes file-backed pages of the bun executable that change with that file's page-cache state (the same Bun 1.5.0 build peaks at 13.0 or 28.7 MiB on an empty script from two copies of the file), so the gap is not attributed to Bun; not filed |
| C/D | maxRss | - | smithy | 87,437,312 (86,765,568-87,474,176) | 87,797,760 (78,737,408-91,078,656) | Node ahead in median, ranges overlap | shown to be noise by [the confirmation run](../archive/protocol-bun-1.4.5-1.5.0-confirm.md) (ranges overlap); the instrument caveat of the aws4 row applies; nothing to file |
| C/D | maxRss | - | aws-sig | 145,276,928 (144,687,104-146,100,224) | 89,722,880 (74,403,840-90,861,568) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | wdl | 102,998,016 (101,969,920-103,378,944) | 87,887,872 (86,487,040-88,866,816) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | minio | 89,276,416 (88,436,736-89,575,424) | 81,199,104 (80,801,792-82,624,512) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | s3mini | 86,286,336 (84,291,584-87,425,024) | 78,376,960 (77,946,880-79,384,576) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | tiny-oss | 87,949,312 (85,798,912-88,518,656) | 76,177,408 (75,988,992-79,077,376) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | lean-s3 | 84,082,688 (83,091,456-85,299,200) | 79,982,592 (78,807,040-83,677,184) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | maxRss | - | s3-lite-client | 102,191,104 (101,031,936-102,780,928) | 74,514,432 (73,986,048-75,022,336) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cacheEntry | - | sigflint-A | 342 (342-354) | 359 (354-361) | Node ahead, ranges disjoint | suspected only: the two runtimes use different heap instruments (`v8` heap statistics on Node, `bun:jsc` heap size on Bun) |
| C/D | firstMs | - | sigflint-A | 2.33 (1.36-2.48) | 1.66 (1.53-2.16) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | firstMs | - | aws4fetch | 19.39 (18.37-19.67) | 2.58 (1.80-2.94) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | aws4 | 2.24 (2.03-3.27) | 2.21 (1.70-2.98) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | firstMs | - | smithy | 11.55 (11.06-12.26) | 9.66 (9.38-10.01) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | aws-sig | 8.28 (7.46-9.60) | 3.24 (3.03-3.52) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | wdl | 18.99 (18.54-19.85) | 3.42 (2.81-3.71) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | minio | 17.07 (16.60-18.36) | 14.35 (13.98-14.55) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | s3mini | 8.19 (6.72-8.82) | 3.31 (3.00-3.64) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | tiny-oss | 3.63 (2.17-3.74) | 2.16 (1.95-2.40) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | firstMs | - | lean-s3 | 2.16 (1.04-2.52) | 1.40 (0.70-1.50) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | firstMs | - | s3-lite-client | 17.87 (16.85-18.38) | 2.91 (2.19-3.57) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
