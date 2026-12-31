# HẢI LAM E&C — PHASE 12L.3C.1 RELEASE REPORT
**Engineering Discrepancy Register (`ES-08`) — Revision 01**

Ngày hoàn thành: `2026-12-30`

## 01. Files Created and Modified
**Tạo mới:**
- `src/components/engineering-samples/SampleDiscrepancyRegister.tsx`
- `src/engineering-samples/engineering-samples-discrepancy.test.tsx` (`35/35` checks)
- `docs/PHASE12L3C1_RELEASE_REPORT.md`

**Chỉnh sửa:**
- `src/components/engineering-samples/SampleDocumentRegister.tsx` (mở rộng `DOCUMENT_PREVIEW_SCOPE_OVERRIDES` cho `ES-08`, nối `SampleDiscrepancyRegister`, cập nhật `hasDetailedPreview` sang `ES-01..ES-08`; giữ `ES-09` summary-only)
- `src/engineering-samples/engineering-samples.css` (bổ sung style cục bộ `.hl-dr-*` và `.hl-doc-table--discrepancy`; không đụng `ES-01..ES-07` hay `.hl-loop-*`)
- `src/engineering-samples/engineering-samples-documents-a1.test.tsx` (`#20`, `#26`)
- `src/engineering-samples/engineering-samples-documents-a2.test.tsx` (`#30`)
- `src/engineering-samples/engineering-samples-commercial-r1.test.tsx` (`#16`)
- `src/engineering-samples/engineering-samples-connectivity.test.tsx` (`#30`, `#31`, cân bằng `<article>` trong helper `extractFrame`)
- `src/engineering-samples/engineering-samples-loop-readability.test.tsx` (`#19`, `#20`)
- `src/engineering-samples/engineering-samples-register.test.tsx` (`#05`: bổ sung ngoại lệ trình bày hợp lệ cho `ES-08`)
- `vi/engineering-samples/index.html` & `en/engineering-samples/index.html` (tái sinh bằng generator)
- `docs/PHASE12L_PROGRESS.md`

**Xác nhận ngoài phạm vi:** `SampleEngineeringReviewReport.tsx` **không tồn tại** (`ES-09` chưa triển khai).

## 02. ES-08 Implementation
- Tái sử dụng `EngineeringDocumentFrame.tsx` với metadata đọc trực tiếp từ `SAMPLE_DOCUMENTS` (`ES-08` / `HL-DEMO-WTP-001-DR-001` / `R01` / `ILLUSTRATIVE SAMPLE` / `NOT FOR CONSTRUCTION`).
- Summary strip 4 thẻ tính động từ `AS_RECEIVED_SAMPLE` và `AS_RECEIVED_FINDINGS` thông qua `computeEngineeringReviewSummary(dataset, findings)` và đếm riêng từng trạng thái:
  - `Documents Reviewed` / `Hồ sơ đầu vào`: **`07`** (`role === 'source_input'`, không tính `ES-08`/`ES-09`).
  - `Findings` / `Phát hiện`: **`05`**.
  - `For Clarification` / `Cần làm rõ`: **`03`** (tách riêng khỏi `outstandingClarifications`).
  - `Open` / `Đang mở`: **`02`**.
- Bảng tổng hợp ngữ nghĩa 6 cột (`caption`, `thead`, `tbody`, `th scope="col"`) có cuộn ngang cục bộ (`.hl-doc-table-wrap`).
- 5 thẻ `<article class="hl-dr-card">` độc lập (không nested `<details>`), mỗi thẻ gồm: Finding ID, Instrument Tag (kèm Signal ID nếu có), Initial Status badge tĩnh (`#FFF4D6`/`#754C00` cho `For Clarification`, `#FCE8E8`/`#991B1B` cho `Open`), `A. Observation`, `B. Document Comparison` (hai hộp trung lập xếp ngang trên desktop / xếp dọc trên mobile), `C. Potential Engineering Impact`, `D. Recommended Action`.
- Bổ sung lớp `localizeComparisonValue()` để dịch mô tả tiếng Anh trong `sourceValue`/`comparisonValue` sang tiếng Việt tự nhiên mà vẫn giữ nguyên mã tag, tín hiệu, tài liệu và đơn vị.
- Khối kỹ thuật `DR-002` tái sử dụng `computeDr002ComparisonModel(dataset, findings, 12)` (`12.00 mA` → `5.00 bar` / `8.00 bar` / chênh lệch `3.00 bar`, chú thích rõ là chênh lệch cấu hình quy đổi, không phải sai số thiết bị) và liên kết tới `#sample-review`.
- Toàn bộ nội dung render build-time (hoạt động khi tắt JavaScript).

## 03. Five Finding Records
| Finding ID | Tag / Signal | Finding Type | Source | Comparison | Initial Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `DR-001` | `LT-103` | `missing_instrument_tag` | `ES-01` | `ES-02` | `For Clarification` |
| `DR-002` | `PT-101` / `PT101_PV` | `instrument_range_mismatch` | `ES-04` (`0–10 bar`) | `ES-03` (`0–16 bar`) | `For Clarification` |
| `DR-003` | `XV-104` / `XV104_CLOSED_FB` | `missing_signal_feedback` | `ES-01` | `ES-03` | `For Clarification` |
| `DR-004` | `PT-101` / `PT101_PV` | `cable_reference_mismatch` | `ES-05` (`CBL-PT101-01`) | `ES-06` (`CBL-PT101-02`) | `Open` |
| `DR-005` | `FT-102` / `FT102_PV` | `missing_document_reference` | `ES-03` | `ES-01` (`HL-DEMO-WTP-001-PID-001`) | `Open` |

## 04. Initial Status Matrix
- `For Clarification` (`Cần làm rõ`): `3` phát hiện (`DR-001`, `DR-002`, `DR-003`).
- `Open` (`Đang mở`): `2` phát hiện (`DR-004`, `DR-005`).
- `Resolved in Illustrative Revision`: **`0`** trong `ES-08` (không rò rỉ trạng thái đã đối chiếu R01).

## 05. Document References
- Toàn bộ tham chiếu nguồn và đối chiếu (`ES-01..ES-06`) và danh mục tài liệu liên quan của `ES-08` (`ES-01..ES-06`, `ES-09`) khớp `SAMPLE_DOCUMENTS`; 0 broken `#fragment` links trên cả VI và EN.

## 06. Commercial CTA
- VI: `Yêu cầu rà soát hồ sơ I&C` → `/vi/?service=engineering-outsourcing&intent=quote#contact`
- EN: `Request an I&C Document Review` → `/en/?service=engineering-outsourcing&intent=quote#contact`
- Copy hướng dẫn khách hàng gửi số lượng tài liệu, số tag dự kiến và phạm vi rà soát; không công khai giá, không cam kết thời gian, không yêu cầu gửi hồ sơ mật.
- Tổng số document RFQ links: **`16`** (`ES-01..ES-08 × VI/EN`), tất cả phân giải hợp lệ qua `resolveRfqQueryPrefill()`.

## 07. Engineering Limitations
- Giữ nguyên trạng thái `ILLUSTRATIVE SAMPLE` / `NOT FOR CONSTRUCTION`.
- Không tự gán `Critical`, `Major`, `Minor`, `Severity`, `Priority`, `Risk score`, người phụ trách hay hạn hoàn thành.
- Không có `Approved`, `Certified`, `Client sign-off`, `Verified savings`, `Guaranteed accuracy`.
- Không hiển thị tên biến nội bộ (`AS_RECEIVED_SAMPLE`, `AS_RECEIVED_FINDINGS`, `RECONCILED_SAMPLE_R01`, `RECONCILED_FINDINGS_R01`) trên UI công khai.
- `DR-003` đối chiếu với cơ sở giao diện tín hiệu minh họa, không suy luận yêu cầu phản hồi chỉ từ ký hiệu P&ID.

## 08. Test Migration
- `engineering-samples-documents-a1.test.tsx`: `#20` (`7 → 8` previews), `#26` (chỉ `ES-09` summary-only).
- `engineering-samples-documents-a2.test.tsx`: `#30` (`7 → 8` previews, chỉ `ES-09` summary-only).
- `engineering-samples-commercial-r1.test.tsx`: `#16` (`7 → 8` previews).
- `engineering-samples-connectivity.test.tsx`: `#30` (`14 → 16` RFQ links), `#31` (`8` detailed previews, `1` summary-only `ES-09`); cập nhật `extractFrame()` đếm độ sâu `<article>` để không bị cắt bởi thẻ `<article class="hl-dr-card">` lồng bên trong `ES-08`.
- `engineering-samples-loop-readability.test.tsx`: `#19` (`7 → 8` previews), `#20` (chỉ `ES-09` summary-only).
- `engineering-samples-register.test.tsx`: `#05` bổ sung kiểm tra chính xác override trình bày VI/EN cho `ES-08`.

## 09. New Regression Tests
- `src/engineering-samples/engineering-samples-discrepancy.test.tsx`: **`35/35` PASS** (kiểm tra HTML render thực tế VI/EN, summary động, 5 findings, 0 forbidden words/internal vars, DR-002 spotlight link & 12 mA summary, 16 RFQ links, 8 detailed previews, `ES-09` summary-only, `ES-01..ES-07` & Loop Diagram CSS, 0 duplicate IDs, 0 broken links, semantic table, 9 closed `<details>` không lồng nhau, dataset gốc bất biến).

## 10. Full Test Suite
- **`58/58` test suites PASS (`0` FAIL)**.
- Xác nhận chéo: `registry.test.ts` (`6/6`), `service-commercial-polish.test.ts` (`12/12`, `34 WP`), `rfq-commercial.test.ts` (`28/28`), `rfq-template-sync.test.ts` (`17/17`, `18` cases × 2 ngôn ngữ = `36` RFQ combinations).

## 11. TypeScript Results
- `npx tsc --noEmit`: exit `2`, đúng **`5` lỗi `TS2307` kế thừa** từ khung Next.js (`app/layout.tsx` ×3, `app/projects/case-study/page.tsx` ×1, `components/Header.tsx` ×1). **`0` lỗi mới**.

## 12. Production Build
- Generator idempotence (`2×`):
  - `vi/engineering-samples/index.html`: `PASS` (`ebc3a2e961488c1f7549055f8a0c348d2173b81f4427dafa45fd77f9e5cee27f`)
  - `en/engineering-samples/index.html`: `PASS` (`41e5a155ab5c90fce5670a7fdaa03aaf4d794393d598545aa8c2f3134548d557`)
- `npm run preview:projects`: **`18` HTML PASS**.
- Production build (`NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`): **PASS (`8.29s`)**.
- Production HTML: **`88`** | Unique sitemap URLs: **`85`** (`engineering-samples` excluded) | Hero WebP: **`12`** | GA4 activation: **`0`** | Production projects: **`0`** | `noindex,follow`: **giữ nguyên**.

## 13. Protected SHA-256
- Manifest `/tmp/phase12l3c1-protected-sha256.json`: **`130/130` unchanged (`0` changed)**.

## 14. Bundle & HTML Comparison
| Artifact | Before (raw / gzip) | After (raw / gzip) | Delta |
| :--- | ---: | ---: | ---: |
| `vi/engineering-samples/index.html` | `199,468` / `27,785` | `221,958` / `30,103` | `+22,490` / `+2,318` |
| `en/engineering-samples/index.html` | `191,209` / `26,062` | `211,982` / `28,256` | `+20,773` / `+2,194` |
| `dist/vi/engineering-samples/index.html` | `199,658` / `27,833` | `222,148` / `30,144` | `+22,490` / `+2,311` |
| `dist/en/engineering-samples/index.html` | `191,399` / `26,120` | `212,172` / `28,303` | `+20,773` / `+2,183` |
| `engineering-samples-entry-*.js` | `1,482` / `690` | `1,482` / `690` | **`0` / `0`** |
| `engineering-samples-entry-*.css` | `122,410` / `20,408` | `126,532` / `21,006` | `+4,122` / `+598` |

## 15. Browser QA
- `BROWSER QA: NOT TESTED — NO_BROWSER_BINARY.`
- Cần Independent Chromium QA kiểm tra trực quan `ES-08` (bảng tổng hợp, 5 thẻ finding, badge màu, khối `DR-002`, không tràn ngang toàn trang) trên 10 viewport (`320px..1920px`) cho VI/EN, JS ON/OFF.

## 16. Known Limitations
- `ES-09` (`Engineering Review Report`) vẫn ở mức tóm tắt danh mục (thuộc Phase `12L.3C.2`).
- Chưa có tệp tải xuống PDF/CSV/XLSX/DWG.
- `dist/` HTML của `ES-08` tăng `~22 kB` raw (`~2.2 kB` gzip) do toàn bộ nội dung render tĩnh build-time; không tăng client JS (`0 B`).
