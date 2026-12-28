# HẢI LAM E&C — PHASE 12K.3-R1 RELEASE REPORT
## Commercial Content Refinement — Environmental Monitoring & Commissioning

**Ngày phát hành:** 2026-12-27  
**Trạng thái:** `PASS — READY FOR PHASE 12K.4`  
**Tiền đề:** Phase 12K.3-R1.0 xác nhận `READ_ACCESS: OK`, `WRITE_ACCESS: OK`, `DELETE_TEMP_FILE_ACCESS: OK`, `PHASE_12K_3_STATUS: COMPLETE (INTACT)`, `WORKSPACE_INTEGRITY: INTACT`.

---

## 1. Danh sách tệp đã chỉnh sửa & tạo mới
- **Đã chỉnh sửa:**
  - `src/services/environmental-monitoring.ts`
  - `src/services/commissioning-troubleshooting.ts`
  - `src/services/service-p1-content.test.ts`
  - `docs/PHASE12K_PROGRESS.md`
- **Tạo mới:**
  - `docs/PHASE12K3_R1_RELEASE_REPORT.md`
- **Tái sinh bằng generator (`npx tsx scripts/generate-service-pages.ts`):**
  - 12 trang HTML tĩnh `/vi|en/services/*/index.html` (chỉ cập nhật đầy đủ 4 trang `environmental-monitoring` và `commissioning-troubleshooting` VI/EN; các trang ngoài mục tiêu giữ nguyên `.ts` gốc và chỉ làm mới tham chiếu `related-services` nếu có).

---

## 2. Environmental Monitoring — Nội dung EM-05 trước & sau
- **Trước (12K.3):** `Bảo trì định kỳ CEMS / WQMS` / `Periodic Maintenance` (4 bullet ngắn, lặp lại phủ định kiểm định pháp lý).
- **Sau (12K.3-R1):** `Bảo trì định kỳ hệ thống quan trắc CEMS/WQMS` / `Periodic CEMS & WQMS Maintenance` — phân bổ hợp lý các hạng mục kiểm tra tùy cấu hình trạm & phạm vi thỏa thuận sang `EM-05`, `review` và `deliverables`:
  - Tình trạng Analyzer & Sensor.
  - Nguồn điện, tủ điều khiển và UPS.
  - Tín hiệu `4–20 mA` và `Modbus`.
  - Data Logger và đường truyền dữ liệu.
  - Đối chiếu dữ liệu thiết bị đo với Data Logger.
  - Hệ thống lấy mẫu và thiết bị phụ trợ.
  - Ghi nhận bất thường, lập hồ sơ sau bảo trì và đề xuất biện pháp khắc phục.
- Giữ nguyên mã thẻ `EM-01..EM-05` và `REF-1..REF-3`.

### 2.1 Customer Inputs mới (9 mục + lưu ý bảo mật)
1. Loại trạm (`CEMS` hoặc `WQMS`).
2. Địa điểm và số lượng trạm.
3. Danh sách chỉ tiêu quan trắc.
4. Hãng, model và số lượng thiết bị.
5. Cấu hình Data Logger và yêu cầu truyền dữ liệu.
6. Hiện trạng vận hành tủ điều khiển, nguồn điện/UPS và mạng.
7. Lịch sử bảo trì và sự cố gần đây.
8. Tần suất bảo trì mong muốn (theo từng đợt, hàng tháng, hàng quý).
9. Yêu cầu hồ sơ bàn giao và đào tạo vận hành đi kèm.
- Lưu ý bảo mật: không gửi mật khẩu, thông tin truy cập hệ thống hoặc hồ sơ mật qua biểu mẫu liên hệ công khai.

### 2.2 Maintenance Deliverables (tổng 17 dòng — tích hợp đủ 6 hồ sơ bảo trì)
1. `Checklist kiểm tra và bảo trì` / `Maintenance Checklist`
2. `Biên bản thực hiện dịch vụ` / `Maintenance Service Report`
3. `Ghi nhận tình trạng thiết bị` / `Equipment Condition Record`
4. `Danh sách lỗi và bất thường` / `Fault & Discrepancy Register`
5. `Đề xuất biện pháp khắc phục` / `Recommended Corrective Actions`
6. `Danh mục vật tư tiêu hao và phụ tùng đề xuất` / `Spare Parts & Consumables Recommendations`
- Đã nêu rõ hồ sơ thực tế phụ thuộc phạm vi hợp đồng.

### 2.3 Phương án hợp đồng bảo trì định kỳ (Option C) & Ranh giới dịch vụ
- **Option C:** `Bảo trì định kỳ và hỗ trợ vận hành` / `Periodic Maintenance & Operations Support` — hỗ trợ theo từng đợt hoặc theo kế hoạch định kỳ hàng tháng, hàng quý; giữ khả năng đào tạo vận hành theo thỏa thuận; không công khai giá, không cam kết lịch huy động chưa xác nhận.
- **Ranh giới dịch vụ (`REF-3`, `technicalScope.note`, `insight.note`):**
  - VI: *"Vật tư tiêu hao, phụ tùng thay thế và các công việc sửa chữa phát sinh được xác định riêng trong báo giá. Phạm vi hiệu chuẩn, kiểm định hoặc các hoạt động có yêu cầu pháp lý được làm rõ theo yêu cầu áp dụng và năng lực của đơn vị thực hiện."*
  - EN: *"Consumables, replacement parts and additional repairs are quoted separately. Calibration, verification and other regulated activities are defined according to applicable requirements and the qualifications of the performing organization."*
  - Không tự nhận VIMCERTS / ISO/IEC 17025 / đảm bảo mọi yêu cầu pháp lý / uptime 100%.

### 2.4 FAQ #6 & Final CTA
- Đã giữ đúng 8 FAQ song ngữ; thay FAQ #6 thành *"Hải Lam E&C có nhận bảo trì định kỳ trạm quan trắc nước thải và khí thải không?"* / *"Does Hải Lam E&C provide periodic maintenance for CEMS and water quality monitoring stations?"* với đầy đủ 5 ý (hình thức, phạm vi kiểm tra, thông tin báo giá, hồ sơ sau bảo trì, giới hạn vật tư/phụ tùng).
- Final CTA đã cập nhật theo đúng câu chữ chuyển đổi VI/EN, giữ nút CTA ngắn gọn an toàn 320px.

---

## 3. Commissioning & Troubleshooting — Hero & tinh gọn disclaimer

### 3.1 Hero trước & sau
| Thành phần | Trước (12K.3) | Sau (12K.3-R1) |
|---|---|---|
| **Primary CTA** | VI `Yêu cầu hỗ trợ kỹ thuật` / EN `Request Support Quote` | VI `Yêu cầu báo giá hỗ trợ` / EN `Request a Quote` (`intent=quote`) |
| **Secondary CTA** | VI `Xem hồ sơ bàn giao` / EN `View Deliverables` | Giữ nguyên |
| **audienceNote (VI)** | Nhấn mạnh phủ định *"không cam kết thời gian sửa chữa cố định, trực khẩn cấp 24/7 hay thí nghiệm trung/cao thế"* | *"Hỗ trợ đội ngũ dự án và vận hành trong quá trình kiểm tra tín hiệu, chạy thử hệ thống và xử lý sự cố I&C, PLC, HMI và SCADA. Phương án hỗ trợ từ xa hoặc tại hiện trường được xác định theo tình trạng thiết bị và yêu cầu dự án."* |
| **audienceNote (EN)** | Phủ định *"no fixed repair-time guarantees, 24/7 standby claims or medium/high-voltage testing"* | *"Engineering support for project and operations teams during signal verification, system commissioning and troubleshooting of instrumentation, PLC, HMI and SCADA systems. Remote or onsite support is arranged according to equipment conditions and project requirements."* |

### 3.2 Các disclaimer đã tinh gọn
- Đã gỡ các câu lặp lại `24/7`, `emergency standby`, `fixed repair time`, `thời gian sửa chữa cố định`, `trực khẩn cấp` khỏi `hero.audienceNote`, `REF-3`, `technicalScope.note` và `review.scopeNote`.
- Tập trung toàn bộ giới hạn lịch hỗ trợ/SLA thương mại vào **FAQ #1** (bổ sung rõ không cam kết xử lý thành công mọi sự cố trước khi đánh giá kỹ thuật).
- Bảo toàn đầy đủ các yêu cầu an toàn: **LOTO**, phối hợp trực tiếp với đơn vị vận hành, không hướng dẫn bypass interlock, không làm việc trên thiết bị mang điện, không thí nghiệm trung/cao thế hay chứng nhận hiệu chuẩn phòng thí nghiệm.
- **Customer Inputs** chuẩn hóa thành 8 mục (mô tả sự cố & thời điểm, model, mã lỗi & cảnh báo, trạng thái vận hành, thay đổi gần nhất, bản vẽ/sơ đồ, phạm vi hỗ trợ, địa điểm onsite) + lưu ý an toàn & không gửi mật khẩu/source code qua form công khai.
- **Final CTA** cập nhật đúng nội dung VI/EN yêu cầu; giữ nguyên `CT-01..CT-05`, `REF-1..REF-3`, `sample` (`STALE SCADA VALUE`) và `FAQ #5`.

---

## 4. Kết quả kiểm thử, TypeScript, Build & Dist Baseline
- **RFQ Prefills P1:** `18/18` PASS (`3` dịch vụ × `3` intents × `2` ngôn ngữ).
- **Unit & Integration Tests (`src/**/*.test.ts*`):** **`39/39 PASS` (`FAILED=0`)**, gồm `service-p1-content.test.ts`, `service-p0-content.test.ts`, `registry.test.ts`, `service-header-integration.test.ts`, `project-header-integration.test.ts` (sau `npm run preview:projects`).
- **TypeScript (`npx tsc --noEmit`):** **0 lỗi mới**; chỉ còn đúng **5 lỗi `TS2307` kế thừa của Next.js** (`app/layout.tsx`, `app/projects/case-study/page.tsx`, `components/Header.tsx`).
- **Production Build** (`VITE_GA4_MEASUREMENT_ID=DISABLED`, `VITE_ANALYTICS_REQUIRE_CONSENT=true`): **PASS (`18.53s`)**.
- **Dist Baseline:**
  - `TOTAL_HTML=86` (`HOME=3`, `SERVICE=12`, `KNOWLEDGE=58`, `TOOLS=13`, `PROJECT=0`)
  - `SITEMAP=85/85` unique URLs
  - `PUBLISHED_VIDEOS=28`, `READY_FOR_REVIEW=6`, `UNPUBLISHED_LEAKS=0`
  - `HERO_WEBP=12`, `index.html === vi/index.html` (`true`)
  - `HERO_AUTOPLAY_INTERVAL_MS = 3000`, crossfade `600ms`, `NO_HERO_PROGRESS_BAR`
  - `GA4_HTML_HITS=0`
- **Browser QA:** `BROWSER QA: NOT TESTED — NO_BROWSER_BINARY` (môi trường container không có binary Chromium/Chrome/Playwright).

---

## 5. Checksum SHA-256

### 5.1 Tệp cập nhật trong Phase 12K.3-R1
- `src/services/environmental-monitoring.ts`: `b6a2d12205811495c12da08ef4209d146b9fdad95d3fb8edbe3578535713baa2`
- `src/services/commissioning-troubleshooting.ts`: `c1cda5956b1901d2d579efe50b4aaef349ea3f7b885bf954a68b591017137a2e`
- `src/services/service-p1-content.test.ts`: `5313dbb51ac2598381b080dcba45df5b4f000a910f5b085c1c99d69112adb570`

### 5.2 Tệp bảo vệ đã đối chiếu `100%` khớp
- `src/services/instrumentation-control.ts`: `aeaf67ef6dead0bf757c32db0e20a8fd281a99985fda794dfc5de8f964bf4998`
- `src/services/engineering-outsourcing.ts`: `72982b3fbeef0a82a2b685edff62e9258baa63aec00c47b415aa35816f2ebf7d`
- `src/services/industrial-automation.ts`: `25b9569e6cc3a6e9a1b8da72e0e8c23f2679202b28fddfdf7cbe49f55b8db5dc`
- `src/services/industrial-electrical.ts`: `2a248940118b97e5dd6a66caf01ecb78e8119ff89854e77779c90d3059fc9a14`
- `src/services/service-p0-content.test.ts`: `1366fb4ae0311adf4ea257537c3ca6fc86464da85e1621c9572f060af6c90599`
- `src/services/types.ts`: `a4f7f2ffe4ef8667e13c9baa1e0f3a1d5432756c912c4e0c5c3221e7e38a1301`
- `src/services/registry.ts`: `5e38616cf7db300b9e06fdb7468c8f7cfda493a2c4de3b4ab591d697840682e6`
- `scripts/generate-service-pages.ts`: `1c8b491b579512b6c9d95bac331bf1360fba61b0278b262bb96633c79fc19c00`
- `src/utils/contactForm.ts`: `19cc86816052cc2375ecb8611b32577450c822a00e40131738abac4de14ed206`
- `src/utils/analytics.ts`: `6cde433e331256857fc2323d336c49aba90810aa5cd0012a1e02ce2c8a767398`
- `src/knowledge/service-mapping.ts`: `b5a7f285d0f50338ebd5a18bd82bcbfe61a850cd641d17e35df67ad24f0ab3c3`
- `src/projects/project-data.ts`: `a468247c572e0d587ca9bedb7f82bd6e8d45d9c05c9f25f780fd6ef1431656a1`
- `src/hero/hero-types.ts`: `3ebfbaf17aa2e025c9f134cd589c3a03b604196c58e0932b70b5129e4184608c`
- `src/hero/hero-slider.ts`: `4c05b9eadd384da18095a935b44e9b862316f4621c1511db9997ecd3524b4e69`
- `index.html` & `vi/index.html`: `bcb20e99f5006eedc73570bae6e50152948deab07f93cae35ef8deac5fc65e0c`
- `en/index.html`: `8c75e7a8ce477a306c9c0b9c06eb6455624d6e55efcfb94d2fbafb746716f551`
- `package.json`: `599f494890fdd5263aa6d60917d5425878d22e2e0382005932547512e677ffd0`
- `package-lock.json`: `3659c20e9acb96fdd7a4e05bfa78b3388a09c7af45930441ce26f0aab4645d9c`
- `vite.config.ts`: `ca3badd0bbdd28cb97b85f7556c03fe7be892c1019026636971747cf6f746a4`
- `tsconfig.json`: `8641deb29adfd1958488d1951f0d5ddf3013f498aa67ce0f621e347f0ef608d2`
- `public/robots.txt`: `4c430bfe7f72327b64c687baef099a226fb01d90df6faa963e6a571babcaa996`
- `public/sitemap.xml` & `dist/sitemap.xml`: `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6`
- `content/video-catalog.csv`: `c2da98c37e6759f081adafa5e8d020de26c1a0a44a4e7eb4b3f3f9196734a93a`
- `.github/workflows/deploy.yml`: `b4de397563f72c5f1efa632650d3da5df0030a3281e66fd879e0c658229feb31`

---

## 6. Giới hạn đã biết (Known Limitations)
- Chưa thực hiện kiểm thử trực quan trên Chromium thật do container không có binary trình duyệt (`NO_BROWSER_BINARY`).
- Các vấn đề đồng bộ toàn website `R1-D` (Homepage EPC text, `shortLabel`/`contactForm.ts` `CAD/BIM`, `HAILAM E&C` trong `contactForm.ts` template) vẫn chủ ý hoãn sang Phase 12K.5.
- `industrial-electrical.ts` (Phase 12K.4) chưa triển khai.

---

**FINAL STATUS:**  
`PASS — READY FOR PHASE 12K.4`
