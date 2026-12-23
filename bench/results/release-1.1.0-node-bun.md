# Node and Bun, paired

Every metric that both runtimes measure the same way, per workload and library: median, then lowest to highest over the processes or rounds. A runtime is ahead when its range is disjoint from the other's.

| metric | workload | library | Node | Bun | verdict |
|---|---|---|--:|--:|---|
| ns per call | bench-download | sigflint-A | 1,045 (1,028-1,055) | 683 (677-696) | Bun ahead |
| ns per call | bench-download | sigflint-B | 1,045 (1,034-1,060) | 682 (672-690) | Bun ahead |
| ns per call | bench-download | sigflint-parsed | 933 (874-952) | 622 (615-628) | Bun ahead |
| ns per call | bench-download | aws4fetch | 25,496 (23,690-25,986) | 17,802 (17,554-18,077) | Bun ahead |
| ns per call | bench-download | aws4 | 4,964 (4,872-5,036) | 2,953 (2,921-3,009) | Bun ahead |
| ns per call | bench-download | smithy | 7,038 (6,907-7,361) | 4,422 (4,346-4,478) | Bun ahead |
| ns per call | bench-download | aws-sig | 48,976 (48,158-49,925) | 30,446 (30,023-30,709) | Bun ahead |
| ns per call | bench-download | wdl | 65,603 (61,389-72,147) | 49,337 (48,026-50,468) | Bun ahead |
| ns per call | bench-download | minio | 7,113 (7,011-7,194) | 2,401 (2,379-2,422) | Bun ahead |
| ns per call | bench-download | tiny-oss | 25,834 (25,352-26,171) | 21,313 (20,995-21,525) | Bun ahead |
| ns per call | bench-download | lean-s3 | 2,166 (2,103-2,195) | 1,520 (1,508-1,544) | Bun ahead |
| ns per call | bench-download | s3-lite-client | 57,959 (54,267-63,081) | 45,645 (44,457-46,219) | Bun ahead |
| ns per call | bench-download | fast-s3 | 1,192 (1,182-1,208) | 905 (889-907) | Bun ahead |
| ns per call | bench-download | sigflint-apart | 1,725 (1,708-1,754) | 981 (965-994) | Bun ahead |
| ns per call | bench-part-put | sigflint-A | 1,333 (1,323-1,345) | 912 (897-917) | Bun ahead |
| ns per call | bench-part-put | sigflint-B | 1,332 (1,326-1,340) | 924 (900-935) | Bun ahead |
| ns per call | bench-part-put | sigflint-parsed | 1,216 (1,159-1,227) | 839 (835-859) | Bun ahead |
| ns per call | bench-part-put | aws4fetch | 27,625 (25,996-28,822) | 18,703 (18,471-18,900) | Bun ahead |
| ns per call | bench-part-put | aws4 | 6,482 (6,189-6,601) | 4,046 (4,023-4,068) | Bun ahead |
| ns per call | bench-part-put | smithy | 8,411 (8,112-8,702) | 5,260 (5,199-5,272) | Bun ahead |
| ns per call | bench-part-put | wdl | 61,558 (58,555-66,411) | 49,332 (47,550-49,919) | Bun ahead |
| ns per call | bench-part-put | minio | 7,489 (7,415-7,631) | 2,757 (2,716-2,778) | Bun ahead |
| ns per call | bench-part-put | s3mini | 22,075 (21,274-22,895) | 15,753 (15,269-16,110) | Bun ahead |
| ns per call | bench-part-put | tiny-oss | 26,329 (25,865-26,558) | 21,624 (21,494-21,829) | Bun ahead |
| ns per call | bench-part-put | lean-s3 | 2,473 (2,425-2,526) | 1,816 (1,805-1,828) | Bun ahead |
| ns per call | bench-part-put | s3-lite-client | 59,658 (59,219-61,101) | 46,745 (44,682-47,778) | Bun ahead |
| ns per call | bench-part-put | fast-s3 | 1,387 (1,370-1,394) | 1,028 (1,020-1,043) | Bun ahead |
| ns per call | bench-part-put | sigflint-apart | 2,040 (2,018-2,070) | 1,241 (1,223-1,273) | Bun ahead |
| ns per call | bench-encode | sigflint-A | 1,905 (1,883-1,928) | 1,579 (1,572-1,615) | Bun ahead |
| ns per call | bench-encode | sigflint-B | 1,904 (1,881-1,933) | 1,581 (1,570-1,631) | Bun ahead |
| ns per call | bench-encode | sigflint-parsed | 1,683 (1,659-1,706) | 1,493 (1,485-1,545) | Bun ahead |
| ns per call | bench-encode | aws4fetch | 28,224 (27,287-30,098) | 19,162 (19,106-19,316) | Bun ahead |
| ns per call | bench-encode | aws4 | 7,292 (7,131-7,444) | 5,049 (4,981-5,136) | Bun ahead |
| ns per call | bench-encode | wdl | 68,582 (65,070-70,441) | 51,517 (50,469-52,288) | Bun ahead |
| ns per call | bench-encode | tiny-oss | 27,484 (27,123-27,725) | 22,519 (22,429-22,820) | Bun ahead |
| ns per call | bench-encode | lean-s3 | 3,218 (3,175-3,295) | 2,582 (2,565-2,593) | Bun ahead |
| ns per call | bench-encode | s3-lite-client | 61,578 (56,743-63,928) | 47,280 (44,634-48,025) | Bun ahead |
| ns per call | bench-encode | fast-s3 | 2,041 (2,009-2,073) | 1,664 (1,646-1,737) | Bun ahead |
| ns per call | bench-encode | sigflint-apart | 2,668 (2,619-2,697) | 1,927 (1,903-1,954) | Bun ahead |
| ns per call | bench-body-1k | sigflint-A | 1,766 (1,754-1,779) | 1,262 (1,256-1,287) | Bun ahead |
| ns per call | bench-body-1k | sigflint-B | 1,769 (1,751-1,780) | 1,263 (1,247-1,278) | Bun ahead |
| ns per call | bench-body-1k | sigflint-parsed | 1,664 (1,639-1,682) | 1,189 (1,182-1,203) | Bun ahead |
| ns per call | bench-body-1k | aws4fetch | 27,615 (26,118-28,255) | 18,444 (18,074-18,612) | Bun ahead |
| ns per call | bench-body-1k | aws4 | 5,443 (5,324-5,601) | 3,329 (3,276-3,385) | Bun ahead |
| ns per call | bench-body-1k | smithy | 8,057 (7,926-8,380) | 5,241 (5,210-5,433) | Bun ahead |
| ns per call | bench-body-1k | aws-sig | 59,952 (58,637-60,427) | 42,360 (42,146-42,641) | Bun ahead |
| ns per call | bench-body-1k | wdl | 65,569 (62,673-68,818) | 53,992 (51,975-55,501) | Bun ahead |
| ns per call | bench-body-1k | minio | 7,846 (7,808-7,970) | 3,103 (3,061-3,133) | Bun ahead |
| ns per call | bench-body-1k | tiny-oss | 26,618 (26,260-26,936) | 21,925 (21,632-22,168) | Bun ahead |
| ns per call | bench-body-1k | s3-lite-client | 57,830 (56,910-60,251) | 46,427 (45,593-46,946) | Bun ahead |
| ns per call | bench-body-1k | fast-s3 | 1,796 (1,774-1,802) | 1,539 (1,523-1,544) | Bun ahead |
| ns per call | bench-body-1k | sigflint-apart | 2,502 (2,454-2,520) | 1,611 (1,588-1,637) | Bun ahead |
| ns per call | any-post-json | sigflint-A | 1,377 (1,370-1,387) | 862 (856-870) | Bun ahead |
| ns per call | any-post-json | sigflint-B | 1,380 (1,372-1,395) | 862 (860-865) | Bun ahead |
| ns per call | any-post-json | aws4fetch | 33,838 (32,358-35,308) | 18,924 (18,649-19,121) | Bun ahead |
| ns per call | any-post-json | smithy | 8,747 (8,586-9,098) | 5,657 (5,625-5,754) | Bun ahead |
| ns per call | any-post-json | aws-sig | 49,801 (48,575-50,749) | 30,376 (29,845-30,644) | Bun ahead |
| ns per call | any-token | sigflint-A | 1,117 (1,111-1,132) | 711 (705-718) | Bun ahead |
| ns per call | any-token | sigflint-B | 1,120 (1,110-1,133) | 709 (707-712) | Bun ahead |
| ns per call | any-token | aws4 | 4,499 (4,343-4,690) | 2,360 (2,319-2,381) | Bun ahead |
| ns per call | any-token | aws4fetch | 31,213 (30,355-32,783) | 18,885 (18,621-19,202) | Bun ahead |
| ns per call | any-token | smithy | 7,557 (7,298-7,955) | 4,986 (4,950-5,069) | Bun ahead |
| ns per call | any-token | wdl | 63,302 (60,331-69,046) | 47,747 (46,614-48,437) | Bun ahead |
| ns per call | any-query | sigflint-A | 1,480 (1,461-1,485) | 1,100 (1,096-1,124) | Bun ahead |
| ns per call | any-query | sigflint-B | 1,474 (1,464-1,489) | 1,103 (1,092-1,121) | Bun ahead |
| ns per call | any-query | aws4 | 5,836 (5,698-6,006) | 3,479 (3,470-3,540) | Bun ahead |
| ns per call | any-query | aws4fetch | 31,534 (29,882-33,082) | 19,635 (18,896-19,801) | Bun ahead |
| ns per call | any-query | smithy | 8,483 (8,219-8,840) | 5,449 (5,427-5,569) | Bun ahead |
| ns per call | any-query | aws-sig | 49,865 (48,793-50,878) | 30,986 (30,729-31,192) | Bun ahead |
| ns per call | any-query | wdl | 66,813 (63,156-71,901) | 48,995 (47,842-50,179) | Bun ahead |
| ns per call | presign-any | sigflint-A | 1,705 (1,687-1,732) | 1,365 (1,348-1,381) | Bun ahead |
| ns per call | presign-any | sigflint-B | 1,698 (1,687-1,720) | 1,359 (1,348-1,378) | Bun ahead |
| ns per call | presign-any | aws4 | 8,199 (7,956-8,318) | 5,752 (5,691-5,833) | Bun ahead |
| ns per call | presign-any | aws4fetch | 39,062 (37,589-40,736) | 21,810 (21,522-22,357) | Bun ahead |
| ns per call | presign-any | smithy | 9,880 (9,636-10,364) | 6,977 (6,947-7,130) | Bun ahead |
| ns per call | presign-s3 | sigflint-A | 2,003 (1,970-2,016) | 1,563 (1,534-1,573) | Bun ahead |
| ns per call | presign-s3 | sigflint-B | 1,998 (1,983-2,029) | 1,559 (1,538-1,574) | Bun ahead |
| ns per call | presign-s3 | aws4 | 7,831 (7,691-7,981) | 5,410 (5,345-5,512) | Bun ahead |
| ns per call | presign-s3 | aws4fetch | 34,476 (31,811-34,863) | 21,037 (20,645-21,309) | Bun ahead |
| ns per call | presign-s3 | smithy | 10,415 (9,962-10,851) | 6,961 (6,880-7,163) | Bun ahead |
| ns per call | presign-s3 | minio | 8,904 (8,774-9,055) | 3,354 (3,310-3,386) | Bun ahead |
| ns per call | sigv4a-header | sigflint-A | 16,816 (16,776-16,851) | 14,812 (14,794-14,858) | Bun ahead |
| ns per call | sigv4a-header | sigflint-B | 16,822 (16,771-16,967) | 14,805 (14,783-14,839) | Bun ahead |
| ns per call | sigv4a-presign | sigflint-A | 16,689 (16,608-16,821) | 14,878 (14,844-14,951) | Bun ahead |
| ns per call | sigv4a-presign | sigflint-B | 16,770 (16,714-16,934) | 14,895 (14,827-14,940) | Bun ahead |
| ns per call | chunk-64k | sigflint-A | 17,163 (17,146-17,191) | 18,510 (18,071-19,385) | Node ahead |
| ns per call | chunk-64k | sigflint-B | 17,175 (17,135-17,224) | 20,881 (20,222-24,099) | Node ahead |
| ns per call | chunk-end-trailer | sigflint-A | 1,918 (1,843-1,959) | 904 (900-933) | Bun ahead |
| ns per call | chunk-end-trailer | sigflint-B | 1,918 (1,846-1,961) | 908 (903-940) | Bun ahead |
| ns per call | event-4k | sigflint-A | 3,048 (2,992-3,082) | 2,096 (2,033-2,152) | Bun ahead |
| ns per call | event-4k | sigflint-B | 3,060 (2,999-3,080) | 2,164 (2,096-2,260) | Bun ahead |
| CPU ms per 10,000 calls | bench-download | sigflint-A | 24.24 (20.23-28.11) | 19.43 (19.05-24.45) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-download | aws4fetch | 342 (337-344) | 292 (281-301) | Bun ahead |
| CPU ms per 10,000 calls | bench-download | aws4 | 75.41 (74.94-75.73) | 96.20 (95.80-97.25) | Node ahead |
| CPU ms per 10,000 calls | bench-download | smithy | 130 (129-130) | 127 (127-133) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-download | aws-sig | 614 (611-614) | 425 (423-434) | Bun ahead |
| CPU ms per 10,000 calls | bench-download | wdl | 789 (780-795) | 782 (777-960) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-download | minio | 127 (126-128) | 58.20 (55.45-58.77) | Bun ahead |
| CPU ms per 10,000 calls | bench-download | tiny-oss | 771 (712-861) | 296 (292-298) | Bun ahead |
| CPU ms per 10,000 calls | bench-download | lean-s3 | 39.20 (38.61-44.49) | 54.67 (52.58-55.05) | Node ahead |
| CPU ms per 10,000 calls | bench-download | s3-lite-client | 728 (720-741) | 687 (654-702) | Bun ahead |
| CPU ms per 10,000 calls | bench-download | fast-s3 | 26.97 (26.30-27.61) | 26.32 (25.90-26.84) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-download | sigflint-B | 26.40 (22.21-26.44) | 20.90 (18.70-23.14) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-part-put | sigflint-A | 22.14 (21.95-23.13) | 19.91 (18.15-20.27) | Bun ahead |
| CPU ms per 10,000 calls | bench-part-put | aws4fetch | 324 (319-333) | 262 (256-289) | Bun ahead |
| CPU ms per 10,000 calls | bench-part-put | aws4 | 93.30 (92.26-93.75) | 93.64 (92.64-97.16) | Node ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-part-put | smithy | 129 (125-132) | 92.57 (91.78-93.66) | Bun ahead |
| CPU ms per 10,000 calls | bench-part-put | wdl | 702 (654-704) | 733 (729-777) | Node ahead |
| CPU ms per 10,000 calls | bench-part-put | minio | 130 (127-130) | 40.55 (40.30-40.99) | Bun ahead |
| CPU ms per 10,000 calls | bench-part-put | s3mini | 264 (262-274) | 272 (264-273) | Node ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-part-put | tiny-oss | 710 (692-737) | 267 (263-286) | Bun ahead |
| CPU ms per 10,000 calls | bench-part-put | lean-s3 | 35.69 (35.42-35.87) | 28.10 (25.92-29.51) | Bun ahead |
| CPU ms per 10,000 calls | bench-part-put | s3-lite-client | 671 (663-679) | 565 (540-682) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-part-put | fast-s3 | 25.58 (25.25-26.19) | 15.58 (15.33-15.75) | Bun ahead |
| CPU ms per 10,000 calls | bench-part-put | sigflint-B | 21.83 (21.56-22.69) | 20.73 (18.64-21.79) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-encode | sigflint-A | 33.62 (31.86-33.82) | 23.38 (22.28-23.66) | Bun ahead |
| CPU ms per 10,000 calls | bench-encode | aws4fetch | 328 (318-383) | 278 (218-283) | Bun ahead |
| CPU ms per 10,000 calls | bench-encode | aws4 | 101 (100-101) | 67.78 (67.10-69.89) | Bun ahead |
| CPU ms per 10,000 calls | bench-encode | wdl | 755 (708-783) | 645 (618-744) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-encode | tiny-oss | 732 (688-764) | 252 (246-255) | Bun ahead |
| CPU ms per 10,000 calls | bench-encode | lean-s3 | 50.41 (50.24-50.51) | 28.38 (28.22-28.58) | Bun ahead |
| CPU ms per 10,000 calls | bench-encode | s3-lite-client | 670 (667-1,168) | 536 (508-653) | Bun ahead |
| CPU ms per 10,000 calls | bench-encode | fast-s3 | 31.16 (30.01-33.91) | 22.94 (22.49-22.99) | Bun ahead |
| CPU ms per 10,000 calls | bench-encode | sigflint-B | 33.01 (32.63-33.58) | 23.34 (20.58-30.40) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | sigflint-A | 27.67 (24.38-28.17) | 15.97 (15.90-16.55) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | aws4fetch | 316 (305-322) | 216 (210-273) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | aws4 | 76.28 (75.48-76.54) | 38.78 (38.28-38.97) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | smithy | 131 (125-132) | 64.47 (63.46-65.19) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | aws-sig | 692 (679-694) | 445 (439-469) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | wdl | 727 (685-752) | 691 (624-716) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-body-1k | minio | 135 (133-138) | 38.27 (37.33-38.58) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | tiny-oss | 731 (698-735) | 257 (250-258) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | s3-lite-client | 649 (617-977) | 524 (512-638) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-body-1k | fast-s3 | 31.58 (31.42-32.24) | 21.70 (21.07-22.55) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | sigflint-B | 27.47 (26.98-28.42) | 16.31 (15.70-16.52) | Bun ahead |
| import and first signature, ms | - | sigflint-A | 3.63 (3.43-5.51) | 1.47 (1.29-1.72) | Bun ahead |
| import and first signature, ms | - | aws4fetch | 23.35 (21.14-23.84) | 2.51 (2.02-2.69) | Bun ahead |
| import and first signature, ms | - | aws4 | 3.97 (3.68-4.01) | 4.18 (4.07-4.42) | Node ahead |
| import and first signature, ms | - | smithy | 14.80 (12.98-15.50) | 11.41 (11.16-11.58) | Bun ahead |
| import and first signature, ms | - | aws-sig | 8.19 (7.89-8.22) | 3.17 (3.06-3.43) | Bun ahead |
| import and first signature, ms | - | wdl | 23.98 (23.09-24.41) | 3.40 (3.36-3.52) | Bun ahead |
| import and first signature, ms | - | minio | 17.43 (17.41-22.15) | 14.81 (14.45-15.27) | Bun ahead |
| import and first signature, ms | - | s3mini | 8.28 (7.74-8.56) | 3.23 (2.78-3.36) | Bun ahead |
| import and first signature, ms | - | tiny-oss | 1.64 (1.55-1.69) | 1.62 (1.45-1.66) | Bun ahead in the median, ranges overlap |
| import and first signature, ms | - | lean-s3 | 2.79 (2.51-3.13) | 3.00 (2.99-3.04) | Node ahead in the median, ranges overlap |
| import and first signature, ms | - | s3-lite-client | 19.16 (19.14-20.10) | 2.58 (2.28-2.86) | Bun ahead |
| import and first signature, ms | - | fast-s3 | 6.67 (5.66-6.72) | 3.78 (3.59-4.25) | Bun ahead |
| import and first signature, ms | - | sigflint-B | 3.44 (3.27-4.03) | 1.80 (1.68-1.91) | Bun ahead |
