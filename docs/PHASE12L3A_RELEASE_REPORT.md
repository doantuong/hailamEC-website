# HẢI LAM E&C — PHASE 12L.3A RELEASE REPORT
## DETAILED ENGINEERING DOCUMENT PREVIEWS (ES-01 .. ES-04)

Ngày lập: `2026-12-30`  
Phạm vi: Hoàn tất Phase **12L.3A** (`12L.3A.1` + `12L.3A.2`), bao gồm:
- `ES-01` — P&ID Extract (`HL-DEMO-WTP-001-PID-001`) — tinh chỉnh định tuyến SVG tách làn
- `ES-02` — Instrument Index (`HL-DEMO-WTP-001-INS-001`) — giữ nguyên từ `12L.3A.1`
- `ES-03` — I/O List (`HL-DEMO-WTP-001-IOL-001`) — tạo mới trong `12L.3A.2`
- `ES-04` — Instrument Datasheet (`HL-DEMO-WTP-001-DS-001`) — tạo mới trong `12L.3A.2`

Trạng thái: **`STATIC PASS`** (`BROWSER QA: NOT TESTED — NO_BROWSER_BINARY`)

---

## 01. Tóm tắt điều hành

Phase 12L.3A.2 đã hoàn thiện hai bản xem trước hồ sơ kỹ thuật còn lại trong nhóm 12L.3A (`ES-03`, `ES-04`), đồng thời tinh chỉnh sơ đồ SVG của `ES-01` để loại bỏ hoàn toàn tình trạng dùng chung đoạn đường ngang và cắt nhau giữa đường liên kết và nhãn chữ. Toàn bộ 4 hồ sơ chi tiết (`ES-01..ES-04`) dùng chung khung tài liệu `EngineeringDocumentFrame.tsx`, lấy dữ liệu trực tiếp từ nền tảng Phase 12L.1 (`HL-DEMO-WTP-001`) và không phát sinh thêm bất kỳ byte dữ liệu nào vào JavaScript phía client (`1,482` B raw / `690` B gzip).

## 02. Các thành phần đã thay đổi / bổ sung

| Tệp | Hành động | Vai trò |
| :--- | :---: | :--- |
| `src/components/engineering-samples/SamplePidExtract.tsx` | Cập nhật | Tinh chỉnh bố cục SVG `ES-01`: sắp xếp tag động theo thiết bị liên kết (`LT-103`, `XV-104`, `PT-101`, `FT-102`), tách riêng cổng neo đáy thiết bị (`attachX`) và 5 làn ngang (`laneY: 96, 105, 114, 123, 132`) trong `viewBox="0 0 840 342"`. |
| `src/components/engineering-samples/SampleIoList.tsx` | Tạo mới | Bản xem trước `ES-03`: strip tổng hợp 5 thẻ động (`AI=03`, `AO=00`, `DI=02`, `DO=01`, `TOTAL I/O=06`), bảng ngữ nghĩa 11 cột (`<caption/>`, `<thead/>`, `<tbody/>`, `<th scope="col">`), khối nhấn mạnh quan hệ 1-nhiều của `XV-104` và CTA RFQ. |
| `src/components/engineering-samples/SampleInstrumentDatasheet.tsx` | Tạo mới | Bản xem trước `ES-04` cho `PT-101`: 5 nhóm `A–E` (`Measuring Span` tính động `URV - LRV = 10 bar`), danh mục 6 hồ sơ liên quan xác thực (`ES-01, ES-02, ES-03, ES-05, ES-06, ES-07`), bảng quy đổi tuyến tính 3 điểm từ `computeLinearScalingPoints()` và liên kết tới `/tools/4-20ma-loop-scaling/`. |
| `src/components/engineering-samples/SampleDocumentRegister.tsx` | Cập nhật | Tích hợp `SampleIoList` (`ES-03`) và `SampleInstrumentDatasheet` (`ES-04`) vào trong `<details>/<summary>` gốc; bổ sung prop tùy chọn `loopReferences = LOOP_REFERENCES`; giữ nguyên 9 `<details>` đóng mặc định và `ES-05..ES-09` ở mức tóm tắt. |
| `src/engineering-samples/engineering-samples.css` | Cập nhật | Bổ sung style phạm vi hẹp cho dải 5 thẻ I/O (thẻ tổng nền `#0F2420`), khối `XV-104`, lưới 2 cột `A–E` của datasheet, highlight điểm 50% bảng scaling; giữ `0` khai báo `overflow-x: hidden`. |
| `src/engineering-samples/engineering-samples-documents-a1.test.tsx` | Cập nhật tối thiểu | Di chuyển kiểm thử `#20` (`2` → `4` frame chi tiết) và `#26` (`ES-03..ES-09` → `ES-05..ES-09` tóm tắt); điều chỉnh regex `extractIds` tránh khớp giả `data-*-id`. |
| `src/engineering-samples/engineering-samples-documents-a2.test.tsx` | Tạo mới | 38 kiểm thử tự động cho tinh chỉnh SVG `ES-01`, `ES-03`, `ES-04`, RFQ prefill, chống rò rỉ `0–16 bar`/`barg`/`bara`, parity VI/EN và `noindex,follow`. |
| `vi/engineering-samples/index.html`, `en/engineering-samples/index.html` | Tái tạo | Xuất từ `scripts/generate-engineering-samples.ts`, đã xác minh idempotent 2×. |

## 03. Tinh chỉnh sơ đồ SVG `ES-01` (P&ID Extract)

- Thứ tự tag dưới tự động theo trung bình tọa độ X thiết bị liên kết (`associatedEquipmentIds`): `LT-103` (trái dưới `TK-101`), `XV-104` (giữa `TK-101` & `P-101`), `PT-101` và `FT-102` (phải dưới `P-101`).
- 5 liên kết logic được gắn `data-link-from`, `data-link-to`, `data-lane-y` và `data-attach-x` riêng biệt:
  - `laneY` phân biệt hoàn toàn (5/5 giá trị duy nhất trong `[96..132]`, không tạo đường bus chung).
  - Cổng neo đáy thiết bị phân biệt hoàn toàn (`TK-101`: 2/2 cổng, `P-101`: 3/3 cổng).
  - Nhãn dải giữa (`y=152`) tách biệt rõ khỏi làn đi dây (`max laneY = 132`) và đỉnh bong bóng (`y=164`).
  - Giữ nguyên `viewBox="0 0 840 342"`, 2 hàng legend, không vẽ tuyến ống hay mũi tên dòng chảy.

## 04. Tổng quan `ES-03` — I/O List (`HL-DEMO-WTP-001-IOL-001`)

- Dải tổng hợp 5 thẻ tính động từ `computeIoSummary()`: `AI: 03`, `AO: 00` (luôn hiển thị `00`), `DI: 02`, `DO: 01`, `TOTAL I/O: 06` (nền `#0F2420`, chữ trắng).
- Bảng 11 cột ngữ nghĩa cho toàn bộ 6 tín hiệu (`PT101_PV`, `FT102_PV`, `LT103_PV`, `XV104_OPEN_CMD`, `XV104_OPEN_FB`, `XV104_CLOSED_FB`), hiển thị `N/A` cho dải đo và đơn vị tín hiệu rời rạc `XV-104`.
- Khối nổi bật quan hệ 1-nhiều (`XV-104`): `DO-01` lệnh mở, `DI-01` phản hồi mở, `DI-02` phản hồi đóng.
- Ghi chú kỹ thuật nêu rõ mã kênh logic không phải địa chỉ bộ nhớ PLC/rack/slot vật lý, và không gán NO/NC, dry/wet contact, fail position, SIL hoặc alarm setpoint.
- Giá trị `signalStandard` của `XV-104` (`24 VDC DI/DO`) được đọc nguyên văn từ nguồn dữ liệu thống nhất `IO_SIGNAL_RECORDS` để đồng nhất với `ES-02`.

## 05. Tổng quan `ES-04` — Instrument Datasheet (`HL-DEMO-WTP-001-DS-001`)

- `A. Thông tin chung`: `PT-101`, loại thiết bị, chức năng, `P-101`, `HL-DEMO-WTP-001`, `HL-DEMO-WTP-001-DS-001`, `R01`.
- `B. Thông số đo lường`: áp suất, `LRV: 0 bar`, `URV: 10 bar`, `Measuring Span` tính động `10 bar`, đơn vị `bar`, tín hiệu `4–20 mA`.
- `C. Tín hiệu và giao diện điều khiển`: `PT101_PV`, `Analog Input`, `4–20 mA`, `PLC-01`, `AI-01`, `JB-101`, `HMI-PT101`, `HL-DEMO-WTP-001-LD-001`.
- `D. Tham chiếu hồ sơ liên quan`: 6 tài liệu xác thực cho `PT-101` (`ES-01`, `ES-02`, `ES-03` liên kết nội bộ tới `#register-es-0x`; `ES-05`, `ES-06`, `ES-07` hiển thị dạng tham chiếu văn bản, không tạo liên kết giả hay nút tải xuống).
- `E. Minh họa quy đổi tín hiệu`: bảng 3 điểm từ `computeLinearScalingPoints(0, 10, 'bar', [4, 12, 20])` (`4.00 mA / 0% / 0.00 bar`, `12.00 mA / 50% / 5.00 bar` tô nền nhẹ `#E6F2EE`, `20.00 mA / 100% / 10.00 bar`) + liên kết công cụ `/{lang}/tools/4-20ma-loop-scaling/`.

## 06. Rà soát chống suy diễn & không rò rỉ dữ liệu

- Không rò rỉ dải sai lệch `0–16 bar` (`8.00 bar` tại `12 mA`) từ `AS_RECEIVED_SAMPLE` sang `ES-04`.
- Không gán đơn vị `barg` / `bara` / `bar(g)` trên các giá trị đo/ô đơn vị. (Ghi chú gốc của `PT-101` trong `ES-02` chỉ nêu phủ định `"no barg/bara assigned"` / `"chưa gán barg/bara"`.)
- Không xuất hiện từ khóa giao thức/cấu hình chưa chỉ định (`HART`, `Fieldbus`, `Profibus`, `Modbus`, `2-wire`, `4-wire`, `IP65/67/68`, `Ex d/ia`, `ATEX`, tên hãng/model, `Approved`, `Certified`, chữ ký, con dấu).
- Không có nút tải PDF/CSV/XLSX/DWG giả, không có `href=""`, `href="#"`, `javascript:`.

## 07. Tính đồng nhất thuộc tính DOM & sửa va chạm regex test cũ

Khi kiểm thử toàn bộ 54 test suites, thuộc tính tạm `data-related-doc-id` trong `SampleInstrumentDatasheet.tsx` đã khớp giả với regex `/\bid="([^"]+)"/g` của 3 test suite bảo vệ cũ (`hero`, `register`, `routing`). Đã đổi sang `data-related-doc` để giữ nguyên 100% tệp test bảo vệ (không sửa đổi) và đạt **0 trùng lặp ID**.

## 08. Kết quả tái tạo HTML & tính idempotent

Chạy `npx tsx scripts/generate-engineering-samples.ts` 2 lần liên tiếp: **`IDEMPOTENCE: PASS`**

| Tệp | SHA-256 (cả 2 lần chạy giống nhau) |
| :--- | :--- |
| `vi/engineering-samples/index.html` | `133ae75a7cc9728c1fba0d8e3e182b6a8ba462fc492ca4a69ed872afd31969fc` |
| `en/engineering-samples/index.html` | `cc8a1db3f7a091b173b97f036aa6f5c6a16b4b9d5d7e6e328057779ae7a95fd4` |

## 09. Kết quả kiểm thử tự động

| Hạng mục | Kết quả |
| :--- | :---: |
| `engineering-samples-routing.test.ts` | **`13/13 PASS`** |
| `engineering-samples-hero.test.tsx` | **`35/35 PASS`** |
| `engineering-samples-register.test.tsx` | **`11/11 PASS`** |
| `engineering-samples-review.test.tsx` | **`10/10 PASS`** |
| `engineering-samples-documents-a1.test.tsx` | **`27/27 PASS`** |
| `engineering-samples-documents-a2.test.tsx` | **`38/38 PASS`** |
| Toàn bộ test suites trong repo | **`54/54 PASS` (`0 FAIL`)** |

## 10. Kiểm tra TypeScript (`npx tsc --noEmit`)

- Exit code: **`2`**
- Số lỗi mới phát sinh: **`0`**
- **Đúng 5 lỗi `TS2307` kế thừa** từ khung Next.js (`app/layout.tsx` ×3, `app/projects/case-study/page.tsx` ×1, `components/Header.tsx` ×1).

## 11. Kết quả Build Production & Preview

- Production build (`NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`): **PASS** (`✓ built in 8.05s`)
- Tổng HTML production: **`88`** (`3` root + `2` engineering-samples + `12` services + `58` knowledge + `13` tools gồm `dist/tools.html`)
- `dist/index.html === dist/vi/index.html`: **`true`**
- `public/sitemap.xml`: **`85` URL duy nhất**, **`SITEMAP_HAS_ES=false`**
- `npm run preview:projects`: **`18` HTML** trong `dist-project-preview/`
- Hero WebP trong `public/hero/`: **`12` tệp**

## 12. So sánh kích thước tệp & Bundle (raw / gzip)

| Tài nguyên | Trước `12L.3A.2` | Sau `12L.3A.2` | Ghi chú |
| :--- | :---: | :---: | :--- |
| `vi/engineering-samples/index.html` | `135,503` / `20,324` B | `156,787` / `22,748` B | Thêm `ES-03` + `ES-04` SSR |
| `en/engineering-samples/index.html` | `130,618` / `18,951` B | `150,357` / `21,250` B | Thêm `ES-03` + `ES-04` SSR |
| `dist/vi/engineering-samples/index.html` | `135,693` / `20,365` B *(mốc 12L.3A.1)* | `156,977` / `22,791` B | Giữ `noindex,follow` |
| `dist/en/engineering-samples/index.html` | `130,808` / `19,000` B *(mốc 12L.3A.1)* | `150,547` / `21,298` B | Giữ `noindex,follow` |
| `engineering-samples-entry-*.css` | `117,715` / `19,729` B (`C8UQehN6`) | `120,655` / `20,113` B (`Dq0oRldH`) | `+2,940` B raw / `+384` B gzip |
| `engineering-samples-entry-*.js` | `1,482` / `690` B (`CUa7iSyR`) | `1,482` / `690` B (`CasI9AGs`) | **`0` byte dataset tăng thêm** |
| `index-CnZkNedu.css` | `136,406` / `24,135` B | `136,406` / `24,135` B | Hash không đổi |
| `index-qjufsJAi.js` | `13,120` / `4,983` B | `13,120` / `4,983` B | Hash không đổi |
| `language-switcher-ML-9Xqj5.js` | `268,187` / `82,635` B | `268,187` / `82,635` B | Hash không đổi |

## 13. Liên kết thương mại RFQ (8/8 hợp lệ)

Toàn bộ 8 liên kết CTA trong `ES-01..ES-04` (VI & EN) đã được xác minh qua `resolveRfqQueryPrefill()`:
- `ES-01`, `ES-02`, `ES-03` → `/{lang}/?service=engineering-outsourcing&intent=quote#contact`
- `ES-04` → `/{lang}/?service=instrumentation-control&intent=quote#contact`

## 14. Bảo toàn tệp & bảo mật triển khai

- `PROTECTED_SHA256`: **`132/132` không thay đổi** (đối chiếu `/tmp/phase12l3a2-protected-sha256.json`)
- `GA4_HTML_HITS`: **`0`**
- `UNPUBLISHED_LEAK_HITS`: **`0`**
- `VI_NOINDEX=true`, `EN_NOINDEX=true`
- Không commit, không push, không sync GitHub, không deploy, không kích hoạt GA4.

## 15. Kiểm tra trình duyệt thực tế

**`BROWSER QA: NOT TESTED — NO_BROWSER_BINARY.`**  
Môi trường container không có binary Chromium/Chrome (`chromium`, `chromium-browser`, `google-chrome`, `chrome`). Cần chủ sở hữu hoặc nhóm QA độc lập mở bằng Chromium trên dải viewport `320px`–`1920px` (VI/EN, JS ON/OFF) để xác nhận hiển thị trực quan của SVG `ES-01`, strip 5 thẻ `ES-03`, lưới `A–E` `ES-04`, cuộn ngang bảng cục bộ và không tràn ngang toàn trang.

## 16. Rủi ro còn lại & giới hạn kỹ thuật

- Dữ liệu `HL-DEMO-WTP-001` là bộ mẫu minh họa giả lập (`ILLUSTRATIVE SAMPLE` / `NOT FOR CONSTRUCTION`).
- `ES-05..ES-09` vẫn ở dạng tóm tắt danh mục (sẽ triển khai ở Phase `12L.3B` trở đi khi được yêu cầu).
- Hai trang `/vi/engineering-samples/` và `/en/engineering-samples/` vẫn giữ `noindex,follow` và nằm ngoài `public/sitemap.xml`.

## 17. Khuyến nghị cho bước kế tiếp

1. Thực hiện Independent Engineering Review cho bộ 4 hồ sơ `ES-01..ES-04`.
2. Thực hiện Independent Chromium QA cho `ES-01` SVG (kiểm tra mắt trực quan không cắt chữ/không chồng làn), `ES-03` 5-card summary + bảng 11 cột, `ES-04` 5 phần `A–E` + bảng quy đổi 3 điểm trên mobile/tablet/desktop.
3. Sau khi pass QA, mới cân nhắc khởi động **Phase 12L.3B** (`ES-05..ES-07`).

## 18. Kết luận

Phase **12L.3A** (`12L.3A.1` + `12L.3A.2`) đạt trạng thái **`STATIC PASS`**: toàn bộ `54/54` test suites PASS, `132/132` tệp bảo vệ nguyên vẹn SHA-256, `88` HTML production, `85` URL sitemap, `0` lỗi TypeScript mới, `0` byte dataset trong client JS.
