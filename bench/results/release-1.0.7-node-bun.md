# Node and Bun pairing for the admitted-pair re-run

Every workload, metric and library measured on both runtimes, from the raw results in this directory (median, then min-max over the rounds; units are those of the metric: ns, bytes, ms or µs). Verdict: a runtime is ahead when its range is disjoint from the other's; otherwise the direction of the medians is given and the ranges overlap. Disposition (for rows where Node is ahead): see the pairing section of `rerun-3-notes.md`. No new issues were filed from this run: the three disjoint non-instrument Node-ahead rows (`aws4` on `bench-download` and `bench-part-put`, and `lean-s3` on `bench-download`) are already covered by [oven-sh/bun#46815](https://github.com/oven-sh/bun/issues/46815) and [oven-sh/bun#51230](https://github.com/oven-sh/bun/issues/51230); the one cell updated by hand (`lean-s3` on `bench-download`) is noted in [protocol-release-1.0.7.md](../archive/protocol-release-1.0.7.md). `sigflint-A` on `bench-encode` stays unresolved because `8936136d` changed path and query encoding since the 1.0.6 [confirmation run](../archive/protocol-bun-1.4.5-1.5.0-confirm.md). The Node-against-Bun comparison is not closed: every row marked "no disposition yet" is open, and a row with overlapping ranges needs alternating samples before it is called a gap or noise. Earlier reports, which this run does not change: [oven-sh/bun#45627](https://github.com/oven-sh/bun/issues/45627) (reading properties of a parsed URL) covers part of a sigflint speed gap; [oven-sh/bun#45699](https://github.com/oven-sh/bun/issues/45699) (`crypto.hash`) and [oven-sh/bun#45700](https://github.com/oven-sh/bun/issues/45700) (`encodeURIComponent`) are single calls compared on their own and not shown to explain any sigflint gap.

| part | metric | workload | library | Node | Bun | verdict | disposition |
|---|---|---|---|---|---|---|---|
| A | speed ns | bench-body-1k | tiny-oss | 50,352 (48,902-51,801) | 22,383 (22,303-22,462) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | s3-lite-client | 64,365 (63,391-65,339) | 52,634 (52,095-53,172) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | sigflint-A | 1,761 (1,755-1,766) | 1,281 (1,240-1,322) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | aws4fetch | 27,293 (26,588-27,997) | 16,007 (16,002-16,012) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | aws4 | 5,011 (4,992-5,030) | 3,088 (3,061-3,114) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | smithy | 9,188 (9,123-9,252) | 5,569 (5,496-5,641) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | aws-sig | 60,798 (60,557-61,038) | 41,586 (41,318-41,853) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | wdl | 67,988 (64,909-71,066) | 53,802 (47,466-60,138) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | minio | 10,126 (10,098-10,154) | 3,014 (2,989-3,038) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | sigflint-B | 1,709 (1,673-1,744) | 1,237 (1,231-1,243) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | tiny-oss | 50,632 (50,330-50,934) | 21,677 (21,430-21,923) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | lean-s3 | 3,282 (3,243-3,321) | 1,709 (1,708-1,709) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | s3-lite-client | 66,655 (65,249-68,061) | 49,802 (49,622-49,981) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | sigflint-A | 1,055 (1,053-1,057) | 653 (639-666) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | aws4fetch | 25,620 (24,903-26,337) | 17,002 (15,874-18,130) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | aws4 | 4,725 (4,717-4,733) | 2,906 (2,905-2,907) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | smithy | 8,427 (8,383-8,471) | 4,648 (4,609-4,686) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | aws-sig | 50,253 (50,237-50,269) | 30,033 (30,020-30,045) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | wdl | 70,851 (70,101-71,601) | 50,612 (46,897-54,327) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | minio | 9,620 (9,601-9,638) | 2,585 (2,574-2,596) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | sigflint-B | 1,002 (960-1,044) | 633 (632-633) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | lean-s3 | 4,273 (4,226-4,320) | 2,775 (2,761-2,789) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | s3-lite-client | 65,636 (65,516-65,756) | 55,176 (54,974-55,378) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | sigflint-A | 1,819 (1,804-1,833) | 1,576 (1,538-1,614) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | aws4fetch | 26,527 (25,944-27,110) | 18,902 (17,962-19,842) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | aws4 | 7,020 (7,016-7,023) | 5,004 (4,936-5,072) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | wdl | 73,782 (72,919-74,644) | 51,272 (46,231-56,312) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | sigflint-B | 1,803 (1,799-1,807) | 1,559 (1,548-1,569) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | s3mini | 24,146 (20,956-27,335) | 16,530 (15,446-17,613) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | tiny-oss | 46,646 (46,284-47,007) | 21,820 (21,604-22,035) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | lean-s3 | 3,168 (3,127-3,209) | 1,895 (1,892-1,898) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | s3-lite-client | 63,023 (61,916-64,130) | 53,532 (52,593-54,471) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | sigflint-A | 1,364 (1,349-1,378) | 950 (935-964) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | aws4fetch | 25,494 (24,977-26,011) | 17,259 (16,242-18,276) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | aws4 | 5,743 (5,742-5,744) | 3,821 (3,784-3,857) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | smithy | 8,541 (8,463-8,619) | 5,566 (5,555-5,577) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | wdl | 66,624 (64,268-68,979) | 44,833 (43,478-46,187) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | minio | 9,104 (9,012-9,196) | 2,787 (2,784-2,790) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | sigflint-B | 1,302 (1,266-1,338) | 925 (923-926) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-post-json | sigflint | 1,358 (1,307-1,419) | 907 (899-909) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | sigflint | 1,528 (1,496-1,540) | 1,146 (1,120-1,243) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | sigflint | 1,212 (1,166-1,243) | 765 (764-767) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | chunk-64k | sigflint | 36,859 (36,489-36,970) | 17,333 (17,228-17,434) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | chunk-end-trailer | sigflint | 2,190 (2,179-2,220) | 840 (826-860) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | event-4k | sigflint | 8,778 (8,676-8,943) | 8,122 (8,030-8,167) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-any | sigflint | 2,972 (2,895-3,010) | 2,497 (2,470-2,700) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | sigflint | 3,190 (3,091-3,223) | 2,763 (2,671-2,865) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | sigv4a-header | sigflint | 16,827 (16,761-17,023) | 15,216 (14,890-15,582) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | sigv4a-presign | sigflint | 18,479 (18,340-18,714) | 17,059 (16,688-17,361) | Bun ahead, ranges disjoint | none needed (Node not ahead); its presigner also calls `encodeURIComponent`, reported separately in [oven-sh/bun#45700](https://github.com/oven-sh/bun/issues/45700) (not shown to explain any gap) |
| B | speed ns | any-post-json | aws-sig | 49,699 (49,309-50,089) | 30,248 (30,163-30,332) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | aws-sig | 50,489 (50,139-50,838) | 31,054 (30,789-31,319) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | aws4 | 5,490 (5,420-5,560) | 3,598 (3,452-3,743) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | aws4 | 4,228 (4,223-4,232) | 2,361 (2,306-2,416) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-any | aws4 | 9,515 (9,473-9,557) | 6,848 (6,613-7,083) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | aws4 | 9,702 (9,663-9,740) | 6,895 (6,627-7,163) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-post-json | aws4fetch | 31,776 (31,208-32,343) | 18,662 (17,676-19,648) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | aws4fetch | 28,707 (25,968-31,445) | 20,057 (19,938-20,175) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | aws4fetch | 31,406 (29,882-32,929) | 18,316 (17,330-19,302) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-any | aws4fetch | 35,396 (33,678-37,113) | 22,910 (22,619-23,201) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | aws4fetch | 34,471 (30,312-38,630) | 21,022 (20,427-21,617) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | minio | 11,266 (11,140-11,392) | 4,272 (4,271-4,273) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-post-json | smithy | 9,920 (9,851-9,988) | 6,463 (6,458-6,467) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | smithy | 9,429 (9,392-9,466) | 6,999 (6,978-7,020) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | smithy | 8,294 (8,268-8,319) | 5,750 (5,710-5,790) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-any | smithy | 10,556 (10,546-10,565) | 8,274 (8,026-8,521) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | smithy | 10,834 (10,583-11,085) | 8,612 (8,462-8,762) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | wdl | 73,382 (71,535-75,229) | 54,979 (52,607-57,351) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | wdl | 80,901 (79,880-81,922) | 49,526 (45,856-53,195) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | allocBytes | bench-download | sigflint-A | 2,625 (2,609-2,625) | 1,435 (1,435-1,436) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | aws4fetch | 30,023 (30,019-30,026) | 13,653 (13,642-13,655) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | aws4 | 10,009 (10,009-10,009) | 5,497 (5,492-5,499) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | smithy | 18,299 (18,299-18,299) | 13,109 (13,099-13,144) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | aws-sig | 71,943 (71,936-71,950) | 49,494 (49,374-49,556) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | wdl | 59,521 (59,519-59,521) | 28,131 (28,117-28,137) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | minio | 8,542 (8,537-8,556) | 5,639 (5,627-5,669) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | tiny-oss | 49,092 (49,089-49,183) | 47,322 (47,254-47,405) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | lean-s3 | 6,385 (6,385-6,385) | 3,911 (3,909-3,914) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | s3-lite-client | 49,870 (49,868-49,877) | 15,867 (15,854-16,958) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | sigflint-A | 4,048 (4,048-4,048) | 2,770 (2,769-2,770) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | aws4fetch | 32,893 (32,844-32,901) | 14,496 (14,488-14,500) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | aws4 | 12,845 (12,842-12,900) | 6,992 (6,973-7,001) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | smithy | 20,501 (20,495-20,503) | 13,979 (13,955-14,007) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | wdl | 61,389 (61,385-61,390) | 27,072 (27,062-27,657) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | minio | 9,116 (9,116-9,116) | 5,587 (5,566-5,594) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | s3mini | 30,200 (30,196-30,244) | 8,794 (8,780-8,823) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | tiny-oss | 50,486 (50,486-50,507) | 46,850 (46,314-46,887) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | lean-s3 | 6,363 (6,362-6,363) | 3,721 (3,721-3,722) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | s3-lite-client | 52,015 (52,014-52,016) | 17,338 (17,327-17,816) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | sigflint-A | 5,632 (5,632-5,632) | 4,373 (4,368-4,375) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | aws4fetch | 33,554 (33,535-33,554) | 16,049 (16,029-16,052) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | aws4 | 13,804 (13,802-13,807) | 7,968 (7,964-7,970) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | wdl | 64,672 (64,672-64,679) | 31,098 (30,526-31,153) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | lean-s3 | 7,251 (7,250-7,251) | 4,426 (4,420-4,427) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | s3-lite-client | 53,049 (53,048-53,050) | 17,840 (17,834-18,346) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | sigflint-A | 4,130 (4,130-4,134) | 2,650 (2,649-2,653) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | aws4fetch | 30,429 (30,370-30,435) | 14,378 (14,334-14,838) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | aws4 | 9,788 (9,751-9,794) | 5,503 (5,501-5,505) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | smithy | 18,737 (18,733-18,737) | 13,817 (13,805-13,855) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | aws-sig | 92,653 (92,640-92,653) | 67,645 (67,442-67,709) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | wdl | 60,068 (60,068-60,072) | 29,289 (29,242-29,814) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | minio | 8,635 (8,634-8,636) | 5,138 (5,116-5,148) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | tiny-oss | 49,695 (49,694-49,698) | 47,178 (47,107-47,296) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | s3-lite-client | 49,938 (49,916-50,110) | 16,503 (16,468-16,520) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | cpuUs | bench-download | sigflint-A | 2.23 (2.09-2.47) | 1.93 (1.83-1.99) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | aws4fetch | 46.96 (46.04-49.30) | 27.73 (23.36-30.45) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | aws4 | 8.80 (8.58-8.83) | 10.64 (9.54-10.93) | Node ahead, ranges disjoint | reported: [oven-sh/bun#46815](https://github.com/oven-sh/bun/issues/46815) (aws4 JIT warm-up; [oven-sh/bun#51217](https://github.com/oven-sh/bun/issues/51217), filed with Bun 1.5.0 figures, was closed as its duplicate) and [oven-sh/bun#51230](https://github.com/oven-sh/bun/issues/51230) (the part-upload CPU rose from Bun 1.4.5 to 1.5.0) |
| C/D | cpuUs | bench-download | smithy | 14.98 (14.41-16.25) | 15.04 (13.97-15.24) | Node ahead in median, ranges overlap | no disposition yet: Node ahead in the median, ranges overlap (in band), so not a reproduced gap and not yet confirmed or shown to be noise; it needs alternating samples first; was Bun ahead in median, ranges overlap in the earlier run; nothing filed with oven-sh/bun |
| C/D | cpuUs | bench-download | aws-sig | 66.22 (65.38-67.10) | 44.49 (43.39-44.71) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | wdl | 85.77 (83.20-86.48) | 63.97 (60.98-69.67) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | minio | 13.80 (13.79-14.31) | 7.59 (7.02-7.64) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | tiny-oss | 77.99 (71.68-78.69) | 30.94 (30.38-31.47) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | lean-s3 | 5.47 (5.12-5.74) | 6.98 (6.79-7.57) | Node ahead, ranges disjoint | confirmed by [the confirmation run](../archive/protocol-bun-1.4.5-1.5.0-confirm.md) and reported in [oven-sh/bun#51230](https://github.com/oven-sh/bun/issues/51230) (gone with BUN_JSC_useFTLJIT=0; closed not planned by Bun as an intentional JSC tier-up change) |
| C/D | cpuUs | bench-download | s3-lite-client | 77.02 (75.20-87.69) | 64.12 (59.91-67.63) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | sigflint-A | 2.29 (2.26-2.33) | 1.97 (1.92-2.07) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | aws4fetch | 40.53 (39.00-57.14) | 22.86 (21.06-28.91) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | aws4 | 9.45 (9.30-9.61) | 10.08 (9.85-10.47) | Node ahead, ranges disjoint | reported: [oven-sh/bun#51230](https://github.com/oven-sh/bun/issues/51230) (in its reduced reproduction aws4 part-upload signing uses 7.75 µs of CPU per call on Bun 1.4.5, 10.25 µs on Bun 1.5.0 and 9.01 µs on Node; gone with BUN_JSC_useFTLJIT=0) and [oven-sh/bun#46815](https://github.com/oven-sh/bun/issues/46815) |
| C/D | cpuUs | bench-part-put | smithy | 13.36 (13.04-13.51) | 10.68 (10.15-11.20) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | wdl | 75.48 (73.14-77.85) | 66.59 (61.09-69.74) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | minio | 12.35 (12.01-12.50) | 4.68 (4.48-4.87) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | s3mini | 26.59 (26.14-28.87) | 26.35 (24.50-28.31) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | tiny-oss | 73.45 (71.97-75.14) | 28.98 (28.40-29.71) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | lean-s3 | 4.52 (4.45-4.57) | 3.67 (3.56-4.07) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | s3-lite-client | 68.45 (67.02-71.89) | 62.95 (54.78-66.04) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | sigflint-A | 2.74 (2.65-2.96) | 2.89 (2.38-2.94) | Node ahead in median, ranges overlap | no disposition yet: Node ahead in the median, ranges overlap (in band), so not a reproduced gap and not yet confirmed or shown to be noise; it needs alternating samples first; was Node ahead in median, ranges overlap in the earlier run; nothing filed with oven-sh/bun |
| C/D | cpuUs | bench-encode | aws4fetch | 39.48 (38.06-40.81) | 24.07 (21.22-28.72) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | aws4 | 10.17 (10.08-10.20) | 7.87 (7.76-7.97) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | wdl | 79.19 (76.26-87.74) | 61.52 (58.34-75.49) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | lean-s3 | 6.43 (6.30-6.48) | 3.79 (3.71-4.36) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | s3-lite-client | 72.62 (65.83-75.76) | 60.71 (52.98-64.51) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | sigflint-A | 2.66 (2.58-2.69) | 2.01 (1.91-2.07) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | aws4fetch | 37.95 (36.86-38.40) | 20.51 (19.43-21.38) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | aws4 | 7.89 (7.76-8.33) | 4.18 (3.98-4.20) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | smithy | 14.16 (13.97-14.69) | 7.45 (7.17-7.69) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | aws-sig | 74.59 (73.98-75.65) | 52.41 (51.88-53.35) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | wdl | 79.53 (78.79-82.26) | 67.77 (66.54-71.88) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | minio | 13.89 (13.73-14.02) | 4.13 (4.02-4.21) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | tiny-oss | 76.26 (73.62-77.48) | 27.98 (27.10-28.52) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | s3-lite-client | 70.32 (68.05-71.40) | 54.58 (51.85-62.72) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | gcCount | bench-download | sigflint-A | 6.00 (6.00-6.00) | 3.00 (3.00-3.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | aws4fetch | 90.00 (90.00-90.00) | 25.00 (25.00-25.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | aws4 | 24.00 (24.00-24.00) | 12.00 (12.00-12.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | smithy | 45.00 (44.00-45.00) | 23.00 (23.00-23.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | aws-sig | 49.00 (48.00-49.00) | 81.00 (81.00-81.00) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcCount | bench-download | wdl | 172 (171-173) | 46.00 (46.00-46.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | minio | 19.00 (19.00-19.00) | 14.00 (14.00-14.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | tiny-oss | 118 (118-118) | 79.00 (79.00-79.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | lean-s3 | 15.00 (15.00-15.00) | 9.00 (9.00-9.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | s3-lite-client | 151 (151-152) | 29.00 (29.00-29.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | sigflint-A | 10.00 (10.00-10.00) | 5.00 (5.00-5.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | aws4fetch | 47.00 (47.00-47.00) | 25.00 (25.00-25.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | aws4 | 31.00 (31.00-31.00) | 13.00 (13.00-13.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | smithy | 49.00 (49.00-49.00) | 22.00 (22.00-23.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | wdl | 91.00 (91.00-91.00) | 42.00 (42.00-42.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | minio | 22.00 (22.00-22.00) | 12.00 (12.00-12.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | s3mini | 89.00 (89.00-89.00) | 14.00 (14.00-14.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | tiny-oss | 122 (122-122) | 75.00 (75.00-75.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | lean-s3 | 14.00 (14.00-14.00) | 8.00 (8.00-8.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | s3-lite-client | 77.00 (77.00-77.00) | 29.00 (29.00-29.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | sigflint-A | 14.00 (13.00-14.00) | 8.00 (8.00-8.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | aws4fetch | 48.00 (48.00-48.00) | 28.00 (28.00-29.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | aws4 | 33.00 (33.00-33.00) | 15.00 (15.00-15.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | wdl | 95.00 (95.00-95.00) | 48.00 (48.00-49.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | lean-s3 | 18.00 (18.00-18.00) | 10.00 (10.00-10.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | s3-lite-client | 79.00 (79.00-79.00) | 32.00 (32.00-32.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | sigflint-A | 10.00 (10.00-10.00) | 5.00 (5.00-5.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | aws4fetch | 44.00 (44.00-44.00) | 26.00 (26.00-26.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | aws4 | 23.00 (23.00-23.00) | 12.00 (12.00-12.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | smithy | 45.00 (45.00-45.00) | 23.00 (23.00-23.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | aws-sig | 62.00 (62.00-62.00) | 109 (109-110) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcCount | bench-body-1k | wdl | 87.00 (87.00-87.00) | 46.00 (46.00-47.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | minio | 20.00 (20.00-20.00) | 13.00 (13.00-13.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | tiny-oss | 119 (119-119) | 77.00 (77.00-77.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | s3-lite-client | 74.00 (74.00-74.00) | 30.00 (29.00-30.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | sigflint-A | 0.34 (0.30-0.58) | 1.10 (0.98-1.40) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-download | aws4fetch | 14.75 (11.75-17.14) | 7.91 (7.51-11.23) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | aws4 | 3.34 (3.10-3.79) | 4.67 (3.49-5.60) | Node ahead in median, ranges overlap | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-download | smithy | 17.44 (13.06-18.95) | 10.09 (9.80-11.77) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | aws-sig | 29.49 (28.52-31.96) | 31.08 (27.95-33.91) | Node ahead in median, ranges overlap | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-download | wdl | 39.29 (35.81-45.43) | 18.09 (15.66-24.96) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | minio | 18.26 (17.51-21.93) | 6.35 (5.39-6.80) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | tiny-oss | 7.92 (7.79-9.51) | 34.12 (32.71-35.73) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-download | lean-s3 | 1.78 (1.74-2.12) | 3.37 (3.31-3.88) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-download | s3-lite-client | 47.98 (44.56-52.71) | 14.34 (12.41-16.75) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | sigflint-A | 0.46 (0.39-0.66) | 1.46 (1.31-1.82) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | aws4fetch | 7.90 (7.43-9.19) | 8.22 (6.66-9.13) | Node ahead in median, ranges overlap | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | aws4 | 2.52 (2.48-2.66) | 5.04 (3.95-5.28) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | smithy | 10.94 (10.68-14.21) | 9.53 (7.96-11.43) | Bun ahead in median, ranges overlap | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | wdl | 30.59 (29.43-32.71) | 15.92 (11.84-21.19) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | minio | 12.46 (7.66-14.10) | 4.76 (4.35-5.50) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | s3mini | 9.35 (7.74-10.67) | 7.07 (6.45-8.20) | Bun ahead in median, ranges overlap | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | tiny-oss | 5.34 (5.09-6.05) | 33.26 (30.74-36.02) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | lean-s3 | 0.89 (0.84-1.09) | 2.79 (2.64-3.35) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | s3-lite-client | 32.01 (15.01-38.50) | 14.75 (10.77-16.68) | Bun ahead in median, ranges overlap | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-encode | sigflint-A | 0.52 (0.51-0.66) | 2.50 (2.30-3.19) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-encode | aws4fetch | 13.34 (5.26-14.69) | 6.45 (5.59-7.58) | Bun ahead in median, ranges overlap | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-encode | aws4 | 3.36 (3.30-3.51) | 5.15 (4.58-5.75) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-encode | wdl | 36.59 (13.35-39.31) | 15.91 (11.49-21.85) | Bun ahead in median, ranges overlap | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-encode | lean-s3 | 1.94 (1.84-1.96) | 3.57 (3.41-5.00) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-encode | s3-lite-client | 41.57 (19.85-47.83) | 12.56 (8.75-16.37) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | sigflint-A | 0.44 (0.41-0.49) | 1.48 (1.36-1.63) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-body-1k | aws4fetch | 11.06 (4.59-15.54) | 6.85 (5.02-11.71) | Bun ahead in median, ranges overlap | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | aws4 | 2.92 (2.90-3.03) | 3.63 (3.49-4.91) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-body-1k | smithy | 16.82 (15.07-20.10) | 8.47 (7.94-9.94) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | aws-sig | 30.02 (28.34-32.63) | 40.66 (35.68-44.31) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-body-1k | wdl | 35.53 (22.75-37.97) | 21.35 (16.54-25.20) | Bun ahead in median, ranges overlap | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | minio | 19.05 (15.53-20.47) | 4.87 (4.70-5.53) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | tiny-oss | 8.18 (8.00-9.67) | 32.82 (31.33-33.79) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-body-1k | s3-lite-client | 43.83 (25.99-47.01) | 11.27 (9.88-14.86) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | maxRss | - | sigflint-A | 86,253,568 (85,123,072-86,753,280) | 69,074,944 (68,902,912-69,484,544) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | aws4fetch | 105,410,560 (103,895,040-106,065,920) | 75,194,368 (74,878,976-75,862,016) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | aws4 | 85,852,160 (85,602,304-86,257,664) | 85,016,576 (82,948,096-88,133,632) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | maxRss | - | smithy | 87,666,688 (86,675,456-87,973,888) | 83,234,816 (82,042,880-87,638,016) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | maxRss | - | aws-sig | 145,330,176 (144,080,896-145,821,696) | 85,938,176 (84,905,984-87,531,520) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | wdl | 103,038,976 (101,974,016-103,436,288) | 84,148,224 (82,604,032-84,660,224) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | minio | 88,924,160 (88,637,440-89,374,720) | 77,996,032 (77,074,432-79,003,648) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | s3mini | 86,528,000 (85,475,328-87,588,864) | 75,395,072 (74,747,904-75,554,816) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | tiny-oss | 88,698,880 (87,703,552-89,464,832) | 73,707,520 (72,876,032-74,797,056) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | lean-s3 | 85,049,344 (84,402,176-85,528,576) | 77,148,160 (75,464,704-77,377,536) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | s3-lite-client | 102,285,312 (101,662,720-102,567,936) | 71,344,128 (70,311,936-72,019,968) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cacheEntry | - | sigflint-A | 342 (341-342) | 360 (359-360) | Node ahead, ranges disjoint | suspected only: the two runtimes use different heap instruments (`v8` heap statistics on Node, `bun:jsc` heap size on Bun) |
| C/D | firstMs | - | sigflint-A | 1.93 (1.25-2.85) | 1.76 (1.57-2.22) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | firstMs | - | aws4fetch | 18.72 (16.80-20.50) | 2.24 (1.97-2.54) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | aws4 | 2.09 (1.52-2.86) | 2.13 (1.83-2.26) | Node ahead in median, ranges overlap | no disposition yet: Node ahead in the median, ranges overlap (in band), so not a reproduced gap and not yet confirmed or shown to be noise; it needs alternating samples first; was Bun ahead in median, ranges overlap in the earlier run; nothing filed with oven-sh/bun |
| C/D | firstMs | - | smithy | 11.32 (10.13-11.46) | 9.56 (9.37-9.99) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | aws-sig | 7.78 (6.70-10.03) | 3.09 (2.96-3.50) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | wdl | 18.94 (16.78-20.69) | 3.35 (2.92-3.59) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | minio | 16.75 (15.83-18.01) | 14.03 (13.83-14.27) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | s3mini | 7.66 (5.84-8.10) | 3.41 (2.86-4.07) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | tiny-oss | 2.74 (2.29-3.44) | 2.02 (1.58-2.34) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | firstMs | - | lean-s3 | 1.25 (1.12-1.85) | 1.41 (0.65-1.95) | Node ahead in median, ranges overlap | no disposition yet: Node ahead in the median, ranges overlap (in band), so not a reproduced gap and not yet confirmed or shown to be noise; it needs alternating samples first; was Bun ahead in median, ranges overlap in the earlier run; nothing filed with oven-sh/bun |
| C/D | firstMs | - | s3-lite-client | 17.79 (17.56-18.23) | 3.08 (2.78-3.55) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
