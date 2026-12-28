# HẢI LAM E&C — PHASE 12K.5C.1 RELEASE REPORT
**BILINGUAL RFQ & COMMERCIAL CONTACT OPTIMIZATION (REV.01)**

- **Ngày hoàn tất:** 2026-12-27
- **Trạng thái:** `STATIC PASS — READY FOR INDEPENDENT RFQ REVIEW`
- **Browser QA:** `BROWSER QA: NOT TESTED — NO_BROWSER_BINARY`
- **Phạm vi thực hiện:** Chỉ Phase 12K.5C.1. Không sửa `src/utils/analytics.ts`. Không bắt đầu Phase 12K.5C.2. Không commit, push, sync GitHub hay deploy.

---

## 01. Files Created & Modified
- **Tạo mới:** `src/utils/rfq-commercial.test.ts` (`28/28` PASS), `docs/PHASE12K5C1_RELEASE_REPORT.md`.
- **Chỉnh sửa:** `src/utils/contactForm.ts`, `index.html`, `vi/index.html`, `en/index.html` (chỉ bên trong `#contact`), `src/services/homepage-service-alignment.test.ts` (gỡ assert `#contact` đối chiếu backup 12K.5B.1), `docs/PHASE12K_PROGRESS.md`.
- **Bảo vệ giữ nguyên:** `src/utils/analytics.ts`, `index.tsx`, `index.css`, toàn bộ generators, `public/sitemap.xml`, `src/navigation/*`, `src/hero/*`, `public/hero/*.webp`, `src/services/*` data, `src/knowledge/*`, `src/projects/*`, `src/engineering/*`.

## 02. RFQ Labels Before / After (`<select id="rfq-service">`)
- Placeholder: VI `'Chọn dịch vụ cần tư vấn...'` → `'Chọn dịch vụ bạn quan tâm'`; EN `'Select required service...'` → `'Select a service'`.
- Thứ tự được sắp xếp lại theo đúng 11 nhóm ưu tiên thương mại `01..11` (gỡ `CAD/BIM` và `EPC` khỏi nhãn hiển thị khách hàng).

## 03. All 11 Technical Option Values (Preserved Verbatim)
1. `Instrumentation & Control` — VI: `Đo lường & Điều khiển (I&C)` | EN: `Instrumentation & Control`
2. `Global Remote Engineering / BIM` — VI: `Dịch vụ kỹ thuật thuê ngoài` | EN: `Engineering Outsourcing`
3. `PLC / SCADA Programming` — VI: `Tự động hóa PLC/HMI/SCADA` | EN: `Industrial Automation (PLC/HMI/SCADA)`
4. `Industrial Electrical Engineering` — VI: `Kỹ thuật điện công nghiệp` | EN: `Industrial Electrical Engineering`
5. `Environmental Monitoring (CEMS/WQMS)` — VI: `Quan trắc môi trường CEMS/WQMS` | EN: `Environmental Monitoring (CEMS/WQMS)`
6. `Commissioning & Troubleshooting` — VI: `Chạy thử & Xử lý sự cố` | EN: `Commissioning & Troubleshooting`
7. `Annual Maintenance Contract (AMC)` — VI: `Bảo trì định kỳ` | EN: `Periodic Maintenance`
8. `Electrical Panel Design` — VI: `Thiết kế tủ điện & tủ điều khiển` | EN: `Electrical & Control Panel Design`
9. `Emergency System Troubleshooting` — VI: `Hỗ trợ xử lý sự cố theo yêu cầu` | EN: `Technical Troubleshooting Support`
10. `Turnkey EPC Project` — VI: `Phối hợp kỹ thuật dự án E&I` | EN: `E&I Project Engineering Support`
11. `Other Technical Support` — VI: `Thiết bị & Yêu cầu kỹ thuật khác` | EN: `Equipment & Other Technical Enquiries`

## 04. Six Quote Templates (VI/EN)
Cập nhật đủ 6 dịch vụ (`instrumentation-control`, `engineering-outsourcing`, `industrial-automation`, `industrial-electrical`, `environmental-monitoring`, `commissioning-troubleshooting`) với cấu trúc mở đầu tự nhiên + **5 gạch đầu dòng** gợi ý ngắn gọn, dễ điền từng phần trên mobile.

## 05. Six Sample Request Templates (VI/EN)
Chuẩn hóa thương hiệu **`Hải Lam E&C`**, không cam kết có sẵn mọi tài liệu mẫu, tùy chỉnh đúng tài liệu đặc trưng theo từng dịch vụ (I&C, Outsourcing, Automation, Electrical, Environmental Monitoring, Commissioning).

## 06. Six Consultation Templates (VI/EN)
Chuẩn hóa thương hiệu **`Hải Lam E&C`**, 3 gạch đầu dòng ngắn gọn (`Hệ thống hoặc ứng dụng`, `Vấn đề hiện tại`, `Kết quả mong muốn`), không yêu cầu mật khẩu/access keys/source code/dữ liệu bí mật.

## 07. Email Subject & Body
- `rawSubject`: `[RFQ] ${serviceDisplay} | ${company} | Hải Lam E&C`.
- `safeDefaultSubject`: VI `[RFQ] Yêu cầu kỹ thuật & Báo giá | Hải Lam E&C`, EN `[RFQ] Engineering Enquiry & Quotation | Hải Lam E&C`.
- EN body salutation: `Dear Hải Lam Engineering & Construction Team,`.
- Thêm `RFQ_SERVICE_DISPLAY_LABELS`: khi caller không truyền `serviceLabel` hoặc truyền trùng `serviceValue`, `buildRfqEmailDraft()` tự ánh xạ sang nhãn mới — ngăn `Global Remote Engineering / BIM` và `Turnkey EPC Project` lọt vào subject/body.

## 08. Gmail, Mailto & Copy Fallback
Giữ nguyên recipient `info@hailamec.com`, UTF-8 Vietnamese Unicode encoding, `RFQ_MAILTO_URL_THRESHOLD = 2000`, `RFQ_GMAIL_URL_THRESHOLD = 3500`, `RFQ_SUBJECT_MAX_LENGTH = 180`, long-enquiry fallback (gỡ `&body=`, giữ subject an toàn), `copyText`, `#copyEnquiryBtn`, `#rfqManualCopyPanel`, `#rfqManualCopyText` và cơ chế chống race condition clipboard bất đồng bộ.

## 09. Privacy Protection
- Cập nhật `.rfq-notes` VI/EN hướng dẫn không nhập mật khẩu, thông tin truy cập hoặc tài liệu bảo mật.
- Không tuyên bố file upload, không cam kết phản hồi trong 24 giờ, giữ thông điệp trung thực rằng website chỉ tạo email nháp.

## 10. Validation Integrity
Giữ nguyên `validateRfqInput()`, `isValidPhoneNumber()`, `isValidEmailAddress()`, `isUntouchedRfqTemplate()` (tự động từ chối template chưa chỉnh sửa), `sanitizeSingleLine()` (chặn CRLF/header injection) và `sanitizeMultiline()`.

## 11. 36 RFQ Combinations
Xác minh đầy đủ **6 services × 3 intents × 2 languages = `36/36` PASS** trong cả `contactForm.test.ts` và `rfq-commercial.test.ts`.

## 12. 18 Homepage RFQ Links
Xác minh đầy đủ **6 quote links/trang × 3 trang chủ = `18/18` PASS**.

## 13. Unit Tests
- `src/utils/rfq-commercial.test.ts`: **`28/28` PASS**.
- `src/utils/contactForm.test.ts`: **PASS**.
- Toàn bộ test suite (`src/**/*.test.ts*`): **`44/44` PASS (`FAILED=0`)**.

## 14. TypeScript (`npx tsc --noEmit`)
- **0 lỗi mới.** Chỉ còn đúng **5 lỗi `TS2307` kế thừa của Next.js**.

## 15. Production Build
- `NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build` → **PASS (`7.68s`)**.

## 16. Baseline `dist/` & Preview
- `dist/` HTML: **`86`** (`3` Home, `12` Service, `58` Knowledge, `13` Tools, `0` prod Project).
- `dist/sitemap.xml`: **`85/85` unique URLs** (`ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6`).
- `dist/hero/`: **`12/12` WebP**.
- `dist/index.html === dist/vi/index.html`: **`True`**.
- `dist/` GA4 hits: **`0`**.
- `dist-project-preview/`: **`18` HTML**.

## 17. Protected SHA-256
- Manifest `/tmp/hailam_12k5c1_backup/protected_sha256.txt`: **`116/117` OK byte-for-byte**.
- Ngoại lệ duy nhất: `src/services/homepage-service-alignment.test.ts` (bỏ assert `#contact` đối chiếu backup 12K.5B.1 do Phase 12K.5C.1 cập nhật hợp lệ `#contact`; vẫn giữ `#hero`, `#about`, `#process` byte-for-byte).
- Modified SHA-256:
  - `index.html`: `f39022d867ebc7d2bb228c96fd043f50a1eeb284820fdb692460e19704848b40`
  - `vi/index.html`: `f39022d867ebc7d2bb228c96fd043f50a1eeb284820fdb692460e19704848b40`
  - `en/index.html`: `ea16fa66f0596493be44e0b4ece0306b506f83227b4b2c667bc7e5f57b3ac10e`
  - `src/utils/contactForm.ts`: `d62318a9d71a065ab654e80346aa25ee6f45acaa130e8c6c36c80168e338e90e`
  - `src/utils/rfq-commercial.test.ts`: `48b1ce04f2a61da31e3cf60038c0571ab769500cb75058f263fc7cff2f17468a`
  - `src/services/homepage-service-alignment.test.ts`: `74786e336069414f97bab8ae5ecdca1c200defdce1802765185a672754ea6498`

## 18. Browser QA Status
- `BROWSER QA: NOT TESTED — NO_BROWSER_BINARY`.

## 19. Analytics Issues Deferred to Phase 12K.5C.2
Trong `src/utils/analytics.ts` (KHÔNG chỉnh sửa ở Phase 12K.5C.1), 3 RFQ option values hiện chưa có trong `EXACT_SERVICE_IDENTIFIER_MAP` nên `normalizeServiceCategory()` đang trả về `general_engineering`:
1. `Industrial Electrical Engineering`
2. `Environmental Monitoring (CEMS/WQMS)`
3. `Commissioning & Troubleshooting`

## 20. Known Limitations
- Chưa kiểm thử Chromium thực tế tại các viewport `320px..1920px` do môi trường thiếu browser binary.
- `index.html`, `vi/index.html`, `en/index.html` giữ nguyên technical option `value` kế thừa (`Global Remote Engineering / BIM`, `Turnkey EPC Project`) để đảm bảo tương thích với `analytics.ts` cho tới Phase 12K.5C.2.

---
**FINAL STATUS:** `STATIC PASS — READY FOR INDEPENDENT RFQ REVIEW`
