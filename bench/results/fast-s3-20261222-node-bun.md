# Node and Bun pairing for the admitted-pair re-run

Every workload, metric and library measured on both runtimes, from the raw results in this directory (median, then min-max over the rounds; units are those of the metric: ns, bytes, ms or µs). Verdict: a runtime is ahead when its range is disjoint from the other's; otherwise the direction of the medians is given and the ranges overlap. Disposition (for rows where Node is ahead): see the pairing section of `rerun-3-notes.md`. Nothing has been filed, edited or commented on at oven-sh/bun from this run. The Node-against-Bun comparison is not closed: every row marked "no disposition yet" is open, and a row with overlapping ranges needs alternating samples before it is called a gap or noise. Earlier reports, which this run does not change: [oven-sh/bun#45627](https://github.com/oven-sh/bun/issues/45627) (reading properties of a parsed URL) covers part of a sigflint speed gap; [oven-sh/bun#45699](https://github.com/oven-sh/bun/issues/45699) (`crypto.hash`) and [oven-sh/bun#45700](https://github.com/oven-sh/bun/issues/45700) (`encodeURIComponent`) are single calls compared on their own and not shown to explain any sigflint gap.

| part | metric | workload | library | Node | Bun | verdict | disposition |
|---|---|---|---|---|---|---|---|
| A | speed ns | bench-body-1k | tiny-oss | 26,648 (26,476-26,819) | 23,214 (23,118-23,309) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | s3-lite-client | 63,082 (62,756-63,408) | 48,741 (47,792-49,689) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | fast-s3 | 1,701 (1,699-1,702) | 1,624 (1,619-1,628) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | sigflint-A | 1,666 (1,650-1,682) | 1,392 (1,388-1,396) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | aws4fetch | 30,848 (29,181-32,515) | 20,590 (19,820-21,360) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | aws4 | 4,833 (4,826-4,839) | 3,364 (3,353-3,374) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | smithy | 7,811 (7,784-7,837) | 5,509 (5,476-5,541) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | aws-sig | 61,583 (60,360-62,806) | 44,066 (43,768-44,363) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | wdl | 71,225 (71,022-71,428) | 61,002 (60,677-61,327) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | minio | 7,569 (7,556-7,582) | 3,236 (3,232-3,239) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | sigflint-B | 1,674 (1,661-1,686) | 1,383 (1,372-1,393) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | tiny-oss | 25,681 (25,634-25,728) | 22,325 (22,272-22,377) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | lean-s3 | 2,204 (2,200-2,207) | 1,662 (1,652-1,671) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | s3-lite-client | 62,230 (61,646-62,813) | 48,071 (46,949-49,193) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | fast-s3 | 1,132 (1,119-1,144) | 945 (942-947) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | sigflint-A | 964 (963-965) | 747 (746-747) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | aws4fetch | 28,105 (27,350-28,859) | 19,411 (19,251-19,570) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | aws4 | 4,434 (4,426-4,441) | 3,048 (3,045-3,051) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | smithy | 6,780 (6,762-6,798) | 4,659 (4,613-4,704) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | aws-sig | 50,165 (50,001-50,329) | 32,040 (31,571-32,509) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | wdl | 72,858 (65,899-79,817) | 52,161 (51,323-52,998) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | minio | 6,813 (6,789-6,836) | 2,531 (2,528-2,534) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | sigflint-B | 974 (967-980) | 748 (746-749) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | lean-s3 | 3,293 (3,278-3,308) | 2,790 (2,769-2,811) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | s3-lite-client | 61,658 (58,672-64,644) | 47,314 (45,579-49,048) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | fast-s3 | 1,993 (1,985-2,000) | 1,743 (1,729-1,756) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | sigflint-A | 1,779 (1,778-1,779) | 1,787 (1,755-1,819) | Node ahead in median, ranges overlap | no disposition yet: Node ahead in the median, ranges overlap (in band), so not a reproduced gap and not yet confirmed or shown to be noise; it needs alternating samples first; was Bun ahead, ranges disjoint in the earlier run; nothing filed with oven-sh/bun |
| A | speed ns | bench-encode | aws4fetch | 31,395 (29,441-33,348) | 20,112 (19,538-20,686) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | aws4 | 6,744 (6,670-6,818) | 5,158 (5,137-5,178) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | wdl | 66,458 (66,063-66,852) | 51,028 (50,213-51,842) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | sigflint-B | 1,779 (1,773-1,784) | 1,779 (1,755-1,802) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| A | speed ns | bench-part-put | s3mini | 24,208 (23,898-24,517) | 16,573 (15,838-17,308) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | tiny-oss | 26,314 (26,130-26,498) | 22,410 (22,249-22,571) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | lean-s3 | 2,542 (2,535-2,548) | 1,985 (1,968-2,002) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | s3-lite-client | 64,524 (59,625-69,422) | 50,424 (49,609-51,238) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | fast-s3 | 1,321 (1,304-1,337) | 1,059 (1,057-1,061) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | sigflint-A | 1,229 (1,217-1,241) | 1,026 (1,010-1,042) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | aws4fetch | 31,143 (30,678-31,608) | 20,887 (20,862-20,911) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | aws4 | 5,823 (5,803-5,843) | 4,079 (4,052-4,106) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | smithy | 8,111 (8,016-8,205) | 5,747 (5,680-5,813) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | wdl | 62,276 (62,271-62,280) | 50,752 (49,990-51,514) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | minio | 7,232 (7,216-7,248) | 2,903 (2,902-2,904) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | sigflint-B | 1,232 (1,215-1,248) | 1,021 (1,020-1,022) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-post-json | sigflint | 1,312 (1,303-1,325) | 899 (892-913) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | sigflint | 1,489 (1,479-1,501) | 1,177 (1,159-1,193) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | sigflint | 1,056 (1,053-1,067) | 745 (720-754) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | chunk-64k | sigflint | 17,526 (17,342-17,671) | 18,702 (17,824-20,063) | Node ahead, ranges disjoint | no disposition yet: was Bun ahead, ranges disjoint in the earlier run; nothing filed with oven-sh/bun |
| B | speed ns | chunk-end-trailer | sigflint | 1,789 (1,765-1,815) | 946 (938-969) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | event-4k | sigflint | 3,188 (3,178-3,188) | 2,205 (2,147-2,288) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-any | sigflint | 1,750 (1,731-1,772) | 1,501 (1,487-1,510) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | sigflint | 2,034 (2,024-2,045) | 1,699 (1,684-1,709) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | sigv4a-header | sigflint | 16,571 (16,477-16,751) | 14,721 (14,672-14,795) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | sigv4a-presign | sigflint | 16,375 (16,204-16,540) | 14,832 (14,752-14,999) | Bun ahead, ranges disjoint | none needed (Node not ahead); its presigner also calls `encodeURIComponent`, reported separately in [oven-sh/bun#45700](https://github.com/oven-sh/bun/issues/45700) (not shown to explain any gap) |
| B | speed ns | any-post-json | aws-sig | 52,619 (52,072-53,165) | 30,916 (30,803-31,028) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | aws-sig | 52,770 (51,507-54,032) | 31,796 (31,726-31,866) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | aws4 | 6,392 (6,312-6,472) | 3,691 (3,679-3,703) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | aws4 | 4,934 (4,858-5,009) | 2,481 (2,451-2,510) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-any | aws4 | 10,825 (10,720-10,929) | 6,971 (6,903-7,038) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | aws4 | 11,015 (10,962-11,068) | 6,851 (6,788-6,913) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-post-json | aws4fetch | 42,845 (42,439-43,251) | 21,370 (20,235-22,505) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | aws4fetch | 35,809 (34,062-37,555) | 21,437 (21,083-21,791) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | aws4fetch | 31,984 (30,517-33,451) | 19,715 (19,551-19,878) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-any | aws4fetch | 47,005 (44,284-49,726) | 25,045 (24,648-25,442) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | aws4fetch | 49,569 (49,375-49,762) | 24,653 (23,926-25,379) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | minio | 10,274 (10,087-10,461) | 4,136 (4,069-4,203) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-post-json | smithy | 8,983 (8,852-9,114) | 5,981 (5,912-6,050) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | smithy | 9,189 (9,094-9,283) | 6,456 (6,399-6,513) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | smithy | 7,761 (7,653-7,869) | 5,288 (5,187-5,388) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-any | smithy | 10,534 (10,342-10,725) | 7,793 (7,719-7,866) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | smithy | 10,886 (10,635-11,137) | 7,926 (7,875-7,977) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | wdl | 79,897 (75,212-84,581) | 52,345 (51,482-53,208) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | wdl | 70,148 (69,318-70,978) | 47,111 (45,817-48,404) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | allocBytes | bench-download | sigflint-A | 2,816 (2,816-2,816) | 1,276 (1,275-1,276) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | aws4fetch | 29,620 (29,616-29,620) | 12,413 (12,408-12,414) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | aws4 | 9,611 (9,611-9,611) | 5,386 (5,386-5,391) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | smithy | 17,896 (17,896-17,896) | 11,963 (11,944-11,963) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | aws-sig | 71,542 (71,540-71,549) | 45,596 (45,490-45,614) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | wdl | 59,521 (59,519-59,521) | 26,205 (26,189-26,218) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | minio | 8,110 (8,109-8,111) | 4,458 (4,456-4,459) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | tiny-oss | 48,677 (48,677-48,678) | 44,295 (44,265-44,381) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | lean-s3 | 5,716 (5,716-5,716) | 3,421 (3,421-3,422) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | s3-lite-client | 49,192 (49,187-49,201) | 14,357 (14,338-15,171) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | fast-s3 | 3,400 (3,400-3,400) | 2,328 (2,328-2,335) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | sigflint-A | 3,632 (3,632-3,632) | 2,362 (2,362-2,362) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | aws4fetch | 32,919 (32,844-32,921) | 13,989 (13,987-13,989) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | aws4 | 12,896 (12,896-12,905) | 6,276 (6,271-6,278) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | smithy | 20,560 (20,559-20,568) | 12,596 (12,575-12,622) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | wdl | 61,389 (61,388-61,390) | 25,768 (25,764-25,772) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | minio | 9,306 (9,306-9,308) | 4,775 (4,765-4,776) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | s3mini | 30,161 (30,161-30,199) | 8,569 (8,569-8,570) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | tiny-oss | 50,487 (50,484-50,487) | 43,846 (43,820-43,857) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | lean-s3 | 6,040 (6,040-6,041) | 3,604 (3,603-3,605) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | s3-lite-client | 51,746 (51,744-51,747) | 15,956 (15,955-16,843) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | fast-s3 | 3,744 (3,744-3,744) | 2,484 (2,484-2,484) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | sigflint-A | 5,600 (5,600-5,600) | 4,442 (4,439-4,444) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | aws4fetch | 32,958 (32,941-32,960) | 14,574 (14,572-14,575) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | aws4 | 13,558 (13,556-13,560) | 6,863 (6,847-6,867) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | wdl | 64,673 (64,671-64,715) | 28,869 (28,867-29,903) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | lean-s3 | 6,721 (6,721-6,721) | 3,616 (3,616-3,621) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | s3-lite-client | 52,382 (52,382-52,383) | 16,694 (16,690-16,698) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | fast-s3 | 4,705 (4,705-4,705) | 3,176 (3,176-3,177) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | sigflint-A | 4,049 (4,034-4,049) | 2,267 (2,267-2,267) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | aws4fetch | 30,090 (30,028-30,095) | 14,622 (14,611-15,447) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | aws4 | 9,666 (9,661-9,668) | 6,537 (6,528-6,545) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | smithy | 18,619 (18,619-18,651) | 13,396 (13,396-13,403) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | aws-sig | 91,570 (91,545-91,570) | 64,449 (64,420-64,480) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | wdl | 60,064 (60,061-60,064) | 27,773 (27,735-28,704) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | minio | 8,423 (8,423-8,424) | 5,635 (5,625-5,636) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | tiny-oss | 49,447 (49,446-49,448) | 44,831 (44,817-44,834) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | s3-lite-client | 49,683 (49,683-49,683) | 16,507 (16,505-16,511) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | fast-s3 | 3,834 (3,834-3,835) | 4,233 (4,233-4,233) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | cpuUs | bench-download | sigflint-A | 2.39 (2.37-2.59) | 1.94 (1.89-1.97) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | aws4fetch | 34.01 (33.56-34.20) | 28.89 (27.89-29.22) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | aws4 | 7.45 (7.37-8.16) | 9.62 (9.57-9.65) | Node ahead, ranges disjoint | reported: [oven-sh/bun#46815](https://github.com/oven-sh/bun/issues/46815) (aws4 JIT warm-up; [oven-sh/bun#51217](https://github.com/oven-sh/bun/issues/51217), filed with Bun 1.5.0 figures, was closed as its duplicate) and [oven-sh/bun#51230](https://github.com/oven-sh/bun/issues/51230) (the part-upload CPU rose from Bun 1.4.5 to 1.5.0) |
| C/D | cpuUs | bench-download | smithy | 13.66 (13.23-14.30) | 13.81 (12.67-14.17) | Node ahead in median, ranges overlap | no disposition yet: Node ahead in the median, ranges overlap (in band), so not a reproduced gap and not yet confirmed or shown to be noise; it needs alternating samples first; was Node ahead in median, ranges overlap in the earlier run; nothing filed with oven-sh/bun |
| C/D | cpuUs | bench-download | aws-sig | 63.65 (61.56-64.13) | 40.40 (38.92-41.83) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | wdl | 84.27 (82.37-84.47) | 73.51 (73.50-92.46) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | minio | 12.63 (12.60-12.65) | 5.90 (5.72-6.07) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | tiny-oss | 75.46 (75.12-78.32) | 27.46 (27.14-27.75) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | lean-s3 | 4.14 (3.62-4.26) | 5.88 (5.56-6.29) | Node ahead, ranges disjoint | confirmed by [the confirmation run](../archive/protocol-bun-1.4.5-1.5.0-confirm.md) and reported in [oven-sh/bun#51230](https://github.com/oven-sh/bun/issues/51230) (gone with BUN_JSC_useFTLJIT=0; closed not planned by Bun as an intentional JSC tier-up change) |
| C/D | cpuUs | bench-download | s3-lite-client | 69.84 (68.41-98.13) | 66.79 (60.25-67.25) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | fast-s3 | 2.46 (2.44-2.62) | 2.85 (2.65-3.06) | Node ahead, ranges disjoint | no disposition yet: not in the earlier table in the earlier run; nothing filed with oven-sh/bun |
| C/D | cpuUs | bench-part-put | sigflint-A | 2.20 (2.16-2.23) | 1.89 (1.88-2.05) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | aws4fetch | 33.31 (32.24-34.15) | 27.32 (23.22-28.58) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | aws4 | 9.35 (9.30-10.32) | 9.40 (9.24-10.13) | Node ahead in median, ranges overlap | no disposition yet: Node ahead in the median, ranges overlap (in band), so not a reproduced gap and not yet confirmed or shown to be noise; it needs alternating samples first; was Node ahead, ranges disjoint in the earlier run; nothing filed with oven-sh/bun |
| C/D | cpuUs | bench-part-put | smithy | 13.83 (13.67-14.04) | 10.52 (9.75-11.26) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | wdl | 77.33 (73.30-79.28) | 69.10 (68.98-97.61) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | minio | 12.15 (12.14-12.74) | 4.19 (4.03-4.20) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | s3mini | 27.45 (26.14-28.36) | 26.36 (25.25-27.06) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | tiny-oss | 72.68 (69.68-78.40) | 26.52 (25.32-27.45) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | lean-s3 | 3.65 (3.63-3.76) | 3.29 (3.12-3.34) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | s3-lite-client | 62.36 (60.59-79.25) | 60.64 (58.24-70.96) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | fast-s3 | 1.78 (1.76-1.82) | 1.76 (1.69-1.79) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | sigflint-A | 3.09 (3.08-3.19) | 2.22 (2.18-2.27) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | aws4fetch | 32.97 (32.87-64.77) | 21.53 (20.48-32.83) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | aws4 | 10.21 (10.08-11.10) | 7.32 (6.86-7.52) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | wdl | 81.66 (79.09-86.90) | 70.39 (61.43-95.68) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | lean-s3 | 4.41 (4.33-4.75) | 3.26 (3.10-3.28) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | s3-lite-client | 70.91 (66.49-77.91) | 65.75 (55.03-66.67) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | fast-s3 | 2.43 (2.43-2.45) | 2.39 (2.07-2.47) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | sigflint-A | 2.62 (2.56-2.76) | 1.65 (1.57-1.70) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | aws4fetch | 33.95 (32.09-56.34) | 27.30 (21.34-34.67) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | aws4 | 7.69 (7.60-7.98) | 3.84 (3.83-4.13) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | smithy | 13.24 (12.69-13.38) | 6.62 (6.50-6.83) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | aws-sig | 72.02 (71.63-72.20) | 48.19 (44.94-48.39) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | wdl | 78.86 (74.04-93.39) | 70.24 (65.24-92.71) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | minio | 12.97 (12.91-13.18) | 3.82 (3.71-3.85) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | tiny-oss | 78.22 (76.80-79.14) | 26.19 (24.85-26.94) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | s3-lite-client | 65.28 (63.19-75.48) | 65.94 (64.81-72.11) | Node ahead in median, ranges overlap | no disposition yet: Node ahead in the median, ranges overlap (in band), so not a reproduced gap and not yet confirmed or shown to be noise; it needs alternating samples first; was Bun ahead, ranges disjoint in the earlier run; nothing filed with oven-sh/bun |
| C/D | cpuUs | bench-body-1k | fast-s3 | 2.81 (2.77-2.87) | 2.19 (2.06-2.20) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | sigflint-A | 84,910,080 (84,828,160-85,069,824) | 79,237,120 (78,278,656-79,667,200) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | aws4fetch | 104,542,208 (103,391,232-104,562,688) | 81,350,656 (79,351,808-81,477,632) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | aws4 | 84,799,488 (83,976,192-85,983,232) | 92,176,384 (91,873,280-93,184,000) | Node ahead, ranges disjoint | no disposition yet: was Bun ahead in median, ranges overlap in the earlier run; nothing filed with oven-sh/bun |
| C/D | maxRss | - | smithy | 87,060,480 (86,192,128-88,567,808) | 94,199,808 (92,336,128-94,683,136) | Node ahead, ranges disjoint | no disposition yet: was Bun ahead in median, ranges overlap in the earlier run; nothing filed with oven-sh/bun |
| C/D | maxRss | - | aws-sig | 219,463,680 (218,308,608-221,188,096) | 93,913,088 (93,704,192-94,781,440) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | wdl | 102,461,440 (102,264,832-102,662,144) | 90,664,960 (88,141,824-91,136,000) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | minio | 89,329,664 (88,453,120-89,493,504) | 84,135,936 (83,972,096-84,705,280) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | s3mini | 86,093,824 (85,622,784-86,282,240) | 81,207,296 (81,014,784-81,694,720) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | tiny-oss | 87,724,032 (87,400,448-87,998,464) | 79,867,904 (78,295,040-80,891,904) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | lean-s3 | 85,254,144 (84,168,704-85,442,560) | 86,188,032 (84,869,120-86,380,544) | Node ahead in median, ranges overlap | no disposition yet: Node ahead in the median, ranges overlap (in band), so not a reproduced gap and not yet confirmed or shown to be noise; it needs alternating samples first; was Bun ahead, ranges disjoint in the earlier run; nothing filed with oven-sh/bun |
| C/D | maxRss | - | s3-lite-client | 101,339,136 (99,196,928-102,375,424) | 77,144,064 (76,623,872-77,963,264) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | fast-s3 | 85,553,152 (85,241,856-85,889,024) | 81,416,192 (80,539,648-81,846,272) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | gcCount | bench-download | sigflint-A | 6.00 (6.00-7.00) | 1.00 (1.00-1.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | aws4fetch | 89.00 (89.00-90.00) | 12.00 (12.00-12.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | aws4 | 23.00 (23.00-23.00) | 6.00 (6.00-6.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | smithy | 44.00 (44.00-44.00) | 11.00 (11.00-11.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | aws-sig | 23.00 (23.00-24.00) | 40.00 (40.00-40.00) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcCount | bench-download | wdl | 172 (172-173) | 23.00 (23.00-24.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | minio | 19.00 (19.00-19.00) | 6.00 (6.00-6.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | tiny-oss | 117 (117-117) | 40.00 (40.00-40.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | lean-s3 | 14.00 (14.00-14.00) | 4.00 (4.00-4.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | s3-lite-client | 149 (149-150) | 14.00 (14.00-14.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | fast-s3 | 8.00 (8.00-8.00) | 2.00 (2.00-2.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | sigflint-A | 9.00 (9.00-9.00) | 2.00 (2.00-2.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | aws4fetch | 52.00 (52.00-52.00) | 13.00 (13.00-13.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | aws4 | 31.00 (31.00-31.00) | 6.00 (6.00-6.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | smithy | 49.00 (49.00-49.00) | 11.00 (11.00-11.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | wdl | 91.00 (91.00-91.00) | 21.00 (21.00-22.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | minio | 22.00 (22.00-22.00) | 6.00 (6.00-6.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | s3mini | 89.00 (89.00-89.00) | 7.00 (7.00-7.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | tiny-oss | 121 (121-121) | 38.00 (38.00-38.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | lean-s3 | 14.00 (14.00-14.00) | 4.00 (4.00-4.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | s3-lite-client | 77.00 (77.00-77.00) | 14.00 (14.00-15.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | fast-s3 | 9.00 (9.00-9.00) | 2.00 (2.00-2.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | sigflint-A | 14.00 (14.00-14.00) | 4.00 (4.00-4.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | aws4fetch | 47.00 (47.00-47.00) | 14.00 (14.00-14.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | aws4 | 32.00 (32.00-33.00) | 7.00 (7.00-7.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | wdl | 95.00 (95.00-95.00) | 25.00 (25.00-25.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | lean-s3 | 16.00 (16.00-16.00) | 4.00 (4.00-4.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | s3-lite-client | 78.00 (78.00-78.00) | 16.00 (16.00-16.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | fast-s3 | 11.00 (11.00-11.00) | 3.00 (3.00-3.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | sigflint-A | 10.00 (10.00-10.00) | 2.00 (2.00-2.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | aws4fetch | 44.00 (44.00-44.00) | 14.00 (14.00-15.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | aws4 | 23.00 (23.00-23.00) | 6.00 (6.00-6.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | smithy | 45.00 (45.00-45.00) | 12.00 (12.00-12.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | aws-sig | 29.00 (29.00-29.00) | 56.00 (56.00-56.00) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcCount | bench-body-1k | wdl | 87.00 (87.00-87.00) | 24.00 (24.00-24.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | minio | 20.00 (20.00-20.00) | 7.00 (7.00-7.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | tiny-oss | 119 (119-119) | 39.00 (39.00-39.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | s3-lite-client | 73.00 (73.00-74.00) | 15.00 (15.00-16.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | fast-s3 | 9.00 (9.00-9.00) | 4.00 (4.00-4.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | sigflint-A | 0.41 (0.40-0.48) | 0.36 (0.31-0.42) | Bun ahead in median, ranges overlap | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | aws4fetch | 10.67 (10.03-10.92) | 7.15 (6.48-7.35) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | aws4 | 2.17 (2.09-3.66) | 2.60 (2.60-3.71) | Node ahead in median, ranges overlap | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-download | smithy | 11.43 (10.82-12.21) | 8.34 (8.00-8.82) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | aws-sig | 27.28 (22.91-29.06) | 21.07 (14.19-25.80) | Bun ahead in median, ranges overlap | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | wdl | 43.47 (43.21-43.73) | 16.07 (14.17-24.19) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | minio | 14.94 (14.02-16.09) | 3.54 (3.49-4.78) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | tiny-oss | 6.32 (5.68-6.43) | 28.29 (27.72-28.41) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-download | lean-s3 | 1.05 (0.87-1.19) | 2.19 (2.05-2.52) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-download | s3-lite-client | 26.65 (24.50-50.53) | 11.48 (9.51-13.88) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | fast-s3 | 0.39 (0.34-0.62) | 0.94 (0.87-1.02) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | sigflint-A | 0.40 (0.39-0.50) | 1.00 (0.85-1.04) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | aws4fetch | 6.77 (6.31-9.74) | 6.87 (5.35-8.05) | Node ahead in median, ranges overlap | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | aws4 | 2.55 (2.52-4.39) | 3.06 (3.01-3.16) | Node ahead in median, ranges overlap | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | smithy | 12.99 (11.36-13.26) | 6.97 (6.36-7.29) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | wdl | 39.00 (28.18-41.00) | 14.05 (13.89-18.94) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | minio | 14.30 (8.93-14.72) | 3.16 (2.74-3.27) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | s3mini | 10.15 (9.56-10.18) | 5.03 (4.28-5.49) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | tiny-oss | 6.05 (5.60-6.18) | 27.41 (26.19-28.49) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | lean-s3 | 0.88 (0.82-0.95) | 1.92 (1.13-2.14) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | s3-lite-client | 14.11 (13.79-40.53) | 11.58 (10.42-12.47) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | fast-s3 | 0.37 (0.36-0.51) | 1.26 (0.95-1.37) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-encode | sigflint-A | 0.60 (0.56-0.73) | 1.26 (1.25-1.55) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-encode | aws4fetch | 7.03 (5.94-16.74) | 5.40 (3.92-10.50) | Bun ahead in median, ranges overlap | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-encode | aws4 | 2.58 (2.48-4.22) | 3.41 (3.39-3.63) | Node ahead in median, ranges overlap | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-encode | wdl | 41.72 (39.65-42.22) | 17.94 (17.15-18.33) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-encode | lean-s3 | 0.89 (0.86-1.10) | 1.73 (1.61-2.73) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-encode | s3-lite-client | 32.29 (25.90-38.37) | 12.28 (10.73-13.30) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-encode | fast-s3 | 0.42 (0.42-0.42) | 1.43 (1.31-1.60) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-body-1k | sigflint-A | 0.40 (0.37-0.48) | 1.04 (0.82-1.30) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-body-1k | aws4fetch | 10.37 (7.01-15.78) | 8.29 (4.73-12.52) | Bun ahead in median, ranges overlap | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | aws4 | 2.17 (2.05-2.73) | 2.72 (2.45-3.05) | Node ahead in median, ranges overlap | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-body-1k | smithy | 10.53 (10.21-11.92) | 6.67 (6.24-7.43) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | aws-sig | 26.33 (25.24-27.23) | 34.55 (15.41-35.33) | Node ahead in median, ranges overlap | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-body-1k | wdl | 41.70 (24.85-44.80) | 16.66 (16.03-24.44) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | minio | 13.70 (9.95-14.48) | 3.69 (3.66-4.41) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | tiny-oss | 5.62 (4.87-5.72) | 27.29 (24.63-28.31) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-body-1k | s3-lite-client | 33.83 (16.27-39.59) | 13.22 (11.46-15.85) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | fast-s3 | 0.37 (0.36-0.37) | 2.04 (1.46-2.55) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | cacheEntry | - | sigflint-A | 354 (354-354) | 360 (355-361) | Node ahead, ranges disjoint | suspected only: the two runtimes use different heap instruments (`v8` heap statistics on Node, `bun:jsc` heap size on Bun) |
| C/D | firstMs | - | sigflint-A | 1.87 (1.41-1.87) | 1.81 (1.65-2.01) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | firstMs | - | aws4fetch | 18.60 (17.68-18.90) | 2.36 (2.16-2.56) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | aws4 | 2.52 (2.20-3.40) | 2.48 (2.22-2.78) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | firstMs | - | smithy | 11.71 (9.45-11.94) | 10.15 (9.99-10.38) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | firstMs | - | aws-sig | 8.07 (7.55-8.42) | 3.29 (3.21-3.44) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | wdl | 20.00 (18.45-20.47) | 3.15 (2.85-3.77) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | minio | 17.31 (16.93-17.94) | 14.27 (13.81-14.37) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | s3mini | 7.03 (6.40-7.44) | 3.37 (3.33-3.58) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | tiny-oss | 2.61 (2.57-2.76) | 2.00 (1.89-2.19) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | lean-s3 | 1.60 (0.54-1.61) | 1.28 (1.24-1.40) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | firstMs | - | s3-lite-client | 16.98 (16.75-17.78) | 2.56 (2.29-2.80) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | fast-s3 | 2.10 (0.78-3.47) | 2.22 (2.15-2.50) | Node ahead in median, ranges overlap | no disposition yet: Node ahead in the median, ranges overlap (in band), so not a reproduced gap and not yet confirmed or shown to be noise; it needs alternating samples first; nothing filed with oven-sh/bun |
