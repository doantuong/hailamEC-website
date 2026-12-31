# HẢI LAM E&C — PHASE 12L.3B-R1 RELEASE REPORT
**Engineering Loop Diagram (`ES-05`) Readability Fix — Revision 01**

Ngày hoàn thành: `2026-12-30`

## 01. Root Cause
Phép đo Chromium 158 trước bản sửa xác định hai nguyên nhân chồng lấp khiến chữ trong SVG `ES-05` bị thu nhỏ mạnh:
1. **Desktop `<details>` inside CSS Grid (`display: contents`):** ở `>=1024px`, `.hl-samples-reg-detail-body` nằm trong cột `80%` của `.hl-samples-reg-item`, làm chiều rộng khả dụng của SVG chỉ còn `620px` tại `1024px` và `761px` tại `1440px` thay vì toàn bộ bề rộng card. (Không sửa `.hl-samples-reg-item` để bảo vệ `ES-01..ES-04`, `ES-06`, `ES-07` theo đúng phạm vi Phase `12L.3B-R1`.)
2. **Co ép SVG không có `min-width` + breakpoint `768px` quá sớm + lồng padding sâu:** SVG cũ (`980×300` desktop, `340×600` mobile) dùng `width: 100%` nên bị thu nhỏ xuống `167px` (`320px`), `229px` (`390px`), `269px` (`430px`), và chuyển ngang quá sớm ở `768px` (`567px`), kéo effective font size xuống `4.67–7.37px` (mobile) và `5.21–12.42px` (desktop).

## 02. Files Modified / Created
**Chỉnh sửa:**
- `src/components/engineering-samples/SampleInstrumentLoopDiagram.tsx`
- `src/engineering-samples/engineering-samples.css` (chỉ trong phạm vi `ES-05` / `.hl-loop-*`)
- `src/engineering-samples/engineering-samples-connectivity.test.tsx` (chỉ cập nhật assertion `viewBox` tại test `#02` sang `1000×326` và `360×720`)
- `vi/engineering-samples/index.html` & `en/engineering-samples/index.html` (tái sinh bằng generator)
- `docs/PHASE12L_PROGRESS.md`

**Tạo mới:**
- `src/engineering-samples/engineering-samples-loop-readability.test.tsx` (`20/20` checks)
- `docs/PHASE12L3B_R1_RELEASE_REPORT.md`

## 03. SVG Dimensions Before / After
| Variant | Before `viewBox` / CSS | After `viewBox` / CSS |
| :--- | :--- | :--- |
| Desktop horizontal (`hl-loop-svg--desktop`) | `0 0 980 300`, `width: 100%` (không `min-width`) | `0 0 1000 326`, `width: 100%`, `min-width: 1000px` |
| Mobile/tablet vertical (`hl-loop-svg--mobile`) | `0 0 340 600`, `width: 100%` (không `min-width`) | `0 0 360 720`, `width: 100%`, `min-width: 360px`, `max-width: 400px` |

## 04. Typography Before / After (Authored SVG `font-size`)
| Nhóm nhãn | Before (Desktop / Mobile) | After (Desktop / Mobile) |
| :--- | :--- | :--- |
| Main tags (`PT-101`, `JB-101`, `PLC-01`, `HMI-PT101`) | `14.5–16px` / `14.5–15px` | **`16–17px`** / **`16px`** |
| Cable ID (`CBL-PT101-01`, `CBL-JB101-01`) | `9.5px` / `10px` | **`12px`** / **`12px`** |
| Signal ID (`PT101_PV`) | `9.5–10.5px` / `9.5–10.5px` | **`12px`** / **`12px`** |
| Technical descriptions & `4–20 mA` / `0–10 bar` | `9.5–10px` / `9.5–10px` | **`12px`** / **`12px`** |
| Zone headers & status labels | `9–9.5px` / `9.5px` | **`10.5px`** / **`10.5px`** |
| Legend labels | `10.5px` / `10px` | **`12px`** / **`11.5px`** |

## 05. Responsive Strategy
- Đặt `container-type: inline-size; container-name: loop-diagram;` trên `.hl-loop-diagram-box`.
- Giảm padding cục bộ **chỉ** cho `.hl-doc-frame[data-document-id="ES-05"]` (`10px` mobile, `16px` tablet, `20px` desktop) và `.hl-loop-svg-wrap` (`4px` dưới `768px`, `6px` trở lên). Không đụng global container hay `ES-01..ES-04`, `ES-06`, `ES-07`.
- Dùng bố cục **dọc** khi container `< 720px` (điện thoại `320–430px`, tablet `768px`, laptop hẹp `1024px`).
- Chỉ chuyển sang bố cục **ngang** (`min-width: 1000px`) khi `@container loop-diagram (min-width: 720px)` (desktop lớn `>=1199px`).
- Fallback cho trình duyệt không hỗ trợ container queries đặt trong `@supports not (container-type: inline-size)` tại `@media (min-width: 1280px)`.
- Khi container hẹp hơn SVG, `.hl-loop-svg-wrap` bật `overflow-x: auto; max-width: 100%;` và hiện hướng dẫn ngắn gọn (`.hl-loop-swipe-hint`); tự ẩn bằng `@container` khi không cần cuộn (`374–719px` và `>=1014px`).
- Bổ sung dòng fallback văn bản thuần cho screen reader (`hl-doc-sr-only`, `data-loop-text-fallback="true"`): `PT-101 → JB-101 → PLC-01 / AI-01 → HMI-PT101`.

## 06. Engineering Data Integrity
- Giữ nguyên tuyệt đối dataset Phase `12L.1`: `PT-101`, `0–10 bar`, `4–20 mA`, `PT101_PV`, `CBL-PT101-01`, `JB-101`, `JB101-LGC-AI01`, `CBL-JB101-01`, `PLC-01`, `AI-01`, `HMI-PT101`.
- Giữ nguyên 5 điểm quy đổi (`4/8/12/16/20 mA`), 7 tham chiếu hồ sơ (`ES-01..ES-07`), bảng `ES-06` (`5` cáp), bảng `ES-07` (`6` bản ghi logic), ghi chú kỹ thuật, disclaimers và RFQ CTA.
- Không thêm số cầu đấu vật lý, nguồn cấp, cực tính hay đấu nối shield.

## 07. Estimated Font Measurements (Static Calculation — NOT Actual Browser Measurement)
> **Lưu ý:** Đây là số đo **ước lượng tĩnh** từ `viewBox`, `font-size` và CSS `min-width` / `max-width` (không thay thế phép đo Chromium thực tế).

| Viewport | Variant | Est. Rendered SVG Width | Scale | Est. Min–Max Effective Font | Est. Cable / Signal ID | Scroll cục bộ |
| :--- | :--- | ---: | ---: | ---: | ---: | :---: |
| `320px` | Vertical | `360px` | `1.00×` | `10.50–16.00px` | `12.00px` | Có (trong wrapper) |
| `360px` | Vertical | `360px` | `1.00×` | `10.50–16.00px` | `12.00px` | Có (trong wrapper) |
| `390px` | Vertical | `360px` | `1.00×` | `10.50–16.00px` | `12.00px` | Có (trong wrapper) |
| `430px` | Vertical | `360px` | `1.00×` | `10.50–16.00px` | `12.00px` | Có (trong wrapper) |
| `768px` | Vertical | `400px` | `1.11×` | `11.67–17.78px` | `13.33px` | Không |
| `1024px` | Vertical | `400px` | `1.11×` | `11.67–17.78px` | `13.33px` | Không |
| `1199px` | Horizontal | `1000px` | `1.00×` | `10.50–17.00px` | `12.00px` | Có (trong wrapper) |
| `1200px` | Horizontal | `1000px` | `1.00×` | `10.50–17.00px` | `12.00px` | Có (trong wrapper) |
| `1440px` | Horizontal | `1000px` | `1.00×` | `10.50–17.00px` | `12.00px` | Có (trong wrapper) |
| `1920px` | Horizontal | `1000px` | `1.00×` | `10.50–17.00px` | `12.00px` | Có (trong wrapper) |

## 08. Regression Tests
- `src/engineering-samples/engineering-samples-loop-readability.test.tsx`: **`20/20` PASS**.
- `src/engineering-samples/engineering-samples-connectivity.test.tsx`: **`40/40` PASS**.

## 09. Unit Tests
- Toàn bộ **`57/57` test suites PASS (`0` FAIL)**.

## 10. TypeScript
- `npx tsc --noEmit`: exit `2`, đúng **`5` lỗi `TS2307` kế thừa** (`app/layout.tsx` ×3, `app/projects/case-study/page.tsx` ×1, `components/Header.tsx` ×1). **`0` lỗi mới**.

## 11. Production Build & Integrity Checks
- Generator idempotence (`2×`): **`IDEMPOTENT=PASS`**
  - `vi/engineering-samples/index.html`: `97bc88495989e0d328ec1b621a0a2d7c8ff11fcb2f6eecfc45ac0bc5b5d69376`
  - `en/engineering-samples/index.html`: `a2176163e67f9066399334cd7ffaa0bc412aa14078a612026f19a66624d390a1`
- `npm run preview:projects`: **`18` HTML PASS**.
- Production build (`NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`): **PASS (`8.39s`)**.
- Production HTML: **`88`**, Sitemap unique URLs: **`85`** (`engineering-samples` chưa trong sitemap), Hero WebP: **`12`**, GA4 hits: **`0`**, Prod projects: **`false`**, `noindex,follow`: **`true`**, Detailed previews: **`7` (`ES-01..ES-07`)**, Doc RFQ links: **`14` (`7 VI + 7 EN`)**.

## 12. Bundle & HTML Size Comparison
| Artifact | Before (raw / gzip) | After (raw / gzip) | Delta |
| :--- | ---: | ---: | ---: |
| `vi/engineering-samples/index.html` | `198,725` / `27,710` | `199,468` / `27,785` | `+743` / `+75` |
| `en/engineering-samples/index.html` | `190,480` / `25,993` | `191,209` / `26,062` | `+729` / `+69` |
| `dist/vi/engineering-samples/index.html` | `198,915` / `27,756` | `199,658` / `27,833` | `+743` / `+77` |
| `dist/en/engineering-samples/index.html` | `190,670` / `26,045` | `191,399` / `26,120` | `+729` / `+75` |
| `engineering-samples-entry-*.js` | `1,482` / `690` | `1,482` / `690` | `0` / `0` |
| `engineering-samples-entry-*.css` | `121,463` / `20,240` | `122,410` / `20,408` | `+947` / `+168` |

## 13. Protected SHA-256
- Manifest `/tmp/phase12l3b-r1-protected-sha256.json`: **`133/133` unchanged (`0` changed)**.

## 14. Browser QA
- `BROWSER QA: NOT TESTED — NO_BROWSER_BINARY.`
- Cần Independent Chromium QA đo lại `getScreenCTM()` thực tế trên `320px`, `360px`, `390px`, `430px`, `768px`, `1024px`, `1199px`, `1200px`, `1440px`, `1920px` cho cả VI/EN, đồng thời xác nhận không tràn ngang toàn trang và ẩn/hiện `.hl-loop-swipe-hint` đúng ngưỡng `@container`.

## 15. Known Limitations
- Vì giữ nguyên `.hl-samples-reg-item` để không ảnh hưởng `ES-01..ES-04`, `ES-06`, `ES-07`, bản vẽ ngang `1000px` trên desktop lớn hiện dùng cuộn ngang cục bộ trong wrapper `~770–790px`.
- Chưa có tệp tải xuống PDF/DWG/XLSX; `ES-08..ES-09` vẫn là summary-only (thuộc Phase `12L.3C`).
