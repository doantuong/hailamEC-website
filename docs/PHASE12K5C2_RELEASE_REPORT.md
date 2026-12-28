# HẢI LAM E&C — PHASE 12K.5C.2 RELEASE REPORT
**Service Analytics Mapping & Conversion Tracking Integrity — Revision 01**

- **Ngày cập nhật:** 2026-12-27
- **Trạng thái:** `STATIC PASS — READY FOR INDEPENDENT RFQ & ANALYTICS REVIEW`
- **Phạm vi thực hiện:** Chỉ Phase 12K.5C.2. Không bắt đầu Phase 12K-FINAL. Không kích hoạt GA4. Không commit, push, sync GitHub hoặc deploy.

---

## 1. Mục tiêu & Phạm vi Phase 12K.5C.2
- Sửa 3 giá trị `<select id="rfq-service">` trước đây rơi về `general_engineering` trong `src/utils/analytics.ts`:
  - `Industrial Electrical Engineering` → `industrial_electrical`
  - `Environmental Monitoring (CEMS/WQMS)` → `environmental_monitoring`
  - `Commissioning & Troubleshooting` → `commissioning_troubleshooting`
- Bổ sung 11 danh mục chuẩn (`CanonicalAnalyticsServiceCategory`) + passthrough tương thích ngược duy nhất `instrumentation_cems` cho định danh legacy mơ hồ.
- Áp dụng thứ tự ưu tiên đọc thuộc tính trên `.service-card` dựa trên `data-service-slug` để tách biệt Card 01 (`instrumentation-control`) và Card 05 (`environmental-monitoring`) dù dùng chung `data-label="I&C and CEMS"`.
- Kiểm soát allowlist nghiêm ngặt `service_category` ở tầng payload (`sanitizeAnalyticsParams`).
- Giữ nguyên 100% `src/utils/contactForm.ts`, `src/engineering/formulas.ts`, `src/knowledge/service-mapping.ts` và toàn bộ 115 tệp bảo vệ.

## 2. Cơ sở tham chiếu trước khi sửa
- Phase 12K.5C.1: `44/44` test suites PASS, `86` production HTML, `85/85` unique sitemap URLs, `12` service HTML, `58` Knowledge HTML, `13` Tools HTML, `0` prod project HTML, `18` project preview HTML, `34` work packages, `36` RFQ prefill combinations, `18` homepage RFQ links, `11` selectable RFQ options, `28` published / `6` ready_for_review videos, `12` Hero WebP, `5` lỗi Next.js `TS2307` kế thừa.
- Lưu ý: Browser QA cho Phase 12K.5C.1 chưa được xác minh độc lập và tiếp tục chờ xác minh cùng 12K.5C.2.

## 3. Phân tích điểm gọi hiện hữu (Call Sites)
- `src/engineering/formulas.ts`: chỉ `import type { CalculatorType, ServiceCategory }`, dùng `'electrical_epc'`, `'plc_scada_automation'`, `'instrumentation_cems'`.
- `src/knowledge/service-mapping.ts`: chỉ `import type { ServiceCategory }`, switch trên `'electrical_epc'`, `'plc_scada_automation'`, `'instrumentation_cems'`.
- `src/utils/contactForm.ts`: gọi `normalizeServiceCategory(...)` tại dòng 1043 và 1286 và truyền kết quả vào `trackEvent(..., { service_category })`. Không cần chỉnh sửa.
- `src/services/homepage-service-alignment.test.ts`: gọi `normalizeServiceCategory(labelMatch![1])` cho kiểm thử legacy `data-label`.

## 4. Thay đổi mã nguồn
| Tệp | Hành động | Nội dung chính |
|---|---|---|
| `src/utils/analytics.ts` | Sửa | Bổ sung `CanonicalAnalyticsServiceCategory`, `AnalyticsServiceCategory`, `CANONICAL_ANALYTICS_CATEGORIES`, `ALLOWED_EMITTED_SERVICE_CATEGORIES`, `PUBLIC_SERVICE_SLUG_MAP`, mở rộng `EXACT_SERVICE_IDENTIFIER_MAP`, bổ sung `normalizeAnalyticsServiceCategory()` & `resolveServiceCardCategory()`, áp dụng allowlist trong `sanitizeAnalyticsParams()`, cập nhật click handler `.service-card`. |
| `src/utils/analytics-service-mapping.test.ts` | Tạo mới | 30 kiểm tra tự động bao phủ slug, RFQ option, canonical passthrough, legacy compatibility, fallback, allowlist, card priority, PII stripping, compatibility với Calculators/Knowledge, 36 RFQ combos, và mock consented spy (`0` network requests). |
| `src/services/homepage-service-alignment.test.ts` | Sửa | Tách `EXPECTED_ANALYTICS_CATEGORIES` (canonical qua `resolveServiceCardCategory`) và `EXPECTED_LEGACY_LABEL_CATEGORIES` (fallback legacy qua `normalizeServiceCategory`). |

## 5. Mô hình danh mục Analytics chuẩn (11 Canonical + 1 Legacy Passthrough)
- **6 dịch vụ công khai:** `instrumentation_control`, `engineering_outsourcing`, `industrial_automation`, `industrial_electrical`, `environmental_monitoring`, `commissioning_troubleshooting`.
- **5 danh mục hỗ trợ:** `plant_maintenance`, `ei_project_support`, `smart_dashboard`, `other_technical_support`, `general_engineering`.
- **Legacy passthrough mơ hồ:** `instrumentation_cems` (chỉ dùng khi input là `'I&C and CEMS'`, `'instrumentation_cems'`, `'#service-instrumentation'`, hoặc `'service-instrumentation'` mà không có `data-service-slug`).
- **Tương thích kiểu TypeScript:** Giữ nguyên union `ServiceCategory` cũ cho `src/engineering/formulas.ts` và `src/knowledge/service-mapping.ts`.

## 6. Bảng ánh xạ 6 Public Service Slugs
| Service Slug | Canonical Analytics Category |
|---|---|
| `instrumentation-control` | `instrumentation_control` |
| `engineering-outsourcing` | `engineering_outsourcing` |
| `industrial-automation` | `industrial_automation` |
| `industrial-electrical` | `industrial_electrical` |
| `environmental-monitoring` | `environmental_monitoring` |
| `commissioning-troubleshooting` | `commissioning_troubleshooting` |

## 7. Bảng ánh xạ 11 RFQ Technical Option Values (`<select id="rfq-service">`)
| Technical Option Value | Canonical Analytics Category | Trạng thái sửa |
|---|---|---|
| `Instrumentation & Control` | `instrumentation_control` | Chuẩn hóa |
| `Global Remote Engineering / BIM` | `engineering_outsourcing` | Chuẩn hóa |
| `PLC / SCADA Programming` | `industrial_automation` | Chuẩn hóa |
| `Industrial Electrical Engineering` | `industrial_electrical` | **Fixed (trước: `general_engineering`)** |
| `Environmental Monitoring (CEMS/WQMS)` | `environmental_monitoring` | **Fixed (trước: `general_engineering`)** |
| `Commissioning & Troubleshooting` | `commissioning_troubleshooting` | **Fixed (trước: `general_engineering`)** |
| `Annual Maintenance Contract (AMC)` | `plant_maintenance` | Giữ nguyên |
| `Electrical Panel Design` | `industrial_electrical` | Chuẩn hóa |
| `Emergency System Troubleshooting` | `commissioning_troubleshooting` | Chuẩn hóa |
| `Turnkey EPC Project` | `ei_project_support` | Chuẩn hóa |
| `Other Technical Support` | `other_technical_support` | Giữ nguyên |

## 8. Thứ tự ưu tiên đọc thẻ `.service-card` & Tách Card 01 / Card 05
`resolveServiceCardCategory(serviceCard)` thực hiện đúng 5 bước:
1. `data-service-slug`
2. `data-service-id` (legacy)
3. `.service-img[data-label]` (legacy)
4. `serviceCard.id` (legacy anchor)
5. `'general_engineering'`

Kết quả trên Homepage VI/EN:
- **Card 01 (`data-service-slug="instrumentation-control"`, `data-label="I&C and CEMS"`):** → `instrumentation_control`.
- **Card 05 (`data-service-slug="environmental-monitoring"`, `data-label="I&C and CEMS"`):** → `environmental_monitoring`.

## 9. Tương thích Legacy Anchors, Category IDs & Footer Links
- Legacy `data-label`: `'PLC/SCADA & Automation'` → `industrial_automation`, `'Turnkey EPC'` → `ei_project_support`, `'I&C and CEMS'` → `instrumentation_cems`, `'Remote Engineering / BIM'` → `engineering_outsourcing`, `'Industrial Maintenance'` → `plant_maintenance`, `'Automation Diagnostics'` → `commissioning_troubleshooting`.
- Legacy category IDs: `plc_scada_automation` → `industrial_automation`, `electrical_epc` → `industrial_electrical`, `instrumentation_cems` → `instrumentation_cems`, `engineering_outsourcing_bim` → `engineering_outsourcing`, `automation_diagnostics` → `commissioning_troubleshooting`.
- Legacy anchors (có/không `#`): `#service-epc` → `ei_project_support`, `#service-instrumentation` → `instrumentation_cems`, `#smart-dashboard` → `smart_dashboard`.
- Footer links: toàn bộ 12 đường dẫn `/vi/services/{slug}/` và `/en/services/{slug}/` ánh xạ trực tiếp về 6 canonical categories.

## 10. Tính toàn vẹn các sự kiện RFQ
- Các sự kiện phát `service_category` qua `normalizeServiceCategory()` từ `src/utils/contactForm.ts`: `service_interest`, `rfq_validation_success`, `rfq_draft_generated`, `rfq_gmail_click`, `rfq_mailto_click`, `rfq_copy_click`.
- `rfq_start` giữ nguyên chỉ phát `{ page_language }` (không sửa `contactForm.ts` hay event lifecycle).
- `src/utils/contactForm.ts` giữ nguyên SHA-256 `d62318a9d71a065ab654e80346aa25ee6f45acaa130e8c6c36c80168e338e90e`.

## 11. Allowlist Payload & Quyền riêng tư
- `sanitizeAnalyticsParams()` chỉ chấp nhận giá trị `service_category` tồn tại trong `ALLOWED_EMITTED_SERVICE_CATEGORIES` (mọi free-text hoặc nhãn chưa chuẩn hóa bị loại bỏ).
- Không gửi PII (`email`, `phone`, `name`, `company`), không gửi nội dung email nháp, lọc query string PII trong `buildSanitizedPageLocation()`.
- `VITE_GA4_MEASUREMENT_ID=DISABLED`, `VITE_ANALYTICS_REQUIRE_CONSENT=true`.

## 12. Kiểm thử đơn vị & tích hợp mới (`src/utils/analytics-service-mapping.test.ts`)
- Kết quả: **`30/30` PASS** (`0` network requests).
- Đã kiểm tra mock `window`/`document`/`navigator`/`gtag` spy và chặn `globalThis.fetch` để đảm bảo hoàn toàn offline.

## 13. Kết quả các test mục tiêu & hồi quy
| Test Suite | Kết quả |
|---|---|
| `src/utils/analytics-service-mapping.test.ts` | `PASS` (`30/30`) |
| `src/utils/rfq-commercial.test.ts` | `PASS` (`28/28`) |
| `src/services/homepage-service-alignment.test.ts` | `PASS` |
| `src/services/service-p2-content.test.ts` | `PASS` (`34` WP, `36/36` RFQ) |
| `src/services/brand-consistency.test.ts` | `PASS` (`22/22`) |
| Toàn bộ test suite `src/**/*.test.ts*` | **`45/45` PASS, `FAIL=0`** |

## 14. Project Preview Build (`npm run preview:projects`)
- Kết quả: **PASS (`1.54s`)**.
- Output: `dist-project-preview/` (`2` hub + `16` detail = **`18` HTML**), không ảnh hưởng `dist/` và `public/`.

## 15. Kiểm tra TypeScript (`npx tsc --noEmit`)
- Exit code: `2` — **0 lỗi mới**.
- Chỉ còn đúng **5 lỗi `TS2307` Next.js kế thừa**:
  - `app/layout.tsx` (3 lỗi: `'next'`, `'next/font/google'`, `'@/components/Footer'`)
  - `app/projects/case-study/page.tsx` (1 lỗi: `'next/image'`)
  - `components/Header.tsx` (1 lỗi: `'next/link'`)

## 16. Production Build (GA4 Disabled)
- Lệnh: `NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`.
- Kết quả: **PASS (`7.65s`)**.

## 17. So sánh kích thước JS Bundle (Trước vs Sau)
| Chunk | Trước (12K.5C.1) | Sau (12K.5C.2) | Chênh lệch |
|---|---|---|---|
| `site-header-controller` | `1.05 kB` (`0.55 kB` gzip) | `1.05 kB` (`0.56 kB` gzip) | `0.00 kB` (`+0.01 kB` gzip) |
| `FAQSection` | `3.73 kB` (`1.84 kB` gzip) | `3.73 kB` (`1.84 kB` gzip) | `0.00 kB` |
| `services-entry` | `4.74 kB` (`1.88 kB` gzip) | `4.74 kB` (`1.88 kB` gzip) | `0.00 kB` |
| `ConsentBanner` | `4.77 kB` (`2.06 kB` gzip) | `4.77 kB` (`2.06 kB` gzip) | `0.00 kB` |
| `FloatingContact` | `12.85 kB` (`4.61 kB` gzip) | `12.85 kB` (`4.62 kB` gzip) | `0.00 kB` (`+0.01 kB` gzip) |
| `index` | `13.12 kB` (`4.98 kB` gzip) | `13.12 kB` (`4.98 kB` gzip) | `0.00 kB` |
| `tools-entry` | `73.29 kB` (`16.76 kB` gzip) | `73.29 kB` (`16.76 kB` gzip) | `0.00 kB` |
| `ProjectsSection` | `81.91 kB` (`19.76 kB` gzip) | `81.91 kB` (`19.76 kB` gzip) | `0.00 kB` |
| `knowledge-entry` | `101.74 kB` (`23.90 kB` gzip) | `101.74 kB` (`23.90 kB` gzip) | `0.00 kB` |
| `service-mapping` | `199.36 kB` (`51.73 kB` gzip) | `199.36 kB` (`51.73 kB` gzip) | `0.00 kB` |
| `language-switcher` | `263.72 kB` (`81.81 kB` gzip) | `266.10 kB` (`82.10 kB` gzip) | `+2.38 kB` (`+0.29 kB` gzip) |

## 18. Đối chiếu Baseline `dist/` & Sitemap
- Tổng HTML `dist/`: **`86`** (`3` Home, `12` Service, `58` Knowledge, `13` Tools gồm `dist/tools.html` + `12` `vi|en/tools/*`, `0` prod Project).
- `dist/index.html === dist/vi/index.html`: **`TRUE`**.
- `dist/hero/*.webp`: **`12/12`**.
- `dist-project-preview/`: **`18` HTML**.
- `sitemap.xml`: **`85/85` unique URLs**, SHA-256 `public/sitemap.xml` = `dist/sitemap.xml` = `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6`.
- Video catalog: **`28` `published`**, **`6` `ready_for_review`**.
- GA4: **`0` active `<script>` tags trong HTML**, **`0` real Measurement IDs**; 1 chuỗi URL động duy nhất nằm trong hàm `injectGtagScript` (guarded) trong `dist/assets/language-switcher-BIS4JVmR.js`.

## 19. Đối chiếu SHA-256 Bảo vệ & Tệp thay đổi
- Manifest bảo vệ (`/tmp/hailam_12k5c2_backup/protected_sha256.txt`): **`115/115 OK` (`PROTECTED_FAIL=0`)**.
- SHA-256 tệp chỉnh sửa / tạo mới:
  - `src/utils/analytics.ts`: `b3b21108e39fe57e8eb39425a2e85aa72ed8de2f3fb55167b8e8a58a62ea4ce2`
  - `src/utils/analytics-service-mapping.test.ts`: `666d5d66eff3068469d3c2600e1c762d65d4e6ebc3f7be4dab8d92556f9529b4`
  - `src/services/homepage-service-alignment.test.ts`: `c891a2c2cbad7f5d26c9d2a5a9bb1cb39839c2affb3f0dc684834a8013ab9ef5`

## 20. Tình trạng Browser QA
- **`BROWSER QA: NOT TESTED — NO_BROWSER_BINARY`**
- Cần kiểm tra độc lập trên Chromium thật cho cả Phase 12K.5C.1 (luồng RFQ VI/EN, prefill, copy/draft) và Phase 12K.5C.2 (click `.service-card`, footer link, RFQ event spy).

## 21. Rủi ro & Hạng mục chuyển tiếp
- Không có lỗi kỹ thuật tồn đọng trong kiểm tra tĩnh.
- Không sửa `src/engineering/formulas.ts` hay `src/knowledge/service-mapping.ts` (giữ nguyên legacy `ServiceCategory`).
- Các chuỗi thương hiệu `HAILAM E&C` ngoài phạm vi (React/Data) và đối chiếu tổng thể liên trang tiếp tục chuyển sang Phase 12K.6 / 12K-FINAL.

## 22. Cam kết tuân thủ phạm vi
- Không commit, không push, không sync GitHub, không deploy.
- Không kích hoạt GA4 thật.
- Không bắt đầu Phase 12K-FINAL.

## 23. Kết luận Checkpoint
`STATIC PASS — READY FOR INDEPENDENT RFQ & ANALYTICS REVIEW`
