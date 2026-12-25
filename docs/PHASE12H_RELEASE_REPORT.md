# HAILAM E&C — PHASE 12H RELEASE REPORT
**Cinematic 6-Slide Bilingual Hero Slider**

- **Ngày hoàn tất:** 2026-12-24
- **Phạm vi:** Thay thế Hero Banner tĩnh bằng Hero Slider 6 slide song ngữ trên `index.html`, `vi/index.html`, `en/index.html`.
- **Trạng thái nghiệm thu:** `A. READY FOR INDEPENDENT HERO SLIDER REVIEW`

---

## 1. Tệp đã tạo / chỉnh sửa

### Tạo mới
- `src/hero/hero-types.ts` (9,401 bytes, SHA-256 `811e0d36eec9`) — đặc tả 6 slide, focal point, kích thước ảnh gốc, nhãn CTA/secondary, `buildHeroPrimaryHref`, `buildHeroSecondaryHref`.
- `src/hero/hero-slider.css` (13,690 bytes, SHA-256 `a51b305240a3`) — CSS cô lập `.hl-hero-*` / `#hero.hl-hero`, gradient desktop/mobile, hiệu ứng Ken Burns 7000ms, crossfade 1000ms, stagger 75ms, responsive `≤ 767px`, `≤ 360px`, short-landscape, `prefers-reduced-motion`.
- `src/hero/hero-slider.ts` (18,939 bytes, SHA-256 `295441280aca`) — controller idempotent (`initHeroSlider`, `destroy()`), wraparound, pause/resume (giữ pause thủ công), hover/focus/hidden/`IntersectionObserver`, Left/Right keys, swipe ngang mobile, `img.decode()` lazy preload, lưu slide 1 lần qua `sessionStorage` khi đổi ngôn ngữ (`hailam_hero_lang_switch_slide`, TTL 30s).
- `src/hero/hero-slider.test.ts` (24,788 bytes, SHA-256 `0303a9fb945e`) — 8 nhóm kiểm thử tự động (spec, ảnh WebP, static HTML/SEO/LCP, CSS scoping, `sessionStorage`, runtime DOM-mock).
- `docs/PHASE12H_PROGRESS.md`
- `docs/PHASE12H_RELEASE_REPORT.md`

### Chỉnh sửa
- `index.html` (SHA-256 `a2db3e0f9924`) & `vi/index.html` (SHA-256 `a2db3e0f9924`, đồng nhất từng byte)
- `en/index.html` (SHA-256 `239e21258ac6`)
- `index.tsx` (SHA-256 `3c419d9ef912`) — import `./src/hero/hero-slider.css` và gọi `initHeroSlider()` trong `initializeAll()`.
- `index.css` (SHA-256 `a002d911f7b9`) — xoá URL ảnh nền Unsplash cũ của `#hero` (desktop + mobile `@media (max-width: 768px)`), thay bằng `background-color: #0F2420` và `#hero::after { content: none; }`.

## 2. Xác minh tệp được bảo vệ (SHA-256)
Tất cả **22/22** tệp trong baseline đối chiếu đều `OK`:
- `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json`, `.github/workflows/deploy.yml`, `public/robots.txt`, `public/sitemap.xml`, `src/utils/contactForm.ts`, `src/utils/analytics.ts`, `content/video-catalog.csv`.
- **12/12** tệp WebP trong `public/hero/` không bị thay đổi.
- `<link rel="preconnect" href="https://images.unsplash.com" crossorigin>` và ảnh Unsplash của `#about` / `.service-card` (kể cả `photo-1581091226825` ở `.service-img[data-label="Industrial Maintenance"]`) được giữ nguyên.

## 3. Tài nguyên ảnh WebP (`public/hero/` → `dist/hero/`)
- Số lượng: `12` tệp gốc (`0` thư mục lồng, `0` base64).
- Đối chiếu `cmp -s` giữa `public/hero/*.webp` và `dist/hero/*.webp`: **12/12 MATCH từng byte**.
  - Slide 01 (`2048x1152` / `960x540`): `200,456` / `84,740` bytes
  - Slide 02 (`2048x1152` / `960x540`): `103,588` / `36,084` bytes
  - Slide 03 (`2048x1152` / `960x540`): `188,114` / `60,746` bytes
  - Slide 04 (`2048x1152` / `960x540`): `250,784` / `69,126` bytes
  - Slide 05 (`2048x1152` / `960x540`): `175,538` / `59,506` bytes
  - Slide 06 (`2048x1125` / `960x527`): `254,068` / `90,948` bytes

## 4. Liên kết RFQ & SEO / Hiệu năng
- Slide 01–06 khớp 100% `ALLOWED_RFQ_SERVICE_MAP` và `ALLOWED_RFQ_INTENTS` trong `src/utils/contactForm.ts` (`/{lang}/?service={slug}&intent={intent}#contact`; root `/` dùng `/vi/`).
- Secondary CTA: Slide 01 trỏ `#services`; Slide 02–06 trỏ `/{lang}/services/{slug}/` (đều tồn tại thực tế).
- Preload responsive loại trừ nhau cho Slide 01: `(max-width: 767px)` mobile / `(min-width: 768px)` desktop, `fetchpriority="high"`.
- Đúng **1** thẻ `<h1>` duy nhất trên mỗi trang chủ (tiêu đề Slide 01); Slide 02–06 dùng `<h2>`, `aria-hidden="true"`, `inert`, `tabindex="-1"`, `data-src` / `data-srcset`.
- CSS Hero được Vite đóng gói thẳng vào `dist/assets/index-Cf0LgBx8.css` trong `<head>`, thanh điều khiển `.hl-hero-nav` ẩn mặc định khi chưa có JS và hiện khi controller gắn `.hl-hero-ready`.
- Giữ nguyên số liệu trang chủ (`12+`, `15+`, `10`, `IEC / TCVN`).

## 5. Kết quả kiểm thử & build
| Hạng mục | Kết quả |
|---|---|
| Automated test suites (`src/**/*.test.{ts,tsx}`) | **24/24 PASS** (`0` fail, bao gồm `8/8` bài kiểm thử `src/hero/hero-slider.test.ts`) |
| TypeScript (`npx tsc --noEmit`) | Exit `2` — chỉ có **5 lỗi `TS2307` kế thừa từ Next.js** (`app/layout.tsx`, `app/projects/case-study/page.tsx`, `components/Header.tsx`), **0 lỗi mới** |
| Production build (`VITE_GA4_MEASUREMENT_ID=DISABLED`) | **PASS** (`10.22s`), GA4 tắt |
| `dist/` HTML | **86** tệp |
| `dist/sitemap.xml` URLs | **85** URL duy nhất |
| Service pages (`vi`/`en`) | **12** |
| Knowledge detail pages (`vi`/`en`) | **56** |
| Published project HTML pages | **0** |
| Video catalog (`content/video-catalog.csv`) | **28** `published`, **6** `ready_for_review` |
| Isolated project preview (`npm run preview:projects`) | **PASS** — **18** HTML trong `dist-project-preview/` |
| Kiểm thử trình duyệt thực (Chromium / Playwright) | **`NOT TESTED — NO_BROWSER_BINARY`** (môi trường container không có binary Chromium/Playwright) |

## 6. Ghi chú triển khai & phạm vi
- Không cài thêm gói phụ thuộc mới.
- Không bật GA4, không thêm analytics event.
- Không commit, push, sync GitHub hay deploy.
- Bước tiếp theo đề xuất: chạy kiểm thử trực quan trên Chromium (desktop 1440px, tablet 1024px, mobile 390px/320px, reduced-motion, no-JS fallback, swipe & crossfade).
