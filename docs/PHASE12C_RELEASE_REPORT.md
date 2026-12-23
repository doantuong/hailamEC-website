# HAILAM E&C — PHASE 12C RELEASE QA REPORT (PHASE 12C.1–12C.5)

**Ngày lập:** 2026-12-22  
**Phạm vi:** Nghiệm thu kỹ thuật Phase 12C (*Engineering Capabilities & Deliverables* trên `#projects`), trọng tâm hoàn thiện responsive, thuật toán phóng to sơ đồ và QA toàn site trong Phase 12C.5.  
**Trạng thái cuối:** **`READY FOR MANUAL BROWSER QA`** *(Do không có trình duyệt Chromium/Playwright trong container, chưa tự động phân loại là đã sẵn sàng phát hành trước khi QA trình duyệt thực tế)*.

---

## 1. Sửa lỗi phóng to sơ đồ kỹ thuật & hành vi Modal (`Phase 12C.5`)

### Lỗi đã phát hiện ở Phase 12C.3–12C.4
- `.hl-cap-canvas-150`, `.hl-cap-canvas-200`, `.hl-cap-canvas-250` trong `src/projects.css` sử dụng `min-width: 900px`, `1200px`, `1500px` cố định, khiến màn hình di động hẹp (`320px`) khi chọn `150%` bị phóng tới `900px` (~`2.81×` thay vì `1.5×`).
- `.hl-cap-dialog-canvas` thiếu `box-sizing: border-box`, gây dư 2px viền khi ở `100%`.
- Nút Reset (`Đặt lại` / `Reset`) và chuyển sang sơ đồ khác chưa xóa đồng bộ `scrollLeft`/`scrollTop` của `.hl-cap-dialog-body`, chưa giữ tâm nhìn khi zoom.
- Chưa có cơ chế `dvh`/`dvw` fallback rõ ràng hoặc ẩn `FloatingContact` ở lớp nền khi dialog mở trong trình duyệt không hỗ trợ top-layer.

### Biện pháp khắc phục (`CapabilityDiagramModal.tsx` & `src/projects.css`)
- Loại bỏ hoàn toàn `min-width: 900px/1200px/1500px`.
- Đồng bộ chuẩn fit-to-view qua hàm thuần (`computeAvailableDiagramWidth`, `computeBaseDiagramWidth`, `computeDiagramZoomWidth`): trừ `paddingLeft/Right` và scrollbar qua `clientWidth`, giới hạn trần desktop `980px`, tỷ lệ `16:10` cố định trên `<svg>`.
- Đo lại bề rộng khả dụng khi mở modal, khi quay về `100%` hoặc khi `resize`/`orientationchange`/`ResizeObserver` báo đổi kích thước khung nhìn.
- Giữ tương đối tâm nhìn (`computeZoomScrollPosition`) khi chuyển giữa các mức phóng đại > `100%`, và đặt lại `scrollLeft = 0`, `scrollTop = 0`, `zoomIndex = 0` khi nhấn Reset hoặc đổi sơ đồ khác.
- Cập nhật dialog `100dvw` / `92dvh` kèm fallback `100vw` / `92vh`, bọc tiêu đề tiếng Việt dài tự nhiên (`overflow-wrap: anywhere`), thu gọn padding ở chế độ xoay ngang thấp (`max-height: 520px`), giữ nguyên `pinch-zoom`, và ẩn `#hailamec-floating-contact-root` khi `html.hl-cap-dialog-open`.

### Bảng kích thước phóng to theo chuẩn đồng nhất

| Mức zoom | Vùng vẽ `320px` | Vùng vẽ `600px` | Desktop trần `980px` |
|---|---|---|---|
| **100%** *(Fit)* | `320px` | `600px` | `980px` |
| **150%** (`1.5×`) | `480px` | `900px` | `1470px` |
| **200%** (`2.0×`) | `640px` | `1200px` | `1960px` |
| **250%** (`2.5×`) | `800px` | `1500px` | `2450px` |

---

## 2. Kết quả kiểm thử, biên dịch & build sản xuất

| Hạng mục kiểm định | Kết quả | Chi tiết |
|---|---|---|
| **Kiểm thử tự động (`npx tsx`)** | **PASS (`17/17` tệp)** | Gồm `capability-modal-zoom.test.tsx`, `capability-links.test.ts`, `capabilities-ui.test.tsx`, `capabilities.test.ts` (`9/9`), `capability-diagrams.test.tsx` (`24/24`), `projects.test.ts` (`19/19`), `contactForm.test.ts` (`36/36`), `services/registry.test.ts` (`6/6`), `exportCalcSheet.test.ts` (`4/4`), `formulas.test.ts` (`6/6`) và 7 bộ Knowledge/Video |
| **TypeScript (`npx tsc --noEmit`)** | **`TSC_EXIT_CODE=2`** | Chỉ gồm 5 lỗi `TS2307` di sản Next.js (`app/layout.tsx`, `app/projects/case-study/page.tsx`, `components/Header.tsx`); **`0` lỗi** trong `src/` và `scripts/` |
| **Build sản xuất** | **PASS (`✓ built in 14.39s`)** | `NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`; không kéo Unsplash, legacy project data hay `TOPIC_SERVICE_MAP` |
| **Kiểm tra HTTP tĩnh `dist/` (không SPA fallback)** | **PASS (`86/86` HTML `200 OK`)** | `85` URL `sitemap.xml` hợp lệ, `robots.txt` `200 OK`, `2.442` internal link kiểm tra (`0` lỗi), `2.290` tài nguyên nội bộ (`0` lỗi), `86` khối JSON-LD hợp lệ, thống kê `12+`, `15+`, `10`, `IEC / TCVN` & thông tin văn phòng/MST `0319184714` nguyên vẹn |
| **Kích thước `ProjectsSection` JS** | **`81,905 B` raw / `19,756 B` (`19.29 KB` / Vite `19.76 kB`) gzip** | So với 12C.4 (`18,784 B` gzip): `+972 B` gzip, giữ vững ngân sách `< 25 KB` gzip |
| **Kích thước `ProjectsSection` CSS** | **`13,111 B` raw / `2,931 B` (`2.86 KB` / Vite `2.93 kB`) gzip** | So với 12C.4 (`2,584 B` gzip): `+347 B` gzip |
| **Toàn vẹn SHA-256 tệp được bảo vệ** | **`38/38 OK`** | Không sửa đổi bất kỳ tệp được bảo vệ nào |
| **Kiểm thử trình duyệt thực & chụp ảnh** | **`NOT TESTED`** | Môi trường container thiếu Chromium/Chrome/Playwright (`NO_BROWSER_BIN`) |

---

## 3. Hạn chế còn lại & bước hoàn tác (Rollback)

1. **QA trình duyệt thủ công bắt buộc trước khi triển khai:** Chủ sở hữu cần kiểm tra trực tiếp trên trình duyệt thật ở các độ rộng `320px`, `360px`, `390px`, `768px`, `1024px`, `1199px`, `1200px`, `1440px`, `1920px` và xoay ngang điện thoại theo danh sách kiểm tra trong báo cáo nghiệm thu.
2. **Lỗi TypeScript di sản:** 5 lỗi `TS2307` ở các tệp Next.js cũ (`app/`, `components/Header.tsx`) được giữ nguyên có chủ đích theo phạm vi Phase 12C.
3. **Hướng dẫn Rollback an toàn:** Nếu cần hoàn tác Phase 12C.5, chỉ cần khôi phục `src/projects.css` và `src/components/projects/CapabilityDiagramModal.tsx` về bản Phase 12C.4, xóa `src/projects/capability-modal-zoom.test.tsx`, cập nhật `docs/PHASE12_PROGRESS.md` và chạy lại `npm run build` (không ảnh hưởng tới các trang dịch vụ, Knowledge Hub hay công cụ tính).

---

## 4. Khắc phục bổ sung `Phase 12C.5-R1` (Mobile Capability Header Overlap)

- **Nguyên nhân gốc rễ đã xác nhận:** CSS nội tuyến toàn cục `header { background: var(--white); box-shadow: ...; position: sticky; top: 0; z-index: 1000; height: 80px; }` trong `index.html`, `vi/index.html`, `en/index.html` áp dụng nhầm lên thẻ `<header className="hl-cap-header">` bên trong `ProjectsSection.tsx`, gây tràn chồng mô tả (`~114px` VI / `~151px` EN ở `390px`) lên sơ đồ đầu tiên và chặn sự kiện click ở `320px`/`390px`.
- **Sửa đổi phạm vi hẹp (`src/projects.css`):** Cập nhật `.hl-cap-header, .hl-cap-section header.hl-cap-header` bổ sung `position: static; top: auto; height: auto; min-height: 0; z-index: auto; background: transparent; box-shadow: none;` (cùng `margin-bottom` responsive `44px`/`52px`), giữ nguyên `text-align`, `max-width`, `margin`, typography và hoàn toàn không ảnh hưởng tới `header.site-header` sticky.
- **Kiểm chứng sau `12C.5-R1`:** `17/17` suite PASS (`capabilities-ui.test.tsx` đã kiểm tra quy tắc CSS mới, không dùng `pointer-events: none`), `TSC_EXIT_CODE=2` (chỉ 5 lỗi Next.js cũ), build sản xuất PASS (`ProjectsSection-BCHsYayf.js` `19,756 B` gzip, `ProjectsSection-vnCEXhlQ.css` `2,977 B` gzip), SHA-256 `38/38` tệp bảo vệ OK; kiểm thử trình duyệt Chromium thực tế trong container: `NOT TESTED` (`NO_BROWSER_BIN`).
