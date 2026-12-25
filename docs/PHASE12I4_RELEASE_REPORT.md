# HAILAM E&C — PHASE 12I.4-R1 RELEASE REPORT

**Ngày cập nhật:** 2026-12-25  
**Phạm vi:** Vá 2 lỗi đã được xác nhận bằng Chromium sau Phase 12I.4.2 (không thiết kế lại Desktop Mega Menu hoặc Mobile Drawer; chưa bắt đầu Phase 12I.5).  
**FINAL STATUS:** `A. READY FOR INDEPENDENT BROWSER RE-TEST`

---

## 1. Bug R1-A — Mobile Top Bar Horizontal Overflow (`< 1200px`)

### Nguyên nhân gốc
Trong `src/navigation/navigation.css`, rule ẩn các phần tử phụ trên mobile (`.hl-topbar .hl-topbar-social`, `.hl-topbar .hl-topbar-hours`, `.hl-topbar .top-bar-sep`, specificity `(0,2,0)`) nằm **trước** rule `.hl-topbar .contact-item { display: inline-flex; }` (cùng specificity `(0,2,0)`). Do đó TikTok, Facebook và Giờ làm việc vẫn hiển thị dưới `1200px`, gây tràn ngang (`320px`, `390px`, `768px`).

### Thay đổi CSS (trước / sau)
- **Trước:** Rule ẩn nằm phía trên `.hl-topbar .contact-item` với specificity `(0,2,0)`.
- **Sau** (`src/navigation/navigation.css`, dòng 665–670, nằm **sau** `.hl-topbar .contact-item`, không dùng `!important`, không dùng `overflow-x: hidden`):
```css
/* Higher specificity + later source order ensures social, hours, and separators stay hidden < 1200px */
.hl-topbar .contact-item.hl-topbar-social,
.hl-topbar .contact-item.hl-topbar-hours,
.hl-topbar .hl-topbar-inner .top-bar-sep {
  display: none;
}
```
- HTML DOM của TikTok, Facebook, Giờ làm việc và desktop `>= 1200px` được giữ nguyên 100%.
- Tại `< 360px` (`320px`), email thu gọn thành icon có `aria-label="info@hailamec.com"` và hotline vẫn hiển thị đầy đủ; tại `390px`–`1199px`, cả email lẫn hotline hiển thị đầy đủ.
- Đã xác nhận trong CSS bundle sau build (`dist/assets/index-B1_2o5ai.css`): `iContact=142620 < iHideSocial=142822 < iHideHours=142864 < iHideSep=142905` (`hideAfterContact: true`).

---

## 2. Bug R1-B — Floating Contact & Hero Slider Collision

### Kiến trúc giải pháp (`src/navigation/floating-contact-visibility.ts` & `components/FloatingContact.tsx`)
- Chỉ kích hoạt khi trang có `#hero.hl-hero` (trang con không bị ảnh hưởng).
- So khớp `getBoundingClientRect()` của **nút toggle** (`button[aria-controls="floating-contact-menu"]`, không đo cả wrapper) với các vùng bảo vệ đang hiển thị của Hero: `.hl-hero-nav`, `.hl-hero-tabs`, `.hl-hero-tab`, `.hl-hero-ctrl-row`, `.hl-hero-ctrl-buttons`, `.hl-hero-ctrl-btn`, và CTA của **slide đang active** (bỏ qua slide có `aria-hidden="true"`, `inert`, không có `is-active`, hoặc `display:none`/`visibility:hidden`).
- Biên an toàn `HERO_COLLISION_SAFETY_MARGIN_PX = 12` trên cả 2 trục X/Y.
- Ưu tiên tuyệt đối:
  1. `html.hl-mobile-drawer-open` (Mobile Drawer) → luôn ẩn Floating Contact (giữ rule CSS trong `src/navigation/mobile-drawer.css`).
  2. Menu liên hệ đang mở hoặc đang giữ focus bên trong → không tự động ẩn hay làm mất focus; tính lại ngay khi đóng/blur.
  3. Va chạm Hero → ẩn giữ nguyên hình học (`opacity-0 invisible pointer-events-none` + `inert` + `aria-hidden="true"` + `tabIndex={-1}` + `data-hl-fc-hidden="true"`, fade `200ms`, `motion-reduce:transition-none`). Không dùng `display: none`, không dịch chuyển offscreen, không đổi wrapper sang `pointer-events: auto`.
- Dùng `IntersectionObserver`, `ResizeObserver`, `MutationObserver` (scoped trên `#hero` và `<html> class`), listener passive (`scroll`, `resize`, `orientationchange`, `visualViewport`) và gom bằng một `requestAnimationFrame` duy nhất (không `setInterval`, không vòng `rAF` vô hạn). Hỗ trợ idempotent init và `destroy()` dọn sạch toàn bộ.
- Đã đồng bộ `inert` theo `toggleHidden` (`hiddenForHero && !isOpen`) trong `components/FloatingContact.tsx` để tránh lệch trạng thái giữa frame mở menu.

---

## 3. Tệp tạo mới / chỉnh sửa
- **Tạo mới:**
  - `src/navigation/floating-contact-visibility.ts`
  - `src/navigation/floating-contact-visibility.test.ts`
  - `docs/PHASE12I4_RELEASE_REPORT.md`
- **Chỉnh sửa:**
  - `src/navigation/navigation.css`
  - `src/navigation/navigation.test.ts`
  - `components/FloatingContact.tsx`
  - `docs/PHASE12I_PROGRESS.md`

---

## 4. Kết quả kiểm thử & build
- **Unit tests (`src/**/*.test.{ts,tsx}`):** `27/27 PASS, 0 FAIL`
  - `src/navigation/floating-contact-visibility.test.ts`: `6/6 PASS`
  - `src/navigation/navigation.test.ts`: `6/6 PASS`
  - `src/navigation/mobile-drawer.test.ts`: `6/6 PASS`
- **TypeScript (`npx tsc --noEmit`):** Exit `2` — chỉ còn đúng `5` lỗi `TS2307` kế thừa từ Next.js (`app/layout.tsx`, `app/projects/case-study/page.tsx`, `components/Header.tsx`), `0` lỗi mới.
- **Production build (`NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`):** `PASS` (`6.13s`).
- **Bundle size (so với Phase 12I.4.2):**
  - `dist/assets/index-B1_2o5ai.css`: `154.74 kB` (`26.79 kB` gzip) → `154.92 kB` (`26.83 kB` gzip) (`+0.18 kB` / `+0.04 kB` gzip)
  - `dist/assets/index-DO2eVu86.js`: `63.97 kB` (`20.06 kB` gzip) (`0.00 kB`)
  - `dist/assets/FloatingContact-DLbRsxGU.js`: `7.21 kB` (`2.67 kB` gzip) → `12.06 kB` (`4.40 kB` gzip) (`+4.85 kB` / `+1.73 kB` gzip)
  - `dist/index.html` / `dist/vi/index.html`: `135.25 kB` (`25.65 kB` gzip) (`0.00 kB`)
  - `dist/en/index.html`: `130.87 kB` (`24.24 kB` gzip) (`0.00 kB`)
- **Kiểm tra `dist/` & tài nguyên bảo vệ:**
  - `86` HTML, `85` sitemap URL duy nhất, `12` service pages, `56` knowledge detail pages, `0` project production pages
  - `12/12` `dist/hero/*.webp` khớp SHA-256 với `public/hero/*.webp`
  - `index.html === vi/index.html` (`true`) cả source lẫn `dist/`
  - Thống kê `12+`, `15+`, `10`, `IEC / TCVN` giữ nguyên
  - `0` rò rỉ `ready_for_review` / `PREVIEW_FIXTURE`, `0` mã kích hoạt GA4 trong bundle JS

---

## 5. Browser QA & giới hạn còn lại
- **Browser QA (Chromium / Playwright):** `NOT TESTED — NO_BROWSER_BINARY` (container không có binary `chromium`/`google-chrome`/`playwright`).
- **Tồn đọng:** Cần kiểm tra lại trực quan độc lập trên Chromium ở các viewport `320px`, `390×760`, `768px`, `1200×800`, `1440px` cho cả 2 bản vá R1-A và R1-B.
- **Chưa thực hiện (đúng phạm vi):** Không commit, không push, không đồng bộ GitHub, không deploy, không bắt đầu Phase 12I.5.
