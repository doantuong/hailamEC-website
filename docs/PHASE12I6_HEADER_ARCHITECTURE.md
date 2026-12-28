# HAILAM E&C — PHASE 12I.6A: SHARED SITE HEADER ARCHITECTURE

**Trạng thái:** `PASS — READY FOR OWNER REVIEW / PHASE 12I.6B`  
**Phạm vi:** Kiến trúc cô lập, renderer tĩnh (`renderToStaticMarkup`), lớp CSS nền tảng độc lập, controller client dùng chung, preview cô lập ngoài `public/` & `dist/`, và bộ kiểm thử tự động.  
**Chưa thực hiện trong Phase 12I.6A:** Chưa thay thế Header trên bất kỳ trang production nào và chưa nối `initSiteHeader()` vào entry production.

---

## 1. Kiến trúc mô-đun

| Tệp | Vai trò |
|---|---|
| `src/navigation/site-header-types.ts` | Định nghĩa kiểu dữ liệu dùng chung (`SiteHeaderPageKind`, `SiteHeaderActiveNav`, `SiteHeaderContactInfo`, `SiteHeaderRenderOptions`, `SiteHeaderViewModel`, `SiteHeaderController`, `SiteHeaderControllerOptions`). |
| `src/navigation/site-header-model.ts` | Hàm thuần `buildSiteHeaderModel(options)` tái sử dụng `navigation-data.ts` và `navigation-links.ts`. Không import DOM, Node.js, video catalog, project dataset hay Hero Slider. |
| `scripts/lib/render-site-header.tsx` | Renderer build-time dùng `React` + `renderToStaticMarkup`, xuất `SiteHeader`, `renderSiteHeader(options)` và `renderSiteHeaderNoJsStyle()`. |
| `src/navigation/site-header-base.css` | Lớp CSS nền tảng độc lập cho trang con không nạp `index.css`. Phạm vi chặt chẽ trong `.hl-topbar`, `.hl-site-header`, `.hl-mobile-drawer`. |
| `src/navigation/site-header-controller.ts` | Controller client `initSiteHeader(options?)` ghép nối `initDesktopNavigation`, `initMobileDrawer` và `initLanguageSwitcher` với cơ chế idempotent (`WeakMap`), `destroy()` sạch và callback `onAnchorNavigate`. |

---

## 2. Quy tắc định tuyến & trạng thái active

- **8 loại trang (`SiteHeaderPageKind`):** `home`, `service`, `knowledge-hub`, `knowledge-detail`, `tools-hub`, `calculator`, `project-hub`, `project-detail`.
- **Liên kết section (`#about`, `#why-us`, `#process`, `#profile`, `#services`, `#projects`, `#contact`):**
  - Trên `home`: giữ `#...`.
  - Trên mọi trang con: tự động thêm tiền tố `/{lang}/#...` (tôn trọng `baseUrl`).
- **Services Mega Menu:** 3 cột × 2 mục, `instrumentation-control` đứng đầu, đúng 6 slug hiện hữu, tuyệt đối không chứa `equipment-supply`.
- **Knowledge & Tools:** 3 mục Knowledge (`/{lang}/knowledge/`, `?type=video`, `?type=article`) và 5 công cụ tính toán (`/{lang}/tools/{slug}/`) + liên kết hub `/{lang}/tools/`.
- **RFQ CTA (`.hl-nav-cta`):**
  - `home` → `#contact`.
  - `service` → `/{lang}/?service={currentServiceSlug}&intent=quote#contact` (đã xác thực qua `resolveNavigationRfqHref` / `resolveRfqQueryPrefill`).
  - Trang con khác → `/{lang}/#contact`.
- **Gating Portfolio:** `showPortfolioLink` mặc định `false`. Khi `PROJECT_RECORDS` còn rỗng, không phát sinh `/vi/projects/` hoặc `/en/projects/` trong production.
- **Language Switcher (`#lang-vi`, `#lang-en`):** Đúng 1 cặp duy nhất, ưu tiên `alternateHref` an toàn từ `<link rel="alternate" hreflang>` hoặc `data-alternate-href`, từ chối origin không nằm trong allowlist và scheme nguy hiểm.
- **Active nav & `aria-current="page"`:** Chỉ mục exact match của trang hiện tại nhận `aria-current="page"`; dropdown cha nhận class `is-active`.

---

## 3. Cô lập CSS & Print Safety

- Không có selector thẻ toàn cục (`html`, `body`, `a`, `button`, `img`, `svg`, `*`).
- Không dùng `overflow-x: hidden`.
- Định nghĩa đầy đủ token `--hl-hd-*`, `--hl-hd-container: 1200px`, font fallback và `box-sizing: border-box` bên trong `.hl-topbar`, `.hl-site-header`, `.hl-mobile-drawer`.
- Tái tạo đầy đủ styling Top Bar desktop (`>= 1200px`) từ `index.css` để trang con không phụ thuộc stylesheet trang chủ.
- Ẩn `.hl-topbar`, `.hl-site-header`, `.hl-mobile-drawer` trong `@media print` để giữ nguyên bản in sạch cho các công cụ tính toán.

---

## 4. Mobile Drawer & No-JS Fallback

- Renderer hỗ trợ xuất tĩnh `<dialog id="hl-mobile-drawer">` (`includeMobileDrawerDialog: true` mặc định) với đúng URL trang con (`/{lang}/#...`, RFQ dịch vụ, `aria-current="page"`).
- Khi `initSiteHeader()` chạy, `initMobileDrawer()` tái sử dụng dialog sẵn có (không tạo trùng lặp).
- `renderSiteHeaderNoJsStyle()` xuất fallback `<noscript><style>...</style></noscript>` đồng bộ với trang chủ.

---

## 5. Preview cô lập (ngoài `public/` & `dist/`)

Thư mục: `/tmp/hailam-phase12i6a-preview/` (`noindex, nofollow`, không GA4, không form submission, không project xuất bản giả):

1. `01-home-vi.html`
2. `02-home-en.html`
3. `03-service-vi.html`
4. `04-service-en.html`
5. `05-knowledge-hub-vi.html`
6. `06-knowledge-detail-en.html`
7. `07-calculator-vi.html`
8. `08-calculator-en.html`
9. `09-portfolio-preview-vi.html` *(preview-only toggle)*
10. `10-case-study-preview-en.html` *(preview-only toggle)*

---

## 6. Sẵn sàng cho Phase 12I.6B

Các generator (`generate-service-pages.ts`, `generate-knowledge-pages.ts`, `generate-tools-pages.ts`, `generate-project-pages.ts`) có thể chuyển sang gọi `renderSiteHeader()`, `renderSiteHeaderNoJsStyle()`, nạp `site-header-base.css` + `navigation.css` + `mobile-drawer.css`, và khởi chạy `initSiteHeader()` ở entry tương ứng mà không phải viết lại kiến trúc.
