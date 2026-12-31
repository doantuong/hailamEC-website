# HẢI LAM E&C — PHASE 12L.3B RELEASE REPORT
**Engineering Connectivity Documents (`ES-05`, `ES-06`, `ES-07`) — Revision 02**

Ngày hoàn thành: `2026-12-30`

## 01. Executive Summary
- Triển khai thành công 3 bản xem trước hồ sơ kết nối kỹ thuật I&C tái sử dụng `EngineeringDocumentFrame.tsx`:
  - **`ES-05`** — Instrument Loop Diagram (`HL-DEMO-WTP-001-LD-001`)
  - **`ES-06`** — Cable Schedule (`HL-DEMO-WTP-001-CS-001`)
  - **`ES-07`** — Junction Box Schedule (`HL-DEMO-WTP-001-JBS-001`)
- Tổng số bản xem trước chi tiết tăng từ `4` (`ES-01..ES-04`) lên **`7` (`ES-01..ES-07`)**; `ES-08..ES-09` giữ nguyên trạng thái tóm tắt danh mục (`summary-only`).
- **`56/56` test suites PASS** (bao gồm bộ kiểm thử mới `40/40` trong `engineering-samples-connectivity.test.tsx`).
- **`128/128` protected files SHA-256 unchanged.**
- Client JS bundle (`engineering-samples-entry-0crROpaU.js`) giữ nguyên tuyệt đối **`1,482 B` raw / `690 B` gzip (`+0 B`)**.
- `BROWSER QA: NOT TESTED — NO_BROWSER_BINARY`.

## 02. Scope & Phase Boundaries
- Đã triển khai đúng phạm vi Phase `12L.3B` Rev.02.
- **Không** bắt đầu Phase `12L.3C` (`ES-08`, `ES-09`).
- **Không** chỉnh sửa dữ liệu nền Phase `12L.1`, `SamplePidExtract.tsx`, `SampleInstrumentIndex.tsx`, `SampleIoList.tsx`, `SampleInstrumentDatasheet.tsx`, `EngineeringDocumentFrame.tsx`, `SampleReviewSpotlight.tsx`, `SampleHero.tsx`, `src/navigation/*`, `src/hero/*`, `public/hero/*`, `public/sitemap.xml`, `public/robots.txt`, `package.json`, `vite.config.ts`, `tsconfig.json`.

## 03. Files Created
- `src/components/engineering-samples/SampleInstrumentLoopDiagram.tsx`
- `src/components/engineering-samples/SampleCableSchedule.tsx`
- `src/components/engineering-samples/SampleJunctionBoxSchedule.tsx`
- `src/engineering-samples/engineering-samples-connectivity.test.tsx` (`40/40` checks)
- `docs/PHASE12L3B_RELEASE_REPORT.md`

## 04. Files Modified
- `src/components/engineering-samples/SampleDocumentRegister.tsx` (bổ sung props tùy chọn `cables`, `junctionBoxRecords`; mở rộng `hasDetailedPreview` cho `ES-01..ES-07`; render `ES-05`, `ES-06`, `ES-07`).
- `src/engineering-samples/engineering-samples.css` (bổ sung CSS phạm vi riêng cho `.hl-loop-svg*`, `.hl-doc-summary-strip--quad`, `.hl-doc-table--trace`, `.hl-doc-table--cable`, `.hl-doc-table--jb`; không có `overflow-x: hidden`).
- `src/engineering-samples/engineering-samples-documents-a1.test.tsx` (`#20`: `4 → 7`, `#26`: `ES-05..ES-09 → ES-08..ES-09`, `5 → 2` notes).
- `src/engineering-samples/engineering-samples-documents-a2.test.tsx` (`#30`: `4 → 7`, `ES-05..ES-09 → ES-08..ES-09`, `5 → 2` notes).
- `src/engineering-samples/engineering-samples-commercial-r1.test.tsx` (`#16`: `4 → 7`).
- `vi/engineering-samples/index.html` & `en/engineering-samples/index.html` (tái tạo qua generator).
- `docs/PHASE12L_PROGRESS.md`.

## 05. ES-05 — Instrument Loop Diagram (`HL-DEMO-WTP-001-LD-001`)
- Dual responsive inline SVG (chuyển bằng CSS tại `768px`, không trùng `id` nhờ tiền tố `-d-` / `-m-`):
  - Desktop horizontal: `viewBox="0 0 980 300"`.
  - Mobile vertical stacked: `viewBox="0 0 340 600"`.
- 4 vùng chức năng rõ ràng: `01 FIELD INSTRUMENT`, `02 FIELD JUNCTION BOX`, `03 CONTROL SYSTEM`, `04 OPERATOR INTERFACE`.
- Toàn bộ mã tham chiếu xác thực được thể hiện: `PT-101`, `CBL-PT101-01`, `JB-101`, `JB101-LGC-AI01`, `CBL-JB101-01`, `PLC-01`, `AI-01`, `PT101_PV`, `HMI-PT101`, `4–20 mA`, `0–10 bar`.
- Phân biệt rõ đường tín hiệu analog `4–20 mA` (nét liền `#2F7D62`) và dữ liệu logic `PLC–HMI` (nét đứt `#0F2420`) kèm chú giải đầy đủ.
- Không có white masking rect, không số cầu đấu/lõi dây/cực tính/shield/tiếp địa/barrier/Ex/SIL/alarm.
- Bảng quy đổi tuyến tính 5 điểm (`4 / 8 / 12 / 16 / 20 mA → 0.00 / 2.50 / 5.00 / 7.50 / 10.00 bar`, nổi bật dòng `12.00 mA`) + liên kết công cụ `/{lang}/tools/4-20ma-loop-scaling/`.
- Bảng truy xuất chéo `PT-101` qua `ES-01..ES-07` dạng văn bản thuần (không liên kết giả).
- RFQ CTA: `/{lang}/?service=instrumentation-control&intent=quote#contact`.

## 06. ES-06 — Cable Schedule (`HL-DEMO-WTP-001-CS-001`)
- Summary strip động 4 ô (`computeCableScheduleSummary` phân loại theo quan hệ `equipment.category`, không dựa trên chuỗi tên cáp; đếm tín hiệu duy nhất bằng `Set`):
  - `Total Cable References`: `05`
  - `Field Cable References`: `04`
  - `Trunk Cable References`: `01`
  - `Unique Signals`: `06`
- Bảng ngữ nghĩa 10 cột (`<caption>`, `<thead>`, `<tbody>`, `<th scope="col">`, cuộn cục bộ + mobile swipe hint).
- Nhãn nhóm tín hiệu thân thiện song ngữ (`Tập trung hỗn hợp (logic)` / `Mixed Marshalling (Logical)` — không lộ `mixed_marshalling`).
- Không bịa tiết diện, chiều dài, số lõi, điện áp, máng cáp, cấp chống cháy, nhà sản xuất hay shield.
- Ghi chú rõ việc gộp tín hiệu analog/digital trên `CBL-JB101-01` chỉ mang tính minh họa logic.
- RFQ CTA: `/{lang}/?service=engineering-outsourcing&intent=quote#contact`.

## 07. ES-07 — Junction Box Schedule (`HL-DEMO-WTP-001-JBS-001`)
- Summary strip động 4 ô (`computeJunctionBoxSummary`):
  - `Unique Junction Boxes`: `01`
  - `Logical Signal References`: `06`
  - `Incoming Cable References`: `04`
  - `Outgoing Cable References`: `01`
- Bảng ngữ nghĩa 9 cột cho 6 bản ghi logic của `JB-101` đối chiếu chính xác với `ES-03` và `ES-06`.
- Không chứa số cầu đấu vật lý, nhãn ferrule, số lõi hay đấu nối shield.
- RFQ CTA: `/{lang}/?service=engineering-outsourcing&intent=quote#contact`.

## 08. Register & Navigation Integrity
- `9` tài liệu (`ES-01..ES-09`), `9` khối native `<details>` đóng mặc định (`0` `open`).
- `7` bản xem trước chi tiết (`ES-01..ES-07`), `2` mục tóm tắt (`ES-08..ES-09`).
- `14` liên kết RFQ trong document frames (`ES-01..ES-07 × VI/EN`) đều vượt qua `resolveRfqQueryPrefill`.
- Bảo toàn neo chuyển đổi ngôn ngữ (`#sample-documents`) theo Phase `12L.2C-R1`.
- Không trùng `id` DOM/SVG (`/\bid="([^"]+)"/g`), không có hash link gãy.

## 09. Idempotence & Build Verification
- Generator `npx tsx scripts/generate-engineering-samples.ts` chạy 2 lần cho kết quả **giống nhau từng byte (`IDEMPOTENT=PASS`)**:
  - `vi/engineering-samples/index.html`: `6f87d8118f0eb7f8315a743dba001661021a616eb109391c6227df351820c533`
  - `en/engineering-samples/index.html`: `5ad11ea67419b4b16ba4f04cb0c04e93ceb3b2b0332a95ef5afd08a184182ef7`
- `npm run preview:projects`: PASS (`18` HTML).
- Production build (`NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`): PASS (`8.37s`).

## 10. Test Suite Results
- Toàn bộ **`56/56`** test suites PASS (`0` FAIL), trong đó:
  - `src/engineering-samples/engineering-samples-connectivity.test.tsx`: **`40/40` PASS**.
  - Các suite đã di trú (`a1`, `a2`, `commercial-r1`): **`100%` PASS**.

## 11. TypeScript Verification
- `npx tsc --noEmit`: exit `2`, đúng **5 lỗi `TS2307` kế thừa** từ khung Next.js (`app/layout.tsx` ×3, `app/projects/case-study/page.tsx` ×1, `components/Header.tsx` ×1). **`0` lỗi mới**.

## 12. Production & Security Audit
- Production HTML: **`88`**
- Unique sitemap URLs: **`85`** (`engineering-samples` chưa đưa vào sitemap)
- Project preview HTML: **`18`**
- Hero WebP assets: **`12`**
- `dist/index.html === dist/vi/index.html`: **`true`**
- `noindex,follow` trên cả `/vi/` và `/en/engineering-samples/`: **`true`**
- GA4 tags/calls: **`0`**
- Production `/projects/` HTML: **`0` (`false`)**
- Unpublished project leaks: **`0`**
- Protected SHA-256 manifest (`/tmp/phase12l3b-protected-sha256.json`): **`128/128` unchanged (`0` changed)**

## 13. Bundle & HTML Size Comparison
| Artifact | Before (raw / gzip) | After (raw / gzip) | Delta |
| :--- | ---: | ---: | ---: |
| `vi/engineering-samples/index.html` | `156,773` / `22,697` | `198,725` / `27,710` | `+41,952` / `+5,013` |
| `en/engineering-samples/index.html` | `150,417` / `21,249` | `190,480` / `25,993` | `+40,063` / `+4,744` |
| `dist/vi/engineering-samples/index.html` | `156,963` / `22,740` | `198,915` / `27,756` | `+41,952` / `+5,016` |
| `dist/en/engineering-samples/index.html` | `150,607` / `21,298` | `190,670` / `26,045` | `+40,063` / `+4,747` |
| `engineering-samples-entry-*.js` | `1,482` / `690` | `1,482` / `690` | `0` / `0` |
| `engineering-samples-entry-*.css` | `120,655` / `20,113` | `121,463` / `20,240` | `+808` / `+127` |
| `index-CnZkNedu.css` | `136,406` / `24,135` | `136,406` / `24,135` | `0` / `0` |
| `index-qjufsJAi.js` | `13,120` / `4,983` | `13,120` / `4,983` | `0` / `0` |
| `language-switcher-DaWLsh7t.css` | `22,216` / `4,250` | `22,216` / `4,250` | `0` / `0` |
| `language-switcher-ML-9Xqj5.js` | `268,187` / `82,635` | `268,187` / `82,635` | `0` / `0` |

## 14. Browser QA Status
- `BROWSER QA: NOT TESTED — NO_BROWSER_BINARY.`
- Môi trường không có binary Chromium/Chrome/Playwright; cần QA độc lập kiểm tra trực quan SVG `ES-05` (desktop horizontal & mobile vertical), độ rộng cuộn cục bộ của bảng `ES-06` / `ES-07` và tương tác `<details>` qua các viewport thực tế từ `320px` đến `1920px`.

## 15. Known Limitations & Next Phase
- `ES-08` (Engineering Discrepancy Register) và `ES-09` (Engineering Review Report) vẫn ở mức tóm tắt danh mục — thuộc phạm vi **Phase `12L.3C`**.
- Toàn bộ hồ sơ `HL-DEMO-WTP-001` là dữ liệu minh họa giả lập (`ILLUSTRATIVE SAMPLE` / `NOT FOR CONSTRUCTION`).
