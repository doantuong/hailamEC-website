# HAILAM E&C — PHASE 12J PROGRESS

**Cập nhật:** 2026-12-26  
**Trạng thái hiện tại:** `PHASE 12J.3-R2 DONE — READY FOR PHASE 12J FINAL REVIEW`  
**Tiền đề:** Phase 12J.0 (`READ/WRITE/DELETE PASS`), Phase 12J.1 (Corporate Introduction Rev.01 VI/EN), Phase 12J.2 (Premium Corporate About Section), Phase 12J.2-R1 (`R1-B` & `R1-C` PASS), Phase 12J.2-R2 (Hero SVG pointer-events fix), Phase 12J.3 (Commercial CTA & RFQ Conversion), Phase 12J.3-R1 (Critical CSS Loading — đã được independent Chromium QA xác nhận PASS khi JS bật), Phase 12H.3 và Phase 12I.6A đã hoàn tất.

## Checkpoint triển khai
| Giai đoạn | Hạng mục | Trạng thái |
|---|---|---|
| **12J.0** | Workspace Recovery & Source Inspection | `DONE` |
| **12J.1** | Corporate Introduction & Brand Positioning Rev.01 — Bilingual Content Implementation (`#about` trên `index.html`, `vi/index.html`, `en/index.html`) | `DONE` |
| **12J.2** | Premium Corporate About Section — Two Strategic Business Pillars (Desktop, Tablet & Mobile UI/UX) | `DONE` |
| **12J.2-R1** | Independent Chromium QA — Bug Fixes (`R1-B` PASS, `R1-C` PASS, `R1-A` cần R2) | `DONE` |
| **12J.2-R2** | Final Hero Play/Pause Pointer Event CSS Fix (`[data-hl-hero-toggle] svg, [data-hl-hero-toggle] svg *`) | `DONE — CHỜ XÁC MINH CHROMIUM HERO` |
| **12J.3** | Commercial CTA & RFQ Conversion — Two Strategic Business Pillars (xóa `.about-cta-box` cũ, 2 CTA thương mại VI/EN) | `DONE` |
| **12J.3-R1** | Critical CSS Loading & Preview Recovery (4 stylesheet `<link>` trong `<head>`, gỡ import CSS trùng lặp ở `index.tsx`) | `DONE — CHROMIUM QA PASS (JS ON)` |
| **12J.3-R2** | Mobile `<noscript>` Navigation Overflow Fix (`display: contents !important` & `#primary-navigation.main-nav` full-width wrap trong `<noscript>`) | `DONE — READY FOR PHASE 12J FINAL REVIEW` |

## Tệp đã chỉnh sửa (Phase 12J.1)
- `index.html` (chỉ thay nội dung giới thiệu doanh nghiệp & 2 Business Pillars bên trong `<section id="about" class="section">`)
- `vi/index.html` (đồng nhất từng byte với `index.html`)
- `en/index.html` (chỉ thay tiêu đề `About Hải Lam E&C`, nội dung giới thiệu doanh nghiệp & 2 Business Pillars bên trong `<section id="about" class="section">`)

## Tệp đã chỉnh sửa (Phase 12J.2)
- `index.html` (cập nhật markup `<section id="about" class="section hl-about">` với `.hl-about-overview`, 2 card `.hl-about-pillar` kèm inline SVG `48×48` và chỉ số `01`/`02`, cập nhật `alt` ảnh thực tế loại bỏ `HAILAMEC`)
- `vi/index.html` (đồng nhất từng byte với `index.html`)
- `en/index.html` (cấu trúc đối xứng tiếng Anh, cập nhật `alt` ảnh thực tế loại bỏ `HAILAMEC`, giữ nguyên nội dung Rev.01 đã duyệt)
- `index.css` (chỉ bổ sung thêm block CSS cô lập `#about.hl-about` dài `4,201` bytes ở cuối tệp; giữ nguyên 100% phần CSS cũ trước đó)
- `docs/PHASE12J_PROGRESS.md` (cập nhật checkpoint Phase 12J.2)

## Tệp đã chỉnh sửa (Phase 12J.2-R1)
- `src/hero/hero-slider.ts` (`R1-A`: sửa resume Pause/Play, thêm `pruneStaleInteractionState()` & `isHeroActuallyInViewport()`, reset `hoveredControls` / `focusInside` / `elapsedMs` khi explicit Play, dọn `fallbackTimerId` trong `loadSlideImage`)
- `src/hero/hero-slider.test.ts` (`R1-A`: thêm 3 test hồi quy xác định cho chu kỳ Pause/Play lặp lại, loại bỏ `:hover` cũ, và dọn timer fallback tải ảnh)
- `src/navigation/floating-contact-visibility.ts` (`R1-B`: mở rộng bảo vệ va chạm sang `#about.hl-about` cho `.hl-about-pillar-title`, `.hl-about-pillar-description`, `.about-cta-box a`, và `.hl-about-pillar-cta` tương lai bằng `getClientRects()` / `getBoundingClientRect()`, giữ nguyên Mobile Drawer priority, open-menu/focus safety, rAF coalescing, passive listeners và cleanup observers)
- `src/navigation/floating-contact-visibility.test.ts` (`R1-B`: thêm 2 test hồi quy kiểm tra line-box rects và bảo vệ mô tả Pillar 01 trên mobile không ẩn thừa)
- `index.css` (`R1-C`: xóa block legacy `@media (max-width: 768px) { .about-feature-img { height: 280px !important; box-shadow: 8px 8px 0 var(--primary) !important; } }` — không thêm `!important` mới)
- `src/about/about-section.test.ts` (`R1-C`: kiểm tra không còn `!important` trên `box-shadow`/`height` của `.about-feature-img`)
- `docs/PHASE12J_PROGRESS.md` (cập nhật Phase 12J.2-R1)

## Tệp đã tạo
- `docs/PHASE12J_PROGRESS.md` (Phase 12J.1)
- `src/about/about-section.test.ts` (Phase 12J.2 — kiểm thử hồi quy song ngữ `#about`, SVG nội tuyến, `alt`, CTA, stats và phạm vi cô lập của CSS)

## Thay đổi giao diện & cấu trúc (Phase 12J.2)
- Bố cục `#about.hl-about` dùng 2 phần rõ ràng:
  1. `.hl-about-overview`: 1 cột trên mobile/tablet (`< 1024px`), 2 cột cân bằng `minmax(0, 1fr) minmax(0, 1fr)` trên desktop (`>= 1024px`, gap `48px` / `56px` từ `1200px`). Bên trái là tiêu đề `H2` (gạch chân đơn sắc `#2F7D62`, `56px × 3px`) và đoạn `.hl-about-intro` (`max-width: 58ch`). Bên phải là ảnh gốc `photo-1581092160562-40aa08e78837` bỏ bóng đổ lệch cũ (`box-shadow: none`), chuẩn tỷ lệ `aspect-ratio: 16 / 10`, bo góc `8px`, viền `#DCE6E2`.
  2. `.hl-about-pillars`: 1 cột trên mobile (`< 768px`), 2 cột bằng nhau & bằng chiều cao (`align-items: stretch`, `height: 100%`) từ `>= 768px`. Mỗi thẻ `.hl-about-pillar` nền `#F1F6F4`, viền `#DCE6E2`, nhấn đỉnh `3px solid #2F7D62`, icon SVG outline `viewBox="0 0 48 48"` màu `#2F7D62` (`aria-hidden="true"`, `focusable="false"`), chỉ số `01`/`02` dùng `tabular-nums`, tiêu đề `<h3>` và mô tả `<p>`. Không có nút CTA, không `cursor: pointer`, không hiệu ứng hover nâng thẻ.
- **Bảo toàn nguyên trạng:** `.about-cta-box` (4 liên kết `#contact`, `#services`, `#projects`, `#technical` khớp sau chuẩn hóa khoảng trắng thụt lề) và `.stats-grid` (`12+`, `15+`, `10`, `IEC / TCVN` khớp byte-for-byte). Toàn bộ nội dung ngoài `#about` và Hero HTML giữ nguyên byte-for-byte trên cả 3 trang chủ.
- **Chuẩn hóa `alt` ảnh (Phase 12J.2):** Thay thế chuỗi `HAILAMEC` cũ bằng mô tả đúng nội dung ảnh thực tế (song ngữ VI/EN). Hiện có `0` chuỗi `HAILAMEC` bên trong `#about` trên cả 3 trang chủ.

## Chênh lệch dung lượng bundle (Phase 12J.2 → Phase 12J.2-R1)
| Tệp đầu ra | Phase 12J.2 | Phase 12J.2-R1 | Chênh lệch |
|---|---|---|---|
| `dist/assets/index-*.css` | `158,161` B (`27.37 kB` gzip) | `158,073` B (`27.35 kB` gzip) | `-88` B (`-0.02 kB` gzip) |
| `dist/assets/index-*.js` | `68,351` B (`21.38 kB` gzip) | `69,448` B (`21.73 kB` gzip) | `+1,097` B (`+0.35 kB` gzip) |
| `dist/assets/FloatingContact-*.js` | `12,058` B (`4.40 kB` gzip) | `12,841` B (`4.61 kB` gzip) | `+783` B (`+0.21 kB` gzip) |

## Kết quả xác minh (Phase 12J.2-R1)
- **Hero Slider test (`src/hero/hero-slider.test.ts`):** `16/16 PASS` — chạy lặp lại **3/3 lần liên tiếp** ổn định (`0` flake).
- **Toàn bộ Unit tests (`src/**/*.test.{ts,tsx}`):** `32/32` file test `PASS` (`0` fail).
- **TypeScript (`npx tsc --noEmit`):** Exit `2` — chỉ còn đúng `5` lỗi `TS2307` kế thừa từ Next.js (`app/layout.tsx`, `app/projects/case-study/page.tsx`, `components/Header.tsx`), `0` lỗi mới.
- **Production build (`NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`):** `PASS` (`15.69s`).
- **Baseline `dist/`:** `86` HTML, `85` sitemap URL duy nhất (`85` tổng), `12` service pages, `56` knowledge detail pages, `28` topic video `published`, `6` `ready_for_review`, `0` project production pages, `12/12` Hero WebP khớp SHA-256, `index.html === vi/index.html` (`true`) cả source lẫn `dist/`, `0` GA4 activation, `12+ | 15+ | 10 | IEC / TCVN` nguyên vẹn, không có progress bar.
- **Browser QA:** `NOT TESTED — NO_BROWSER_BINARY`.

## Tệp đã chỉnh sửa (Phase 12J.2-R2)
- `src/hero/hero-slider.css` (nối thêm rule `[data-hl-hero-toggle] svg, [data-hl-hero-toggle] svg * { pointer-events: none; }` ở cuối tệp; không dùng `!important`, không áp dụng `pointer-events: none` lên nút toggle)
- `src/hero/hero-slider.test.ts` (thêm test hồi quy CSS xác nhận `pointer-events: none;` chỉ áp dụng cho SVG và phần tử con bên trong `[data-hl-hero-toggle]`)
- `docs/PHASE12J_PROGRESS.md` (cập nhật checkpoint Phase 12J.2-R2)

## Kết quả xác minh (Phase 12J.2-R2)
- **Protected files (SHA-256):** `21/21` tệp khớp 100% (`src/hero/hero-slider.ts`, `index.html`, `vi/index.html`, `en/index.html`, `index.css`, `components/FloatingContact.tsx`, `src/navigation/floating-contact-visibility.ts`, `12/12` `public/hero/*.webp`, `package.json`, `package-lock.json`).
- **Hero Slider test (`src/hero/hero-slider.test.ts`):** `17/17 PASS`.
- **Toàn bộ Unit tests (`src/**/*.test.{ts,tsx}`):** `32/32` file test `PASS` (`0` fail).
- **TypeScript (`npx tsc --noEmit`):** Exit `2` — chỉ còn đúng `5` lỗi `TS2307` kế thừa từ Next.js (`app/layout.tsx`, `app/projects/case-study/page.tsx`, `components/Header.tsx`), `0` lỗi mới.
- **Production build (`NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`):** `PASS` (`15.48s`).
- **Dung lượng bundle:** `dist/assets/index-JIkf95zf.css` `158,147` B (`27.36 kB` gzip, `+74` B so với R1), `dist/assets/index-6D0rVp87.js` `69,448` B (`21.73 kB` gzip, `+0` B), `dist/assets/FloatingContact-PpHSwxXT.js` `12,841` B (`4.61 kB` gzip, `+0` B).
- **Baseline `dist/`:** `86` HTML, `85` sitemap URL duy nhất (`85` tổng), `12/12` Hero WebP khớp SHA-256, `dist/index.html === dist/vi/index.html` (`true`), `0` GA4 HTML hits.
- **Browser QA:** `NOT TESTED — NO_BROWSER_BINARY`.
- **Tồn đọng (khi kết thúc R2):** Dừng sau Phase 12J.2-R2 chờ xác minh Hero cuối cùng trên Chromium.

## Tệp đã chỉnh sửa & tạo mới (Phase 12J.3)
- `index.html` & `vi/index.html` (đồng nhất từng byte: thêm 2 CTA thương mại trong Pillar 01/02 kèm SVG mũi tên `20×20` nội tuyến, xóa hoàn toàn `.about-cta-box` cũ bên trong `#about`)
- `en/index.html` (đối xứng tiếng Anh: thêm 2 CTA thương mại trong Pillar 01/02 kèm SVG mũi tên `20×20` nội tuyến, xóa hoàn toàn `.about-cta-box` cũ bên trong `#about`)
- `index.css` (xóa các rule legacy `#about .about-cta-box`, `#about .about-cta-title`, `#about .about-cta-list` và `#about.hl-about .about-cta-box`; thêm `margin: 0 0 24px` cho `.hl-about-pillar-description`; bổ sung CSS cô lập cho `.hl-about-pillar-cta`, `--project`, `--outsourcing`, `.hl-about-pillar-cta-icon`, `focus-visible` và `@media (prefers-reduced-motion: reduce)`)
- `src/about/about-section.test.ts` (cập nhật kiểm thử Phase 12J.3: xác nhận `.about-cta-*` đã bị gỡ khỏi `#about` và `index.css`, kiểm tra đúng 1 thẻ `<a>` thương mại/trụ cột, SVG mũi tên hợp lệ, nhãn & href VI/EN chính xác)
- `src/about/about-commercial-cta.test.ts` (tạo mới: kiểm tra RFQ query prefill, parity `<option value="Global Remote Engineering / BIM">`, chuyển ngôn ngữ hai chiều không nhân đôi query, selector bảo vệ của Floating Contact, màu sắc/kích thước/wrapping/reduced-motion của CSS CTA, bảo toàn rule Hero R2)
- `src/projects/capabilities-ui.test.tsx` (cập nhật tối thiểu 2 assertion lỗi thời vốn trỏ tới `.about-cta-box` cũ ở dòng 198 & 208; giữ nguyên toàn bộ kiểm tra nav, footer và `#projects`)
- `docs/PHASE12J_PROGRESS.md` (cập nhật checkpoint Phase 12J.3)

## Hành trình CTA thương mại (Phase 12J.3)
| Trụ cột | Ngôn ngữ | Nhãn hiển thị | `href` | `data-hl-about-cta` | Màu nền / Hover / Active |
|---|---|---|---|---|---|
| **01 — Project** | VI (`index.html`, `vi/index.html`) | `Trao đổi về dự án công nghiệp` | `/vi/#contact` | `industrial-project` | `#0F2420` / `#16483B` / `#0A1A17` |
| **01 — Project** | EN (`en/index.html`) | `Discuss an industrial project` | `/en/#contact` | `industrial-project` | `#0F2420` / `#16483B` / `#0A1A17` |
| **02 — Outsourcing (RFQ)** | VI (`index.html`, `vi/index.html`) | `Yêu cầu báo giá hồ sơ I&C` | `/vi/?service=engineering-outsourcing&intent=quote#contact` | `engineering-outsourcing` | `#C81010` / `#A90D0D` / `#8E0B0B` |
| **02 — Outsourcing (RFQ)** | EN (`en/index.html`) | `Request an engineering outsourcing quote` | `/en/?service=engineering-outsourcing&intent=quote#contact` | `engineering-outsourcing` | `#C81010` / `#A90D0D` / `#8E0B0B` |

- **Ghi chú:** `.about-cta-box a` vẫn được giữ lại có chủ đích trong `ABOUT_PROTECTED_SELECTORS` (`src/navigation/floating-contact-visibility.ts`) cùng với `.hl-about-pillar-cta` (tệp được bảo vệ, không chỉnh sửa). Các section đích (`#contact`, `#services`, `#projects`, `#technical`), section `#cta` riêng biệt và toàn bộ liên kết Header/Footer đều giữ nguyên 100%.

## Chênh lệch dung lượng bundle (Phase 12J.2-R2 → Phase 12J.3)
| Tệp đầu ra | Phase 12J.2-R2 | Phase 12J.3 | Chênh lệch |
|---|---|---|---|
| `dist/assets/index-*.css` | `158,147` B (`27.36 kB` gzip) | `159,346` B (`27.57 kB` gzip) | `+1,199` B (`+0.21 kB` gzip) |
| `dist/assets/index-*.js` | `69,448` B (`21.73 kB` gzip) | `69,448` B (`21.73 kB` gzip) | `0` B (`0.00 kB` gzip) |
| `dist/assets/FloatingContact-*.js` | `12,841` B (`4.61 kB` gzip) | `12,841` B (`4.61 kB` gzip) | `0` B (`0.00 kB` gzip) |
| `dist/index.html` & `dist/vi/index.html` | `136.12 kB` (`25.48 kB` gzip) | `136,581` B (`25.42 kB` gzip) | `+0.46 kB` (`-0.06 kB` gzip) |
| `dist/en/index.html` | `132.06 kB` (`24.17 kB` gzip) | `132,612` B (`24.11 kB` gzip) | `+0.55 kB` (`-0.06 kB` gzip) |

## Kết quả xác minh (Phase 12J.3)
- **Protected & Hero SHA-256:** `16/16` tệp Hero (`src/hero/*`, `public/hero/*.webp`) và `13/13` tệp bảo vệ (`contactForm.ts`, `navigation-links.ts`, `language-switcher.ts`, `floating-contact-visibility.ts`, `FloatingContact.tsx`, `index.tsx`, `package.json`, `package-lock.json`, `vite.config.ts`, `public/robots.txt`, `public/sitemap.xml`, `.github/workflows/deploy.yml`, `content/video-catalog.csv`) khớp `100%`.
- **Đối chiếu HTML ngoài `#about`:** `index.html`, `vi/index.html`, `en/index.html` đồng nhất tuyệt đối ngoài `#about`; Hero HTML và `.stats-grid` khớp nguyên bản; `index.html === vi/index.html` cả source lẫn `dist/`.
- **Toàn bộ Unit tests (`src/**/*.test.{ts,tsx}`):** `33/33` file test `PASS` (`0` fail).
- **TypeScript (`npx tsc --noEmit`):** Exit `2` — chỉ còn đúng `5` lỗi `TS2307` kế thừa từ Next.js (`app/layout.tsx`, `app/projects/case-study/page.tsx`, `components/Header.tsx`), `0` lỗi mới.
- **Production build (`NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`):** `PASS` (`9.92s`).
- **Baseline `dist/`:** `86` HTML, `85` sitemap URL duy nhất (`85` tổng), `12` service pages, `56` knowledge detail pages, `28` video `published`, `6` `ready_for_review`, `0` project pages, `12/12` Hero WebP khớp SHA-256, `0` GA4 HTML hits, `0` `.about-cta-*` trong HTML/CSS build, `0` `HAILAMEC` / `Rev.01` trong `#about`, giữ nguyên `<option value="Global Remote Engineering / BIM">` và rule Hero R2 SVG `pointer-events: none`.
- **Browser QA:** `NOT TESTED — NO_BROWSER_BINARY`.
- **Rollback Phase 12J.3:** Khôi phục `#about` về trạng thái cuối Phase 12J.2 (bỏ 2 thẻ `<a class="hl-about-pillar-cta ...">`, đặt lại `.about-cta-box` cũ), hoàn nguyên block CSS `.about-cta-*` và gỡ các rule `.hl-about-pillar-cta*` trong `index.css`, hoàn nguyên 3 file test (`src/about/about-section.test.ts`, xóa `src/about/about-commercial-cta.test.ts`, hoàn nguyên 2 dòng ở `src/projects/capabilities-ui.test.tsx`), rồi chạy lại build.

## Phase 12J.3-R1 (Critical CSS Loading & Preview Recovery)
- Chuyển 3 stylesheet `/src/hero/hero-slider.css`, `/src/navigation/navigation.css`, `/src/navigation/mobile-drawer.css` từ `import` trong `index.tsx` sang `<link rel="stylesheet">` trong `<head>` của `index.html`, `vi/index.html`, `en/index.html` theo đúng thứ tự sau `/index.css`.
- Gỡ 3 import CSS tương ứng khỏi `index.tsx`; cập nhật `src/navigation/mobile-drawer.test.ts`.
- Independent Chromium QA đã xác nhận Phase 12J.3-R1 hoạt động đúng khi JavaScript bật; chỉ còn lỗi tràn ngang mobile khi JavaScript tắt (`320px → 1007px`, `390px → 1078px`, `768px → 1103px` trên trang EN).

## Phase 12J.3-R2 (Mobile `<noscript>` Navigation Overflow Fix)
- **Tệp chỉnh sửa:** `index.html`, `vi/index.html` (đồng nhất từng byte), `en/index.html`, `src/navigation/mobile-drawer.test.ts`, `docs/PHASE12J_PROGRESS.md`.
- **Nguyên nhân:** Trong fallback `<noscript>`, `#primary-navigation` nằm trong `.header-controls.hl-nav-actions` (giữ flex row) khiến danh sách liên kết không xuống dòng theo chiều rộng viewport `< 1200px`.
- **Bản sửa (chỉ bên trong `<noscript><style>@media (max-width: 1199px){...}</style></noscript>`):**
  - `.hl-site-header .header-controls.hl-nav-actions { display: contents !important; }`
  - `.hl-site-header #primary-navigation.main-nav { flex: 0 0 100%; flex-wrap: wrap !important; justify-content: flex-start; max-height: none; visibility: visible; opacity: 1; pointer-events: auto; transform: none; }`
  - Giữ nguyên toàn bộ rule fallback hiện hữu, DOM Header, breakpoint `1200px`, 7 liên kết dự phòng và không dùng `overflow-x: hidden`/`clip`.
- **Rollback Phase 12J.3-R2:** Xóa đúng 2 rule vừa chèn ở đầu `@media (max-width: 1199px)` bên trong `<noscript><style>` của `index.html`, `vi/index.html`, `en/index.html`, hoàn nguyên test mới ở cuối `src/navigation/mobile-drawer.test.ts` và build lại.


