# HAILAM E&C — PHASE 12I PROGRESS

**Cập nhật:** 2026-12-26  
**Trạng thái hiện tại:** `STATIC PASS — READY FOR INDEPENDENT CHROMIUM QA (PHASE 12I COMPLETE)`  
**Tiền đề:** Phase 12H.2, **12H.3**, 12I.0 → 12I.5, **12I.6A**, **12J.3-R1**, **12J.3-R2**, **12I.6B.1 → 12I.6B.4**, **12I.6B.5**, và **12I-FINAL** đã hoàn tất trên workspace cục bộ.

## Checkpoint triển khai
| Giai đoạn | Hạng mục | Trạng thái |
|---|---|---|
| **12I.0** | Workspace Recovery & Read-Only Audit | `DONE` |
| **12I.1** | Navigation Architecture (`navigation-types.ts`, `navigation-data.ts`, `navigation-links.ts`, `navigation.test.ts`) | `DONE` |
| **12I.2** | Premium Desktop Header (`≥ 1200px`, sticky `80px`, logo `/hailam-ec-logo.png`, 5 mục sentence-case, `VI \| EN`, CTA `#C81010` → `#contact`) | `DONE` |
| **12I.3** | Desktop Mega Menu (About compact, Services 3 cột / 6 dịch vụ với I&C đầu tiên + footer strip, Knowledge 3 mục xác thực `?type=video|article`, Tools 5 công cụ xác thực route `/tools/{slug}/`) | `DONE` |
| **12I.4.0** | Workspace Recovery & Write Access Verification | `DONE` |
| **12I.4.1** | Premium Mobile Header & Compact Top Bar (`< 1200px`) | `DONE` |
| **12I.4.2** | Premium Mobile Navigation Drawer (native `<dialog>.showModal()`, accordion, 6 dịch vụ, 5 công cụ, `<noscript>` fallback) | `DONE` |
| **12I.4-R1** | Sửa lỗi overflow Mobile Top Bar (`< 1200px`) & tự động ẩn/hiện Floating Contact khi giao Hero Slider | `DONE` |
| **12H.3** | Hero Slider Default Autoplay Fix (`manuallyPaused = false`, tách reduced-motion CSS khỏi autoplay, không kẹt khi bấm Play) | `DONE` |
| **12I.5** | Bilingual Navigation & RFQ Routing (helpers thuần, 36 trường hợp RFQ, alternate hreflang, `/tools.html`, project gating, `language-switcher.ts`, callback Mobile Drawer) | `DONE` |
| **12I.6A** | Shared Site Header Architecture (types, view-model, renderer tĩnh `renderToStaticMarkup`, CSS nền tảng cô lập, controller client dùng chung, preview cô lập 10 mẫu, 3 bộ test mới; chưa chạm production HTML) | `DONE` |
| **12I.6B.1** | Unified Services Header & Mobile Drawer (12 trang dịch vụ VI/EN, `renderSiteHeader()`, `renderSiteHeaderNoJsStyle()` có bản vá R2, 4 stylesheet `<head>`, `initSiteHeader()`) | `DONE (QA xong, fix tại R1)` |
| **12I.6B.2** | Unified Knowledge Header & Mobile Drawer (2 Hub + 56 trang bài viết VI/EN, live filter sync qua `onUrlChange`, alternate hreflang 28/28 cặp, fix self-href bài viết khi no-JS, giữ editorial preview) | `DONE (QA xong)` |
| **12I.6B.2-R1** | Sửa tràn ngang 320px CTA `#technical-guidance` trên `/vi|en/services/environmental-monitoring/` (`whitespace-nowrap` → `max-w-full whitespace-normal text-center`) | `DONE` |
| **12I.6B.3** | Unified Tools Header & Mobile Drawer (13 trang: 2 Hub + 10 Calculator VI/EN + legacy `/tools.html`, cô lập ghi sitemap mặc định html-only, live `?tool=` sync qua `onActiveToolChange`, khóa slug trên trang dedicated, giữ nguyên Print Sheet/CSV/Copy/formulas) | `DONE (QA xong, fix tại R1)` |
| **12I.6B.3-R1** | Sửa tràn ngang 320px (+5px) anchor `serviceInfo` trong `Calculators.tsx` (`whitespace-nowrap shrink-0` → `max-w-full whitespace-normal text-center`) | `DONE` |
| **12I.6B.4** | Đồng bộ Shared Header/Drawer/Language Switcher & 5 CSS `<head>` sang Portfolio & Case Study (`18` trang preview `dist-project-preview/`, giữ `PROJECT_RECORDS = []` ngoài production) | `DONE` |
| **12I.6B.5** | Kiểm thử tích hợp điều hướng toàn website (`37/37` test suites, `tsc`, 2× `npm run build`, quét `86` production + `18` preview HTML, sitemap/asset parity) | `DONE` |
| **12I-FINAL** | Tổng hợp báo cáo `docs/PHASE12I_FINAL_REPORT.md` và đóng gói source `../HAILAM-PHASE12I-FINAL-SOURCE.zip` | `DONE` |

## Tệp đã tạo (Phase 12I.6A)
- `src/navigation/site-header-types.ts`
- `src/navigation/site-header-model.ts`
- `src/navigation/site-header-base.css`
- `src/navigation/site-header-controller.ts`
- `scripts/lib/render-site-header.tsx`
- `src/navigation/site-header-model.test.ts`
- `src/navigation/site-header-render.test.tsx`
- `src/navigation/site-header-controller.test.ts`
- `docs/PHASE12I6_HEADER_ARCHITECTURE.md`
- Preview cô lập ngoài repo (`public/` & `dist/`): `/tmp/hailam-phase12i6a-preview/` (10 file HTML + `index.html` + `site-header.css`, `noindex, nofollow`)

## Tệp đã chỉnh sửa (Phase 12I.6B.1)
- `scripts/lib/render-site-header.tsx` (bổ sung quy tắc wrap `<noscript>` Phase 12J.3-R2 vào `SITE_HEADER_NO_JS_CSS` khớp byte-for-byte với `index.html`)
- `scripts/generate-service-pages.ts` (gỡ `buildHeader()` cũ, gắn 4 `<link rel="stylesheet">` đúng thứ tự trong `<head>`, phát `renderSiteHeader()` + `renderSiteHeaderNoJsStyle()`)
- `src/services-entry.tsx` (gỡ `import './services.css'`, gọi `initSiteHeader({ lang, baseUrl: '/', allowProjectRoutes: false })` đúng 1 lần trong `bootServicePage()`)
- `src/navigation/service-header-integration.test.ts` (tạo mới — kiểm thử tích hợp trên 12 HTML dịch vụ sinh thực tế)
- `docs/PHASE12I_PROGRESS.md`
- Regenerated 12 file HTML: `{vi,en}/services/{instrumentation-control,industrial-automation,industrial-electrical,environmental-monitoring,engineering-outsourcing,commissioning-troubleshooting}/index.html`

## Không thay đổi (bảo toàn baseline)
- Toàn bộ **82/82** tệp bảo vệ giữ nguyên 100% SHA-256 (`index.html`, `vi/index.html`, `en/index.html`, `index.tsx`, `index.css`, `src/hero/**`, `public/hero/**`, `public/hailam-ec-logo.png`, `src/about/**`, `src/projects/**`, `src/knowledge/**`, `src/engineering/**`, `src/utils/contactForm.ts`, `src/utils/analytics.ts`, `components/FloatingContact.tsx`, `content/video-catalog.csv`, `scripts/generate-knowledge-pages.ts`, `scripts/generate-tools-pages.ts`, `scripts/generate-project-pages.ts`, `src/knowledge-entry.tsx`, `src/tools-entry.tsx`, `src/project-pages-entry.tsx`, `src/components/Calculators.tsx`, `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json`, `public/sitemap.xml`, `public/robots.txt`, `.github/workflows/**`).
- Parity `<main>`, `<footer>`, SEO `<head>`, và marker `<!-- hailam-generated:service-page -->` trên **12/12** trang dịch vụ khớp byte-for-byte với bản trước khi chỉnh sửa.

## Kết quả xác minh (Phase 12I.6B.1)
- **Unit tests (`src/**/*.test.{ts,tsx}`):** `34/34` file test `PASS` (`0` fail) — `33/33` bộ test cũ (gồm 36 case RFQ Phase 12I.5) + `service-header-integration.test.ts` (`PASS` toàn bộ 25 nhóm kiểm tra trên 12 HTML thực tế).
- **TypeScript (`npx tsc --noEmit`):** Exit `2` — chỉ còn đúng `5` lỗi `TS2307` kế thừa từ Next.js (`app/layout.tsx`, `app/projects/case-study/page.tsx`, `components/Header.tsx`), `0` lỗi mới.
- **Production build (`NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`):** `PASS` (`6.27s`).
- **Lint (`npm run lint`):** Script `lint` chưa được cấu hình sẵn trong `package.json` (tình trạng kế thừa).
- **Baseline `dist/`:** `86` HTML, `85` sitemap URL duy nhất, `12` service pages, `56` knowledge detail pages, `0` project production pages, `12/12` `dist/hero/*.webp` khớp SHA-256, `index.html === vi/index.html` (`true`) cả source lẫn `dist/`, `0` GA4 activation, `0` preview leak.
- **So sánh Bundle `dist/assets/` (trước → sau Phase 12I.6B.1):**
  - Chunk dùng chung mới (tự động tách bởi Vite giữa Homepage & Services):
    - `dist/assets/language-switcher-DaWLsh7t.css`: `22.22 kB` (`4.25 kB` gzip)
    - `dist/assets/language-switcher-DMcEfaCD.js`: `56.44 kB` (`17.34 kB` gzip)
  - Homepage (tổng CSS giữ nguyên `0.00 kB`, JS `+0.09 kB` overhead chunk split):
    - CSS: `index-QotkOR32.css` `159.35 kB` → `index-Cfbq_0OD.css` `137.13 kB` + `language-switcher-DaWLsh7t.css` `22.22 kB` = `159.35 kB` (`0.00 kB` delta)
    - JS: `index-BbuE_Aw2.js` `69.45 kB` → `index-CdOWSShE.js` `13.10 kB` + `language-switcher-DMcEfaCD.js` `56.44 kB` = `69.54 kB` (`+0.09 kB` delta)
  - Services:
    - CSS: `services-entry-DHKnHNl8.css` `81.92 kB` → `services-entry-BS0D6BFM.css` `85.61 kB` (`+3.69 kB`) + chunk chung `language-switcher-DaWLsh7t.css` `22.22 kB` (`4.25 kB` gzip)
    - JS: `services-entry-DmROWlgn.js` `4.57 kB` → `services-entry-CNqrlx5s.js` `5.66 kB` (`+1.09 kB`) + chunk chung `language-switcher-DMcEfaCD.js` `56.44 kB` (`17.34 kB` gzip)
  - Tổng 12 file HTML dịch vụ trong `dist/`: `1,014,449` bytes → `1,486,433` bytes (`+471,984` bytes, ~`+39.3 kB`/trang trước gzip do markup tĩnh Top Bar + Mega Menu + `<dialog>` drawer + `<noscript>` R2).
- **Browser QA:** `NOT TESTED — NO_BROWSER_BINARY`.
- **Rollback:** Khôi phục 3 file mã nguồn (`scripts/lib/render-site-header.tsx`, `scripts/generate-service-pages.ts`, `src/services-entry.tsx`), chạy lại `npx tsx scripts/generate-service-pages.ts`, và xóa `src/navigation/service-header-integration.test.ts` nếu cần quay về trạng thái trước Phase 12I.6B.1.
- **Tồn đọng:** Dừng sau Phase 12I.6B.1; **chờ Chromium QA độc lập**.

## Tệp đã chỉnh sửa (Phase 12I.6B.2)
- `scripts/generate-knowledge-pages.ts` (gỡ `buildHeader()` cũ, nạp 4 `<link rel="stylesheet">` đúng thứ tự trong `<head>`: `/src/knowledge.css`, `/src/navigation/site-header-base.css`, `/src/navigation/navigation.css`, `/src/navigation/mobile-drawer.css`; phát `renderSiteHeader()` + `renderSiteHeaderNoJsStyle()` ngoài `#react-knowledge-root` và `#react-video-player-root`, giữ `previewBannerHtml` phía trên Header)
- `src/components/KnowledgeHub.tsx` (thêm prop tùy chọn `onUrlChange?: () => void`, gọi ngay sau `window.history.replaceState(null, '', next)`; không polling, không monkey-patch)
- `src/knowledge-entry.tsx` (gỡ `import './knowledge.css'`, khởi tạo `initSiteHeader({ lang, baseUrl: '/', allowProjectRoutes: false })` đúng 1 lần, truyền `onUrlChange={() => siteHeader?.syncLanguageLinks()}` vào `<KnowledgeHub />`)
- `src/navigation/site-header-model.ts` (sửa lỗi self-language link trên trang bài viết chi tiết tĩnh/no-JS: truyền `normalizeSafeAlternateHref(options.pathname, ...)` vào `resolveLanguageSwitchHref` cho ngôn ngữ hiện tại mà không gắn `data-alternate-href` lên link self)
- `src/navigation/knowledge-header-integration.test.ts` (tạo mới — kiểm thử tích hợp trên đủ 58 file HTML Knowledge, alternate 28×2=56 chiều, lọc Hub, `onUrlChange`, editorial preview, `<noscript>` R2, zero duplicate IDs, zero draft leak)
- `docs/PHASE12I_PROGRESS.md`
- Regenerated **58** file HTML: `{vi,en}/knowledge/index.html` (`2` Hub) + `56` trang bài viết (`28` VI + `28` EN).
- **Lưu ý `public/sitemap.xml`:** `generate-knowledge-pages.ts` đặt khối `hailam-knowledge-articles` sau `hailam-services` (trước `</urlset>`) nên chỉ đảo thứ tự 2 block mà giữ nguyên tập `85/85` URL duy nhất; đã khôi phục thứ tự gốc từ `dist/sitemap.xml` để toàn bộ `91/91` tệp bảo vệ khớp SHA-256 tuyệt đối.

## Kết quả xác minh (Phase 12I.6B.2)
- **Parity nội dung 58/58 trang (2 Hub + 56 Detail):** `0` mismatch trên `<main>`, `<footer>`, `<h1>`, `<title>`, `<meta name="description">`, `<link rel="canonical">`, `hreflang`, JSON-LD, `#react-knowledge-root`, `#react-video-player-root`, và marker `<!-- hailam-generated:knowledge-article -->`.
- **Quét `dist/` 58 trang Knowledge:**
  - `2/2` Hub OK (`0` lỗi): 1 Top Bar, 1 `<header>`, 1 `<dialog>`, 0 dup ID, `#lang-vi`/`#lang-en` đúng, CTA & Drawer CTA → `/{lang}/#contact`, 0 `ready_for_review` leak, 0 GA4, 0 preview leak.
  - `56/56` Detail OK (`0` lỗi): tương tự, self-href `#lang-{self}` trỏ đúng về chính bài viết ngay cả khi tắt JS, peer-href & `data-alternate-href` khớp 28/28 cặp VI↔EN, `aria-current="page"` không gắn nhầm vào mục nav/drawer.
- **Unit tests (`src/**/*.test.{ts,tsx}`):** `35/35` file test `PASS` (`0` fail) — gồm `service-header-integration.test.ts` và `knowledge-header-integration.test.ts`.
- **TypeScript (`npx tsc --noEmit`):** Exit `2` — chỉ còn đúng `5` lỗi `TS2307` kế thừa từ Next.js (`app/layout.tsx`, `app/projects/case-study/page.tsx`, `components/Header.tsx`), `0` lỗi mới.
- **Production build (`NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`):** `PASS` (`7.81s`).
- **Baseline `dist/`:** `86` HTML, `85` sitemap URL duy nhất, `58` Knowledge (`2` Hub + `56` Detail), `12` Service, `0` project production pages, `video-sitemap.xml` không tồn tại, `index.html === vi/index.html` (`true`), `0` GA4, `0` preview leak, `91/91` tệp bảo vệ (gồm `12/12` Hero WebP) khớp SHA-256.
- **So sánh first-load gzip (tính mỗi chunk dùng chung 1 lần):**
  - Pre-change shared assets: `154,371` B gz (`analytics` `64,838` + `knowledge-entry.js` `23,741` + `knowledge-entry.css` `14,066` + `service-mapping` `51,726`).
  - Post-change shared assets: `177,884` B gz (`+23,513` B gz — phần lớn là chunk shared header `language-switcher` JS/CSS `21,590` B gz đã cache với Homepage & Services + `site-header-controller` `1,780` B gz).
  - `/vi/knowledge/index.html`: HTML `8,273` → `14,821` B gz (`+6,548` B), tổng `162,644` → `192,705` B gz (`+30,061` B gz).
  - `/en/knowledge/index.html`: HTML `7,706` → `14,041` B gz (`+6,335` B), tổng `162,077` → `191,925` B gz (`+29,848` B gz).
  - `/vi/knowledge/cable-schedule-va-truy-tim-tuyen-cap/index.html`: HTML `5,621` → `11,295` B gz (`+5,674` B), tổng `159,992` → `189,179` B gz (`+29,187` B gz).
- **CSS override check:** `knowledge-entry-*.css` chứa `0` selector `hl-site-header` / `hl-topbar` / `hl-mobile-drawer`.
- **Preview server HTTP 200:** `/vi/knowledge/`, `/en/knowledge/`, `/vi/knowledge/cable-schedule-va-truy-tim-tuyen-cap/`, 4 file CSS (`Accept: text/css`) đều trả `200`; `/src/knowledge-entry.tsx` xác nhận không import `knowledge.css`, gọi `initSiteHeader` và `onUrlChange`.
- **Lint (`npm run lint`):** Script `lint` chưa cấu hình sẵn trong `package.json` (kế thừa).
- **Browser QA:** `NOT TESTED — NO_BROWSER_BINARY`.
- **Rollback:** Khôi phục `scripts/generate-knowledge-pages.ts`, `src/components/KnowledgeHub.tsx`, `src/knowledge-entry.tsx`, `src/navigation/site-header-model.ts`, xóa `src/navigation/knowledge-header-integration.test.ts`, rồi chạy lại `npx tsx scripts/generate-knowledge-pages.ts` (và `cp dist/sitemap.xml public/sitemap.xml` hoặc chạy lại `generate-service-pages.ts` nếu cần giữ nguyên thứ tự block sitemap).
- **Tồn đọng:** Chuyển sang kiểm tra R1 rồi sẵn sàng Phase 12I.6B.3 (chưa bắt đầu Tools hoặc Projects).

## Tệp đã chỉnh sửa (Phase 12I.6B.2-R1)
- `src/components/services/ServiceDetailsSections.tsx` (dòng 163: chỉ thay `whitespace-nowrap` thành `max-w-full whitespace-normal text-center` trên anchor `{insight.ctaLabel[lang]}`)
- `src/navigation/service-header-integration.test.ts` (bổ sung test `26` kiểm tra hồi quy class wrap trên `#technical-guidance` của `/vi/services/environmental-monitoring/` và `/en/services/environmental-monitoring/`)
- `docs/PHASE12I_PROGRESS.md`
- Regenerated 12 file HTML dịch vụ qua `npx tsx scripts/generate-service-pages.ts`.

## Kết quả xác minh (Phase 12I.6B.2-R1)
- **Unit tests (`src/**/*.test.{ts,tsx}`):** `35/35` file test `PASS` (`0` fail).
- **TypeScript (`npx tsc --noEmit`):** Exit `2` — chỉ còn đúng `5` lỗi `TS2307` kế thừa từ Next.js, `0` lỗi mới.
- **Browser QA:** `NOT TESTED — NO_BROWSER_BINARY` (bản sửa chính xác theo experiment đã kiểm thử độc lập `216/216` trên Chromium).
- **Trạng thái:** `READY FOR PHASE 12I.6B.3 — TOOLS HEADER INTEGRATION`.

## Tệp đã chỉnh sửa / tạo mới (Phase 12I.6B.3)
- `scripts/generate-tools-pages.ts` (tách `generateToolsPages({ writeSitemap = false })` & cờ `--write-sitemap` để mặc định chỉ sinh HTML, tuyệt đối không ghi đè `public/sitemap.xml`; thay Header cũ bằng `renderSiteHeader()` + `renderSiteHeaderNoJsStyle()`; nạp 4 CSS `<head>` đúng thứ tự; giữ `data-static-chrome="true"`, `data-tool`, `data-dedicated`, và `<noscript>` fallback)
- `src/tools-entry.tsx` (gỡ `import './tools.css'`, khởi tạo `initSiteHeader({ lang, baseUrl: '/', allowProjectRoutes: false })` đúng 1 lần, giữ `renderPageChrome={!hasStaticChrome}`, truyền `onActiveToolChange={() => siteHeader?.syncLanguageLinks()}`)
- `src/components/Calculators.tsx` (thêm prop tùy chọn `onActiveToolChange`, khóa slug trên trang dedicated không cho `?tool=` ghi đè, đồng bộ `?tool=` qua `history.replaceState` khi đổi tab trên Hub mà không thêm `?tool=voltage-drop` lúc mới mở Hub, không polling, không monkey-patch, không chạm công thức)
- `src/tools.css` (bổ sung `.hl-topbar`, `.hl-site-header`, `#hl-mobile-drawer`, `#hl-mobile-drawer::backdrop` vào `@media print`; giữ nguyên `.pcs-header`, `.pcs-header-top`, `.calc-print-sheet`)
- `src/navigation/tools-header-integration.test.ts` (tạo mới — kiểm thử tích hợp 25 nhóm trên toàn bộ 13 HTML Tools + routing matrix 5×2 + legacy `/tools.html` + sitemap SHA-256 + print CSS)
- `docs/PHASE12I_PROGRESS.md`
- Regenerated **13** HTML qua `npx tsx scripts/generate-tools-pages.ts` (idempotent 2 lần chạy khớp SHA-256 byte-for-byte).

## Kết quả xác minh (Phase 12I.6B.3)
- **Sitemap SHA-256 (trước, sau Run 1 và Run 2):** `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6` (`85` URL duy nhất, không đổi).
- **Parity 13/13 trang:** `0` mismatch trên `<main>`, `<title>`, `<meta name="description">`, `<link rel="canonical">`, `hreflang`, JSON-LD, và `<script type="module">`.
- **Quét `dist/` 13 trang Tools:** `13/13` OK (`0` lỗi).
- **Unit tests (`src/**/*.test.{ts,tsx}`):** `36/36` file test `PASS` (`0` fail).
- **TypeScript (`npx tsc --noEmit`):** Exit `2` — đúng `5` lỗi `TS2307` kế thừa từ Next.js, `0` lỗi mới.
- **Production build (`NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`):** `PASS` (`7.65s` Run 1, `7.78s` Run 2); `compile_applet` thành công.
- **Baseline `dist/`:** `86` HTML (`3` Homepage, `12` Services, `58` Knowledge, `13` Tools, `0` Project production), `85` URL sitemap duy nhất, `28` published videos, `6` `ready_for_review`, `12/12` Hero WebP, `0` GA4, `0` preview leak, `99/99` tệp bảo vệ khớp SHA-256.
- **So sánh first-load gzip (tính mỗi chunk dùng chung 1 lần):**
  - Pre-change shared assets: `148,745` B gz (`analytics` `64,838` + `service-mapping` `51,726` + `tools-entry.css` `15,642` + `tools-entry.js` `16,539`).
  - Post-change shared assets: `171,968` B gz (`+23,223` B gz; gồm `language-switcher` JS `81,780` [hợp nhất `analytics` + `language-switcher`], CSS `4,250`, `site-header-controller` JS `558` + CSS `1,223`, `service-mapping` `51,735`, `tools-entry.css` `15,676`, `tools-entry.js` `16,746`).
  - `/vi/tools/index.html`: HTML `2,389` → `8,178` B gz (`+5,789` B), tổng `151,134` → `180,146` B gz (`+29,012` B gz).
  - `/en/tools/index.html`: HTML `2,284` → `7,785` B gz (`+5,501` B), tổng `151,029` → `179,753` B gz (`+28,724` B gz).
  - `/vi/tools/voltage-drop/index.html`: HTML `2,499` → `8,220` B gz (`+5,721` B), tổng `151,244` → `180,188` B gz (`+28,944` B gz).
  - `/tools.html`: HTML `2,428` → `8,224` B gz (`+5,796` B), tổng `151,173` → `180,192` B gz (`+29,019` B gz).
- **Browser QA:** `NOT TESTED — NO_BROWSER_BINARY`.
- **Rollback:** Khôi phục `scripts/generate-tools-pages.ts`, `src/tools-entry.tsx`, `src/components/Calculators.tsx`, `src/tools.css`, xóa `src/navigation/tools-header-integration.test.ts`, rồi tái sinh 13 HTML với cờ HTML-only (không chạm `public/sitemap.xml`).
- **Tồn đọng:** Dừng sau Phase 12I.6B.3; chuyển sang R1.

## Tệp đã chỉnh sửa (Phase 12I.6B.3-R1)
- `src/components/Calculators.tsx` (dòng 1873: chỉ thay `whitespace-nowrap shrink-0` bằng `max-w-full whitespace-normal text-center` trên anchor `href={serviceInfo.href}`)
- `src/navigation/tools-header-integration.test.ts` (bổ sung test `26` kiểm tra hồi quy class wrap & giữ nguyên `serviceInfo.href`)
- `docs/PHASE12I_PROGRESS.md`

## Kết quả xác minh (Phase 12I.6B.3-R1)
- **Unit tests (`src/**/*.test.{ts,tsx}`):** `36/36` file test `PASS` (`0` fail).
- **TypeScript (`npx tsc --noEmit`):** Exit `2` — đúng `5` lỗi `TS2307` kế thừa từ Next.js, `0` lỗi mới.
- **Sitemap SHA-256:** `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6`.
- **Browser QA tại workspace:** `NOT TESTED — NO_BROWSER_BINARY` (bản sửa chính xác theo bản sao production đã kiểm chứng độc lập `234/234 PASS` trên Chromium).
- **Trạng thái:** `READY FOR PHASE 12I.6B.4 — PROJECT PORTFOLIO & CASE STUDY HEADER`.

## Tệp đã chỉnh sửa / tạo mới (Phase 12I.6B.4 → 12I-FINAL)
- `scripts/generate-project-pages.ts` (gỡ `buildHeader()` cũ; nạp 5 CSS `<head>` đúng thứ tự `/src/services.css`, `/src/project-pages.css`, `/src/navigation/site-header-base.css`, `/src/navigation/navigation.css`, `/src/navigation/mobile-drawer.css`; phát `renderSiteHeader()` + `renderSiteHeaderNoJsStyle()` cho `project-hub` và `project-detail`, bật `showPortfolioLink: hasPortfolioLink` và `previewMode: isPreview`)
- `src/project-pages-entry.tsx` (gỡ import CSS JS; gọi `initSiteHeader({ lang, baseUrl: '/', allowProjectRoutes: true })` trước preview guard trong `bootProjectPage()`, giữ nguyên guard không tải analytics/ConsentBanner/FloatingContact khi `data-hl-preview="true"`)
- `scripts/build-project-preview.ts` (cập nhật `writePreviewEntry()` gọi `initSiteHeader({ lang, baseUrl: '/', allowProjectRoutes: true })` + `initProjectHubInteractions(document)` với `0` import analytics/ConsentBanner/FloatingContact; xuất đủ `18` trang preview HTML vào `dist-project-preview/`)
- `src/navigation/project-header-integration.test.ts` (tạo mới — kiểm thử `20` nhóm kiểm tra trên cả `18` file generator tạm và `18` file preview thực tế trong `dist-project-preview/`)
- `docs/PHASE12I_PROGRESS.md` & `docs/PHASE12I_FINAL_REPORT.md`
- Source archive ngoài cây mã nguồn: `../HAILAM-PHASE12I-FINAL-SOURCE.zip` (`/app/HAILAM-PHASE12I-FINAL-SOURCE.zip`)

## Kết quả xác minh (Phase 12I.6B.4 → 12I-FINAL)
- **Project Preview (`npm run preview:projects`):** `PASS` — sinh đúng `18` HTML (`2` Hub + `16` Case Study cho `8` cặp VI↔EN, có banner nội bộ, `noindex, nofollow`, giữ disclosure `team_experience`, `0` tracking/ConsentBanner/FloatingContact, Vite đóng gói duy nhất `preview-entry-*.css` và `preview-entry-*.js`).
- **Project CLI zero-project check (`npx tsx scripts/generate-project-pages.ts`):** `0` HTML production được sinh; `PROJECT_RECORDS = []`; `public/sitemap.xml` không đổi.
- **Unit & Integration Tests (`src/**/*.test.{ts,tsx}`):** `37/37` file test `PASS` (`0` fail) — gồm `project-header-integration.test.ts` và `project-pages-lifecycle.test.ts` (`0 → 1 → 5 → 10 → 3 → 0 → 1`).
- **TypeScript (`npx tsc --noEmit`):** Exit `2` — chỉ còn `5` lỗi `TS2307` kế thừa từ Next.js (`app/layout.tsx`, `app/projects/case-study/page.tsx`, `components/Header.tsx`), `0` lỗi mới.
- **Lint (`npm run lint`):** Script `lint` chưa cấu hình sẵn trong `package.json` (tình trạng kế thừa).
- **2× Production Build (`NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`) & `compile_applet`:** `PASS`.
- **Quét toàn bộ `86` production HTML + `18` preview HTML (`104/104`):** `PASS` (`3` Home + `12` Services + `58` Knowledge + `13` Tools + `0` Project production; `85` URL sitemap duy nhất; `public/sitemap.xml` === `dist/sitemap.xml` SHA-256 `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6`; `12/12` Hero WebP khớp SHA-256; `index.html === vi/index.html`; `28` video published / `6` `ready_for_review`; `0` GA4 active / `0` leak dự án mô phỏng hoặc tài liệu nội bộ).
- **Browser QA tại workspace:** `NOT TESTED — NO_BROWSER_BINARY` (cần Chromium QA độc lập kiểm tra `18` trang preview Projects và kiểm chứng tổng thể sau 12I.6B.4).
- **Trạng thái cuối Phase 12I:** `STATIC PASS — READY FOR INDEPENDENT CHROMIUM QA`.
