# HAILAM E&C — CHECKLIST PHÊ DUYỆT & XUẤT BẢN VIDEO KỸ THUẬT (PHASE 11G GATE)

**Trạng thái hiện tại:** `ĐÃ KÍCH HOẠT CỤC BỘ PHASE 11G.1` (`28` chủ đề `published` / `6` chủ đề `ready_for_review` cần rà soát kỹ thuật riêng — chưa đồng bộ GitHub / chưa deploy)  
**Nguyên tắc:** 28 chủ đề được chủ sở hữu phê duyệt (Phương án B) đã được đánh dấu `[x]` ở trạng thái kích hoạt cục bộ. **6 chủ đề có `reviewNotice`** vẫn **chưa đánh dấu (`[ ]`)** và giữ nguyên `ready_for_review` cho đến khi kỹ sư trưởng ký duyệt riêng. Kiểm tra trình duyệt thực tế được ghi nhận rõ là **`NOT TESTED`**.

---

## Phần 1 — Cổng kiểm tra bắt buộc trước khi bật `published` (Go / No-Go)

### A. Kiểm tra kỹ thuật tự động (Đã sẵn sàng ở mức hạ tầng)
- [x] Khắc phục trùng lặp bản xem trước biên tập (`37` mục duy nhất ở mọi trạng thái `0 / 10 / 34`)
- [x] Bộ test tự động (`11/11` file test) vượt qua không phụ thuộc trạng thái `0` bài xuất bản
- [x] Trang dịch vụ liên kết hai chiều đúng theo `TOPIC_SERVICE_MAP` (`primary > secondary > legacy`)
- [x] Rò rỉ nội bộ = `0` (`HLVID-*`, `reviewNotice`, banner preview không xuất hiện trong `dist/`)
- [x] Tái tạo catalog + trang tĩnh + build production + `preview:editorial` sau khi kích hoạt 28 chủ đề (Phase 11G.1)

### B. Kiểm tra thủ công bắt buộc từ Chủ sở hữu / Kỹ sư phụ trách
- [x] Chủ sở hữu phê duyệt Phương án B (kích hoạt cục bộ **28 chủ đề**, gồm 10 Wave 1 + 18 chủ đề không có `reviewNotice`)
- [ ] Xác nhận trên trình duyệt thật (`360px` – `1920px`) các link TikTok/Facebook Reel phát được hoặc chuyển hướng fallback rõ ràng (**`NOT TESTED`** trong container)
- [ ] Xác nhận bổ sung (hoặc chấp nhận tạm hoãn Schema `VideoObject`): `thumbnail`, `duration_seconds`, `published_date`, `video_language`, `youtube_url`
- [ ] Xác nhận tiêu đề, CTA dịch vụ và link RFQ deep-link của từng bài trên trình duyệt thật trước khi đồng bộ GitHub/deploy

---

## Phần 2 — Danh sách phê duyệt Wave 1 (10 chủ đề ưu tiên thương mại)

> Các chủ đề này **không** có cờ cảnh báo `reviewNotice` trong hệ thống và đều đạt mức sẵn sàng nội dung cao (chỉ thiếu metadata bổ sung `thumbnail` / `duration_seconds` / `published_date` / `youtube_url`).

| # | Topic ID | Slug bài viết | Dịch vụ chính (Phase 10) | Intent RFQ | Nền tảng hiện có | Metadata SEO video (`thumb / dur / date / YT`) | Chủ sở hữu phê duyệt |
|---|---|---|---|---|---|---|---|
| 1 | `HLVID-005` | `plc-nhan-tin-hieu-da-du-de-xac-nhan-loop-dung-chua` | `commissioning-troubleshooting` | `consultation` | TikTok + FB Reel | Còn thiếu 4/4 | [x] Đã kích hoạt (`published`) |
| 2 | `HLVID-006` | `can-gi-ngoai-p-id-de-lap-transmitter` | `engineering-outsourcing` | `sample` | TikTok + FB Reel | Còn thiếu 4/4 | [x] Đã kích hoạt (`published`) |
| 3 | `HLVID-008` | `cable-schedule-va-truy-tim-tuyen-cap` | `engineering-outsourcing` | `sample` | TikTok + FB Reel | Còn thiếu 4/4 | [x] Đã kích hoạt (`published`) |
| 4 | `HLVID-009` | `loop-diagram-va-duong-di-tin-hieu-420-ma` | `engineering-outsourcing` | `sample` | TikTok + FB Reel | Còn thiếu 4/4 | [x] Đã kích hoạt (`published`) |
| 5 | `HLVID-011` | `instrument-specification-la-gi` | `engineering-outsourcing` | `sample` | TikTok + FB Reel | Còn thiếu 4/4 | [x] Đã kích hoạt (`published`) |
| 6 | `HLVID-012` | `i-o-list-tu-p-id-den-plc-va-dcs` | `engineering-outsourcing` | `sample` | TikTok | Còn thiếu 4/4 | [x] Đã kích hoạt (`published`) |
| 7 | `HLVID-014` | `instrument-index-trong-quan-ly-du-lieu-thiet-bi` | `engineering-outsourcing` | `sample` | TikTok | Còn thiếu 4/4 | [x] Đã kích hoạt (`published`) |
| 8 | `HLVID-032` | `tin-hieu-420-ma-truyen-duoc-bao-xa` | `instrumentation-control` | `consultation` | TikTok | Còn thiếu 4/4 | [x] Đã kích hoạt (`published`) |
| 9 | `HLVID-033` | `so-sanh-tin-hieu-010-v-va-420-ma` | `industrial-automation` | `consultation` | TikTok | Còn thiếu 4/4 | [x] Đã kích hoạt (`published`) |
| 10 | `HLVID-034` | `cung-cap-rj45-nhung-plc-khong-giao-tiep-duoc` | `commissioning-troubleshooting` | `consultation` | TikTok | Còn thiếu 4/4 | [x] Đã kích hoạt (`published`) |

**Lưu ý liên kết hai chiều đã xác minh cho Wave 1:**
- Khi bật Wave 1, trang dịch vụ `engineering-outsourcing` hiển thị `HLVID-006` (cùng các bài E&I/CAD/BIM khác); `instrumentation-control` hiển thị `HLVID-032` ở mức ưu tiên 1; `industrial-automation` hiển thị `HLVID-033` ở mức ưu tiên 1.

---

## Phần 3 — 6 chủ đề yêu cầu rà soát kỹ thuật riêng (Nằm ngoài Wave 1)

> **Cảnh báo biên tập:** 6 chủ đề dưới đây đang mang trường `reviewNotice` trong `content/video-topics-part1.ts` và `content/video-topics-part2.ts`. Mặc dù chế độ production tự động ẩn `reviewNotice`, **không khuyến nghị xuất bản 6 chủ đề này trước khi kỹ sư trưởng ký xác nhận nội dung kỹ thuật**.

| # | Topic ID | Slug | Điểm cần kỹ sư trưởng xác nhận (`reviewNotice`) | Phê duyệt kỹ thuật |
|---|---|---|---|---|
| 1 | `HLVID-002` | `nguyen-ly-truyen-thong-hart` | Kiểm tra điện trở tải tối thiểu/tối đa (`250 Ω` / giới hạn vòng lặp) và tài liệu chuẩn HART chính thức trước khi chốt thiết kế phần cứng. | [ ] Đã rà soát & đạt |
| 2 | `HLVID-003` | `vortex-flowmeter-do-luu-luong-bang-cach-nao` | Xác nhận chiều dài đoạn ống thẳng thượng/hạ lưu, số Reynolds tối thiểu và điều kiện bù áp suất–nhiệt độ theo tài liệu nhà sản xuất. | [ ] Đã rà soát & đạt |
| 3 | `HLVID-004` | `tu-dien-mat-troi-den-hydrogen-va-phat-dien-tro-lai` | Rà soát phân vùng nguy hiểm cháy nổ (Hazardous Area) và tiêu chuẩn an toàn quá trình cho hệ thống hydrogen. | [ ] Đã rà soát & đạt |
| 4 | `HLVID-010` | `cause-effect-trong-dieu-khien-cong-nghiep` | Các liên động an toàn quá trình (SIS/ESD) cần rà soát độc lập bởi kỹ sư an toàn quá trình theo quy chuẩn dự án. | [ ] Đã rà soát & đạt |
| 5 | `HLVID-024` | `do-muc-sieu-am-khi-bon-gan-day` | Khoảng cách vùng mù (`blocking distance`) khác nhau tùy model và tần số đầu dò — luôn đối chiếu datasheet OEM. | [ ] Đã rà soát & đạt |
| 6 | `HLVID-030` | `dau-shield-va-nhieu-tin-hieu` | Yêu cầu nối đất shield tần số cao (truyền thông công nghiệp) và mạch an toàn nội tại (IS) cần tuân thủ tài liệu OEM và quy chuẩn nối đất dự án. | [ ] Đã rà soát & đạt |

---

## Phần 4 — 18 chủ đề còn lại (Đã kích hoạt cùng Phương án B — Phase 11G.1)
`HLVID-001`, `HLVID-007`, `HLVID-013`, `HLVID-015`, `HLVID-016`, `HLVID-017`, `HLVID-018`, `HLVID-019`, `HLVID-020`, `HLVID-021`, `HLVID-022`, `HLVID-023`, `HLVID-025`, `HLVID-026`, `HLVID-027`, `HLVID-028`, `HLVID-029`, `HLVID-031`.  
- [x] Toàn bộ 18 chủ đề không có `reviewNotice` nêu trên đã được chuyển sang `published` trong `content/video-catalog.csv` theo Phương án B (tổng `28` `published`).

---

## Phần 5 — Xác nhận cuối cùng trước khi mở Phase 11G
- **Người phê duyệt (Chủ sở hữu HAILAM E&C):** ___________________________
- **Ngày phê duyệt:** ____ / ____ / ________
- **Phạm vi phê duyệt:** `[ ] Wave 1 (10 chủ đề)` | `[ ] Bổ sung nhóm khác (ghi rõ ID): ________________`
