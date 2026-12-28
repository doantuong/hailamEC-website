# HAILAM E&C — PHASE 12K.2 / 12K.2-R1 RELEASE REPORT (P0 COMMERCIAL SERVICES UPGRADE — REV.01)

**Ngày phát hành báo cáo:** 2026-12-26  
**Trạng thái hiện tại:** `PHASE 12K.2-R1 DONE — READY FOR PHASE 12K.3`  
**Phạm vi:** Hai dịch vụ **P0** — `instrumentation-control` và `engineering-outsourcing` (VI/EN) cùng bản vá đồng nhất nội dung thương mại **12K.2-R1**. Không đụng P1/P2 `.ts`, không sửa `contactForm.ts` hay `service-mapping.ts`, không sửa cấu trúc điều hướng hay giao diện bảo vệ.

---

## 1. Hai Dịch Vụ Đã Nâng Cấp

| Độ ưu tiên | Slug dịch vụ | Tên hiển thị VI / EN | Tệp dữ liệu nguồn đã sửa | Đường dẫn tĩnh tái sinh |
|---|---|---|---|---|
| **P0** | `instrumentation-control` | Đo lường & Điều khiển (I&C) / Instrumentation & Control (I&C) | `src/services/instrumentation-control.ts` | `/vi/services/instrumentation-control/`, `/en/services/instrumentation-control/` |
| **P0** | `engineering-outsourcing` | Thuê ngoài kỹ thuật (E&I, I&C, CAD/BIM) / Engineering Outsourcing (E&I, I&C, CAD/BIM) | `src/services/engineering-outsourcing.ts` | `/vi/services/engineering-outsourcing/`, `/en/services/engineering-outsourcing/` |

---

## 2. Danh Sách Thay Đổi Trước / Sau

### 2.1 Sửa tài liệu Phase 12K.1 & cập nhật tài liệu Phase 12K.2
- `docs/PHASE12K_CONTENT_MATRIX.md`: Sửa lỗi đếm tổng số Commercial Work Packages trong tài liệu 12K.1 từ `29` thành **`34` (`7 + 7 + 5 + 5 + 5 + 5`)** (cập nhật tại Phase 12K.2; giữ nguyên ngoài phạm vi sửa đổi của 12K.2-R1).
- `docs/PHASE12K_PROGRESS.md`: Cập nhật trạng thái sang `PHASE 12K.2-R1 DONE — READY FOR PHASE 12K.3`, cập nhật bảng SHA-256 trước/sau, kết quả 38/38 test suites, và ghi nhận **6 mục Global Consistency Issues (R1-D)** để xử lý tại Phase 12K.5.
- `docs/PHASE12K2_RELEASE_REPORT.md`: Tài liệu báo cáo tổng hợp đầy đủ Phase 12K.2 & 12K.2-R1.
- `src/services/service-p0-content.test.ts`: Bộ test hồi quy nội dung P0 mới (tạo tại Phase 12K.2-R1).

### 2.2 Thay đổi trong `src/services/instrumentation-control.ts` (12K.2 + 12K.2-R1)
- **Sau Phase 12K.2-R1:**
  - Cập nhật `seo.title` / `seo.description`, `hero` (`eyebrow`, `h1`, `description`, `primaryCta`, `secondaryCta`, `audienceNote`) định vị I&C là chuyên môn lõi.
  - Tổ chức `capabilities` (`Phạm vi kỹ thuật Đo lường & Điều khiển` / `Instrumentation & Control Engineering Scope`) với đúng **7 gói `IC-01..IC-07`** và thẻ bổ trợ thứ 8 đánh nhãn **`REF`** (`Phạm vi thiết bị và trách nhiệm tích hợp` / `Equipment Scope & Integration Responsibilities`) để giữ layout 8 card cân đối.
  - Nâng cấp `deliverables` (12 hồ sơ trọng tâm kèm `Hook-up Drawing` và `formatNote`), bổ sung `insight` (`Cần xác nhận gì trước khi báo giá gói I&C?`, `ctaIntent: 'consultation'`), mở rộng 10 `customerInputs` + 6 `challenges`, cập nhật `sample.ctaLabel` EN thành `'Request Sample Documents'` (VI `'Yêu cầu hồ sơ mẫu I&C'`), giữ nguyên dữ liệu minh họa `4–20 mA` / `12.00 mA → 50% Span`, `relatedServiceSlugs` đưa `engineering-outsourcing` lên đầu và viết mới 8 FAQ.

### 2.3 Thay đổi trong `src/services/engineering-outsourcing.ts` (12K.2 + 12K.2-R1)
- **Sau Phase 12K.2-R1:**
  - Cập nhật `seo.title` / `seo.description`; cập nhật `hero.primaryCta.en` thành `'Request a Quote'` (VI `'Yêu cầu báo giá gói hồ sơ'`), cập nhật `hero.audienceNote` trung tính chuyên nghiệp không liệt kê tên quốc gia trong Hero.
  - Tổ chức `capabilities` (`Phạm vi dịch vụ kỹ thuật thuê ngoài` / `Engineering Outsourcing Scope`) theo **7 gói `WP-01..WP-07`** và thẻ bổ trợ thứ 8 đánh nhãn **`REF`** (`Chuẩn hóa dữ liệu và quản lý hồ sơ bàn giao` / `Engineering Data & Document Management`).
  - **R1-B:** Gỡ tuyên bố `"Đối chiếu 100% theo bản vẽ cung cấp"` trong `WP-01`, thay bằng mô tả đối chiếu theo phạm vi và phiên bản P&ID được cung cấp, ghi nhận các thông tin thiếu/chưa rõ để khách hàng xác nhận.
  - **R1-C:** Bổ sung đầy đủ **5 section tùy chọn** (`technicalScope` split + disclaimer 2D CAD, `customerInputs` 10 mục + NDA, `challenges` 3 thẻ đã bỏ ngôn ngữ hạ thấp đơn vị vẽ CAD khác, `insight`, `industries` dùng tên đầy đủ Đông Nam Á / Singapore / Úc / Hoa Kỳ không viết tắt `ĐNA`/`AU`/`US`/`SEA`), bổ sung `sample.metrics` & `sample.relationChain`, cập nhật `finalCta` (`Request a Quote` / `Contact Hải Lam E&C`), `workflow` 6 giai đoạn, `engagement` (`01..03`) và 8 FAQ.
  - **Lưu ý `shortLabel`:** Giữ nguyên `shortLabel` khớp `CANONICAL_SERVICE_LINKS` (`src/knowledge/service-mapping.ts`) — ghi nhận vào R1-D để đồng bộ tại Phase 12K.5.

### 2.4 Giải thích tái sinh 12 tệp HTML dịch vụ (`vi/services/*/index.html`, `en/services/*/index.html`)
- Chạy `npx tsx scripts/generate-service-pages.ts` tái sinh toàn bộ 12 trang dịch vụ bằng generator hiện hữu (không chỉnh tay HTML):
  - **4 trang P0:** Phản ánh đầy đủ nội dung thương mại mới & các bản sửa R1 (`IC-01..IC-07` + `REF`, `WP-01..WP-07` + `REF`, CTAs mới, copy B2B).
  - **8 trang P1/P2:** 4 tệp `.ts` giữ nguyên 100% SHA-256; HTML chỉ tự động làm mới tóm tắt liên kết P0 trong `<section id="related-services">`.

---

## 3. Nội Dung Hero VI/EN Cuối Cùng (12K.2-R1)

| Dịch vụ | Ngôn ngữ | Eyebrow | H1 | Primary CTA (`quote`) | Secondary CTA (`#deliverables`) | Audience Note |
|---|---|---|---|---|---|---|
| `instrumentation-control` | **VI** | `CHUYÊN MÔN CỐT LÕI · ĐO LƯỜNG & ĐIỀU KHIỂN` | `Kỹ thuật Đo lường & Điều khiển công nghiệp` | `Yêu cầu báo giá I&C` | `Xem hồ sơ bàn giao` | Dành cho nhà máy công nghiệp, nhà thầu EPC, đơn vị tư vấn và đội dự án cần các gói công việc I&C rõ phạm vi, rõ đầu vào và hồ sơ truy xuất từ P&ID đến PLC/DCS. |
| `instrumentation-control` | **EN** | `CORE DISCIPLINE · INSTRUMENTATION & CONTROL` | `Industrial Instrumentation & Control Engineering` | `Request an I&C Quote` | `View Deliverables` | Built for industrial plants, EPC contractors, engineering consultants and project teams requiring clearly scoped I&C work packages traceable from P&ID through PLC/DCS. |
| `engineering-outsourcing` | **VI** | `THUÊ NGOÀI KỸ THUẬT TỪ XA · E&I & I&C` | `Dịch vụ kỹ thuật thuê ngoài cho dự án công nghiệp` | `Yêu cầu báo giá gói hồ sơ` | `Xem hồ sơ bàn giao` | Dành cho nhà thầu EPC, đơn vị tư vấn thiết kế, nhà tích hợp hệ thống, nhà sản xuất thiết bị và đội ngũ kỹ thuật dự án cần bổ sung năng lực triển khai hồ sơ E&I và I&C từ xa. |
| `engineering-outsourcing` | **EN** | `REMOTE ENGINEERING OUTSOURCING · E&I & I&C` | `Engineering Outsourcing for Industrial Projects` | `Request a Quote` | `View Deliverables` | For EPC contractors, engineering consultants, system integrators, OEMs and project teams seeking additional remote E&I and I&C engineering support. |

---

## 4. 14 Work Packages P0 (`IC-01..IC-07` & `WP-01..WP-07`) + Thẻ Bổ Trợ `REF`

### 4.1 Instrumentation & Control (`IC-01` → `IC-07` + card `REF`)
1. **IC-01 — Lựa chọn & đánh giá thiết bị đo / Instrument Selection & Technical Assessment**
2. **IC-02 — Rà soát bản vẽ P&ID / P&ID Review**
3. **IC-03 — Xây dựng Instrument Index / Instrument Index Development**
4. **IC-04 — Lập Instrument Datasheet / Instrument Datasheet Preparation**
5. **IC-05 — Đối chiếu & chuẩn hóa I/O List / I/O List Reconciliation**
6. **IC-06 — Hồ sơ Loop, Đấu nối & Cáp / Loop, Wiring & Cable Documentation**
7. **IC-07 — Rà soát hồ sơ I&C & Chuẩn bị Loop Check / I&C Document Review & Loop-Check Prep**
- **Card `REF` (thẻ bổ trợ thứ 8):** *Phạm vi thiết bị và trách nhiệm tích hợp* / *Equipment Scope & Integration Responsibilities*.

### 4.2 Engineering Outsourcing (`WP-01` → `WP-07` + card `REF`)
1. **WP-01 — Bóc tách thiết bị từ P&ID / P&ID Instrument Extraction**
2. **WP-02 — Lập Instrument Index / Instrument Index Development**
3. **WP-03 — Lập & đối chiếu I/O List / I/O List Preparation & Reconciliation**
4. **WP-04 — Soạn thảo Instrument Datasheet / Instrument Datasheet Preparation**
5. **WP-05 — Lập Loop Diagram & Hồ sơ cáp / Loop Diagram & Cable Documentation**
6. **WP-06 — Rà soát hồ sơ kỹ thuật / Engineering Document Review**
7. **WP-07 — Hỗ trợ Redline & Hồ sơ As-built / Redline & As-Built Support**
- **Card `REF` (thẻ bổ trợ thứ 8):** *Chuẩn hóa dữ liệu và quản lý hồ sơ bàn giao* / *Engineering Data & Document Management*.

---

## 5. Engineering Deliverables

- **`instrumentation-control` (12 bảng hồ sơ chuẩn):** `Instrument Index` (`XLSX/PDF/CSV`), `Instrument Datasheet` (`XLSX/PDF`), `I/O List` (`XLSX/CSV`), `Loop Diagram` (`DWG/PDF`), `Wiring / Termination Diagram` (`DWG/PDF`), `Cable Schedule` (`XLSX/PDF`), `Junction Box Schedule` (`XLSX/PDF`), `Hook-up Drawing` (`DWG/PDF`), `Technical Query Register` (`XLSX/PDF`), `Discrepancy Register` (`XLSX/PDF`), `Engineering Review Summary` (`PDF/DOCX`), `Loop Check Records` (`XLSX/PDF`).
- **`engineering-outsourcing` (8 nhóm hồ sơ bàn giao):** `Instrument Index` (`XLSX/PDF/CSV`), `I/O List` (`XLSX/PDF/CSV`), `Instrument Datasheet` (`XLSX/PDF`), `Loop Diagram` (`DWG/PDF`), `Cable Schedule` (`XLSX/PDF`), `Alarm & SCADA Tag Database` (`CSV/XLSX`), `Engineering Review Report` (`XLSX/PDF`), `Redline / As-built Package` (`DWG/XLSX/PDF`).
- Cả hai trang đều có `formatNote` nêu rõ định dạng bàn giao phụ thuộc môi trường phần mềm/quyền sử dụng thực tế và không phải mọi tài liệu đều mặc định có trong một hợp đồng duy nhất.

---

## 6. Customer Inputs

- **Cả 2 dịch vụ P0 đều cung cấp đầy đủ 10 đầu vào chuẩn hóa (`customerInputs.items`)** bao gồm loại tài liệu/P&ID và revision, quy mô tag/bản vẽ/kênh I/O ước tính, thông số quá trình hoặc template/title block dự án, yêu cầu tín hiệu/PLC-DCS, quy định review/số vòng hiệu chỉnh và mốc tiến độ.
- Cả hai mục đều ghi rõ **nguyên tắc bảo mật (`note`)**: khách hàng có thể trao đổi mô tả tổng quan trước khi ký NDA và thống nhất kênh truyền tệp an toàn; không đính kèm tài liệu mật trên biểu mẫu liên hệ công khai.

---

## 7. Commercial Engagement

- **`instrumentation-control`:** (A) Gói rà soát hồ sơ I&C khởi đầu (`Initial I&C Document Review Pack`); (B) Gói công việc I&C theo phạm vi cố định (`Fixed-Scope I&C Work Package`); (C) Hỗ trợ kỹ thuật theo giai đoạn dự án (`Staged Engineering Support`).
- **`engineering-outsourcing`:** (`01`) `Pilot Work Package`; (`02`) `Fixed-Scope Engineering Package`; (`03`) `Ongoing Engineering Support`.
- Toàn bộ mô hình hợp tác không niêm yết giá cố định, không cam kết gói thuê bao SaaS hay huy động nhân sự tức thời; phạm vi và điều khoản thương mại được xác nhận riêng theo báo giá sau khi rà soát đầu vào.

---

## 8. CTA và RFQ (12/12 P0 Round-Trip Verification)

- Không sửa đổi `src/utils/contactForm.ts` (`ALLOWED_RFQ_SERVICE_MAP`, `RFQ_SERVICE_PREFILL_TEMPLATES`, `resolveRfqQueryPrefill()`).
- Kiểm chứng trực tiếp `resolveRfqQueryPrefill()` trên **12 tổ hợp P0** (`2` slugs × `3` intents `quote | sample | consultation` × `2` ngôn ngữ `vi | en`): **PASS 12/12**.
  - `instrumentation-control` → map chính xác vào option `'Instrumentation & Control'` + prefill đúng template VI/EN theo 3 intent.
  - `engineering-outsourcing` → map chính xác vào option `'Global Remote Engineering / BIM'` + prefill đúng template VI/EN theo 3 intent.
- Kiểm tra trực tiếp HTML tĩnh của cả 4 URL P0 (`/vi|en/services/instrumentation-control/`, `/vi|en/services/engineering-outsourcing/`): cả 3 link intent (`?service=...&intent=quote#contact`, `intent=sample#contact`, `intent=consultation#contact`) đều hiện diện chính xác.

---

## 9. SEO Metadata

- **Title & Description duy nhất trên cả 4 trang P0:**
  - VI I&C: `Kỹ thuật Đo lường & Điều khiển I&C | Hải Lam E&C`
  - EN I&C: `Instrumentation & Control Engineering | Hải Lam E&C`
  - VI Outsourcing: `Dịch vụ thuê ngoài kỹ thuật I&C và điện | Hải Lam E&C`
  - EN Outsourcing: `I&C Engineering Outsourcing Services | Hải Lam E&C`
- **Canonical, OpenGraph, hreflang (`vi`, `en`, `x-default`) & JSON-LD:** `scripts/generate-service-pages.ts` phát sinh đầy đủ thẻ canonical/hreflang và 3 schema JSON-LD (`WebPage`, `BreadcrumbList`, `Service`).
- **Ghi chú parity FAQ / JSON-LD:** Phần `<section id="faq">` trên cả 4 trang có đúng **8/8 câu hỏi VI/EN** khớp ma trận; `buildServicePageHtml` trong generator hiện giữ 3 schema (`WebPage`, `BreadcrumbList`, `Service`) và chưa phát sinh `FAQPage` JSON-LD riêng (giữ nguyên generator theo phạm vi khóa sửa ở 12K.2).

---

## 10. Các Năng Lực Còn Cần Chủ Sở Hữu Xác Minh (`OV-01..OV-07`)

Không có bất kỳ mã `OV-0x`, `[CẦN XÁC MINH]` hay tuyên bố vượt phạm vi nào lọt ra HTML thực tế (`P0_HTML_CONTENT_VERIFICATION_PASS: 4/4`, 0 kết quả đối với `BIM 3D`, `Revit`, `Plant 3D`, `EPLAN`, `SmartPlant`, `100 USD`, `ISO 17025`, `OV-0`, `CẦN XÁC MINH`). Các điểm cần chủ sở hữu xác nhận nội bộ trước khi mở rộng truyền thông sau này gồm:
1. **OV-01:** Mức độ năng lực **BIM 3D** thực tế so với trọng tâm hiện tại là **2D CAD & dữ liệu E&I/I&C**.
2. **OV-02:** Ranh giới **tư vấn lựa chọn thiết bị trung lập hãng** vs **cung ứng thương mại phần cứng đo lường/van**.
3. **OV-03:** Xác nhận `Loop Check / Calibration Records` chỉ dừng ở **biểu mẫu QA/QC dự án** (chưa công nhận phòng hiệu chuẩn ISO/IEC 17025).
4. **OV-04 / OV-05 / OV-06:** Phạm vi hãng PLC/SCADA cụ thể, mô hình phối hợp cung ứng/VIMCERTS (CEMS/WQMS) và gia công tủ điện — áp dụng cho Phase 12K.3 & 12K.4.
5. **OV-07:** Danh mục phần mềm bản quyền cụ thể (SPI, AVEVA, EPLAN, ETAP, Revit) và khu vực hỗ trợ hiện trường tại Việt Nam.

---

## 11. Unit Tests & Integration Verification (Phase 12K.2-R1)

| Lệnh kiểm thử | Kết quả | Ghi chú |
|---|---|---|
| `npx tsx src/services/registry.test.ts` | **PASS (6/6)** | Khớp 6 slug, unique SEO, 8 FAQ/service, >=2 tool hợp lệ, `rfqOptionValue`, cross-links |
| `npx tsx src/navigation/service-header-integration.test.ts` | **PASS (26/26)** | Header, Mega Menu, Mobile Drawer, Switcher, `<noscript>` trên 12 trang dịch vụ |
| `npx tsx src/services/service-p0-content.test.ts` | **PASS (12/12 assertions)** | Test hồi quy mới R1: 7 `IC-01..07`, 7 `WP-01..07`, thẻ thứ 8 `REF`, 8 cards, 8 FAQs, không có `100%`, giữ nguyên `4–20 mA`/`50%`, giữ disclaimer, không giá chưa duyệt, `12/12` RFQ round-trip |
| Toàn bộ `src/**/*.test.ts*` | **PASS (38/38 suites)** | Bao gồm `37` suite baseline + `service-p0-content.test.ts` |

---

## 12. TypeScript

- Lệnh kiểm tra: `npx tsc --noEmit`.
- Kết quả: **0 lỗi TypeScript mới** trên toàn bộ codebase `src/` và `scripts/`.
- Chỉ tồn tại **5 lỗi `TS2307` kế thừa trước đó** do cấu trúc demo Next.js chưa cài `next` trong package SPA Vite (`app/layout.tsx`, `app/projects/case-study/page.tsx`, `components/Header.tsx`).

---

## 13. Production Build (Phase 12K.2-R1)

- Lệnh build: `NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build` → **PASS trong 8.06s**.
- Thông số bundle dịch vụ P0 trong `dist/`:
  - `dist/vi/services/instrumentation-control/index.html`: `142.42 kB` (`24.21 kB` gzip)
  - `dist/en/services/instrumentation-control/index.html`: `135.82 kB` (`22.56 kB` gzip)
  - `dist/vi/services/engineering-outsourcing/index.html`: `143.24 kB` (`23.93 kB` gzip)
  - `dist/en/services/engineering-outsourcing/index.html`: `136.38 kB` (`22.28 kB` gzip)
  - `dist/assets/services-entry-Tt_SDW7F.css`: `81.13 kB` (`14.46 kB` gzip) | `services-entry-2H9PFnS6.js`: `4.74 kB` (`1.88 kB` gzip)
- Đối soát `dist/` so với baseline bảo vệ:
  - `TOTAL_HTML = 86` (`3` Home, `12` Service, `58` Knowledge, `13` Tools gồm `dist/tools.html` + 12 `vi|en/tools/*`, `0` prod Project)
  - `SITEMAP_URLS = 85` (`85` URL duy nhất)
  - `INDEX_PARITY = true` (`dist/index.html === dist/vi/index.html`)
  - `HERO_WEBP = 12` (`public/hero/` & `dist/hero/` nguyên vẹn)
  - `HTML GA4 HITS = 0` (`0` GA4 activation)

---

## 14. Protected SHA-256

### Tệp cập nhật trong Phase 12K.2-R1:
- `src/services/instrumentation-control.ts`: `aeaf67ef6dead0bf757c32db0e20a8fd281a99985fda794dfc5de8f964bf4998`
- `src/services/engineering-outsourcing.ts`: `72982b3fbeef0a82a2b685edff62e9258baa63aec00c47b415aa35816f2ebf7d`
- `src/services/service-p0-content.test.ts` (mới): `1366fb4ae0311adf4ea257537c3ca6fc86464da85e1621c9572f060af6c90599`

### Toàn bộ các tệp bảo vệ (khớp 100% SHA-256 baseline):
- `src/services/industrial-automation.ts`: `b0a2ec4bc65e7874a312a57a29567bc47c56d15152f651cf969f56cbae66067d`
- `src/services/industrial-electrical.ts`: `2a248940118b97e5dd6a66caf01ecb78e8119ff89854e77779c90d3059fc9a14`
- `src/services/environmental-monitoring.ts`: `b8e430b898f2b8fdfb39309ebfd9fa64130f3e32e531ce886a86aa2c538c703e`
- `src/services/commissioning-troubleshooting.ts`: `f4cfb8934eb267d3b4600650a9d55e67a5dfb036a9370d8f4c107de4de711e31`
- `src/utils/contactForm.ts`: `19cc86816052cc2375ecb8611b32577450c822a00e40131738abac4de14ed206`
- `src/knowledge/service-mapping.ts`: `b5a7f285d0f50338ebd5a18bd82bcbfe61a850cd641d17e35df67ad24f0ab3c3`
- `src/utils/analytics.ts`: `6cde433e331256857fc2323d336c49aba90810aa5cd0012a1e02ce2c8a767398`
- `package.json`: `599f494890fdd5263aa6d60917d5425878d22e2e0382005932547512e677ffd0`
- `package-lock.json`: `3659c20e9acb96fdd7a4e05bfa78b3388a09c7af45930441ce26f0aab4645d9c`
- `vite.config.ts`: `ca3badd0bbdd28cb97b85f7556c03fe7be892c1019026636971747cf6f746a4`
- `public/sitemap.xml`: `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6`
- `dist/sitemap.xml`: `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6`
- `.github/workflows/deploy.yml`: `b4de397563f72e0d587ca9bedb7f82bd6e8d45d9c05c9f25f780fd6ef1431656a1`
- `src/projects/project-data.ts`: `a468247c572e0d587ca9bedb7f82bd6e8d45d9c05c9f25f780fd6ef1431656a1`
- `index.html` & `vi/index.html`: `bcb20e99f5006eedc73570bae6e50152948deab07f93cae35ef8deac5fc65e0c`
- `en/index.html`: `8c75e7a8ce477a306c9c0b9c06eb6455624d6e55efcfb94d2fbafb746716f551`
- `src/hero/hero-types.ts`: `3ebfbaf17aa2e025c9f134cd589c3a03b604196c58e0932b70b5129e4184608c`
- `src/hero/hero-slider.ts`: `4c05b9eadd384da18095a935b44e9b862316f4621c1511db9997ecd3524b4e69`

---

## 15. Browser QA (Phase 12K.2-R1)

- **Bản 12K.2 trước R1:** Đã qua Independent Chromium QA (`80/80` responsive checks PASS, `12/12` RFQ actual click & prefill PASS, `32/32` FAQ checks PASS, `0` horizontal overflow).
- **Bản 12K.2-R1 hiện tại:** **`NOT TESTED — NO_BROWSER_BINARY`** (môi trường container không có sẵn Chromium/Playwright để chạy browser QA sau bản sửa R1).

---

## 16. Known Limitations & Global Consistency Backlog (Phase 12K.5)

1. **Không có trình duyệt headless trong container (`NO_BROWSER_BINARY`):** Kiểm tra browser DOM/320px sau bản R1 chưa thực hiện trực tiếp trong container.
2. **Global Consistency Issues (R1-D) đã ghi nhận vào `docs/PHASE12K_PROGRESS.md` để xử lý ở Phase 12K.5:**
   - Homepage `#services` (VI) vẫn có tuyên bố thi công EPC trọn gói.
   - Homepage EN vẫn có `turnkey plant electrical EPC execution`.
   - Tên `Engineering Outsourcing` trong homepage và canonical labels (`src/knowledge/service-mapping.ts` / `shortLabel`) còn `CAD/BIM`.
   - RFQ option value trong `contactForm.ts` hiện là `Global Remote Engineering / BIM`.
   - Một số RFQ message templates trong `contactForm.ts` vẫn dùng `HAILAM E&C` thay vì `Hải Lam E&C`.
   - Cần đồng bộ định vị I&C toàn website sau khi hoàn tất 6 dịch vụ.
3. **Dịch vụ P1 & P2:** Sẽ được triển khai ở Phase 12K.3 và Phase 12K.4.

---

## 17. Rollback Instructions

Nếu cần hoàn tác Phase 12K.2-R1 về trạng thái trước 12K.2:
1. Khôi phục hai tệp `src/services/instrumentation-control.ts` và `src/services/engineering-outsourcing.ts` về bản trước đó, xóa `src/services/service-p0-content.test.ts`.
2. Chạy `npx tsx scripts/generate-service-pages.ts` và `NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`.
3. Cập nhật lại `docs/PHASE12K_PROGRESS.md` và `docs/PHASE12K2_RELEASE_REPORT.md` tương ứng.
