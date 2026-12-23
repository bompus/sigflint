# Node and Bun, paired

Every metric that both runtimes measure the same way, per workload and library: median, then lowest to highest over the processes or rounds. A runtime is ahead when its range is disjoint from the other's.

| metric | workload | library | Node | Bun | verdict |
|---|---|---|--:|--:|---|
| ns per call | bench-download | sigflint-A | 1,091 (1,018-1,115) | 788 (715-880) | Bun ahead |
| ns per call | bench-download | sigflint-B | 1,096 (1,025-1,136) | 787 (718-902) | Bun ahead |
| ns per call | bench-download | sigflint-parsed | 980 (914-998) | 701 (660-926) | Bun ahead in the median, ranges overlap |
| ns per call | bench-download | aws4fetch | 35,122 (29,481-43,572) | 21,247 (18,658-26,181) | Bun ahead |
| ns per call | bench-download | aws4 | 5,558 (5,095-6,087) | 3,361 (3,104-4,950) | Bun ahead |
| ns per call | bench-download | smithy | 8,076 (7,672-9,201) | 5,093 (4,677-6,261) | Bun ahead |
| ns per call | bench-download | aws-sig | 54,079 (50,639-58,099) | 34,256 (31,777-46,816) | Bun ahead |
| ns per call | bench-download | wdl | 93,952 (84,714-108,189) | 62,678 (51,420-71,013) | Bun ahead |
| ns per call | bench-download | minio | 7,762 (7,332-7,999) | 2,732 (2,490-3,987) | Bun ahead |
| ns per call | bench-download | tiny-oss | 27,713 (27,091-30,665) | 24,369 (22,759-28,499) | Bun ahead in the median, ranges overlap |
| ns per call | bench-download | lean-s3 | 2,302 (2,196-2,447) | 1,716 (1,597-2,053) | Bun ahead |
| ns per call | bench-download | s3-lite-client | 79,973 (67,321-92,614) | 48,942 (44,689-53,624) | Bun ahead |
| ns per call | bench-download | fast-s3 | 1,253 (1,174-1,331) | 1,045 (963-1,207) | Bun ahead in the median, ranges overlap |
| ns per call | bench-download | sigflint-apart | 1,817 (1,774-1,918) | 1,166 (1,045-1,535) | Bun ahead |
| ns per call | bench-part-put | sigflint-A | 1,418 (1,386-1,492) | 1,068 (960-1,251) | Bun ahead |
| ns per call | bench-part-put | sigflint-B | 1,410 (1,398-1,509) | 1,088 (964-1,309) | Bun ahead |
| ns per call | bench-part-put | sigflint-parsed | 1,286 (1,223-1,421) | 995 (887-1,118) | Bun ahead |
| ns per call | bench-part-put | aws4fetch | 37,351 (35,158-55,056) | 22,370 (19,336-29,785) | Bun ahead |
| ns per call | bench-part-put | aws4 | 7,333 (6,910-8,029) | 4,614 (4,243-5,272) | Bun ahead |
| ns per call | bench-part-put | smithy | 9,353 (8,964-10,566) | 6,083 (5,510-8,842) | Bun ahead |
| ns per call | bench-part-put | wdl | 81,982 (71,746-108,331) | 60,159 (51,195-67,297) | Bun ahead |
| ns per call | bench-part-put | minio | 8,240 (7,884-8,631) | 3,294 (2,878-3,781) | Bun ahead |
| ns per call | bench-part-put | s3mini | 30,240 (27,136-40,468) | 17,860 (16,446-23,724) | Bun ahead |
| ns per call | bench-part-put | tiny-oss | 28,479 (27,858-30,377) | 24,653 (22,932-30,093) | Bun ahead in the median, ranges overlap |
| ns per call | bench-part-put | lean-s3 | 2,650 (2,530-2,832) | 2,076 (1,915-2,822) | Bun ahead in the median, ranges overlap |
| ns per call | bench-part-put | s3-lite-client | 75,115 (72,598-93,460) | 54,451 (48,934-66,675) | Bun ahead |
| ns per call | bench-part-put | fast-s3 | 1,469 (1,426-1,626) | 1,198 (1,091-1,390) | Bun ahead |
| ns per call | bench-part-put | sigflint-apart | 2,161 (2,138-2,331) | 1,407 (1,313-1,796) | Bun ahead |
| ns per call | bench-encode | sigflint-A | 2,012 (1,987-2,182) | 1,895 (1,676-2,646) | Bun ahead in the median, ranges overlap |
| ns per call | bench-encode | sigflint-B | 1,995 (1,980-2,164) | 1,852 (1,679-2,216) | Bun ahead in the median, ranges overlap |
| ns per call | bench-encode | sigflint-parsed | 1,792 (1,760-1,873) | 1,791 (1,612-2,501) | Bun ahead in the median, ranges overlap |
| ns per call | bench-encode | aws4fetch | 39,301 (32,181-54,941) | 24,104 (19,798-29,030) | Bun ahead |
| ns per call | bench-encode | aws4 | 8,188 (7,648-8,976) | 5,812 (5,334-7,011) | Bun ahead |
| ns per call | bench-encode | wdl | 95,320 (80,096-110,286) | 59,865 (53,311-70,069) | Bun ahead |
| ns per call | bench-encode | tiny-oss | 29,424 (28,774-32,875) | 25,682 (24,121-29,855) | Bun ahead in the median, ranges overlap |
| ns per call | bench-encode | lean-s3 | 3,469 (3,341-3,674) | 3,001 (2,721-3,442) | Bun ahead in the median, ranges overlap |
| ns per call | bench-encode | s3-lite-client | 81,910 (67,121-105,868) | 56,260 (46,765-63,150) | Bun ahead |
| ns per call | bench-encode | fast-s3 | 2,129 (2,079-2,273) | 1,907 (1,786-2,554) | Bun ahead in the median, ranges overlap |
| ns per call | bench-encode | sigflint-apart | 2,795 (2,750-2,929) | 2,299 (2,046-2,722) | Bun ahead |
| ns per call | bench-body-1k | sigflint-A | 1,883 (1,862-1,971) | 1,466 (1,345-1,560) | Bun ahead |
| ns per call | bench-body-1k | sigflint-B | 1,886 (1,856-2,004) | 1,464 (1,341-1,809) | Bun ahead |
| ns per call | bench-body-1k | sigflint-parsed | 1,764 (1,742-1,868) | 1,379 (1,274-1,526) | Bun ahead |
| ns per call | bench-body-1k | aws4fetch | 39,610 (34,572-46,657) | 22,965 (18,943-27,127) | Bun ahead |
| ns per call | bench-body-1k | aws4 | 6,031 (5,445-6,742) | 3,784 (3,535-5,051) | Bun ahead |
| ns per call | bench-body-1k | smithy | 9,120 (8,432-10,039) | 6,259 (5,540-7,180) | Bun ahead |
| ns per call | bench-body-1k | aws-sig | 66,658 (62,524-70,226) | 47,122 (44,302-52,260) | Bun ahead |
| ns per call | bench-body-1k | wdl | 103,557 (83,947-122,166) | 62,378 (55,184-78,508) | Bun ahead |
| ns per call | bench-body-1k | minio | 8,516 (8,015-8,920) | 3,513 (3,252-5,079) | Bun ahead |
| ns per call | bench-body-1k | tiny-oss | 29,028 (28,182-31,772) | 25,104 (23,335-31,447) | Bun ahead in the median, ranges overlap |
| ns per call | bench-body-1k | s3-lite-client | 83,802 (73,954-113,371) | 53,488 (48,298-62,313) | Bun ahead |
| ns per call | bench-body-1k | fast-s3 | 1,871 (1,837-2,050) | 1,798 (1,663-2,188) | Bun ahead in the median, ranges overlap |
| ns per call | bench-body-1k | sigflint-apart | 2,657 (2,616-2,808) | 1,835 (1,702-2,230) | Bun ahead |
| ns per call | any-post-json | sigflint-A | 1,474 (1,414-1,599) | 1,012 (916-1,128) | Bun ahead |
| ns per call | any-post-json | sigflint-B | 1,479 (1,436-1,572) | 1,013 (923-1,198) | Bun ahead |
| ns per call | any-post-json | aws4fetch | 46,788 (39,541-62,474) | 21,537 (19,684-30,779) | Bun ahead |
| ns per call | any-post-json | smithy | 9,925 (9,198-10,877) | 6,728 (5,977-7,892) | Bun ahead |
| ns per call | any-post-json | aws-sig | 55,967 (52,070-60,424) | 34,075 (32,047-39,557) | Bun ahead |
| ns per call | any-token | sigflint-A | 1,193 (1,143-1,282) | 831 (761-958) | Bun ahead |
| ns per call | any-token | sigflint-B | 1,185 (1,147-1,277) | 832 (756-989) | Bun ahead |
| ns per call | any-token | aws4 | 5,251 (4,868-5,344) | 2,772 (2,499-3,494) | Bun ahead |
| ns per call | any-token | aws4fetch | 45,193 (39,611-56,084) | 23,622 (19,797-25,705) | Bun ahead |
| ns per call | any-token | smithy | 8,614 (8,066-9,806) | 5,875 (5,267-7,177) | Bun ahead |
| ns per call | any-token | wdl | 86,529 (70,275-99,847) | 51,899 (48,707-61,233) | Bun ahead |
| ns per call | any-query | sigflint-A | 1,561 (1,541-1,790) | 1,256 (1,181-1,535) | Bun ahead |
| ns per call | any-query | sigflint-B | 1,556 (1,540-1,724) | 1,270 (1,175-1,741) | Bun ahead in the median, ranges overlap |
| ns per call | any-query | aws4 | 6,451 (6,108-7,197) | 4,054 (3,701-4,871) | Bun ahead |
| ns per call | any-query | aws4fetch | 47,602 (38,636-64,176) | 25,850 (19,776-31,912) | Bun ahead |
| ns per call | any-query | smithy | 9,516 (8,914-11,007) | 6,262 (5,768-8,271) | Bun ahead |
| ns per call | any-query | aws-sig | 55,681 (51,871-59,113) | 34,765 (32,613-42,594) | Bun ahead |
| ns per call | any-query | wdl | 93,437 (79,666-110,872) | 54,679 (47,471-65,773) | Bun ahead |
| ns per call | presign-any | sigflint-A | 1,867 (1,811-2,069) | 1,582 (1,439-2,033) | Bun ahead in the median, ranges overlap |
| ns per call | presign-any | sigflint-B | 1,839 (1,786-1,992) | 1,583 (1,444-1,972) | Bun ahead in the median, ranges overlap |
| ns per call | presign-any | aws4 | 9,273 (8,647-10,944) | 6,686 (6,072-7,591) | Bun ahead |
| ns per call | presign-any | aws4fetch | 59,506 (46,981-71,740) | 29,473 (23,223-33,431) | Bun ahead |
| ns per call | presign-any | smithy | 11,424 (10,391-12,253) | 8,216 (7,346-10,086) | Bun ahead |
| ns per call | presign-s3 | sigflint-A | 2,126 (2,095-2,413) | 1,878 (1,660-2,193) | Bun ahead in the median, ranges overlap |
| ns per call | presign-s3 | sigflint-B | 2,150 (2,079-2,429) | 1,833 (1,661-2,290) | Bun ahead in the median, ranges overlap |
| ns per call | presign-s3 | aws4 | 8,536 (8,058-9,191) | 6,192 (5,733-7,541) | Bun ahead |
| ns per call | presign-s3 | aws4fetch | 48,213 (39,556-55,134) | 25,804 (22,052-34,090) | Bun ahead |
| ns per call | presign-s3 | smithy | 11,809 (11,158-12,448) | 8,246 (7,204-11,004) | Bun ahead |
| ns per call | presign-s3 | minio | 9,740 (9,445-10,324) | 3,874 (3,535-4,364) | Bun ahead |
| ns per call | sigv4a-header | sigflint-A | 17,816 (17,542-18,429) | 15,622 (15,199-16,056) | Bun ahead |
| ns per call | sigv4a-header | sigflint-B | 17,809 (17,580-18,223) | 15,606 (15,198-16,307) | Bun ahead |
| ns per call | sigv4a-presign | sigflint-A | 17,526 (17,308-17,947) | 15,624 (15,304-16,487) | Bun ahead |
| ns per call | sigv4a-presign | sigflint-B | 17,696 (17,566-18,226) | 15,667 (15,307-16,260) | Bun ahead |
| ns per call | chunk-64k | sigflint-A | 17,949 (17,713-18,128) | 21,193 (18,522-25,783) | Node ahead |
| ns per call | chunk-64k | sigflint-B | 17,903 (17,797-18,110) | 27,196 (21,272-31,267) | Node ahead |
| ns per call | chunk-end-trailer | sigflint-A | 2,055 (1,963-2,211) | 1,047 (966-1,198) | Bun ahead |
| ns per call | chunk-end-trailer | sigflint-B | 2,054 (1,959-2,220) | 1,044 (973-1,240) | Bun ahead |
| ns per call | event-4k | sigflint-A | 3,256 (3,235-3,318) | 2,439 (2,153-2,552) | Bun ahead |
| ns per call | event-4k | sigflint-B | 3,254 (3,187-3,406) | 2,499 (2,322-3,271) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-download | sigflint-A | 23.77 (23.59-24.72) | 25.08 (21.52-27.13) | Node ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-download | aws4fetch | 653 (489-893) | 336 (320-391) | Bun ahead |
| CPU ms per 10,000 calls | bench-download | aws4 | 80.50 (80.37-81.32) | 110 (107-128) | Node ahead |
| CPU ms per 10,000 calls | bench-download | smithy | 146 (140-202) | 173 (163-181) | Node ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-download | aws-sig | 705 (690-778) | 663 (499-684) | Bun ahead |
| CPU ms per 10,000 calls | bench-download | wdl | 1,754 (1,419-2,342) | 840 (829-854) | Bun ahead |
| CPU ms per 10,000 calls | bench-download | minio | 140 (133-146) | 67.85 (60.28-80.63) | Bun ahead |
| CPU ms per 10,000 calls | bench-download | tiny-oss | 775 (716-782) | 400 (331-401) | Bun ahead |
| CPU ms per 10,000 calls | bench-download | lean-s3 | 43.59 (39.69-60.76) | 58.73 (52.14-79.33) | Node ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-download | s3-lite-client | 1,179 (1,004-1,515) | 755 (734-835) | Bun ahead |
| CPU ms per 10,000 calls | bench-download | fast-s3 | 28.65 (27.62-32.74) | 40.10 (32.93-50.09) | Node ahead |
| CPU ms per 10,000 calls | bench-download | sigflint-B | 25.39 (21.48-33.16) | 23.56 (21.81-25.08) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-part-put | sigflint-A | 22.98 (22.66-25.07) | 20.81 (19.28-20.98) | Bun ahead |
| CPU ms per 10,000 calls | bench-part-put | aws4fetch | 674 (593-807) | 368 (295-388) | Bun ahead |
| CPU ms per 10,000 calls | bench-part-put | aws4 | 104 (103-105) | 135 (113-144) | Node ahead |
| CPU ms per 10,000 calls | bench-part-put | smithy | 171 (142-191) | 164 (114-166) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-part-put | wdl | 1,362 (994-1,380) | 831 (729-998) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-part-put | minio | 134 (132-144) | 50.73 (43.38-64.01) | Bun ahead |
| CPU ms per 10,000 calls | bench-part-put | s3mini | 390 (311-485) | 315 (304-341) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-part-put | tiny-oss | 741 (624-762) | 374 (314-460) | Bun ahead |
| CPU ms per 10,000 calls | bench-part-put | lean-s3 | 66.71 (38.45-67.33) | 51.69 (31.13-68.48) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-part-put | s3-lite-client | 1,042 (1,002-1,283) | 749 (719-849) | Bun ahead |
| CPU ms per 10,000 calls | bench-part-put | fast-s3 | 27.77 (25.30-31.03) | 16.38 (16.35-16.83) | Bun ahead |
| CPU ms per 10,000 calls | bench-part-put | sigflint-B | 24.51 (21.48-38.32) | 18.83 (17.82-20.29) | Bun ahead |
| CPU ms per 10,000 calls | bench-encode | sigflint-A | 36.11 (35.78-42.41) | 29.07 (24.32-47.96) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-encode | aws4fetch | 619 (612-738) | 374 (292-424) | Bun ahead |
| CPU ms per 10,000 calls | bench-encode | aws4 | 111 (111-111) | 91.16 (86.88-96.95) | Bun ahead |
| CPU ms per 10,000 calls | bench-encode | wdl | 1,253 (905-1,315) | 791 (681-849) | Bun ahead |
| CPU ms per 10,000 calls | bench-encode | tiny-oss | 646 (528-835) | 347 (288-370) | Bun ahead |
| CPU ms per 10,000 calls | bench-encode | lean-s3 | 88.95 (54.41-99.81) | 57.21 (34.85-68.27) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-encode | s3-lite-client | 1,430 (1,232-1,815) | 767 (724-824) | Bun ahead |
| CPU ms per 10,000 calls | bench-encode | fast-s3 | 34.96 (31.95-53.80) | 26.47 (23.73-27.05) | Bun ahead |
| CPU ms per 10,000 calls | bench-encode | sigflint-B | 37.85 (34.47-56.75) | 25.90 (25.06-59.60) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-body-1k | sigflint-A | 29.67 (29.27-34.02) | 17.66 (17.32-18.49) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | aws4fetch | 630 (618-722) | 338 (327-359) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | aws4 | 86.45 (84.13-88.32) | 48.54 (45.70-48.71) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | smithy | 138 (135-141) | 76.23 (75.29-116) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | aws-sig | 783 (760-815) | 612 (537-699) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | wdl | 1,252 (1,006-1,316) | 851 (813-926) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | minio | 152 (141-162) | 47.93 (42.89-52.65) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | tiny-oss | 664 (625-797) | 321 (299-339) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | s3-lite-client | 1,456 (1,041-1,524) | 703 (697-733) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | fast-s3 | 34.66 (31.55-46.39) | 25.89 (23.31-37.82) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-body-1k | sigflint-B | 30.60 (26.05-49.00) | 18.79 (17.53-20.82) | Bun ahead |
| import and first signature, ms | - | sigflint-A | 4.55 (2.79-5.27) | 1.45 (0.41-1.81) | Bun ahead |
| import and first signature, ms | - | aws4fetch | 26.10 (23.63-26.34) | 1.80 (1.77-1.92) | Bun ahead |
| import and first signature, ms | - | aws4 | 5.69 (5.32-5.95) | 3.92 (3.32-4.81) | Bun ahead |
| import and first signature, ms | - | smithy | 16.75 (13.32-17.40) | 10.69 (10.39-10.99) | Bun ahead |
| import and first signature, ms | - | aws-sig | 9.17 (8.73-9.63) | 2.96 (1.95-3.10) | Bun ahead |
| import and first signature, ms | - | wdl | 25.61 (21.98-27.52) | 2.51 (2.43-2.77) | Bun ahead |
| import and first signature, ms | - | minio | 22.88 (19.96-24.93) | 15.26 (13.54-16.20) | Bun ahead |
| import and first signature, ms | - | s3mini | 9.53 (8.90-11.02) | 2.30 (2.13-2.49) | Bun ahead |
| import and first signature, ms | - | tiny-oss | 1.42 (1.25-5.28) | 1.69 (1.09-1.79) | Node ahead in the median, ranges overlap |
| import and first signature, ms | - | lean-s3 | 4.32 (3.96-8.07) | 3.28 (2.71-3.46) | Bun ahead |
| import and first signature, ms | - | s3-lite-client | 26.60 (26.16-26.62) | 1.66 (1.62-2.61) | Bun ahead |
| import and first signature, ms | - | fast-s3 | 6.61 (4.82-6.93) | 4.37 (2.98-4.70) | Bun ahead |
| import and first signature, ms | - | sigflint-B | 4.47 (1.69-4.48) | 0.96 (0.35-1.48) | Bun ahead |
