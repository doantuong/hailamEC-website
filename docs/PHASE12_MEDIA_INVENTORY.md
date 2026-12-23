# HAILAM E&C — PHASE 12 MEDIA INVENTORY

**Tài liệu:** Kiểm kê hình ảnh dự án, tệp hỏng, phụ thuộc ảnh ngoài và tiêu chuẩn media tương lai  
**Ngày lập:** 2026-12-22  
**Trạng thái tệp hiện tại:** Giữ nguyên (chưa tạo thư mục mới, chưa thay thế hay xóa bất kỳ ảnh nào).

---

## 1. Năm tệp `.jpg` cục bộ bị hỏng (`VERIFIED IN SOURCE`)

Tất cả 5 tệp trong `public/projects/` đều có cấu trúc đầu `efbfbdefbfbdefbfbdefbfbd00430006` (dấu hiệu một JPEG gốc bắt đầu `FF D8 FF DB 00 43 00 06` bị ghi sai thành văn bản UTF-8, thay thế `61.4%–63.3%` byte bằng ký tự lỗi `U+FFFD` = `EF BF BD`). **Không thể khôi phục dữ liệu ảnh.**

| Tên tệp | Kích thước | Chữ ký tệp | Tỉ lệ byte `EF BF BD` | Giải mã | Tham chiếu hiện tại | Nguồn thực tế đang hiển thị | Đề xuất thay thế | Trạng thái bản quyền |
|---|---:|---|---:|---|---|---|---|---|
| `public/projects/bms-system.jpg` | `12,936 B` (`12.63 KB`) | Không hợp lệ (`data`, không SOI/EOI) | `62.8%` | Không | `src/data/projects.ts:63` | Unsplash (`imageUrl` ghi đè) | Ảnh thật đã duyệt hoặc SVG kỹ thuật `16:10` | `UNKNOWN / CORRUPTED` |
| `public/projects/cems-wqms.jpg` | `12,094 B` (`11.81 KB`) | Không hợp lệ (`data`, không SOI/EOI) | `61.5%` | Không | `src/data/projects.ts:31` | Unsplash (`imageUrl` ghi đè) | Ảnh thật đã duyệt hoặc SVG kỹ thuật `16:10` | `UNKNOWN / CORRUPTED` |
| `public/projects/default-industrial.jpg` | `11,596 B` (`11.32 KB`) | Không hợp lệ (`data`, không SOI/EOI) | `61.4%` | Không | Không được tham chiếu | Không dùng | Xóa trong Phase 12E và thay bằng SVG fallback nội bộ | `UNKNOWN / CORRUPTED` |
| `public/projects/electrical-epc.jpg` | `11,560 B` (`11.29 KB`) | Không hợp lệ (`data`, không SOI/EOI) | `61.8%` | Không | `src/data/projects.ts:47` | Unsplash (`imageUrl` ghi đè) | Ảnh thật đã duyệt hoặc SVG kỹ thuật `16:10` | `UNKNOWN / CORRUPTED` |
| `public/projects/plc-scada.jpg` | `13,850 B` (`13.53 KB`) | Không hợp lệ (`data`, không SOI/EOI) | `63.3%` | Không | `src/data/projects.ts:15` | Unsplash (`imageUrl` ghi đè) | Ảnh thật đã duyệt hoặc SVG kỹ thuật `16:10` | `UNKNOWN / CORRUPTED` |

**Tài sản hợp lệ khác hiện có trong `public/` (`VERIFIED IN SOURCE`):** chỉ có `hailam-ec-logo.png` (PNG hợp lệ, `13,280 B`), `og-image.jpg` (JPEG hợp lệ, `94,041 B`), `og-image-en.jpg` (JPEG hợp lệ, `91,801 B`) — không có ảnh dự án thay thế hợp lệ nào.

---

## 2. Bốn tham chiếu ảnh Unsplash bên ngoài (`VERIFIED IN SOURCE`)

| Dự án / Vị trí | URL Unsplash | Ghi chú rủi ro |
|---|---|---|
| `plc-scada-system` (`projects.ts:16`) **& Fallback** (`ProjectsSection.tsx:18,23`) | `https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=80` | **Trùng chính & fallback**; phụ thuộc host ngoài |
| `wqms-cems-monitoring` (`projects.ts:32`) | `https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80` | Ảnh stock chung, không phải dự án thực tế HAILAM E&C |
| `electrical-cabinet-design` (`projects.ts:48`) | `https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1200&q=80` | Ảnh stock chung, không phải tủ điện thực tế công ty |
| `bms-remote-engineering` (`projects.ts:64`) | `https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80` | Ảnh văn phòng chung, không mô tả BMS/BIM kỹ thuật |

*(Ghi chú bổ sung: `index.html`, `vi/index.html`, `en/index.html` dòng 642–647 còn sót 6 rule CSS chết `.project-card:nth-child(1..6)` trỏ 6 URL Unsplash khác nhau.)*

---

## 3. Thứ tự ưu tiên Media tương lai (`RECOMMENDED`)

1. **Ảnh chụp dự án gốc của công ty đã phê duyệt** (`original_photo`, đã qua rà soát NDA/Template G).
2. **Ảnh chụp thiết bị thực tế đã phê duyệt** (`equipment_photo`, tủ điện/PLC/transmitter/analyzer).
3. **Bản vẽ / minh họa kỹ thuật đã phê duyệt** (`approved_drawing`, đã xóa title block/mã hợp đồng mật).
4. **Placeholder SVG kỹ thuật nội bộ** (`technical_svg`, đồng bộ ngôn ngữ `TechnicalCover` Phase 11G.0.1, `< 5 KB`, không gọi CDN ngoài).
5. **Fallback văn bản truy cập được** (khối graphite hiển thị biểu tượng kỹ thuật + tiêu đề dự án khi mọi lớp ảnh đều lỗi).

---

## 4. Tiêu chuẩn kỹ thuật cho ảnh dự án (khi triển khai Phase 12E)

- **Cấu trúc thư mục đề xuất *(chưa tạo)*:**
  - `public/projects/{slug}/cover.webp`
  - `public/projects/{slug}/gallery/`
  - `public/projects/{slug}/drawings/`
- **Định dạng & kích thước:** ưu tiên **WebP** (chất lượng `78–82%`, khuyến nghị `< 180 KB` cho cover `1200×750`). Có thể kèm JPEG dự phòng khi cần.
- **Tỉ lệ khung hình:** thống nhất **`16:10`** cho thẻ Portfolio & ảnh bìa Case Study (tránh cắt lệch như `height: 220px` cũ).
- **Responsive:** dùng `srcset` (`480w`, `800w`, `1200w`) và `sizes` phù hợp khung lưới.
- **Tối ưu CLS & tải trang:** khai báo tường minh `width` và `height`; `loading="lazy"` và `decoding="async"` cho ảnh thẻ (ảnh Hero trên trang chi tiết dùng `fetchpriority="high"`).
- **Accessibility & SEO:** tên tệp kebab-case mô tả nội dung; `alt` song ngữ VI/EN có nghĩa; `caption` song ngữ cho gallery/bản vẽ.
- **Cơ chế fallback an toàn trong React:** **không chỉ dựa vào `e.currentTarget.onerror = null`** — dùng state React có giới hạn (`fallbackStep` tăng trên mảng `candidates` đã loại trùng URL, không chứa fallback cùng CDN ngoài) để ngăn request lỗi lặp lại.
- **Kiểm định trước build:** Phase 12B/12E bổ sung bước kiểm tra magic bytes thực tế (JPEG/PNG/WebP/SVG) cho mọi tệp ảnh dự án `published`, tránh tái diễn lỗi corrupt `.jpg` như hiện nay.
