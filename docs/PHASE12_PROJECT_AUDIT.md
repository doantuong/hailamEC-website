# HAILAM E&C — PHASE 12 PROJECT AUDIT

**Tài liệu:** Tổng hợp kiểm toán hiện trạng Project Portfolio (hợp nhất từ `12A.1`, `12A.2`, `12A.3`)  
**Ngày lập:** 2026-12-22  

**Quy ước nhãn phân loại:**
- **`VERIFIED IN SOURCE`** — Xác nhận trực tiếp trong mã nguồn/hệ thống tệp hiện tại.
- **`REQUIRES OWNER CONFIRMATION`** — Chưa có bằng chứng trong kho mã; cần chủ sở hữu xác nhận sự thật kinh doanh.
- **`UNVERIFIED CLAIM`** — Tuyên bố xuất hiện trong mã nguồn nhưng không kèm cơ sở kiểm chứng.
- **`NOT TESTED`** — Chưa kiểm tra trong trình duyệt thực tế (container không có Chromium/Playwright).
- **`RECOMMENDED`** — Đề xuất kiến trúc/nội dung cho các giai đoạn sau (chưa triển khai).

---

## 1. Tổng hợp hiện trạng kỹ thuật & nội dung

### 1.1 Kiến trúc React & mount hiện tại (`VERIFIED IN SOURCE`)
- Trang chủ (`index.html`, `vi/index.html`, `en/index.html`) chỉ chứa khung rỗng `<section id="projects"><div id="react-projects-root"></div></section>` (dòng 1258–1259 ở `index.html`/`vi/index.html`, 1251–1252 ở `en/index.html`).
- `index.tsx` lazy-load `src/components/ProjectsSection.tsx` qua `mountDeferredSection()` (`IntersectionObserver` + `requestIdleCallback` timeout `1500ms`) → **không có HTML tĩnh render sẵn** trong `#react-projects-root`.
- `src/data/projects.ts` chứa `4` bản ghi duy nhất đang hoạt động.

### 1.2 Thiếu trang dự án riêng & RFQ bối cảnh (`VERIFIED IN SOURCE`)
- Không tồn tại `/vi/projects/`, `/en/projects/` hay bất kỳ trang chi tiết `/projects/{slug}/` nào trong kiến trúc Vite production.
- Thẻ trong `ProjectsSection.tsx` không có thẻ `<a>` điều hướng, không có liên kết sang 6 dịch vụ Phase 10, không có link bài viết/công cụ tính, không có CTA dẫn tới `/{lang}/?service={slug}&intent={intent}#contact`.

### 1.3 Bộ lọc danh mục & bất đồng bộ song ngữ (`VERIFIED IN SOURCE`)
- Bộ lọc sinh động: `All` (VI: `Tất cả`) + `PLC/SCADA`, `I&C / Monitoring`, `Electrical EPC`, `Remote Engineering`.
- Nhãn nút lọc con và badge ảnh giữ **tiếng Anh nguyên bản trên trang `/vi/`**.
- `location` hiển thị nguyên văn `Vietnam` / `International` trên cả VI và EN.
- Nhãn `Quy mô:` (VI) lệch nghĩa với `Scope:` (EN) — nên dùng **`Phạm vi:`** (`RECOMMENDED`).
- Lệch nội dung: `plc-scada-system` có `Thiết kế` ở VI nhưng thiếu `Design` ở EN; `wqms-cems-monitoring` trộn `Môi trường & Utilities`; `bms-remote-engineering` dịch `Thương mại & Dân dụng` thành `Commercial & Utilities` và gộp lẫn khái niệm **BMS** với **BIM**; `electrical-cabinet-design` gắn nhãn rộng `Electrical EPC` cho phạm vi tủ điện MSB/MCC.

### 1.4 Tuyên bố chưa kiểm chứng (`UNVERIFIED CLAIM` / `REQUIRES OWNER CONFIRMATION`)
- Tiêu đề/intro section (`ProjectsSection.tsx:30–35`): gọi là `các dự án đã triển khai` / `delivered projects` dù 4 bản ghi chưa có xác nhận hoàn thành.
- `bms-remote-engineering`: tuyên bố `Tiết kiệm năng lượng`, `cải thiện chi phí`, và địa điểm `International`.
- `electrical-cabinet-design`: tuyên bố `Hệ thống điện an toàn` và `tuân thủ tiêu chuẩn IEC` (không nêu phiên bản IEC hay hồ sơ FAT).
- `plc-scada-system`: khẳng định `chạy thử và bàn giao`, `vận hành ổn định`.
- `wqms-cems-monitoring`: nêu `đáp ứng yêu cầu vận hành` (rủi ro thấp hơn nhưng vẫn cần xác nhận vai trò thực tế).

### 1.5 Phụ thuộc Unsplash & 5 ảnh cục bộ hỏng (`VERIFIED IN SOURCE`)
- Cả **5/5 tệp `.jpg` trong `public/projects/`** bị hỏng nhị phân không thể khôi phục (`61.4%–63.3%` dung lượng là chuỗi lỗi UTF-8 `EF BF BD`). Chi tiết tại `docs/PHASE12_MEDIA_INVENTORY.md`.
- `getProjectImage()` ưu tiên `project.imageUrl` (Unsplash) trước `project.image` (cục bộ).
- `handleImageError()` có gán `e.currentTarget.onerror = null;` nên tránh vòng lặp DOM đơn giản, nhưng URL fallback lại **trùng đúng ảnh chính** của `plc-scada-system` (`photo-1581092918056-0c4c3acd3789`) và cùng phụ thuộc host `images.unsplash.com`.

### 1.6 Tệp di sản Next.js & CSS dư thừa (`VERIFIED IN SOURCE`)
- `app/projects/case-study/page.tsx`: tệp Next.js cũ không chạy trong Vite build (gây lỗi TypeScript `next/image`), **ghi sai tên thương hiệu `"Giải pháp kỹ thuật của LK"`** (dòng 51), và chứa tuyên bố cứng chưa kiểm chứng (`99.9% Uptime`, `Đạt chuẩn Bộ TN&MT`, `-30% Chi phí vận hành`, `Siemens S7-1200 / S7-1500`). Tuyệt đối **không tái sử dụng**.
- `app/layout.tsx` và `components/Header.tsx`: di sản Next.js (ngoài luồng Vite build). Lưu ý `components/FloatingContact.tsx` **đang hoạt động** qua `index.tsx:8`.
- `index.html`, `vi/index.html`, `en/index.html` (dòng 642–647): còn **6 rule CSS chết** `.project-card:nth-child(1..6)` trỏ 6 URL Unsplash không còn HTML tương ứng.

### 1.7 Khả năng truy cập, Responsive, SEO & Thương mại
- **Accessibility (`VERIFIED IN SOURCE`):** nút lọc thiếu `aria-pressed`, không có `aria-live` cho số lượng kết quả lọc, badge xanh neon `#0AE340` đè ảnh thiếu đảm bảo độ tương phản đồng nhất.
- **Responsive (`VERIFIED IN SOURCE` / hiển thị thực tế `NOT TESTED`):** `lg:grid-cols-3` với `4` thẻ tạo bố cục lẻ `3 + 1`; `.project-card-image-wrapper` dùng `height: 220px` cố định thay vì `aspect-ratio`.
- **SEO (`RECOMMENDED`):** chuyển sang sinh HTML tĩnh `/vi/projects/`, `/en/projects/` và `/projects/{slug}/` khi có dự án xác minh để tăng khả năng lập chỉ mục, canonical/hreflang hai chiều và Schema.org hợp lệ.
- **Cơ hội chuyển đổi (`RECOMMENDED`):** nối 2 chiều với 6 dịch vụ Phase 10, 28 bài video `published`, 5 công cụ tính và CTA RFQ deep-link hiện có (`quote`, `sample`, `consultation`).

---

## 2. Ma trận vấn đề ưu tiên (P0 – P3)

| Mức | Vấn đề | Nhãn kiểm chứng | Hướng khắc phục đề xuất |
|---|---|---|---|
| **P0** | 5 tệp JPG trong `public/projects/` bị hỏng không thể giải mã | `VERIFIED IN SOURCE` | Thay bằng ảnh đã duyệt hoặc SVG kỹ thuật cục bộ (Phase 12E/12C) |
| **P0** | Fallback Unsplash trùng ảnh chính & phụ thuộc duy nhất 1 CDN ngoài | `VERIFIED IN SOURCE` | Dùng state fallback React có giới hạn + SVG placeholder nội bộ |
| **P0** | Tuyên bố `"đã triển khai"`, tiết kiệm năng lượng/chi phí, `IEC`, `International` chưa có bằng chứng | `UNVERIFIED CLAIM` | Chuyển câu chữ trung lập cho tới khi chủ sở hữu xác nhận |
| **P0** | Thẻ dự án không có điều hướng chi tiết và không có CTA RFQ/dịch vụ | `VERIFIED IN SOURCE` | Thêm link chi tiết (khi có case study) + CTA bối cảnh RFQ Phase 10 |
| **P0** | Di sản `app/projects/case-study/page.tsx` sai tên thương hiệu (`"LK"`) & số liệu cứng | `VERIFIED IN SOURCE` | Cô lập hoặc xóa khi được chủ sở hữu phê duyệt |
| **P1** | Thiếu kiến trúc dữ liệu kiểm soát 4 trục (`role/verification/publication/confidentiality`) | `RECOMMENDED` | Triển khai Phase 12B (`src/projects/types.ts`, `registry.ts`, validator) |
| **P1** | Thiếu `/vi/projects/`, `/en/projects/` & trang chi tiết tĩnh song ngữ | `RECOMMENDED` | Triển khai Phase 12D (chỉ xuất bản & index khi có dự án duyệt) |
| **P1** | Nhãn danh mục/địa điểm tiếng Anh trên `/vi/`, lệch dịch `Scope`/`BMS`/`BIM`/`EPC` | `VERIFIED IN SOURCE` | Bản địa hóa & chuẩn hóa ma trận thuật ngữ VI/EN |
| **P1** | Thiếu `aria-pressed` & `aria-live`, tương phản badge `#0AE340` trên ảnh | `VERIFIED IN SOURCE` | Cải thiện accessibility & loại bỏ badge neon trong Phase 12C |
| **P1** | Lưới `4` thẻ / `3` cột bị lẻ hàng trên desktop | `VERIFIED IN SOURCE` | Dùng bố cục Spotlight hoặc lưới cân đối theo số lượng thực tế |
| **P2** | Mount trễ phía client (`#react-projects-root`), thiếu SSR HTML tĩnh | `VERIFIED IN SOURCE` | Render trước nội dung tĩnh khi chuyển sang static generator |
| **P2** | Thiếu `empty state` khi lọc không có kết quả & `height: 220px` cứng | `VERIFIED IN SOURCE` | Thêm empty state + `aspect-[16/10]` |
| **P2** | 6 rule CSS chết `.project-card:nth-child(1..6)` trong 3 HTML trang chủ | `VERIFIED IN SOURCE` | Dọn sạch khi chủ sở hữu phê duyệt chỉnh sửa HTML trang chủ |
| **P2** | Chưa kiểm thử hiển thị responsive/tương tác trên trình duyệt thật | `NOT TESTED` | Thực hiện QA trình duyệt `360px–1920px` trong Phase 12C/12-FINAL |
| **P3** | Ô tìm kiếm, lọc đa tiêu chí, thư viện tài liệu công khai tải về | `RECOMMENDED` | Trì hoãn đến khi có `≥ 8–10` dự án đã xác minh |
