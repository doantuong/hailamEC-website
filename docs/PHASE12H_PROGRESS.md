# HAILAM E&C — PHASE 12H PROGRESS

**Khởi tạo:** 2026-12-24  
**Trạng thái hiện tại:** `DONE — PHASE 12H.2 READY FOR VISUAL REVIEW`  
**Tiền đề:** Phase 12H.0 đã hoàn tất (`12/12` tệp WebP gốc đã được xác minh trong `public/hero/`).

## Yêu cầu đã phê duyệt
- Thay thế Hero Banner tĩnh bằng **Hero Slider 6 slide song ngữ** trên `index.html`, `vi/index.html`, `en/index.html`, giữ nguyên `#hero`, header trắng, logo, điều hướng, chuyển ngôn ngữ và `FloatingContact`.
- Mỗi slide có ảnh nền riêng (desktop ≥ `768px` / mobile ≤ `767px`), nhãn chuyên mục mint, tiêu đề (Slide 01 là `<h1>` duy nhất), mô tả, CTA RFQ đỏ `#C81010` và CTA dịch vụ phụ.
- Tích hợp RFQ chuẩn qua `/{lang}/?service={slug}&intent={intent}#contact` (trang gốc dùng `/vi/`), không sửa `src/utils/contactForm.ts`, không bật GA4, không thêm event tracking.
- Tự động chuyển `3000ms` (Phase 12H.1), crossfade `600ms`, zoom nền `scale(1.00) -> scale(1.03)` (`3000ms`), không tạm dừng khi hover ảnh nền/nội dung thông thường (chỉ tạm dừng khi tương tác CTA/nút điều khiển, keyboard focus, `document.hidden`, ngoài viewport, Pause thủ công hoặc `prefers-reduced-motion`).
- Loại bỏ hoàn toàn thanh tiến trình ngang `.hl-hero-progress` (Phase 12H.2), giữ nguyên bộ đếm `01 / 06` bên trái và nhóm nút điều khiển bên phải.
- Tải ảnh tối ưu: Slide 01 `loading="eager"` + `fetchpriority="high"` + preload responsive loại trừ nhau; Slide 02–06 tải tiến bộ (`img.decode()`).
- Giữ nguyên tài nguyên bảo vệ (`package.json`, `vite.config.ts`, `tsconfig.json`, `sitemap.xml`, `robots.txt`, `contactForm.ts`, `analytics.ts`, `src/projects/`, `src/services/`, `src/knowledge/`, `src/engineering/`, `video-catalog.csv`).

## Checkpoint triển khai
| Bước | Công việc | Trạng thái |
|---|---|---|
| **12H.0** | Import & verify 12 approved WebP assets in `public/hero/` | `DONE` (`12/12` verified) |
| **12H.1** | Khởi tạo `docs/PHASE12H_PROGRESS.md` & kiểm tra xung đột CSS/HTML | `DONE` |
| **12H.2** | Xây dựng `src/hero/hero-types.ts`, `src/hero/hero-slider.css`, `src/hero/hero-slider.ts` | `DONE` |
| **12H.3** | Cập nhật `index.html`, `vi/index.html`, `en/index.html`, `index.tsx`, `index.css` | `DONE` |
| **12H.4** | Tạo và chạy `src/hero/hero-slider.test.ts` + toàn bộ test hiện hữu | `DONE` (`24/24` PASS, `8/8` Hero tests PASS) |
| **12H.5** | Chạy `tsc --noEmit`, production build, `preview:projects`, xác minh integrity ảnh | `DONE` (`0` new TS errors, `86` HTML, `85` URLs, `12/12` WebP match, `18` preview HTML; Browser QA: `NOT TESTED — NO_BROWSER_BINARY`) |
| **12H.6** | Hoàn thiện `docs/PHASE12H_RELEASE_REPORT.md` và báo cáo nghiệm thu | `DONE` |
| **12H.1 (Autoplay Opt)** | Tối ưu autoplay `3000ms`, crossfade `600ms`, Ken Burns `3000ms` (`1.00 -> 1.03`), hover chỉ pause trên CTA/controls, `:focus-visible`-aware focus pause, bổ sung test loop/hover/decode | `DONE` (`24/24` PASS, `11/11` Hero tests PASS, `0` new TS errors, `86` HTML, `85` URLs, `12/12` WebP match; Browser QA: `NOT TESTED — NO_BROWSER_BINARY`) |
| **12H.2 (No Progress Bar)** | Loại bỏ hoàn toàn `.hl-hero-progress`, `.hl-hero-progress-fill`, `data-hl-hero-progress-fill`, `progressFill`, `progressRafId`, `updateProgressBar`, `scheduleProgressFrame`, rAF/cAF; căn phải `.hl-hero-ctrl-buttons` bằng `margin-inline-start: auto`; thêm regression test | `DONE` (`24/24` PASS, `12/12` Hero tests PASS, `0` new TS errors, `86` HTML, `85` URLs, `12/12` WebP match; Browser QA: `NOT TESTED — NO_BROWSER_BINARY`) |
