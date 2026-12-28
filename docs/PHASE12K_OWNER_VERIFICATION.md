# HẢI LAM E&C — PHASE 12K OWNER VERIFICATION GUIDE

Tài liệu này hướng dẫn chủ sở hữu tự kiểm chứng độc lập bản Release Candidate **Phase 12K-FINAL** trên máy cục bộ bằng **Chromium** và gói mã nguồn sạch `HAILAM-PHASE12K-FINAL-SOURCE-R01.zip`.

---

## 1. Xác minh toàn vẹn & build lại từ Clean Source ZIP

1. Giải nén `HAILAM-PHASE12K-FINAL-SOURCE-R01.zip` vào một thư mục mới (ví dụ `hailam-rc01-verify`).
2. Mở terminal trong thư mục vừa giải nén và kiểm tra không có `node_modules/`, `dist/`, `.env`, `.git/` tồn dư:
   ```bash
   ls -la
   ```
3. Cài đặt dependencies sạch theo `package-lock.json` và sinh project preview:
   ```bash
   npm ci
   npm run preview:projects
   ```
4. Chạy build production (tắt GA4 để kiểm tra an toàn trước):
   ```bash
   NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build
   ```
5. Chạy toàn bộ `46` test suites tự động (không yêu cầu thư mục `/tmp/` bên ngoài):
   ```bash
   for f in $(find src -name '*.test.ts' -o -name '*.test.tsx' | sort); do npx tsx "$f" || exit 1; done
   ```
   **Kỳ vọng:** `46/46` suite đều in `PASS`, exit code `0`.

---

## 2. Chạy server Preview cục bộ để kiểm tra bằng Chromium

Khởi động preview bản build production `dist/`:
```bash
npx vite preview --port 4173 --strictPort
```
Mở Chromium / Chrome DevTools (`F12` → tab **Console** + **Network** + **Device Toolbar**) tại `http://localhost:4173/`.

---

## 3. Các kịch bản Chromium QA trọng tâm cần kiểm tra

### 3.1. Xác nhận lỗi RFQ `12K.5C.2-R1` đã được khắc phục hoàn toàn
1. Truy cập:
   `http://localhost:4173/vi/?service=environmental-monitoring&intent=quote#contact`
2. Xác nhận ô dịch vụ hiển thị `Quan trắc môi trường CEMS/WQMS` và ô nội dung có sẵn 5 gạch đầu dòng gợi ý CEMS/WQMS.
3. Đổi `<select id="rfq-service">` sang **`Kỹ thuật điện công nghiệp`**:
   - **Đạt:** Ô nội dung tự động cập nhật sang mẫu gợi ý Kỹ thuật điện công nghiệp (không còn CEMS/WQMS).
4. Nhập thông tin liên hệ hợp lệ, bấm nút Tạo bản nháp / Sao chép nội dung:
   - **Đạt:** Cả `Subject` và `Body` của bản nháp email đều mang dịch vụ `Kỹ thuật điện công nghiệp`, tiếng Việt có dấu đầy đủ, email đích là `info@hailamec.com`.
5. Lặp lại trên bản tiếng Anh:
   `http://localhost:4173/en/?service=environmental-monitoring&intent=quote#contact` → đổi sang **`Industrial Electrical Engineering`**.
6. **Kiểm tra bảo vệ dữ liệu người dùng:** Tải lại URL prefill, gõ hoặc dán (`Ctrl+V`) thêm 1 dòng ghi chú vào textarea, sau đó đổi dịch vụ khác → nội dung bạn vừa nhập **không bị ghi đè hay xóa mất**.
7. **Kiểm tra dịch vụ phụ:** Tải lại URL prefill (chưa sửa textarea), chọn `Bảo trì định kỳ` → template CEMS tự xóa sạch; chọn lại `Đo lường & Điều khiển (I&C)` → template I&C quay trở lại theo đúng intent ban đầu.

### 3.2. Kiểm tra Responsive & Điều hướng (Desktop + Mobile)
Kiểm tra các khung hình `320×568`, `390×844`, `768×1024`, `1440×900` trên:
- `/`, `/vi/`, `/en/`
- `/vi/services/instrumentation-control/` và `/en/services/industrial-electrical/`
- `/vi/knowledge/` và `/vi/tools/`

Xác nhận:
- `document.documentElement.scrollWidth <= window.innerWidth` (**zero horizontal overflow**).
- Mega Menu (Desktop) và Mobile Drawer (`320px/390px`) mở/đóng mượt, không bị che khuất bởi Floating Contact.
- Hero Slider tự chuyển slide mỗi `3` giây (`01 / 06` → `06 / 06`), nút Pause/Play dừng và chạy lại bình thường.
- Bảng mẫu trong `#sample-document` trên trang dịch vụ có gợi ý vuốt ngang ở mobile và tự ẩn khi mở Print Preview (`Ctrl+P`).

### 3.3. Kiểm tra bảo mật, Analytics & Console
- Tab **Console**: **`0` lỗi đỏ / uncaught error**.
- Tab **Network**: tất cả ảnh `/hero/*.webp`, CSS, JS trả `200`; **`0` request** tới `googletagmanager.com` hoặc `google-analytics.com` khi `VITE_GA4_MEASUREMENT_ID=DISABLED`.
- Mở DevTools kiểm tra link toàn site: không có link nội bộ đi tới `/projects/` trên bản production.
- Nếu muốn xem thử bản **Project Preview** nội bộ (`18` trang có `noindex`), chạy:
  ```bash
  npx vite preview --outDir dist-project-preview --port 4174 --strictPort
  ```
  (hoặc kiểm tra trực tiếp thư mục `dist-project-preview/` trên web server cục bộ).
