# Node and Bun pairing for the admitted-pair re-run

Every workload, metric and library measured on both runtimes, from the raw results in this directory (median, then min-max over the rounds; units are those of the metric: ns, bytes, ms or µs). Verdict: a runtime is ahead when its range is disjoint from the other's; otherwise the direction of the medians is given and the ranges overlap. Disposition (for rows where Node is ahead): see the pairing section of `rerun-3-notes.md`. Nothing has been filed, edited or commented on at oven-sh/bun from this run. The Node-against-Bun comparison is not closed: every row marked "no disposition yet" is open, and a row with overlapping ranges needs alternating samples before it is called a gap or noise. Earlier reports, which this run does not change: [oven-sh/bun#45627](https://github.com/oven-sh/bun/issues/45627) (reading properties of a parsed URL) covers part of a sigflint speed gap; [oven-sh/bun#45699](https://github.com/oven-sh/bun/issues/45699) (`crypto.hash`) and [oven-sh/bun#45700](https://github.com/oven-sh/bun/issues/45700) (`encodeURIComponent`) are single calls compared on their own and not shown to explain any sigflint gap.

| part | metric | workload | library | Node | Bun | verdict | disposition |
|---|---|---|---|---|---|---|---|
| A | speed ns | bench-body-1k | tiny-oss | 48,441 (48,142-48,739) | 22,480 (22,466-22,494) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | s3-lite-client | 64,690 (62,122-67,258) | 48,738 (48,652-48,824) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | sigflint-A | 1,690 (1,683-1,697) | 1,243 (1,238-1,247) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | aws4fetch | 27,331 (25,478-29,183) | 19,266 (19,087-19,444) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | aws4 | 5,156 (5,149-5,163) | 3,786 (3,715-3,857) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | smithy | 9,584 (9,440-9,728) | 6,095 (6,005-6,184) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | aws-sig | 60,124 (59,037-61,210) | 41,617 (41,578-41,656) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | wdl | 73,405 (73,044-73,765) | 53,918 (50,495-57,341) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | minio | 10,458 (10,409-10,507) | 4,239 (4,216-4,262) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-body-1k | sigflint-B | 1,694 (1,691-1,697) | 1,316 (1,256-1,376) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | tiny-oss | 50,586 (49,794-51,378) | 21,753 (21,705-21,800) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | lean-s3 | 3,347 (3,314-3,379) | 1,932 (1,930-1,933) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | s3-lite-client | 69,218 (68,744-69,692) | 52,471 (52,085-52,856) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | sigflint-A | 998 (992-1,004) | 654 (652-655) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | aws4fetch | 26,764 (26,069-27,458) | 19,505 (19,424-19,585) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | aws4 | 4,899 (4,898-4,899) | 3,442 (3,396-3,487) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | smithy | 8,609 (8,551-8,666) | 5,236 (5,104-5,367) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | aws-sig | 50,308 (49,668-50,948) | 30,080 (29,884-30,275) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | wdl | 72,374 (71,686-73,061) | 46,317 (44,728-47,905) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | minio | 9,834 (9,808-9,859) | 3,477 (3,431-3,522) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-download | sigflint-B | 988 (982-994) | 652 (647-657) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | lean-s3 | 4,398 (4,362-4,433) | 3,039 (3,035-3,043) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | s3-lite-client | 66,326 (64,052-68,599) | 48,943 (46,357-51,528) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | sigflint-A | 1,724 (1,722-1,726) | 1,545 (1,536-1,553) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | aws4fetch | 27,673 (26,957-28,389) | 20,423 (20,142-20,703) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | aws4 | 7,132 (7,110-7,154) | 5,515 (5,503-5,527) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | wdl | 74,512 (74,228-74,796) | 49,097 (47,178-51,015) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-encode | sigflint-B | 1,734 (1,714-1,754) | 1,569 (1,533-1,604) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | s3mini | 22,969 (22,748-23,189) | 18,981 (18,818-19,143) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | tiny-oss | 46,654 (45,310-47,997) | 21,660 (21,565-21,755) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | lean-s3 | 3,230 (3,222-3,238) | 2,061 (2,032-2,090) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | s3-lite-client | 69,585 (68,582-70,588) | 49,946 (48,689-51,203) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | sigflint-A | 1,289 (1,288-1,289) | 917 (907-927) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | aws4fetch | 27,177 (25,490-28,863) | 18,746 (16,824-20,667) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | aws4 | 5,932 (5,915-5,948) | 4,314 (4,311-4,317) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | smithy | 8,842 (8,780-8,903) | 6,125 (6,072-6,178) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | wdl | 68,139 (66,087-70,190) | 45,259 (44,995-45,523) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | minio | 9,546 (9,517-9,574) | 3,597 (3,567-3,627) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| A | speed ns | bench-part-put | sigflint-B | 1,291 (1,282-1,300) | 936 (920-952) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-post-json | sigflint | 1,335 (1,331-1,422) | 874 (872-886) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | sigflint | 1,510 (1,437-1,519) | 1,143 (1,133-1,172) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | sigflint | 1,163 (1,148-1,221) | 765 (759-774) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | chunk-64k | sigflint | 35,389 (33,321-36,501) | 17,317 (16,824-17,566) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | chunk-end-trailer | sigflint | 2,177 (2,102-2,199) | 830 (825-830) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | event-4k | sigflint | 8,708 (8,684-8,774) | 8,132 (8,115-8,150) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-any | sigflint | 2,956 (2,895-2,999) | 2,753 (2,744-2,768) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | sigflint | 3,155 (3,105-3,216) | 3,009 (2,963-3,044) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | sigv4a-header | sigflint | 16,803 (16,724-16,980) | 15,050 (15,019-15,101) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | sigv4a-presign | sigflint | 18,243 (18,228-18,446) | 17,026 (16,971-17,173) | Bun ahead, ranges disjoint | none needed (Node not ahead); its presigner also calls `encodeURIComponent`, reported separately in [oven-sh/bun#45700](https://github.com/oven-sh/bun/issues/45700) (not shown to explain any gap) |
| B | speed ns | any-post-json | aws-sig | 49,610 (49,533-49,686) | 30,303 (30,229-30,377) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | aws-sig | 50,633 (50,588-50,677) | 31,624 (31,597-31,651) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | aws4 | 5,620 (5,601-5,638) | 4,158 (4,156-4,159) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | aws4 | 4,301 (4,274-4,327) | 2,910 (2,867-2,952) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-any | aws4 | 9,742 (9,727-9,757) | 8,558 (8,547-8,569) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | aws4 | 9,979 (9,962-9,995) | 8,466 (8,345-8,586) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-post-json | aws4fetch | 33,476 (32,685-34,267) | 18,215 (16,931-19,498) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | aws4fetch | 30,437 (30,307-30,567) | 20,307 (18,788-21,826) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | aws4fetch | 30,346 (30,315-30,377) | 19,499 (18,325-20,672) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-any | aws4fetch | 41,231 (40,769-41,693) | 26,193 (25,019-27,366) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | aws4fetch | 38,900 (37,800-40,000) | 24,498 (23,867-25,128) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | minio | 11,864 (11,716-12,012) | 5,957 (5,907-6,007) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-post-json | smithy | 9,822 (9,750-9,893) | 6,765 (6,719-6,811) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | smithy | 9,416 (9,401-9,431) | 7,569 (7,382-7,756) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | smithy | 8,320 (8,319-8,321) | 6,115 (5,995-6,235) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-any | smithy | 10,369 (10,276-10,462) | 9,088 (8,844-9,331) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | presign-s3 | smithy | 10,601 (10,557-10,644) | 9,865 (9,849-9,881) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-query | wdl | 73,335 (70,109-76,561) | 54,310 (54,108-54,512) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| B | speed ns | any-token | wdl | 70,282 (68,741-71,822) | 49,771 (45,860-53,681) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | allocBytes | bench-download | sigflint-A | 2,624 (2,624-2,625) | 1,441 (1,440-1,442) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | aws4fetch | 30,023 (30,023-30,023) | 15,023 (15,019-15,028) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | aws4 | 10,009 (10,009-10,009) | 6,619 (6,613-6,624) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | smithy | 18,299 (18,299-18,299) | 13,672 (13,665-13,677) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | aws-sig | 71,941 (71,937-71,947) | 49,061 (49,010-49,101) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | wdl | 59,521 (59,519-59,523) | 29,066 (29,045-29,104) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | minio | 8,542 (8,530-8,551) | 7,248 (7,243-7,253) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | tiny-oss | 49,092 (49,092-49,092) | 47,373 (47,248-47,443) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | lean-s3 | 6,385 (6,385-6,385) | 3,464 (3,462-3,466) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-download | s3-lite-client | 49,875 (49,869-49,877) | 17,556 (16,576-17,654) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | sigflint-A | 4,048 (4,048-4,048) | 2,776 (2,775-2,777) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | aws4fetch | 32,887 (32,844-32,889) | 15,777 (15,764-15,782) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | aws4 | 12,846 (12,841-12,860) | 8,094 (8,093-8,096) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | smithy | 20,500 (20,495-20,502) | 14,006 (14,000-14,044) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | wdl | 61,389 (61,385-61,390) | 28,064 (28,037-28,092) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | minio | 9,115 (9,115-9,115) | 7,252 (7,249-7,253) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | s3mini | 30,216 (30,210-30,266) | 12,777 (12,743-12,782) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | tiny-oss | 50,487 (50,486-50,489) | 47,051 (46,931-47,059) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | lean-s3 | 6,362 (6,362-6,363) | 3,715 (3,713-3,721) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-part-put | s3-lite-client | 52,014 (52,014-52,016) | 18,046 (17,991-18,080) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | sigflint-A | 5,632 (5,632-5,633) | 4,393 (4,385-4,398) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | aws4fetch | 33,536 (33,534-33,554) | 16,958 (16,943-16,965) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | aws4 | 13,804 (13,797-13,848) | 8,694 (8,689-8,696) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | wdl | 64,674 (64,672-64,679) | 31,402 (31,389-31,985) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | lean-s3 | 7,251 (7,251-7,253) | 4,378 (4,374-4,380) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-encode | s3-lite-client | 53,048 (53,048-53,048) | 19,156 (19,118-19,194) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | sigflint-A | 4,130 (4,129-4,136) | 2,662 (2,653-2,663) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | aws4fetch | 30,430 (30,374-30,433) | 16,907 (16,896-16,919) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | aws4 | 9,790 (9,757-9,793) | 7,835 (7,832-7,843) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | smithy | 18,725 (18,725-18,749) | 15,280 (15,247-15,320) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | aws-sig | 92,653 (92,639-92,654) | 68,751 (68,571-68,847) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | wdl | 60,067 (60,063-60,069) | 30,221 (30,192-30,238) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | minio | 8,635 (8,635-8,636) | 8,767 (8,749-8,769) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | allocBytes | bench-body-1k | tiny-oss | 49,695 (49,691-49,698) | 48,720 (48,703-48,736) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | allocBytes | bench-body-1k | s3-lite-client | 49,916 (49,916-50,107) | 18,472 (18,471-18,937) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | cpuUs | bench-download | sigflint-A | 2.32 (2.21-2.45) | 2.01 (1.95-2.04) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | aws4fetch | 47.34 (46.71-48.69) | 28.07 (26.26-28.58) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | aws4 | 8.54 (8.46-8.63) | 11.47 (10.87-11.77) | Node ahead, ranges disjoint | Warm-up CPU observation retained; submission blocked pending current reduced reproduction, issue search and public-text approval. |
| C/D | cpuUs | bench-download | smithy | 15.03 (14.90-15.07) | 17.05 (14.55-18.27) | Node ahead in median, ranges overlap | no disposition yet: Node ahead in the median, ranges overlap (in band), so not a reproduced gap and not yet confirmed or shown to be noise; it needs alternating samples first; was Node ahead, ranges disjoint in the earlier run; nothing filed with oven-sh/bun |
| C/D | cpuUs | bench-download | aws-sig | 65.82 (65.23-66.62) | 46.38 (41.78-47.49) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | wdl | 85.51 (83.04-87.03) | 70.54 (67.55-71.72) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | minio | 14.16 (13.86-14.38) | 8.83 (8.39-8.90) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | tiny-oss | 78.79 (76.73-80.48) | 31.46 (30.75-31.58) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-download | lean-s3 | 5.27 (5.22-5.34) | 7.06 (6.83-7.38) | Node ahead, ranges disjoint | no disposition yet: not in the earlier table in the earlier run; nothing filed with oven-sh/bun |
| C/D | cpuUs | bench-download | s3-lite-client | 76.47 (72.12-78.50) | 67.03 (59.68-70.29) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | sigflint-A | 2.24 (2.23-2.28) | 2.00 (1.95-2.04) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | aws4fetch | 39.56 (39.20-40.90) | 24.49 (23.09-30.14) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | aws4 | 9.48 (9.44-9.59) | 8.76 (8.57-8.95) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | smithy | 13.17 (13.07-13.79) | 10.88 (9.88-12.15) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | wdl | 74.67 (73.97-81.15) | 68.47 (59.54-74.27) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | minio | 12.75 (12.38-12.90) | 5.37 (5.32-5.77) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | s3mini | 26.88 (26.19-27.81) | 30.30 (27.82-31.68) | Node ahead, ranges disjoint | no disposition yet: not in the earlier table in the earlier run; nothing filed with oven-sh/bun |
| C/D | cpuUs | bench-part-put | tiny-oss | 73.69 (64.49-74.50) | 27.89 (27.68-28.22) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | lean-s3 | 4.53 (4.50-4.58) | 3.16 (2.91-3.26) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-part-put | s3-lite-client | 68.18 (65.73-73.52) | 67.29 (59.62-73.03) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | sigflint-A | 2.83 (2.64-2.87) | 3.72 (3.63-3.87) | Node ahead, ranges disjoint | Warm-up CPU observation retained; submission blocked pending current reduced reproduction, issue search and public-text approval. |
| C/D | cpuUs | bench-encode | aws4fetch | 38.25 (37.17-38.60) | 24.07 (22.20-30.38) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | aws4 | 10.12 (10.09-10.15) | 8.75 (8.37-8.84) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | wdl | 78.30 (74.18-81.02) | 67.57 (62.94-72.35) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | lean-s3 | 6.51 (6.48-6.53) | 3.92 (3.89-4.15) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-encode | s3-lite-client | 73.18 (67.03-74.08) | 62.32 (56.39-66.47) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | sigflint-A | 2.62 (2.59-2.63) | 2.12 (2.04-2.14) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | aws4fetch | 38.51 (37.00-42.01) | 21.14 (20.38-21.99) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | aws4 | 8.05 (8.00-8.58) | 5.09 (4.96-5.17) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | smithy | 14.15 (14.09-14.69) | 8.22 (8.10-8.59) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | aws-sig | 74.24 (73.86-74.47) | 52.39 (49.48-52.91) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | wdl | 78.48 (71.50-82.38) | 70.18 (64.35-77.69) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | minio | 14.22 (13.86-14.68) | 7.12 (6.98-7.17) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | tiny-oss | 76.78 (71.21-82.00) | 28.76 (28.58-29.23) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cpuUs | bench-body-1k | s3-lite-client | 69.48 (64.51-74.99) | 65.24 (54.55-65.92) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | gcCount | bench-download | sigflint-A | 6.00 (6.00-6.00) | 3.00 (3.00-3.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | aws4fetch | 90.00 (90.00-91.00) | 27.00 (27.00-27.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | aws4 | 24.00 (24.00-24.00) | 14.00 (14.00-14.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | smithy | 45.00 (44.00-45.00) | 24.00 (24.00-24.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | aws-sig | 49.00 (49.00-49.00) | 80.00 (80.00-81.00) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcCount | bench-download | wdl | 173 (172-174) | 47.00 (47.00-47.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | minio | 19.00 (19.00-19.00) | 16.00 (16.00-16.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | tiny-oss | 118 (118-118) | 79.00 (79.00-79.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | lean-s3 | 15.00 (15.00-15.00) | 9.00 (9.00-9.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-download | s3-lite-client | 151 (151-151) | 31.00 (30.00-31.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | sigflint-A | 10.00 (10.00-10.00) | 5.00 (5.00-5.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | aws4fetch | 48.00 (48.00-49.00) | 26.00 (26.00-26.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | aws4 | 31.00 (31.00-31.00) | 14.00 (14.00-14.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | smithy | 49.00 (49.00-49.00) | 23.00 (23.00-23.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | wdl | 91.00 (91.00-91.00) | 43.00 (43.00-43.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | minio | 22.00 (22.00-22.00) | 15.00 (15.00-15.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | s3mini | 89.00 (89.00-89.00) | 20.00 (20.00-20.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | tiny-oss | 122 (122-122) | 75.00 (75.00-75.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | lean-s3 | 14.00 (14.00-14.00) | 8.00 (8.00-8.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-part-put | s3-lite-client | 77.00 (77.00-77.00) | 30.00 (30.00-30.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | sigflint-A | 14.00 (13.00-14.00) | 7.00 (7.00-7.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | aws4fetch | 48.00 (48.00-48.00) | 29.00 (29.00-30.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | aws4 | 33.00 (33.00-33.00) | 17.00 (17.00-17.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | wdl | 95.00 (95.00-95.00) | 49.00 (49.00-50.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | lean-s3 | 18.00 (18.00-18.00) | 9.00 (9.00-9.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-encode | s3-lite-client | 79.00 (79.00-79.00) | 33.00 (33.00-34.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | sigflint-A | 10.00 (10.00-10.00) | 5.00 (5.00-5.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | aws4fetch | 44.00 (44.00-44.00) | 29.00 (29.00-29.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | aws4 | 23.00 (23.00-23.00) | 15.00 (15.00-15.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | smithy | 45.00 (45.00-45.00) | 26.00 (26.00-26.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | aws-sig | 62.00 (62.00-62.00) | 110 (110-110) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcCount | bench-body-1k | wdl | 87.00 (87.00-87.00) | 47.00 (47.00-47.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | minio | 20.00 (20.00-20.00) | 18.00 (18.00-18.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | tiny-oss | 119 (119-119) | 79.00 (79.00-79.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcCount | bench-body-1k | s3-lite-client | 74.00 (74.00-74.00) | 33.00 (32.00-33.00) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | sigflint-A | 0.36 (0.29-0.50) | 1.19 (0.89-1.85) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-download | aws4fetch | 16.54 (14.80-17.81) | 7.41 (7.27-9.85) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | aws4 | 3.23 (3.02-3.38) | 5.59 (5.26-6.34) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-download | smithy | 16.85 (15.83-17.07) | 10.83 (9.77-11.45) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | aws-sig | 29.26 (28.19-29.55) | 30.48 (17.62-31.79) | Node ahead in median, ranges overlap | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-download | wdl | 40.09 (32.30-42.39) | 21.31 (14.89-25.75) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | minio | 17.71 (16.54-19.36) | 7.96 (7.48-8.66) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-download | tiny-oss | 7.66 (7.28-8.66) | 34.56 (32.84-35.95) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-download | lean-s3 | 1.81 (1.69-2.11) | 3.60 (3.00-4.59) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-download | s3-lite-client | 41.28 (24.91-45.82) | 13.86 (12.88-16.48) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | sigflint-A | 0.42 (0.38-0.60) | 1.70 (1.47-1.93) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | aws4fetch | 7.47 (4.86-9.81) | 7.80 (5.77-8.48) | Node ahead in median, ranges overlap | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | aws4 | 2.50 (2.40-2.59) | 5.07 (4.82-5.39) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | smithy | 10.45 (10.36-13.49) | 9.65 (8.65-10.72) | Bun ahead in median, ranges overlap | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | wdl | 23.49 (16.35-33.82) | 16.10 (13.62-17.13) | Bun ahead in median, ranges overlap | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | minio | 12.55 (7.96-14.65) | 7.29 (6.65-8.25) | Bun ahead in median, ranges overlap | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | s3mini | 9.71 (9.08-9.91) | 7.80 (7.20-8.80) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-part-put | tiny-oss | 5.40 (5.29-6.02) | 32.06 (30.51-33.39) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | lean-s3 | 0.88 (0.84-0.93) | 3.06 (2.43-3.21) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-part-put | s3-lite-client | 19.87 (12.96-32.08) | 13.99 (12.29-16.30) | Bun ahead in median, ranges overlap | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-encode | sigflint-A | 0.51 (0.49-0.67) | 2.11 (1.80-2.31) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-encode | aws4fetch | 9.61 (7.49-15.30) | 8.42 (6.46-13.98) | Bun ahead in median, ranges overlap | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-encode | aws4 | 3.22 (3.21-3.28) | 6.44 (5.92-6.86) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-encode | wdl | 27.70 (16.03-35.24) | 15.36 (13.73-21.33) | Bun ahead in median, ranges overlap | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-encode | lean-s3 | 1.86 (1.83-2.11) | 3.35 (2.94-3.54) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-encode | s3-lite-client | 38.88 (16.66-43.44) | 13.82 (9.26-15.88) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | sigflint-A | 0.41 (0.37-0.48) | 1.45 (1.23-1.59) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-body-1k | aws4fetch | 5.65 (4.79-13.77) | 6.64 (6.44-12.23) | Node ahead in median, ranges overlap | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-body-1k | aws4 | 2.90 (2.84-3.03) | 5.36 (4.80-5.88) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-body-1k | smithy | 15.45 (14.66-18.41) | 11.15 (9.54-12.16) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | aws-sig | 28.68 (28.14-28.87) | 41.41 (37.12-42.14) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-body-1k | wdl | 34.88 (12.84-41.53) | 18.37 (14.56-22.09) | Bun ahead in median, ranges overlap | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | minio | 19.25 (15.31-22.98) | 8.28 (7.72-8.47) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | gcMs | bench-body-1k | tiny-oss | 7.97 (7.15-8.21) | 33.64 (32.87-34.51) | Node ahead, ranges disjoint | suspected only: the two runtimes use different instruments |
| C/D | gcMs | bench-body-1k | s3-lite-client | 38.58 (19.24-41.97) | 15.02 (12.16-16.53) | Bun ahead, ranges disjoint | no cross-runtime finding: the two runtimes use different instruments, so the direction is not a result |
| C/D | maxRss | - | sigflint-A | 86,966,272 (86,179,840-87,142,400) | 85,442,560 (84,250,624-86,298,624) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | maxRss | - | aws4fetch | 105,664,512 (103,251,968-106,389,504) | 84,828,160 (84,144,128-85,352,448) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | aws4 | 86,093,824 (85,889,024-87,097,344) | 89,616,384 (88,567,808-91,201,536) | Node ahead, ranges disjoint | no disposition yet: was Bun ahead, ranges disjoint in the earlier run; nothing filed with oven-sh/bun |
| C/D | maxRss | - | smithy | 87,928,832 (87,273,472-88,571,904) | 95,457,280 (92,397,568-98,766,848) | Node ahead, ranges disjoint | no disposition yet: was Bun ahead, ranges disjoint in the earlier run; nothing filed with oven-sh/bun |
| C/D | maxRss | - | aws-sig | 145,932,288 (145,244,160-146,763,776) | 101,470,208 (99,348,480-101,765,120) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | wdl | 102,805,504 (102,211,584-103,636,992) | 96,141,312 (93,290,496-97,972,224) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | minio | 89,534,464 (87,740,416-89,702,400) | 90,157,056 (89,604,096-92,348,416) | Node ahead in median, ranges overlap | no disposition yet: Node ahead in the median, ranges overlap (in band), so not a reproduced gap and not yet confirmed or shown to be noise; it needs alternating samples first; was Bun ahead, ranges disjoint in the earlier run; nothing filed with oven-sh/bun |
| C/D | maxRss | - | s3mini | 86,933,504 (86,134,784-87,785,472) | 90,755,072 (89,763,840-91,811,840) | Node ahead, ranges disjoint | no disposition yet: was Bun ahead, ranges disjoint in the earlier run; nothing filed with oven-sh/bun |
| C/D | maxRss | - | tiny-oss | 88,363,008 (87,220,224-88,756,224) | 80,617,472 (79,720,448-81,297,408) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | lean-s3 | 84,910,080 (84,320,256-85,696,512) | 80,576,512 (80,191,488-80,986,112) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | maxRss | - | s3-lite-client | 102,367,232 (100,974,592-102,739,968) | 84,082,688 (83,628,032-84,393,984) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | cacheEntry | - | sigflint-A | 341 (341-342) | 359 (357-360) | Node ahead, ranges disjoint | Warm-up CPU observation retained; submission blocked pending current reduced reproduction, issue search and public-text approval. |
| C/D | firstMs | - | sigflint-A | 1.35 (0.84-2.41) | 1.80 (1.63-1.90) | Node ahead in median, ranges overlap | no disposition yet: Node ahead in the median, ranges overlap (in band), so not a reproduced gap and not yet confirmed or shown to be noise; it needs alternating samples first; was Bun ahead in median, ranges overlap in the earlier run; nothing filed with oven-sh/bun |
| C/D | firstMs | - | aws4fetch | 18.18 (17.45-18.40) | 2.48 (1.89-2.74) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | aws4 | 1.97 (0.56-3.15) | 2.43 (2.39-2.68) | Node ahead in median, ranges overlap | no disposition yet: Node ahead in the median, ranges overlap (in band), so not a reproduced gap and not yet confirmed or shown to be noise; it needs alternating samples first; was Bun ahead in median, ranges overlap in the earlier run; nothing filed with oven-sh/bun |
| C/D | firstMs | - | smithy | 10.69 (9.40-12.15) | 10.42 (10.29-11.66) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | firstMs | - | aws-sig | 7.82 (6.39-8.71) | 3.56 (3.35-4.62) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | wdl | 18.18 (16.94-20.04) | 3.78 (3.20-4.47) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | minio | 16.25 (15.58-17.62) | 15.32 (14.80-15.72) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | firstMs | - | s3mini | 7.64 (6.77-8.90) | 3.83 (3.58-4.33) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | tiny-oss | 3.28 (2.43-3.76) | 2.04 (1.77-2.19) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
| C/D | firstMs | - | lean-s3 | 1.37 (0.27-3.21) | 1.13 (0.97-1.41) | Bun ahead in median, ranges overlap | none needed (Node not ahead) |
| C/D | firstMs | - | s3-lite-client | 16.90 (16.59-17.33) | 3.42 (3.18-4.03) | Bun ahead, ranges disjoint | none needed (Node not ahead) |
