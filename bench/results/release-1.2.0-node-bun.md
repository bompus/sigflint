# Node and Bun, paired

Every metric that both runtimes measure the same way, per workload and library: median, then lowest to highest over the processes or rounds. A runtime is ahead when its range is disjoint from the other's.

| metric | workload | library | Node | Bun | verdict |
|---|---|---|--:|--:|---|
| ns per call | bench-download | sigflint-A | 1,048 (988-1,068) | 700 (689-720) | Bun ahead |
| ns per call | bench-download | sigflint-B | 1,049 (989-1,063) | 699 (685-713) | Bun ahead |
| ns per call | bench-download | sigflint-parsed | 898 (887-962) | 639 (629-649) | Bun ahead |
| ns per call | bench-download | aws4fetch | 25,901 (24,408-33,753) | 18,481 (17,316-19,217) | Bun ahead |
| ns per call | bench-download | aws4 | 5,109 (4,824-5,164) | 3,018 (2,979-3,052) | Bun ahead |
| ns per call | bench-download | smithy | 7,231 (7,083-7,461) | 4,545 (4,477-4,575) | Bun ahead |
| ns per call | bench-download | aws-sig | 49,845 (48,824-50,787) | 31,148 (30,828-31,966) | Bun ahead |
| ns per call | bench-download | wdl | 72,712 (66,506-103,201) | 52,565 (48,284-55,076) | Bun ahead |
| ns per call | bench-download | minio | 7,182 (7,047-7,442) | 2,459 (2,382-2,584) | Bun ahead |
| ns per call | bench-download | tiny-oss | 26,083 (25,756-26,792) | 21,633 (21,487-21,947) | Bun ahead |
| ns per call | bench-download | lean-s3 | 2,144 (2,126-2,205) | 1,543 (1,522-1,620) | Bun ahead |
| ns per call | bench-download | s3-lite-client | 61,003 (57,647-74,301) | 46,739 (44,581-49,098) | Bun ahead |
| ns per call | bench-download | fast-s3 | 1,202 (1,183-1,236) | 928 (908-951) | Bun ahead |
| ns per call | bench-download | sigflint-apart | 1,745 (1,708-1,777) | 1,001 (973-1,036) | Bun ahead |
| ns per call | bench-part-put | sigflint-A | 1,339 (1,327-1,373) | 938 (913-949) | Bun ahead |
| ns per call | bench-part-put | sigflint-B | 1,341 (1,330-1,372) | 939 (928-957) | Bun ahead |
| ns per call | bench-part-put | sigflint-parsed | 1,209 (1,173-1,259) | 861 (845-880) | Bun ahead |
| ns per call | bench-part-put | aws4fetch | 29,574 (28,374-39,415) | 19,637 (18,937-20,155) | Bun ahead |
| ns per call | bench-part-put | aws4 | 6,586 (6,405-7,016) | 4,141 (4,092-4,271) | Bun ahead |
| ns per call | bench-part-put | smithy | 8,558 (8,421-8,862) | 5,349 (5,284-5,495) | Bun ahead |
| ns per call | bench-part-put | wdl | 63,695 (60,269-78,591) | 51,319 (49,348-52,540) | Bun ahead |
| ns per call | bench-part-put | minio | 7,618 (7,509-7,802) | 2,845 (2,732-2,887) | Bun ahead |
| ns per call | bench-part-put | s3mini | 23,379 (21,835-23,869) | 16,389 (15,499-17,025) | Bun ahead |
| ns per call | bench-part-put | tiny-oss | 26,641 (26,373-27,662) | 22,047 (21,690-22,419) | Bun ahead |
| ns per call | bench-part-put | lean-s3 | 2,455 (2,439-2,503) | 1,849 (1,828-1,876) | Bun ahead |
| ns per call | bench-part-put | s3-lite-client | 63,603 (59,502-68,279) | 48,536 (45,446-50,493) | Bun ahead |
| ns per call | bench-part-put | fast-s3 | 1,396 (1,369-1,435) | 1,054 (1,036-1,072) | Bun ahead |
| ns per call | bench-part-put | sigflint-apart | 2,071 (2,042-2,132) | 1,291 (1,271-1,300) | Bun ahead |
| ns per call | bench-encode | sigflint-A | 1,926 (1,922-1,962) | 1,627 (1,592-1,745) | Bun ahead |
| ns per call | bench-encode | sigflint-B | 1,920 (1,901-1,963) | 1,622 (1,596-1,715) | Bun ahead |
| ns per call | bench-encode | sigflint-parsed | 1,711 (1,698-1,745) | 1,556 (1,514-1,643) | Bun ahead |
| ns per call | bench-encode | aws4fetch | 29,000 (27,991-32,879) | 20,156 (19,030-20,676) | Bun ahead |
| ns per call | bench-encode | aws4 | 7,521 (7,192-7,819) | 5,146 (5,051-5,207) | Bun ahead |
| ns per call | bench-encode | wdl | 68,715 (65,698-84,135) | 53,222 (50,401-54,556) | Bun ahead |
| ns per call | bench-encode | tiny-oss | 27,852 (27,677-28,878) | 23,150 (22,716-23,319) | Bun ahead |
| ns per call | bench-encode | lean-s3 | 3,217 (3,188-3,336) | 2,635 (2,580-2,662) | Bun ahead |
| ns per call | bench-encode | s3-lite-client | 63,271 (60,956-67,053) | 49,756 (48,023-51,166) | Bun ahead |
| ns per call | bench-encode | fast-s3 | 2,047 (2,019-2,096) | 1,718 (1,687-1,750) | Bun ahead |
| ns per call | bench-encode | sigflint-apart | 2,685 (2,673-2,749) | 1,975 (1,942-2,063) | Bun ahead |
| ns per call | bench-body-1k | sigflint-A | 1,793 (1,769-1,816) | 1,285 (1,268-1,316) | Bun ahead |
| ns per call | bench-body-1k | sigflint-B | 1,790 (1,763-1,808) | 1,288 (1,272-1,316) | Bun ahead |
| ns per call | bench-body-1k | sigflint-parsed | 1,696 (1,606-1,708) | 1,218 (1,204-1,232) | Bun ahead |
| ns per call | bench-body-1k | aws4fetch | 28,709 (26,558-36,655) | 19,539 (18,371-20,125) | Bun ahead |
| ns per call | bench-body-1k | aws4 | 5,543 (5,312-5,705) | 3,380 (3,321-3,461) | Bun ahead |
| ns per call | bench-body-1k | smithy | 8,395 (8,148-8,718) | 5,365 (5,282-5,465) | Bun ahead |
| ns per call | bench-body-1k | aws-sig | 61,530 (60,646-61,964) | 43,256 (42,275-43,723) | Bun ahead |
| ns per call | bench-body-1k | wdl | 67,682 (65,646-87,041) | 55,597 (53,002-58,545) | Bun ahead |
| ns per call | bench-body-1k | minio | 7,959 (7,813-8,090) | 3,200 (3,094-3,259) | Bun ahead |
| ns per call | bench-body-1k | tiny-oss | 27,247 (26,674-27,522) | 22,430 (21,857-22,727) | Bun ahead |
| ns per call | bench-body-1k | s3-lite-client | 62,240 (57,950-65,228) | 47,718 (45,715-48,967) | Bun ahead |
| ns per call | bench-body-1k | fast-s3 | 1,798 (1,791-1,839) | 1,576 (1,565-1,598) | Bun ahead |
| ns per call | bench-body-1k | sigflint-apart | 2,525 (2,496-2,545) | 1,657 (1,645-1,685) | Bun ahead |
| ns per call | any-post-json | sigflint-A | 1,403 (1,388-1,421) | 884 (870-903) | Bun ahead |
| ns per call | any-post-json | sigflint-B | 1,401 (1,383-1,423) | 885 (877-922) | Bun ahead |
| ns per call | any-post-json | aws4fetch | 35,803 (33,672-50,149) | 20,111 (18,520-20,454) | Bun ahead |
| ns per call | any-post-json | smithy | 9,040 (8,724-9,334) | 5,855 (5,731-5,914) | Bun ahead |
| ns per call | any-post-json | aws-sig | 51,136 (49,922-52,024) | 31,092 (30,508-31,355) | Bun ahead |
| ns per call | any-token | sigflint-A | 1,138 (1,068-1,167) | 741 (723-753) | Bun ahead |
| ns per call | any-token | sigflint-B | 1,128 (1,094-1,163) | 731 (718-747) | Bun ahead |
| ns per call | any-token | aws4 | 4,623 (4,420-4,848) | 2,385 (2,360-2,437) | Bun ahead |
| ns per call | any-token | aws4fetch | 33,124 (30,772-40,030) | 20,051 (18,867-20,824) | Bun ahead |
| ns per call | any-token | smithy | 7,806 (7,689-8,220) | 5,131 (5,036-5,197) | Bun ahead |
| ns per call | any-token | wdl | 67,751 (64,099-86,438) | 49,828 (46,294-50,960) | Bun ahead |
| ns per call | any-query | sigflint-A | 1,495 (1,481-1,524) | 1,143 (1,111-1,170) | Bun ahead |
| ns per call | any-query | sigflint-B | 1,503 (1,478-1,535) | 1,132 (1,104-1,151) | Bun ahead |
| ns per call | any-query | aws4 | 6,068 (5,702-6,318) | 3,536 (3,518-3,602) | Bun ahead |
| ns per call | any-query | aws4fetch | 32,858 (31,724-37,917) | 20,550 (19,492-22,004) | Bun ahead |
| ns per call | any-query | smithy | 8,701 (8,367-8,946) | 5,593 (5,551-5,724) | Bun ahead |
| ns per call | any-query | aws-sig | 50,918 (49,868-52,180) | 31,702 (31,189-32,230) | Bun ahead |
| ns per call | any-query | wdl | 70,182 (63,718-80,075) | 51,996 (48,977-54,087) | Bun ahead |
| ns per call | presign-any | sigflint-A | 1,744 (1,706-1,830) | 1,407 (1,383-1,423) | Bun ahead |
| ns per call | presign-any | sigflint-B | 1,735 (1,711-1,811) | 1,390 (1,369-1,413) | Bun ahead |
| ns per call | presign-any | aws4 | 8,432 (8,174-8,901) | 5,846 (5,792-5,963) | Bun ahead |
| ns per call | presign-any | aws4fetch | 44,236 (39,855-56,565) | 23,225 (22,297-24,090) | Bun ahead |
| ns per call | presign-any | smithy | 10,285 (10,163-10,804) | 7,206 (7,069-7,330) | Bun ahead |
| ns per call | presign-s3 | sigflint-A | 2,036 (2,015-2,091) | 1,602 (1,565-1,613) | Bun ahead |
| ns per call | presign-s3 | sigflint-B | 2,041 (2,024-2,101) | 1,589 (1,557-1,617) | Bun ahead |
| ns per call | presign-s3 | aws4 | 7,870 (7,788-8,315) | 5,513 (5,451-5,723) | Bun ahead |
| ns per call | presign-s3 | aws4fetch | 36,050 (35,264-41,559) | 21,804 (20,827-23,073) | Bun ahead |
| ns per call | presign-s3 | smithy | 10,755 (10,621-11,087) | 7,137 (7,074-7,331) | Bun ahead |
| ns per call | presign-s3 | minio | 9,053 (8,861-9,355) | 3,423 (3,362-3,465) | Bun ahead |
| ns per call | sigv4a-header | sigflint-A | 16,991 (16,869-17,354) | 14,905 (14,863-15,077) | Bun ahead |
| ns per call | sigv4a-header | sigflint-B | 16,967 (16,867-17,435) | 14,917 (14,876-15,088) | Bun ahead |
| ns per call | sigv4a-presign | sigflint-A | 16,842 (16,782-17,081) | 14,972 (14,900-15,026) | Bun ahead |
| ns per call | sigv4a-presign | sigflint-B | 16,899 (16,800-17,253) | 14,975 (14,924-15,142) | Bun ahead |
| ns per call | chunk-64k | sigflint-A | 17,254 (17,166-17,568) | 18,705 (18,228-19,431) | Node ahead |
| ns per call | chunk-64k | sigflint-B | 17,255 (17,180-17,344) | 22,504 (20,285-25,659) | Node ahead |
| ns per call | chunk-end-trailer | sigflint-A | 1,961 (1,928-1,989) | 939 (920-946) | Bun ahead |
| ns per call | chunk-end-trailer | sigflint-B | 1,954 (1,922-1,984) | 940 (927-962) | Bun ahead |
| ns per call | event-4k | sigflint-A | 3,072 (2,976-3,146) | 2,112 (2,027-2,294) | Bun ahead |
| ns per call | event-4k | sigflint-B | 3,074 (2,960-3,169) | 2,199 (2,073-2,366) | Bun ahead |
| CPU ms per 10,000 calls | bench-download | sigflint-A | 23.97 (22.76-26.41) | 21.94 (21.64-22.71) | Bun ahead |
| CPU ms per 10,000 calls | bench-download | aws4fetch | 338 (330-341) | 269 (242-284) | Bun ahead |
| CPU ms per 10,000 calls | bench-download | aws4 | 81.09 (74.16-86.18) | 96.45 (94.93-98.56) | Node ahead |
| CPU ms per 10,000 calls | bench-download | smithy | 133 (132-141) | 137 (134-139) | Node ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-download | aws-sig | 621 (620-624) | 433 (431-465) | Bun ahead |
| CPU ms per 10,000 calls | bench-download | wdl | 783 (771-834) | 666 (656-785) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-download | minio | 126 (126-132) | 60.04 (56.26-60.23) | Bun ahead |
| CPU ms per 10,000 calls | bench-download | tiny-oss | 721 (711-767) | 302 (289-303) | Bun ahead |
| CPU ms per 10,000 calls | bench-download | lean-s3 | 38.73 (38.61-39.56) | 55.68 (54.33-56.22) | Node ahead |
| CPU ms per 10,000 calls | bench-download | s3-lite-client | 740 (724-757) | 649 (634-712) | Bun ahead |
| CPU ms per 10,000 calls | bench-download | fast-s3 | 28.71 (27.47-30.05) | 27.80 (25.26-28.37) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-download | sigflint-B | 23.20 (21.89-23.27) | 21.88 (21.11-23.81) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-part-put | sigflint-A | 22.79 (22.55-23.31) | 20.15 (19.45-20.27) | Bun ahead |
| CPU ms per 10,000 calls | bench-part-put | aws4fetch | 326 (324-330) | 220 (209-318) | Bun ahead |
| CPU ms per 10,000 calls | bench-part-put | aws4 | 99.62 (93.25-102) | 98.92 (91.44-99.10) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-part-put | smithy | 132 (125-138) | 103 (72.39-120) | Bun ahead |
| CPU ms per 10,000 calls | bench-part-put | wdl | 733 (689-736) | 738 (611-767) | Node ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-part-put | minio | 125 (123-127) | 41.13 (40.43-42.85) | Bun ahead |
| CPU ms per 10,000 calls | bench-part-put | s3mini | 279 (259-339) | 281 (263-291) | Node ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-part-put | tiny-oss | 681 (673-713) | 281 (272-288) | Bun ahead |
| CPU ms per 10,000 calls | bench-part-put | lean-s3 | 36.71 (35.78-37.77) | 28.31 (26.98-29.98) | Bun ahead |
| CPU ms per 10,000 calls | bench-part-put | s3-lite-client | 683 (663-712) | 658 (657-737) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-part-put | fast-s3 | 26.39 (25.30-26.46) | 15.87 (14.21-15.99) | Bun ahead |
| CPU ms per 10,000 calls | bench-part-put | sigflint-B | 22.27 (22.17-22.33) | 19.90 (19.79-21.14) | Bun ahead |
| CPU ms per 10,000 calls | bench-encode | sigflint-A | 34.73 (33.86-35.53) | 22.06 (21.83-23.38) | Bun ahead |
| CPU ms per 10,000 calls | bench-encode | aws4fetch | 322 (315-324) | 214 (212-306) | Bun ahead |
| CPU ms per 10,000 calls | bench-encode | aws4 | 106 (101-111) | 69.54 (69.28-71.32) | Bun ahead |
| CPU ms per 10,000 calls | bench-encode | wdl | 865 (785-950) | 711 (601-755) | Bun ahead |
| CPU ms per 10,000 calls | bench-encode | tiny-oss | 737 (716-742) | 251 (249-253) | Bun ahead |
| CPU ms per 10,000 calls | bench-encode | lean-s3 | 52.22 (51.24-52.37) | 30.11 (28.90-31.43) | Bun ahead |
| CPU ms per 10,000 calls | bench-encode | s3-lite-client | 742 (698-896) | 603 (554-671) | Bun ahead |
| CPU ms per 10,000 calls | bench-encode | fast-s3 | 31.82 (30.37-33.46) | 21.03 (20.37-22.28) | Bun ahead |
| CPU ms per 10,000 calls | bench-encode | sigflint-B | 34.47 (33.13-34.51) | 24.41 (22.36-24.44) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | sigflint-A | 28.65 (28.23-29.69) | 15.83 (15.52-16.72) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | aws4fetch | 317 (299-329) | 216 (202-269) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | aws4 | 83.15 (76.15-84.23) | 40.35 (38.10-41.18) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | smithy | 131 (130-137) | 64.59 (63.76-77.66) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | aws-sig | 702 (690-707) | 454 (449-490) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | wdl | 766 (750-769) | 692 (666-758) | Bun ahead in the median, ranges overlap |
| CPU ms per 10,000 calls | bench-body-1k | minio | 134 (131-137) | 37.42 (37.30-38.31) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | tiny-oss | 750 (683-757) | 258 (244-265) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | s3-lite-client | 692 (682-816) | 627 (590-660) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | fast-s3 | 31.97 (31.43-32.70) | 22.64 (22.33-22.96) | Bun ahead |
| CPU ms per 10,000 calls | bench-body-1k | sigflint-B | 27.78 (27.43-28.50) | 16.37 (16.25-17.08) | Bun ahead |
| import and first signature, ms | - | sigflint-A | 3.30 (3.23-4.32) | 1.84 (1.57-1.94) | Bun ahead |
| import and first signature, ms | - | aws4fetch | 23.18 (22.86-24.60) | 2.23 (1.99-2.49) | Bun ahead |
| import and first signature, ms | - | aws4 | 2.99 (2.97-4.40) | 4.09 (3.96-4.15) | Node ahead in the median, ranges overlap |
| import and first signature, ms | - | smithy | 14.57 (14.12-15.74) | 11.13 (11.00-11.31) | Bun ahead |
| import and first signature, ms | - | aws-sig | 8.07 (7.26-9.62) | 3.10 (3.03-3.11) | Bun ahead |
| import and first signature, ms | - | wdl | 21.79 (20.41-23.37) | 3.32 (2.60-3.46) | Bun ahead |
| import and first signature, ms | - | minio | 18.26 (18.06-18.40) | 15.14 (14.83-15.35) | Bun ahead |
| import and first signature, ms | - | s3mini | 8.38 (6.82-8.45) | 2.88 (2.86-3.19) | Bun ahead |
| import and first signature, ms | - | tiny-oss | 2.02 (1.12-2.11) | 1.79 (1.69-1.95) | Bun ahead in the median, ranges overlap |
| import and first signature, ms | - | lean-s3 | 2.67 (2.36-3.54) | 2.90 (2.68-3.20) | Node ahead in the median, ranges overlap |
| import and first signature, ms | - | s3-lite-client | 19.88 (19.17-20.58) | 2.28 (2.24-2.52) | Bun ahead |
| import and first signature, ms | - | fast-s3 | 6.35 (4.29-6.57) | 3.51 (3.42-3.92) | Bun ahead |
| import and first signature, ms | - | sigflint-B | 3.69 (3.42-4.38) | 1.72 (1.43-1.93) | Bun ahead |
