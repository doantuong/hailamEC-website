# HAILAM E&C — Phase 10 Progress Tracker

*Cập nhật lần cuối sau khi hoàn tất `Phase 10-FINAL`. Tài liệu nội bộ — không nằm trong `public/` hoặc `dist/` và không được import bởi mã ứng dụng.*

## Trạng thái hiện tại
- **Phase hoàn tất:** `10B.1` → `10B.2` → `10C` → `10D` → `10E` → `10F` → `10-FINAL` (**PASS** trên toàn bộ build, unit test, typecheck, SEO, sitemap, removal test và kiểm tra HTTP tĩnh; kiểm thử trình duyệt thực/Playwright là **NOT TESTED** do môi trường không có Chromium/Playwright).
- **Trạng thái GitHub / Deploy / Publish:** Không commit, không push, không đồng bộ GitHub, không deploy, không publish bài viết mới, không bật GA4 (`DISABLED`), không bắt đầu Phase 11.

## Tiến độ từng giai đoạn
- [x] **10A.1** — Tối ưu chuyển đổi RFQ cho `engineering-outsourcing` (**PASS**)
- [x] **10B.0** — Kiểm tra chỉ đọc dự án (**PASS**)
- [x] **10B.1** — Kiến trúc dịch vụ dùng chung (`types.ts`, `registry.ts`, `ServiceDiagrams.tsx`, `ServiceDetailsSections.tsx`, shared components, `generate-service-pages.ts`, `vite.config.ts`) (**PASS**)
- [x] **10B.2** — `instrumentation-control` (`/vi/services/instrumentation-control/`, `/en/services/instrumentation-control/`) (**PASS**)
- [x] **10C** — `industrial-automation` (`/vi/services/industrial-automation/`, `/en/services/industrial-automation/`) (**PASS**)
- [x] **10D** — `industrial-electrical` (`/vi/services/industrial-electrical/`, `/en/services/industrial-electrical/`) (**PASS**)
- [x] **10E** — `environmental-monitoring` (`/vi/services/environmental-monitoring/`, `/en/services/environmental-monitoring/`) (**PASS**)
- [x] **10F** — `commissioning-troubleshooting` (`/vi/services/commissioning-troubleshooting/`, `/en/services/commissioning-troubleshooting/`) (**PASS**)
- [x] **10-FINAL** — Tích hợp trang chủ, 36 tổ hợp RFQ, 8/8 unit tests, TypeScript check, build sản xuất, kiểm thử HTTP/SEO/sitemap/idempotency/removal, đối chiếu SHA-256 tệp bảo vệ (**PASS**; responsive/screenshot trình duyệt **NOT TESTED**)

## Tệp đã tạo / chỉnh sửa
- **Tài liệu nội bộ:** `docs/PHASE10_MASTER.md`, `docs/PHASE10_PROGRESS.md`
- **Service data & registry:** `src/services/types.ts`, `src/services/registry.ts`, `src/services/registry.test.ts`, `src/services/engineering-outsourcing.ts`, `src/services/instrumentation-control.ts`, `src/services/industrial-automation.ts`, `src/services/industrial-electrical.ts`, `src/services/environmental-monitoring.ts`, `src/services/commissioning-troubleshooting.ts`
- **Shared service UI components:** `src/components/services/ServiceDiagrams.tsx`, `src/components/services/ServiceDetailsSections.tsx`, `src/components/services/ServiceHero.tsx`, `src/components/services/ServiceDeliverables.tsx`, `src/components/services/ServiceWorkflow.tsx`, `src/components/services/ServiceFAQ.tsx`
- **Generator & build config:** `scripts/generate-service-pages.ts`, `vite.config.ts`
- **RFQ & trang chủ:** `src/utils/contactForm.ts`, `src/utils/contactForm.test.ts`, `vi/index.html`, `index.html` (byte-identical với `vi/index.html`), `en/index.html`
- **Generated output (cập nhật bởi build):** `public/sitemap.xml` (chỉ cập nhật khối `<!-- hailam-services:start/end -->`), `vi/services/*/index.html`, `en/services/*/index.html`, `dist/`

## Kết quả build & kiểm thử (đã xác minh)
- **Production build (`VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`):** **PASS**
  - `dist/`: **30** tệp HTML (**12** trang dịch vụ song ngữ: 6 dịch vụ × VI/EN, **5** cặp công cụ kỹ thuật song ngữ, Knowledge Hub song ngữ, trang chủ VI/EN/`/`).
  - `dist/sitemap.xml` & `public/sitemap.xml`: **29** `<loc>` duy nhất, **0** query string, SHA-256 bất biến qua 2 lần chạy lại `scripts/generate-service-pages.ts` (`589d2208ab9c9bb1be7eb7633efc02365615ed45896ddf6465ae6a30e9ce56e6`).
  - `content/video-catalog.csv`: **34** `ready_for_review`, **0** `published`, **0** bài viết mới được xuất bản.
  - `docs/` không xuất hiện trong `public/` hoặc `dist/`.
- **Unit tests (8/8 PASS):**
  - `src/services/registry.test.ts`: `6/6 bilingual services verified`
  - `src/utils/contactForm.test.ts`: `36/36 combinations verified`
  - `src/knowledge/content-preservation.test.ts`: `PASS (34/34 parity, 32 tables, 68 related, 6 reviewNotices stripped, partial=3 clean, missing-content fails)`
  - `src/knowledge/video-catalog.test.ts`: `6/6 suites verified`
  - `src/knowledge/video.test.ts`: `4/4 suites verified`
  - `src/knowledge/articles.test.ts`: `4/4 suites verified`
  - `src/engineering/formulas.test.ts`: `6/6 suites verified`
  - `src/utils/exportCalcSheet.test.ts`: `4/4 suites verified`
- **TypeScript (`npx tsc --noEmit`):** **0 lỗi mới**; chỉ còn **5** lỗi kế thừa từ các tệp Next.js cũ (`app/layout.tsx`, `app/projects/case-study/page.tsx`, `components/Header.tsx`) — **INHERITED ISSUE**.
- **Isolated service removal test (`/tmp/hailam_svc_removal_test`):** **PASS** (giảm từ 6→2 dịch vụ tự động xóa đúng 8 tệp HTML cũ, giữ nguyên tệp thủ công `manual-keep`, sitemap còn đúng 4 URL dịch vụ).
- **Static HTTP / SEO / Link Verification (`dist/`):** **PASS**
  - `30/30` route trả HTTP `200`.
  - `12/12` trang dịch vụ: `lang` đúng, `1` thẻ `<h1>`, `12` `<title>` duy nhất, `12` `<meta name="description">` duy nhất, canonical sạch không query, `hreflang` vi/en/x-default (trỏ về bản `vi` đồng bộ với Phase 10A), OG/Twitter đầy đủ, JSON-LD hợp lệ (`WebPage`, `BreadcrumbList`, `Service`), `120` inline `<svg>`, `96` mục FAQ (`8`/trang), `64` liên kết RFQ hợp lệ theo allowlist, `0` liên kết gãy.
  - Trang chủ `/`, `/vi/`, `/en/`: mỗi trang có đúng **11** `<option>` trong `#rfq-service` (bao gồm 6 ánh xạ dịch vụ Phase 10 + 5 option cũ) và liên kết đầy đủ tới cả **6** trang dịch vụ tương ứng ngôn ngữ.
  - `29/29` URL trong `dist/sitemap.xml` trả HTTP `200`.
- **Browser / Responsive (`360/390/768/1024/1440px`) / Screenshot / GA4 Runtime:** **NOT TESTED** (môi trường không có Playwright/Chromium).

## Toàn vẹn tệp bảo vệ (SHA-256 khớp 100% baseline)
- `package.json`: `08b5a33a0a0622d5d4ac579f4e40980d5ca6fb5fc68f221777bf522521192070`
- `package-lock.json`: `3659c20e9acb96fdd7a4e05bfa78b3388a09c7af45930441ce26f0aab4645d9c`
- `.github/workflows/deploy.yml`: `b4de397563f72c5f1efa632650d3da5df0030a3281e66fd879e0c658229feb31`
- `CNAME`: không tồn tại (như baseline)
- `public/robots.txt`: `4c430bfe7f72327b64c687baef099a226fb01d90df6faa963e6a571babcaa996`
- `src/engineering/formulas.ts`: `f6bb4d896e3c8092e2c11b42b9edf395698000e451bea6bcba4c7beeb9bda822`
- `src/utils/exportCalcSheet.ts`: `9fdff7eaca1b8906115db809a5f1a4b23e93c677db9de15f6026080e18869c78`
- `content/video-catalog.csv`: `c12a7cbc93573a77b3c4c9771e366975c04511168bbb33958f21cf2f09f3ee56`

---

## Phase 10-FINAL.1 — Visual QA & Final Polish
- **Trạng thái:** Hoàn tất mã nguồn, sửa lỗi trailing slash, bổ sung phóng to sơ đồ SVG bằng `<dialog>` gốc, kiểm thử tự động & hồi quy (**PASS**). Kiểm thử hiển thị trực quan trên trình duyệt thực / chụp màn hình tại `360/390/768/1024/1440px` (**NOT TESTED** do môi trường không có Chromium/Playwright).
- **Tệp chỉnh sửa trong Phase 10-FINAL.1:**
  - `src/components/services/ServiceHero.tsx` — bổ sung `data-service-diagram-figure="true"` và nút phóng to song ngữ (`Phóng to sơ đồ` / `Enlarge diagram`, `aria-haspopup="dialog"`, `aria-expanded`) mà không thay đổi bất kỳ giá trị kỹ thuật hay nội dung SVG nào.
  - `src/services.css` — thêm CSS cho `<dialog>` gốc (`svc-diagram-dialog`), khóa cuộn `svc-dialog-open`, nút đóng `44×44px`, cuộn ngang an toàn trên mobile (`display: block`, SVG `min-width: 820px; margin: 0 auto` ở `<960px`, bỏ cắt mép trái).
  - `src/services-entry.tsx` — bổ sung `initDiagramEnlargement()` và `cloneSvgWithUniqueIds()` (nhân bản sâu SVG gốc, thêm hậu tố `__zoom` vào mọi `id` và viết lại `url(#...)`/`href`/`xlink:href`, hỗ trợ `Escape`, click backdrop, đóng nút, khôi phục focus về nút kích hoạt, xóa clone khi đóng).
  - `en/index.html` — sửa dòng 911: `href="%BASE_URL%en"` → `href="%BASE_URL%en/"` để đồng nhất dấu `/` cuối.
  - `docs/PHASE10_PROGRESS.md` — cập nhật kết quả Phase 10-FINAL.1.
  - *Generated:* `vi/services/*/index.html`, `en/services/*/index.html`, `dist/`.
- **Kiểm tra liên kết nội bộ (30 HTML / 869 liên kết nội bộ):** **PASS** — `noSlashEnVi: 0` (đã sửa `/en` → `/en/`), `noSlashDir: 0`, `brokenPaths: 0`, `brokenAnchors: 0`. Cả 6 trang dịch vụ đều truy cập được từ trang chủ VI và EN.
- **Kiểm tra RFQ (36/36 tổ hợp):** **PASS** — đúng URL đích, option value, template theo dịch vụ/intent/ngôn ngữ, từ chối template chưa sửa, tạo Gmail/mailto/Copy Enquiry hợp lệ, không tự gửi, không kích hoạt GA4.
- **Quan sát ánh xạ Analytics (chỉ đọc, KHÔNG sửa `src/utils/analytics.ts`):**
  - Đã có ánh xạ tường minh: `Global Remote Engineering / BIM` → `engineering_outsourcing_bim`, `Instrumentation & Control` → `instrumentation_cems`, `PLC / SCADA Programming` → `plc_scada_automation`.
  - **Chưa có ánh xạ tường minh (fallback an toàn về `general_engineering`):** `Industrial Electrical Engineering`, `Environmental Monitoring (CEMS/WQMS)`, `Commissioning & Troubleshooting`.
- **Build & kiểm thử cuối (Phase 10-FINAL.1):**
  - Production build (`VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`): **PASS** (`30` HTML, `12` trang dịch vụ, `29` sitemap URLs duy nhất / `0` query, SHA-256 `589d2208ab9c9bb1be7eb7633efc02365615ed45896ddf6465ae6a30e9ce56e6`, `34 ready_for_review / 0 published`, `0` tệp `docs/` hay screenshot trong `dist/`).
  - Unit tests: **8/8 PASS** (`registry`, `contactForm` 36/36, `content-preservation`, `video-catalog`, `video`, `articles`, `formulas`, `exportCalcSheet`).
  - SVG bundle check: **PASS** (`12/12` trang có inline `<svg>`, nút phóng to song ngữ, `0` ID trùng lặp, `services-entry-DpOobTkq.css` & `services-entry-DO77yx66.js` đóng gói đầy đủ).
  - `npx tsc --noEmit`: **0 lỗi mới** / **INHERITED ISSUE** (5 lỗi Next.js cũ).
  - Protected files SHA-256: **PASS** (khớp 100% baseline).
- **Trạng thái Git / Deploy / Publish / Phase 11:** Không commit, không push, không đồng bộ GitHub, không deploy, không publish video topic, không bật GA4, dừng sau Phase 10-FINAL.1.
