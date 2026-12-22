# Node and Bun pairing for the admitted-pair re-run

Every workload, metric and library measured on both runtimes, from the raw results in this directory (median, then min-max over the rounds; units are those of the metric: ns, bytes, ms or µs). Verdict: a runtime is ahead when its range is disjoint from the other's; otherwise the direction of the medians is given and the ranges overlap. Disposition (for rows where Node is ahead): see the pairing section of `rerun-3-notes.md`. Nothing has been filed, edited or commented on at oven-sh/bun from this run. The Node-against-Bun comparison is not closed: every row marked "no disposition yet" is open, and a row with overlapping ranges needs alternating samples before it is called a gap or noise. Earlier reports, which this run does not change: [oven-sh/bun#45627](https://github.com/oven-sh/bun/issues/45627) (reading properties of a parsed URL) covers part of a sigflint speed gap; [oven-sh/bun#45699](https://github.com/oven-sh/bun/issues/45699) (`crypto.hash`) and [oven-sh/bun#45700](https://github.com/oven-sh/bun/issues/45700) (`encodeURIComponent`) are single calls compared on their own and not shown to explain any sigflint gap.

| part | metric | workload | library | Node | Bun | verdict | disposition |
|---|---|---|---|---|---|---|---|
| A | speed ns | bench-body-1k | tiny-oss | 27,040 (26,980-27,099) | 22,934 (22,834-23,033) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | s3-lite-client | 65,093 (64,434-65,752) | 47,682 (47,084-48,280) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | fast-s3 | 1,718 (1,716-1,720) | 1,606 (1,591-1,621) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | sigflint-A | 1,702 (1,668-1,736) | 1,378 (1,369-1,387) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | aws4fetch | 29,388 (28,961-29,814) | 19,500 (19,160-19,839) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | aws4 | 4,904 (4,884-4,924) | 3,374 (3,370-3,378) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | smithy | 7,729 (7,664-7,794) | 5,467 (5,457-5,477) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | aws-sig | 61,190 (60,961-61,418) | 43,758 (43,756-43,759) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | wdl | 75,529 (73,517-77,541) | 56,309 (54,433-58,184) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | minio | 7,632 (7,616-7,647) | 3,219 (3,212-3,225) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | sigflint-B | 1,703 (1,668-1,738) | 1,376 (1,368-1,384) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | tiny-oss | 26,011 (25,985-26,037) | 22,273 (22,264-22,281) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | lean-s3 | 2,257 (2,240-2,274) | 1,651 (1,648-1,654) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | s3-lite-client | 66,271 (64,708-67,833) | 47,015 (47,000-47,030) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | fast-s3 | 1,139 (1,137-1,141) | 938 (933-943) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | sigflint-A | 975 (973-977) | 748 (741-755) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | aws4fetch | 27,538 (26,976-28,100) | 18,737 (18,494-18,979) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | aws4 | 4,509 (4,506-4,512) | 3,021 (3,004-3,038) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | smithy | 6,737 (6,695-6,779) | 4,717 (4,714-4,720) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | aws-sig | 49,599 (49,570-49,627) | 31,551 (31,539-31,562) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | wdl | 79,818 (73,345-86,290) | 51,885 (51,460-52,310) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | minio | 6,907 (6,902-6,911) | 2,488 (2,486-2,489) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | sigflint-B | 978 (976-979) | 746 (735-756) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | lean-s3 | 3,335 (3,322-3,347) | 2,775 (2,761-2,788) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | s3-lite-client | 61,583 (60,983-62,183) | 47,537 (46,256-48,817) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | fast-s3 | 2,019 (2,010-2,027) | 1,751 (1,749-1,752) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | sigflint-A | 1,794 (1,782-1,806) | 1,760 (1,744-1,776) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | aws4fetch | 30,118 (29,692-30,543) | 19,996 (19,684-20,307) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | aws4 | 6,812 (6,791-6,832) | 5,090 (5,088-5,091) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | wdl | 72,863 (71,263-74,462) | 50,614 (49,972-51,256) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | sigflint-B | 1,791 (1,788-1,794) | 1,753 (1,733-1,773) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | s3mini | 24,027 (23,777-24,276) | 15,642 (15,617-15,667) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | tiny-oss | 26,508 (26,487-26,528) | 22,314 (22,206-22,421) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | lean-s3 | 2,578 (2,560-2,595) | 1,966 (1,959-1,972) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | s3-lite-client | 65,893 (63,537-68,248) | 47,701 (47,441-47,960) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | fast-s3 | 1,346 (1,326-1,366) | 1,055 (1,052-1,058) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | sigflint-A | 1,299 (1,291-1,306) | 1,003 (1,000-1,006) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | aws4fetch | 30,795 (30,649-30,941) | 20,093 (19,969-20,217) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | aws4 | 5,912 (5,911-5,913) | 4,039 (4,035-4,042) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | smithy | 7,973 (7,936-8,009) | 5,724 (5,718-5,729) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | wdl | 66,038 (64,822-67,254) | 50,941 (50,645-51,236) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | minio | 7,329 (7,320-7,338) | 2,867 (2,848-2,885) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | sigflint-B | 1,294 (1,285-1,303) | 999 (996-1,002) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-post-json | sigflint | 1,336 (1,299-1,372) | 909 (899-921) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | sigflint | 1,480 (1,471-1,489) | 1,177 (1,174-1,177) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | sigflint | 1,083 (1,050-1,110) | 748 (746-752) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | chunk-64k | sigflint | 17,503 (17,443-17,541) | 18,178 (17,378-19,574) | Node ahead in median, ranges overlap | no disposition yet: Node ahead in the median, ranges overlap (in band), so not a reproduced gap and not yet confirmed or shown to be noise; it needs alternating samples first; was Bun ahead, ranges disjoint in the earlier run; nothing filed with oven-sh/bun; the URL property reads of [oven-sh/bun#45627](https://github.com/oven-sh/bun/issues/45627) are among the calls it makes, not shown to explain any difference |
| B | speed ns | chunk-end-trailer | sigflint | 1,768 (1,762-1,774) | 959 (950-969) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | event-4k | sigflint | 3,194 (3,162-3,229) | 2,219 (2,162-2,329) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-any | sigflint | 1,751 (1,735-1,761) | 1,519 (1,515-1,521) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | sigflint | 2,030 (2,024-2,043) | 1,715 (1,710-1,725) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | sigv4a-header | sigflint | 16,593 (16,542-16,603) | 14,832 (14,770-14,859) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | sigv4a-presign | sigflint | 16,354 (16,263-16,426) | 14,970 (14,916-14,995) | Bun ahead, ranges disjoint | none needed (Node not ahead); its presigner also calls `encodeURIComponent`, reported separately in [oven-sh/bun#45700](https://github.com/oven-sh/bun/issues/45700) (not shown to explain any gap) |
| B | speed ns | any-post-json | aws-sig | 53,103 (52,831-53,375) | 31,284 (31,197-31,370) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | aws-sig | 53,141 (52,968-53,314) | 32,187 (32,091-32,282) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | aws4 | 6,088 (5,799-6,376) | 3,730 (3,717-3,742) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | aws4 | 4,754 (4,602-4,905) | 2,485 (2,468-2,501) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-any | aws4 | 10,477 (10,228-10,725) | 7,082 (7,058-7,106) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | aws4 | 10,628 (10,408-10,847) | 6,995 (6,991-6,998) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-post-json | aws4fetch | 57,669 (44,711-70,627) | 20,820 (20,212-21,427) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | aws4fetch | 35,387 (34,384-36,389) | 21,194 (21,192-21,196) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | aws4fetch | 34,429 (34,018-34,840) | 19,945 (19,596-20,293) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-any | aws4fetch | 52,000 (49,737-54,262) | 25,260 (24,719-25,801) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | aws4fetch | 47,023 (44,596-49,450) | 24,996 (24,616-25,375) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | minio | 10,139 (10,016-10,262) | 4,168 (4,166-4,169) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-post-json | smithy | 8,812 (8,692-8,931) | 6,055 (6,041-6,069) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | smithy | 8,946 (8,900-8,991) | 6,487 (6,466-6,508) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | smithy | 7,596 (7,540-7,652) | 5,352 (5,298-5,406) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-any | smithy | 10,568 (10,500-10,635) | 7,933 (7,908-7,958) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | smithy | 11,074 (11,002-11,146) | 8,089 (8,057-8,121) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | wdl | 80,848 (77,232-84,464) | 53,366 (51,720-55,012) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | wdl | 71,833 (71,463-72,203) | 48,805 (48,514-49,096) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | allocBytes | bench-download | sigflint-A | 2,816 (2,800-2,816) | 1,276 (1,276-1,276) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | aws4fetch | 29,616 (29,616-29,620) | 12,412 (12,408-12,414) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | aws4 | 9,611 (9,611-9,611) | 5,391 (5,386-5,392) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | smithy | 17,896 (17,895-17,896) | 11,969 (11,964-11,970) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | aws-sig | 71,544 (71,542-71,553) | 45,523 (45,509-45,599) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | wdl | 59,520 (59,519-59,521) | 26,197 (26,196-26,203) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | minio | 8,110 (8,110-8,111) | 4,461 (4,446-4,464) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | tiny-oss | 48,678 (48,676-48,681) | 44,288 (44,270-44,289) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | lean-s3 | 5,716 (5,716-5,716) | 3,421 (3,421-3,421) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | s3-lite-client | 49,187 (49,187-49,192) | 14,337 (14,336-14,354) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | fast-s3 | 3,400 (3,400-3,400) | 2,336 (2,332-2,336) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | sigflint-A | 3,632 (3,632-3,632) | 2,362 (2,362-2,362) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | aws4fetch | 32,870 (32,847-32,873) | 13,986 (13,985-13,988) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | aws4 | 12,896 (12,895-12,897) | 6,277 (6,277-6,277) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | smithy | 20,564 (20,563-20,568) | 12,585 (12,579-12,592) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | wdl | 61,387 (61,386-61,390) | 25,772 (25,770-26,812) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | minio | 9,309 (9,308-9,309) | 4,777 (4,756-4,780) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | s3mini | 30,161 (30,157-30,165) | 8,569 (8,568-8,570) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | tiny-oss | 50,486 (50,486-50,487) | 43,844 (43,837-43,844) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | lean-s3 | 6,041 (6,041-6,041) | 3,603 (3,603-3,604) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | s3-lite-client | 51,744 (51,744-51,745) | 15,971 (15,956-15,977) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | fast-s3 | 3,744 (3,744-3,744) | 2,484 (2,484-2,489) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | sigflint-A | 5,600 (5,600-5,600) | 4,442 (4,439-4,446) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | aws4fetch | 32,960 (32,958-32,960) | 14,575 (14,574-14,577) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | aws4 | 13,552 (13,551-13,556) | 6,864 (6,863-6,866) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | wdl | 64,674 (64,671-64,717) | 28,876 (28,866-29,898) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | lean-s3 | 6,721 (6,721-6,721) | 3,619 (3,617-3,619) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | s3-lite-client | 52,382 (52,380-52,382) | 16,698 (16,684-17,571) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | fast-s3 | 4,705 (4,705-4,705) | 3,175 (3,175-3,176) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | sigflint-A | 4,049 (4,034-4,049) | 2,266 (2,266-2,270) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | aws4fetch | 30,037 (30,034-30,040) | 14,628 (14,613-15,469) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | aws4 | 9,661 (9,660-9,666) | 6,539 (6,537-6,546) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | smithy | 18,622 (18,617-18,623) | 13,402 (13,398-13,404) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | aws-sig | 91,571 (91,569-91,584) | 64,490 (64,487-64,515) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | wdl | 60,067 (60,065-60,067) | 27,783 (27,780-27,783) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | minio | 8,424 (8,422-8,426) | 5,637 (5,615-5,640) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | tiny-oss | 49,443 (49,442-49,446) | 44,813 (44,804-44,823) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | s3-lite-client | 49,682 (49,681-49,683) | 16,519 (16,506-16,520) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | fast-s3 | 3,834 (3,834-3,834) | 4,233 (4,232-4,233) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | cpuUs | bench-download | sigflint-A | 2.31 (1.95-2.44) | 1.93 (1.88-2.03) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | aws4fetch | 34.77 (33.63-35.50) | 28.82 (28.43-30.00) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | aws4 | 7.48 (7.46-7.54) | 9.80 (9.26-9.84) | Node ahead, ranges disjoint | reported: [oven-sh/bun#46815](https://github.com/oven-sh/bun/issues/46815) (aws4 JIT warm-up; [oven-sh/bun#51217](https://github.com/oven-sh/bun/issues/51217), filed with Bun 1.5.0 figures, was closed as its duplicate) and [oven-sh/bun#51230](https://github.com/oven-sh/bun/issues/51230) (the part-upload CPU rose from Bun 1.4.5 to 1.5.0) |
| C/D | cpuUs | bench-download | smithy | 13.46 (13.07-13.57) | 13.55 (13.15-13.74) | Node ahead in median, ranges overlap | no disposition yet: Node ahead in the median, ranges overlap (in band), so not a reproduced gap and not yet confirmed or shown to be noise; it needs alternating samples first; was Node ahead in median, ranges overlap in the earlier run; nothing filed with oven-sh/bun |
| C/D | cpuUs | bench-download | aws-sig | 63.31 (61.24-63.39) | 40.63 (38.59-40.66) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | wdl | 81.47 (80.74-82.75) | 69.39 (61.04-70.78) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | minio | 12.47 (12.20-12.64) | 6.02 (5.93-6.41) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | tiny-oss | 72.62 (71.65-76.90) | 27.17 (26.15-27.55) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | lean-s3 | 3.78 (3.76-4.37) | 6.19 (6.11-6.32) | Node ahead, ranges disjoint | confirmed by [the confirmation run](../archive/protocol-bun-1.4.5-1.5.0-confirm.md) and reported in [oven-sh/bun#51230](https://github.com/oven-sh/bun/issues/51230) (gone with BUN_JSC_useFTLJIT=0; closed not planned by Bun as an intentional JSC tier-up change) |
| C/D | cpuUs | bench-download | s3-lite-client | 73.46 (73.18-74.37) | 65.86 (64.62-67.56) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | fast-s3 | 2.70 (2.40-3.19) | 3.10 (2.67-3.43) | Node ahead in median, ranges overlap | no disposition yet: Node ahead in the median, ranges overlap (in band), so not a reproduced gap and not yet confirmed or shown to be noise; it needs alternating samples first; nothing filed with oven-sh/bun |
| C/D | cpuUs | bench-part-put | sigflint-A | 2.29 (2.23-2.34) | 1.96 (1.95-2.01) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | aws4fetch | 31.91 (31.11-33.11) | 28.21 (26.52-28.36) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | aws4 | 9.58 (9.37-9.61) | 10.24 (9.40-10.25) | Node ahead in median, ranges overlap | no disposition yet: Node ahead in the median, ranges overlap (in band), so not a reproduced gap and not yet confirmed or shown to be noise; it needs alternating samples first; was Node ahead, ranges disjoint in the earlier run; nothing filed with oven-sh/bun |
| C/D | cpuUs | bench-part-put | smithy | 13.48 (13.46-14.12) | 10.21 (7.25-10.95) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | wdl | 70.33 (67.93-76.97) | 62.57 (61.14-73.10) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | minio | 12.33 (12.20-12.62) | 4.03 (4.01-4.05) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | s3mini | 26.45 (26.06-26.49) | 25.84 (25.44-27.94) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | tiny-oss | 72.71 (71.48-72.73) | 25.37 (25.34-25.84) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | lean-s3 | 3.82 (3.64-3.90) | 3.32 (3.25-3.46) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | s3-lite-client | 66.02 (65.15-69.29) | 65.78 (57.87-66.02) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | fast-s3 | 1.78 (1.77-1.87) | 1.65 (1.59-1.69) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | sigflint-A | 3.19 (3.05-3.26) | 2.22 (2.20-2.58) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | aws4fetch | 33.28 (33.15-34.15) | 22.29 (21.83-23.16) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | aws4 | 10.20 (10.14-10.32) | 7.14 (6.95-7.48) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | wdl | 77.93 (77.12-82.63) | 64.07 (60.68-64.79) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | lean-s3 | 4.66 (4.38-4.74) | 3.33 (3.10-3.41) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | s3-lite-client | 68.93 (66.44-70.30) | 55.84 (53.54-61.35) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | fast-s3 | 2.47 (2.42-2.51) | 2.13 (2.08-2.29) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | sigflint-A | 2.66 (2.57-2.73) | 1.74 (1.70-1.82) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | aws4fetch | 31.93 (31.71-33.06) | 21.81 (20.97-23.94) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | aws4 | 7.74 (7.66-8.40) | 4.06 (4.02-4.19) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | smithy | 13.17 (12.52-13.23) | 6.51 (6.28-6.94) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | aws-sig | 70.89 (69.83-71.43) | 48.48 (46.49-48.59) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | wdl | 74.79 (74.03-76.36) | 64.01 (57.60-68.85) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | minio | 13.02 (12.65-13.68) | 3.91 (3.70-3.99) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | tiny-oss | 77.31 (74.82-79.12) | 24.66 (24.25-25.38) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | s3-lite-client | 66.76 (64.73-68.32) | 56.30 (52.19-61.90) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | fast-s3 | 2.89 (2.85-3.00) | 2.22 (2.20-2.46) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | sigflint-A | 84,959,232 (84,463,616-85,237,760) | 76,816,384 (75,878,400-78,114,816) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | aws4fetch | 105,000,960 (104,198,144-105,046,016) | 82,407,424 (81,666,048-82,685,952) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | aws4 | 84,996,096 (84,385,792-87,359,488) | 94,740,480 (94,478,336-95,395,840) | Node ahead, ranges disjoint | no disposition yet: was Bun ahead in median, ranges overlap in the earlier run; nothing filed with oven-sh/bun |
| C/D | maxRss | - | smithy | 88,010,752 (87,695,360-88,023,040) | 92,315,648 (90,886,144-92,844,032) | Node ahead, ranges disjoint | no disposition yet: was Bun ahead in median, ranges overlap in the earlier run; nothing filed with oven-sh/bun |
| C/D | maxRss | - | aws-sig | 221,396,992 (220,192,768-221,696,000) | 93,573,120 (93,519,872-93,966,336) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | wdl | 102,531,072 (102,514,688-103,669,760) | 89,837,568 (89,403,392-90,177,536) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | minio | 89,640,960 (88,403,968-89,853,952) | 84,295,680 (84,033,536-84,742,144) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | s3mini | 86,704,128 (85,651,456-86,855,680) | 81,608,704 (81,158,144-81,682,432) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | tiny-oss | 88,559,616 (87,511,040-88,674,304) | 80,363,520 (80,334,848-80,556,032) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | lean-s3 | 84,873,216 (84,770,816-84,951,040) | 84,721,664 (83,263,488-86,425,600) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | maxRss | - | s3-lite-client | 101,273,600 (100,306,944-102,772,736) | 77,684,736 (76,890,112-77,684,736) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | fast-s3 | 84,783,104 (84,553,728-85,864,448) | 80,809,984 (79,024,128-80,928,768) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | gcCount | bench-download | sigflint-A | 7.00 (6.00-7.00) | 1.00 (1.00-1.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | aws4fetch | 89.00 (89.00-90.00) | 12.00 (12.00-12.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | aws4 | 23.00 (23.00-23.00) | 6.00 (6.00-6.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | smithy | 44.00 (44.00-44.00) | 11.00 (11.00-11.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | aws-sig | 23.00 (23.00-23.00) | 40.00 (40.00-40.00) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcCount | bench-download | wdl | 172 (172-173) | 23.00 (23.00-23.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | minio | 19.00 (19.00-19.00) | 6.00 (6.00-6.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | tiny-oss | 117 (117-117) | 40.00 (40.00-40.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | lean-s3 | 14.00 (14.00-14.00) | 4.00 (4.00-4.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | s3-lite-client | 150 (150-150) | 14.00 (14.00-14.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | fast-s3 | 8.00 (8.00-8.00) | 2.00 (2.00-2.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | sigflint-A | 9.00 (9.00-9.00) | 2.00 (2.00-2.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | aws4fetch | 52.00 (52.00-52.00) | 13.00 (13.00-13.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | aws4 | 31.00 (31.00-31.00) | 6.00 (6.00-6.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | smithy | 49.00 (49.00-49.00) | 11.00 (11.00-11.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | wdl | 91.00 (91.00-91.00) | 21.00 (21.00-21.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | minio | 22.00 (22.00-22.00) | 6.00 (6.00-6.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | s3mini | 89.00 (89.00-89.00) | 7.00 (7.00-7.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | tiny-oss | 121 (121-121) | 38.00 (38.00-38.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | lean-s3 | 14.00 (14.00-14.00) | 4.00 (4.00-4.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | s3-lite-client | 77.00 (77.00-77.00) | 14.00 (14.00-14.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | fast-s3 | 9.00 (9.00-9.00) | 2.00 (2.00-2.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | sigflint-A | 14.00 (14.00-14.00) | 4.00 (4.00-4.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | aws4fetch | 47.00 (47.00-47.00) | 14.00 (14.00-14.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | aws4 | 32.00 (32.00-32.00) | 7.00 (7.00-7.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | wdl | 95.00 (95.00-95.00) | 25.00 (25.00-25.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | lean-s3 | 16.00 (16.00-16.00) | 4.00 (4.00-4.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | s3-lite-client | 78.00 (78.00-78.00) | 16.00 (16.00-16.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | fast-s3 | 11.00 (11.00-11.00) | 3.00 (3.00-3.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | sigflint-A | 10.00 (10.00-10.00) | 2.00 (2.00-2.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | aws4fetch | 44.00 (44.00-44.00) | 14.00 (14.00-14.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | aws4 | 23.00 (23.00-23.00) | 6.00 (6.00-6.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | smithy | 45.00 (45.00-45.00) | 12.00 (12.00-12.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | aws-sig | 29.00 (29.00-29.00) | 56.00 (56.00-56.00) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcCount | bench-body-1k | wdl | 87.00 (87.00-87.00) | 24.00 (23.00-24.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | minio | 20.00 (20.00-20.00) | 7.00 (7.00-7.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | tiny-oss | 119 (119-119) | 39.00 (39.00-39.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | s3-lite-client | 73.00 (73.00-73.00) | 16.00 (15.00-16.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | fast-s3 | 9.00 (9.00-9.00) | 4.00 (4.00-4.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | sigflint-A | 0.35 (0.33-0.43) | 0.42 (0.32-0.44) | Node ahead in median, ranges overlap | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-download | aws4fetch | 11.61 (8.69-11.63) | 6.72 (5.44-8.12) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | aws4 | 2.26 (2.23-2.27) | 3.19 (3.02-3.25) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-download | smithy | 11.84 (10.98-12.73) | 7.29 (6.48-7.30) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | aws-sig | 24.08 (23.11-25.39) | 13.99 (13.75-21.48) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | wdl | 38.99 (36.29-40.87) | 16.70 (14.39-17.19) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | minio | 11.76 (11.07-11.96) | 4.40 (2.29-4.69) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | tiny-oss | 5.17 (4.94-5.62) | 25.20 (23.34-25.95) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-download | lean-s3 | 1.01 (0.89-1.07) | 2.43 (2.06-3.11) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-download | s3-lite-client | 38.65 (37.16-39.95) | 11.26 (10.17-12.40) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | fast-s3 | 0.57 (0.51-0.65) | 1.04 (0.85-1.40) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | sigflint-A | 0.41 (0.36-0.60) | 0.81 (0.77-1.14) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | aws4fetch | 6.55 (6.18-8.07) | 8.16 (4.65-8.20) | Node ahead in median, ranges overlap | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | aws4 | 2.63 (2.61-2.74) | 2.60 (2.47-3.07) | Bun ahead in median, ranges overlap | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | smithy | 11.28 (11.01-13.99) | 6.43 (6.08-6.57) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | wdl | 31.73 (21.22-43.87) | 12.44 (11.55-14.67) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | minio | 13.05 (11.45-14.81) | 2.95 (2.92-3.58) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | s3mini | 9.94 (9.70-10.13) | 3.89 (3.72-5.04) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | tiny-oss | 5.24 (5.13-5.91) | 25.75 (25.30-26.82) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | lean-s3 | 0.95 (0.87-1.10) | 1.86 (1.66-1.95) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | s3-lite-client | 30.35 (18.11-36.37) | 11.23 (10.01-12.28) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | fast-s3 | 0.38 (0.37-0.42) | 1.54 (1.30-1.64) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-encode | sigflint-A | 0.58 (0.53-0.76) | 1.41 (1.09-2.14) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-encode | aws4fetch | 8.65 (7.74-10.35) | 5.59 (5.32-6.99) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-encode | aws4 | 2.59 (2.54-2.66) | 3.49 (1.56-3.51) | Node ahead in median, ranges overlap | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-encode | wdl | 37.23 (23.90-39.21) | 14.20 (10.53-15.25) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-encode | lean-s3 | 0.98 (0.92-1.02) | 1.76 (1.68-2.29) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-encode | s3-lite-client | 31.49 (30.50-33.15) | 9.63 (7.75-11.81) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-encode | fast-s3 | 0.44 (0.43-0.45) | 1.68 (1.50-1.89) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-body-1k | sigflint-A | 0.42 (0.36-0.45) | 1.21 (0.77-1.23) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-body-1k | aws4fetch | 6.79 (6.40-9.22) | 6.50 (5.18-7.74) | Bun ahead in median, ranges overlap | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | aws4 | 2.18 (2.15-2.38) | 3.01 (2.34-3.17) | Node ahead in median, ranges overlap | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-body-1k | smithy | 12.05 (10.17-13.14) | 6.73 (6.06-7.36) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | aws-sig | 24.36 (22.12-25.03) | 25.69 (24.70-28.06) | Node ahead in median, ranges overlap | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-body-1k | wdl | 37.51 (35.90-38.58) | 16.67 (15.94-16.94) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | minio | 14.88 (8.77-15.07) | 3.27 (3.25-5.42) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | tiny-oss | 5.04 (4.78-5.65) | 25.56 (25.27-30.22) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-body-1k | s3-lite-client | 32.03 (20.40-34.76) | 12.23 (8.79-13.26) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | fast-s3 | 0.38 (0.34-0.39) | 2.29 (1.94-3.35) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | cacheEntry | - | sigflint-A | 354 (354-354) | 360 (358-360) | Node ahead, ranges disjoint | suspected only: the two runtimes use different heap instruments (`v8` heap statistics on Node, `bun:jsc` heap size on Bun) |
| C/D | firstMs | - | sigflint-A | 2.56 (1.67-5.15) | 1.98 (1.74-2.11) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | firstMs | - | aws4fetch | 19.39 (19.13-20.92) | 2.18 (1.69-2.18) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | aws4 | 2.67 (2.10-5.55) | 2.44 (2.26-2.53) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | firstMs | - | smithy | 12.73 (11.54-13.24) | 9.73 (9.43-9.78) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | aws-sig | 9.07 (8.26-10.35) | 3.48 (3.21-3.54) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | wdl | 20.12 (15.68-21.62) | 3.38 (3.08-3.60) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | minio | 17.58 (17.36-20.32) | 14.11 (13.84-14.39) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | s3mini | 7.45 (6.51-9.93) | 3.09 (2.83-3.28) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | tiny-oss | 3.40 (2.31-6.57) | 1.86 (1.58-1.90) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | lean-s3 | 2.17 (1.25-5.07) | 1.21 (1.16-1.59) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | firstMs | - | s3-lite-client | 18.08 (17.43-20.46) | 3.02 (2.35-3.26) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | fast-s3 | 2.90 (2.53-4.79) | 2.25 (1.96-2.28) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
