# HẢI LAM E&C — PHASE 12L.3A-R1 RELEASE REPORT
## INDEPENDENT CHROMIUM REVIEW CORRECTIONS (R1-A .. R1-D)

Ngày lập: `2026-12-30`  
Phạm vi: Sửa đúng 4 phát hiện từ Independent Chromium 158 QA trên Phase 12L.3A (`R1-A`, `R1-B`, `R1-C`, `R1-D`). Không bắt đầu Phase 12L.3B, không thay đổi dataset Phase 12L.1, không thiết kế lại trang.

---

## 01. Exact Files Changed

| Tệp | Hành động | Mục tiêu |
| :--- | :---: | :--- |
| `src/components/engineering-samples/SamplePidExtract.tsx` | Cập nhật | **R1-A**: Di chuyển `tagBandLabel` xuống `y=264` tách hẳn khỏi toàn bộ đường nối dọc/ngang, bỏ va chạm chữ-connector mà không dùng hình chữ nhật trắng che đường nét. |
| `src/components/engineering-samples/SampleDocumentRegister.tsx` | Cập nhật | **R1-B**: Thêm `DOCUMENT_PREVIEW_SCOPE_OVERRIDES` / `resolveRegisterScopeDescription()` cho riêng `ES-04`. **R1-D**: Đổi nhãn tiếng Việt `engineering-outsourcing` thành `Dịch vụ kỹ thuật thuê ngoài`. |
| `src/components/engineering-samples/SampleInstrumentDatasheet.tsx` | Cập nhật | **R1-C**: Loại bỏ định danh nội bộ `AS_RECEIVED_SAMPLE` khỏi mô tả mục E (VI/EN). |
| `src/engineering-samples/engineering-samples-register.test.tsx` | Cập nhật tối thiểu | Cập nhật kiểm thử `#05` đối chiếu đúng chuỗi scope mới của `ES-04` (giữ nguyên kiểm tra `doc.description` cho 8 mục còn lại). |
| `src/engineering-samples/engineering-samples-documents-a2.test.tsx` | Cập nhật tối thiểu | Cập nhật kiểm thử `#02`, `#04`, `#05` theo tọa độ SVG mới không giao cắt của `ES-01`. |
| `src/engineering-samples/engineering-samples-commercial-r1.test.tsx` | Tạo mới | 23 kiểm thử hồi quy bao phủ toàn bộ `R1-A..R1-D`, dataset, RFQ và routing. |
| `vi/engineering-samples/index.html`, `en/engineering-samples/index.html` | Tái sinh | Xuất từ `scripts/generate-engineering-samples.ts`, idempotent 2×. |
| `docs/PHASE12L3A_R1_RELEASE_REPORT.md` | Tạo mới | Báo cáo này. |
| `docs/PHASE12L_PROGRESS.md` | Cập nhật | Ghi nhận `12L.3A-R1 DONE (STATIC PASS)`, `12L.3B PENDING`. |

Không chỉnh sửa `engineering-samples.css` (giữ nguyên `viewBox="0 0 840 342"` và không có `overflow-x: hidden`).

## 02. SVG Relationship Geometry Before / After (`R1-A`)

| Hạng mục | Trước (`12L.3A.2`) | Sau (`12L.3A-R1`) |
| :--- | :---: | :---: |
| `viewBox` | `0 0 840 342` | `0 0 840 342` |
| `equipBandLabel` | `y=20` | `y=19` (`data-band-label="equipment"`) |
| Thiết bị (`TK-101`, `P-101`) | `y=32..84` (`h=52`) | `y=30..80` (`h=50`) |
| 5 làn ngang `laneY` | `96, 105, 114, 123, 132` | `94, 105, 116, 127, 138` (`11px` spacing) |
| Đỉnh bong bóng (`cy - r`) | `194 - 30 = 164` | `184 - 30 = 154` |
| `tagBandLabel` | **`y=152` (bị các vertical connector cắt ngang)** | **`y=264` (`data-band-label="tags"`, cách sublabel `20px`, cách connector thấp nhất `110px`)** |
| Thanh legend 2 hàng | `y=272..326` (`h=54`) | `y=278..328` (`h=50`) |
| Mặt nạ trắng che đường nối | Không | Không |

- Giữ nguyên **5 liên kết**: `LT-103 → TK-101`, `XV-104 → TK-101`, `XV-104 → P-101`, `PT-101 → P-101`, `FT-102 → P-101`.
- Giữ nguyên **5 làn ngang duy nhất** và **cổng neo đáy thiết bị duy nhất** (`TK-101`: 2 cổng, `P-101`: 3 cổng).
- Giữ nguyên bảng trích xuất `ES-01`, title/desc trợ năng SVG và không thêm tuyến ống.

## 03. `ES-04` Scope Description Before / After (`R1-B`)

- **Trước (VI)**: `Cấu trúc phiếu đặc tả kỹ thuật mẫu cho cảm biến áp suất PT-101 gồm 6 nhóm A–F, phân tách rõ giá trị mẫu và hạng mục TBC.`
- **Sau (VI)**: `Bản xem trước phiếu thông số PT-101 gồm thông tin thiết bị, dải đo, giao diện tín hiệu, tham chiếu hồ sơ và ví dụ quy đổi tuyến tính.`
- **Trước (EN)**: `Structured sample specification sheet for pressure transmitter PT-101 across groups A–F, separating sample values from TBC fields.`
- **Sau (EN)**: `This PT-101 datasheet preview covers instrument identification, measurement range, signal interfaces, related document references and a linear scaling example.`
- Áp dụng ở tầng trình bày trong `SampleDocumentRegister.tsx`; **`sample-datasheets.ts` (`A–F`) và `sample-documents.ts` không thay đổi**.

## 04. Internal Identifier Cleanup (`R1-C`)

- **Trước (VI)**: `Bảng tham chiếu 3 điểm được tính toán tuyến tính trực tiếp từ LRV và URV của phiếu thông số (không bao gồm thông số mua sắm hoặc sai lệch AS_RECEIVED_SAMPLE).`
- **Sau (VI)**: `Bảng quy đổi tuyến tính được tính từ giá trị cận dưới (LRV) và cận trên (URV) của dải đo PT-101 trong phiên bản hồ sơ minh họa R01.`
- **Trước (EN)**: `Three-point linear reference derived directly from this datasheet LRV and URV (excludes procurement specifications and AS_RECEIVED_SAMPLE discrepancies).`
- **Sau (EN)**: `The linear scaling values are calculated from the lower range value (LRV) and upper range value (URV) of PT-101 in sample revision R01.`
- Kiểm tra toàn bộ visible text của `ES-01..ES-04` (VI & EN): **`0` xuất hiện** của `AS_RECEIVED_SAMPLE`, `RECONCILED_SAMPLE_R01`, `PT101_DATASHEET`, `IO_SIGNAL_RECORDS`, `INSTRUMENT_RECORDS`.
- Giữ nguyên toàn bộ identifier trong mã nguồn TypeScript, test và giữ nguyên dữ liệu `DR-002`.

## 05. Engineering Outsourcing Label (`R1-D`)

- **VI**: `Kỹ thuật thuê ngoài (BIM/CAD/E&I)` → **`Dịch vụ kỹ thuật thuê ngoài`**
- **EN**: `Engineering Outsourcing` (giữ nguyên)
- Giữ nguyên slug `engineering-outsourcing`, URL `/vi/services/engineering-outsourcing/`, `/en/services/engineering-outsourcing/` và không sửa `contactForm.ts`, `analytics.ts`, `service-mapping.ts`.

## 06. Engineering Dataset Integrity

Toàn bộ dữ liệu Phase 12L.1 nguyên vẹn:
- `9` hồ sơ kỹ thuật mẫu (`ES-01..ES-09`)
- `5` thiết bị (`TK-101`, `P-101`, `JB-101`, `PLC-01`, `HMI-01`)
- `4` tag thiết bị đo (`PT-101`, `FT-102`, `LT-103`, `XV-104`)
- `6` tín hiệu I/O (`AI=3`, `AO=0`, `DI=2`, `DO=1`)
- `1` datasheet (`PT101_DATASHEET` đầy đủ `A–F`)
- `PT-101` scaling giữ nguyên: `4 mA = 0 bar`, `12 mA = 5 bar`, `20 mA = 10 bar` (`Span = 10 bar`)
- `DR-002` minh họa giữ nguyên (`8.00 bar` / `3.00 bar` chênh lệch)

## 07. Regression Tests (`engineering-samples-commercial-r1.test.tsx`)

- **`23/23 PASS`** (đã kiểm tra tọa độ hình học SVG không giao cắt với `equipment` và `tags` band label, scope `ES-04` VI/EN, `A–F` dataset, dọn sạch 5 internal identifiers, nhãn `Dịch vụ kỹ thuật thuê ngoài`, `0` `BIM/CAD/E&I`, 8 RFQ links, parity và Phase 12L.2C-R1 anchor preservation).

## 08. Full Test Suites

- Tổng cộng: **`55/55` test suites PASS** (`0` FAIL):
  - `54/54` suites hiện hữu PASS trong vòng chạy toàn bộ
  - `engineering-samples-commercial-r1.test.tsx`: **`23/23 PASS`** (sau khi sửa import `AS_RECEIVED_FINDINGS`)
  - `rfq-template-sync.test.ts`: **`17/17 PASS`**
  - `rfq-commercial.test.ts`: **`28/28 PASS`**
  - `service-commercial-polish.test.ts`: **`12/12 PASS` (`34` work packages)**

## 09. Production Build & Idempotence

- Idempotence 2× (`scripts/generate-engineering-samples.ts`): **`PASS`**
  - `vi/engineering-samples/index.html`: `54f87dc0682740da6feab8c3bb9cf6ddeb45062e789446011466522394f8b4b9`
  - `en/engineering-samples/index.html`: `f88262b53904f60e3ad4e62a0d23421c8bf3f97bcae7b38cfe9a961c24a695f6`
- Production build (`NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`): **PASS** (`✓ built in 8.11s`)
- `DIST_HTML_TOTAL=88`, `ROOT_EQUALS_VI=true`, `SITEMAP_UNIQUE=85`, `SITEMAP_HAS_ES=false`
- `PREVIEW_HTML=18`, `HERO_WEBP=12`, `PROD_PROJECTS_HTML=0`, `GA4_HTML_HITS=0`, `UNPUBLISHED_LEAK_HITS=0`
- `VI_NOINDEX=true`, `EN_NOINDEX=true`, `VI_DOC_RFQ=4`, `EN_DOC_RFQ=4` (`8` tổng)
- Client JS `engineering-samples-entry-CasI9AGs.js`: `1,482` B raw / `690` B gzip (không tăng)
- CSS `engineering-samples-entry-Dq0oRldH.css`: `120,655` B raw / `20,113` B gzip (không đổi)
- Bundle trang chủ (`index-CnZkNedu.css`, `index-qjufsJAi.js`, `language-switcher-ML-9Xqj5.js`): hash không đổi.

## 10. TypeScript (`npx tsc --noEmit`)

- Exit code: **`2`**
- **`0` lỗi mới** (đúng **5 lỗi `TS2307` kế thừa** từ khung Next.js: `app/layout.tsx` ×3, `app/projects/case-study/page.tsx` ×1, `components/Header.tsx` ×1).

## 11. Protected SHA-256

- **`124/124` tệp bảo vệ không thay đổi** (đối chiếu `/tmp/phase12l3a-r1-protected-sha256.json`), bao gồm toàn bộ dataset Phase 12L.1, `SampleInstrumentIndex.tsx`, `SampleIoList.tsx`, `SampleReviewSpotlight.tsx`, `EngineeringDocumentFrame.tsx`, `src/navigation/*`, `src/hero/*`, `public/hero/*`, `src/services/*`, `src/knowledge/*`, `src/projects/*`, `contactForm.ts`, `analytics.ts`, `Calculators.tsx`, `formulas.ts`, cấu hình build/deploy và sitemap.

## 12. Browser QA

**`BROWSER QA: NOT TESTED — NO_BROWSER_BINARY.`**  
Container không có binary Chromium/Chrome (`chromium`, `chromium-browser`, `google-chrome`, `chrome`). Với SVG `ES-01`, đã xác minh toán học tọa độ và bounding box của hai nhãn `equipment` / `tags` không giao cắt với bất kỳ đoạn thẳng nào của cả 5 `<path>` (VI và EN). Cần xác nhận trực quan bằng Chromium thực tế khi kiểm tra phát hành.

## 13. Known Limitations

- Hai trang `/vi/engineering-samples/` và `/en/engineering-samples/` vẫn giữ `noindex,follow` và nằm ngoài `public/sitemap.xml`.
- Hiện có `4` bản xem trước chi tiết (`ES-01..ES-04`); `ES-05..ES-09` giữ ở mức tóm tắt.
- `HL-DEMO-WTP-001` là bộ dữ liệu minh họa giả lập (`ILLUSTRATIVE SAMPLE` / `NOT FOR CONSTRUCTION`).
