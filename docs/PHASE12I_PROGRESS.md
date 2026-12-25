# HAILAM E&C — PHASE 12I PROGRESS

**Cập nhật:** 2026-12-25  
**Trạng thái hiện tại:** `READY FOR INDEPENDENT BROWSER RE-TEST (PHASE 12I.4-R1)`  
**Tiền đề:** Phase 12H.2, 12I.0, 12I.1 → 12I.3, 12I.4.0, 12I.4.1, 12I.4.2 và **12I.4-R1** đã hoàn tất (`6` Hero slides, `12/12` WebP, autoplay `3000ms`, crossfade `600ms`, không còn thanh progress ngang; Desktop Header, Mega Menu, Mobile Header, Compact Top Bar & Mobile Drawer nguyên vẹn).

## Checkpoint triển khai
| Giai đoạn | Hạng mục | Trạng thái |
|---|---|---|
| **12I.0** | Workspace Recovery & Read-Only Audit | `DONE` |
| **12I.1** | Navigation Architecture (`navigation-types.ts`, `navigation-data.ts`, `navigation-links.ts`, `navigation.test.ts`) | `DONE` |
| **12I.2** | Premium Desktop Header (`≥ 1200px`, sticky `80px`, logo `/hailam-ec-logo.png`, 5 mục sentence-case, `VI \| EN`, CTA `#C81010` → `#contact`) | `DONE` |
| **12I.3** | Desktop Mega Menu (About compact, Services 3 cột / 6 dịch vụ với I&C đầu tiên + footer strip, Knowledge 3 mục xác thực `?type=video|article`, Tools 5 công cụ xác thực route `/tools/{slug}/`) | `DONE` |
| **12I.4.0** | Workspace Recovery & Write Access Verification | `DONE` |
| **12I.4.1** | Premium Mobile Header & Compact Top Bar (`< 1200px`) | `DONE` |
| **12I.4.2** | Premium Mobile Navigation Drawer (native `<dialog>.showModal()`, 3-zone grid `auto minmax(0,1fr) auto`, 7 mục song ngữ, Accordion 1-mở, 6 dịch vụ đúng thứ tự I&C đầu tiên, 5 công cụ, Knowledge routes, Contact block đọc từ Top Bar DOM, bottom RFQ CTA `#C81010`, body scroll lock, safe-area, `<noscript>` fallback, thay thế hoàn toàn `initMobileNavigation()`) | `DONE` |
| **12I.4-R1** | Sửa lỗi overflow Mobile Top Bar (`< 1200px`) & tự động ẩn/hiện Floating Contact khi giao Hero Slider (`12px` margin, ưu tiên Mobile Drawer, an toàn open-menu/focus) | `DONE` |
| **12I.5–12I.6** | Kiểm thử nâng cao & đồng bộ trang con | `NOT STARTED` |

## Tệp đã tạo (Phase 12I.4-R1)
- `src/navigation/floating-contact-visibility.ts`
- `src/navigation/floating-contact-visibility.test.ts`
- `docs/PHASE12I4_RELEASE_REPORT.md`

## Tệp đã chỉnh sửa (Phase 12I.4-R1)
- `src/navigation/navigation.css` (tăng specificity + đưa rule ẩn `.hl-topbar .contact-item.hl-topbar-social`, `.hl-topbar .contact-item.hl-topbar-hours`, `.hl-topbar .hl-topbar-inner .top-bar-sep` xuống sau `.hl-topbar .contact-item`, không dùng `!important` hay `overflow-x: hidden`)
- `src/navigation/navigation.test.ts` (bổ sung regression check thứ tự cascade và selector specificity cho Bug R1-A)
- `components/FloatingContact.tsx` (tích hợp `initFloatingContactVisibility`, đồng bộ `inert`/`aria-hidden`/`tabIndex`/`data-hl-fc-hidden` với `toggleHidden`, fade `200ms` + `motion-reduce:transition-none`, giữ wrapper `pointer-events-none`)
- `docs/PHASE12I_PROGRESS.md`

## Tệp Phase 12I.4.2 (bảo toàn)
- Tạo: `src/navigation/mobile-drawer.ts`, `src/navigation/mobile-drawer.css`, `src/navigation/mobile-drawer.test.ts`
- Sửa: `src/navigation/navigation-types.ts`, `src/navigation/navigation-data.ts`, `index.tsx`, `index.html`, `vi/index.html`, `en/index.html`

## Không thay đổi (bảo toàn baseline)
- `src/hero/*`, `public/hero/*` (`12/12` WebP khớp SHA-256)
- `public/hailam-ec-logo.png`, `src/projects/*`, `src/services/*`, `src/knowledge/*`, `src/utils/contactForm.ts`, `src/utils/analytics.ts`, `src/engineering/formulas.ts`, `content/video-catalog.csv`, `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json`, `public/robots.txt`, `public/sitemap.xml`, `.github/workflows/deploy.yml`, `index.css`, `src/navigation/navigation-controller.ts`, `src/navigation/mobile-drawer.css`

## Kết quả xác minh (Phase 12I.4-R1)
- **Unit tests (`src/**/*.test.{ts,tsx}`):** `27/27` file test `PASS` (`0` fail), gồm `6/6` trong `floating-contact-visibility.test.ts`, `6/6` trong `navigation.test.ts`, và `6/6` trong `mobile-drawer.test.ts`.
- **TypeScript (`npx tsc --noEmit`):** Exit `2` — chỉ còn đúng `5` lỗi `TS2307` kế thừa từ Next.js (`app/layout.tsx`, `app/projects/case-study/page.tsx`, `components/Header.tsx`), `0` lỗi mới.
- **Production build (`NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`):** `PASS` (`6.13s`).
- **Baseline `dist/`:** `86` HTML, `85` sitemap URL duy nhất, `12` service pages, `56` knowledge detail pages, `0` project production pages, `12/12` `dist/hero/*.webp` khớp SHA-256, `index.html === vi/index.html` (`true`) cả source lẫn `dist/`, thống kê `12+`, `15+`, `10`, `IEC / TCVN` bảo toàn, `0` rò rỉ `ready_for_review` / `PREVIEW_FIXTURE`, `0` GA4 activation.
- **Bundle size (so với Phase 12I.4.2):**
  - CSS chính (`dist/assets/index-B1_2o5ai.css`): `154.74 kB` (`26.79 kB` gzip) → `154.92 kB` (`26.83 kB` gzip) (`+0.18 kB` / `+0.04 kB` gzip)
  - JS chính (`dist/assets/index-DO2eVu86.js`): `63.97 kB` (`20.06 kB` gzip) (`0.00 kB`)
  - `FloatingContact-DLbRsxGU.js`: `7.21 kB` (`2.67 kB` gzip) → `12.06 kB` (`4.40 kB` gzip) (`+4.85 kB` / `+1.73 kB` gzip)
  - HTML trang chủ VI (`dist/index.html` / `dist/vi/index.html`): `135.25 kB` (`25.65 kB` gzip) (`0.00 kB`)
  - HTML trang chủ EN (`dist/en/index.html`): `130.87 kB` (`24.24 kB` gzip) (`0.00 kB`)
- **Browser QA:** `NOT TESTED — NO_BROWSER_BINARY` (chờ kiểm tra lại độc lập trên Chromium thực).
- **Xem chi tiết:** `docs/PHASE12I4_RELEASE_REPORT.md`.
