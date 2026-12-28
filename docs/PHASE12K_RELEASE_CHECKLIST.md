# HẢI LAM E&C — PHASE 12K RELEASE CHECKLIST

**Phiên bản:** `Phase 12K-FINAL (RC-01)`  
**Trạng thái kỹ thuật hiện tại:** `STATIC PASS — RELEASE CANDIDATE READY FOR INDEPENDENT CHROMIUM QA`

---

## 1. Pre-Release Static Gate (Đã hoàn tất 100%)

- [x] `46/46` automated test suites PASS (`FAILED = 0`).
- [x] `npm run preview:projects` sinh `18` trang preview nội bộ (`dist-project-preview/`), tách biệt hoàn toàn khỏi `dist/`.
- [x] `npx tsc --noEmit` giữ nguyên `0` lỗi mới (chỉ còn `5` lỗi `TS2307` Next.js kế thừa).
- [x] `2×` consecutive production builds (`NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`) xác nhận `0` byte khác biệt giữa 2 lần build.
- [x] `86/86` HTML production hợp lệ (`3` Home, `12` Services, `58` Knowledge, `13` Tools gồm `dist/tools.html` redirect + `12` tools pages, `0` Project production).
- [x] `85/85` unique URLs trong `public/sitemap.xml` === `dist/sitemap.xml`, `0` broken links/anchors, `0` `/projects/` leaks.
- [x] `34` commercial work packages (`IC=7`, `WP=7`, `IA=5`, `EM=5`, `CT=5`, `IE=5`), `96` bilingual FAQs (`6×8×2`), `36` RFQ prefill combinations, `180/180` RFQ service transitions PASS.
- [x] `28` `published` / `6` `ready_for_review` videos (`0` slug/URL rò rỉ trong `dist/`), `12/12` Hero WebP, `index.html === vi/index.html`.
- [x] `0` real GA4 Measurement IDs trong `dist/`, `0` PII hoặc draft content trong payload analytics.
- [x] Clean source package `../HAILAM-PHASE12K-FINAL-SOURCE-R01.zip` đóng gói sạch và kiểm chứng build/test độc lập trên thư mục giải nén mới.

---

## 2. Independent Chromium QA Gate (Chủ sở hữu thực hiện trước Go-Live)

- [ ] **Homepage (`/`, `/vi/`, `/en/`):** Kiểm tra Hero Slider (`6` slides, `3000ms` autoplay, `600ms` crossfade, nút Pause/Play & `01 / 06` counter), `6` thẻ dịch vụ đúng thứ tự ưu tiên, Mobile Drawer & Mega Menu không che Floating Contact, `0` horizontal overflow tại `320px`, `390px`, `768px`, `1440px`.
- [ ] **RFQ Template Sync (`12K.5C.2-R1` P1 Re-test):**
  - [ ] Mở `/vi/?service=environmental-monitoring&intent=quote#contact`, kiểm tra textarea có template CEMS/WQMS.
  - [ ] Đổi `<select id="rfq-service">` sang `Industrial Electrical Engineering` -> textarea cập nhật sang template Điện công nghiệp, bấm Tạo nháp/Copy -> `Subject` và `Body` đồng bộ `Kỹ thuật điện công nghiệp`, không còn chuỗi CEMS/WQMS.
  - [ ] Thử tương tự trên `/en/?service=environmental-monitoring&intent=quote#contact`.
  - [ ] Nhập thêm text vào textarea rồi đổi dịch vụ -> nội dung người dùng nhập được giữ nguyên `100%`.
  - [ ] Chọn dịch vụ phụ (ví dụ `Bảo trì định kỳ` / `Periodic Maintenance`) khi chưa sửa tay -> template tự xóa sạch; quay lại `6` dịch vụ chính -> khôi phục template đúng `intent`.
- [ ] **Service / Knowledge / Tools / Print Check:** Mở ít nhất `6` trang dịch vụ VI/EN, kiểm tra `<details>` FAQ mở/đóng, swipe hint bảng mẫu trên mobile (`md:hidden`), lưới `#related-services` (`2×2` cho Electrical, `3` cột cho 5 dịch vụ còn lại), và Print Preview (`Cmd/Ctrl + P`).
- [ ] **Console & Network Check:** `0` uncaught JS errors, `0` failed CSS/JS/WebP `404` requests, `0` request mạng tới `googletagmanager.com` / `google-analytics.com` khi `VITE_GA4_MEASUREMENT_ID=DISABLED`.

---

## 3. GA4 & Environment Readiness Gate

- [ ] Xác định cấu hình `.env` trên môi trường deploy:
  - **Chưa bật đo lường:** Giữ `VITE_GA4_MEASUREMENT_ID=DISABLED` và `VITE_ANALYTICS_REQUIRE_CONSENT=true`.
  - **Khi sẵn sàng bật GA4:** Thiết lập `VITE_GA4_MEASUREMENT_ID=G-XXXXXXXXXX` (Measurement ID thật) và giữ `VITE_ANALYTICS_REQUIRE_CONSENT=true`; kiểm tra Consent Banner từ chối trước khi đồng ý để chắc chắn không bắn `gtag('config')` trước khi user bấm đồng ý.
- [ ] Tuyệt đối không đưa file `.env` chứa secret hoặc API key thật lên repository công khai.

---

## 4. Deployment & Release Gate

- [ ] Giải nén `HAILAM-PHASE12K-FINAL-SOURCE-R01.zip` hoặc dùng workspace đã xác minh SHA-256.
- [ ] Chạy `npm ci && NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`.
- [ ] Deploy thư mục `dist/` lên static hosting (không deploy `dist-project-preview/` lên domain production công khai).
- [ ] Smoke check trực tiếp sau deploy: `/`, `/vi/`, `/en/`, `/sitemap.xml`, `/robots.txt`, `/vi/services/instrumentation-control/`, `/en/services/industrial-electrical/`, `/vi/knowledge/`, `/vi/tools/`.

---

## 5. Rollback Plan

Nếu phát sinh sự cố ngoài dự kiến sau phát hành:
1. Khôi phục bản build/commit ổn định trước đó trên static host hoặc nhánh Git release (`Phase 12K.5B.2` hoặc `12K.5C.2-R1`).
2. Nếu chỉ cần tạm vô hiệu hóa GA4 ngay lập tức: build lại với `VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build` và re-deploy `dist/`.
3. Đối chiếu SHA-256 gốc trong `docs/PHASE12K_FINAL_REPORT.md` và `docs/PHASE12K_PROGRESS.md` để cô lập chính xác tệp thay đổi.
