# HẢI LAM E&C — PHASE 12K.5B.2 RELEASE REPORT
**GLOBAL CORPORATE BRANDING, NAVIGATION, FOOTER & SEO CONSISTENCY (REV.01)**

- **Ngày hoàn tất:** 2026-12-27
- **Trạng thái:** `STATIC PASS — READY FOR INDEPENDENT BRAND & SEO CONSISTENCY REVIEW`
- **Browser QA:** `BROWSER QA: NOT TESTED — NO_BROWSER_BINARY`
- **Phạm vi thực hiện:** Chỉ Phase 12K.5B.2. Không bắt đầu Phase 12K.5C. Không commit, push, sync GitHub hay deploy.

---

## 01. Mục tiêu & Phạm vi
Chuẩn hóa thương hiệu hiển thị **`Hải Lam E&C`** (đầy đủ: **`Hải Lam Engineering & Construction`**) xuyên suốt VI/EN trên SEO metadata, OpenGraph, Twitter Cards, Homepage JSON-LD (`7 → 6` `Service`), Mega Menu, Footer, Knowledge contextual CTA, Tools hub metadata và canonical label cho `engineering-outsourcing`. Giữ nguyên kiến trúc static-first, nhận diện pháp lý (`HAI LAM ENGINEERING & CONSTRUCTION`, `alternateName: ["HAILAM E&C", "Hải Lam E&C"]`), toàn bộ technical identifiers kế thừa, `#hero`/`#about`/`#services`/`#why-us`/`#contact` byte-for-byte và `public/sitemap.xml` byte-for-byte.

## 02. Đồng bộ `index.html === vi/index.html`
- `index.html` và `vi/index.html` giống nhau **byte-for-byte** (SHA-256: `20d278f99cab5767fe5c7e994037abf9dd3c0483cdcc3a165f7ac821434ecce9`).
- `dist/index.html` và `dist/vi/index.html` giống nhau **byte-for-byte**.

## 03. SEO Metadata (`<title>`, `<meta name="description">`)
- **VI (`index.html`, `vi/index.html`):**
  - Title (`48` chars): `Đo lường & Điều khiển, Tự động hóa | Hải Lam E&C`
  - Description (`146` chars): `Hải Lam E&C cung cấp dịch vụ kỹ thuật I&C, PLC/SCADA, điện công nghiệp, quan trắc môi trường và lập hồ sơ kỹ thuật thuê ngoài cho dự án công nghiệp.`
- **EN (`en/index.html`):**
  - Title (`51` chars): `Instrumentation & Control Engineering | Hải Lam E&C`
  - Description (`148` chars): `Hải Lam E&C provides instrumentation & control, industrial automation, electrical systems, environmental monitoring and remote engineering services.`

## 04. OpenGraph & Twitter Metadata
- Đồng bộ `og:site_name = "Hải Lam E&C"`, `og:title`, `og:description`, `twitter:title`, `twitter:description` khớp với `<title>` và `<meta name="description">` trên `index.html`, `vi/index.html`, `en/index.html`.
- Đồng bộ `og:site_name = "Hải Lam E&C"` trên Service, Knowledge, Tools và Project Preview generators.
- Giữ nguyên canonical, hreflang, `x-default`, `og:url`, `og:image`, kích thước ảnh và robots meta.

## 05. JSON-LD (`@graph`) — Hợp nhất `7 → 6` `Service` Objects
- Parse hợp lệ `JSON.parse()` trên cả 3 trang chủ.
- Giữ nguyên `Organization` (`name: "HAI LAM ENGINEERING & CONSTRUCTION"`, `alternateName: ["HAILAM E&C", "Hải Lam E&C"]`, `email: "info@hailamec.com"`, `telephone: "+84364518980"`, `contactPoint`, `location`, `sameAs`).
- Cập nhật `Organization.description`, `Place.name`, `WebSite.name` (`Hải Lam E&C`), `WebPage.name`/`description`.
- Hợp nhất `7 → 6` đối tượng `Service` đúng thứ tự ưu tiên trang chủ:
  1. `instrumentation-control`
  2. `engineering-outsourcing` (gỡ `CAD/BIM`)
  3. `industrial-automation` (thay `#service-plc-hmi-scada`)
  4. `industrial-electrical`
  5. `environmental-monitoring` (hợp nhất CEMS/WQMS)
  6. `commissioning-troubleshooting`
- Tất cả URL thực tế: `https://hailamec.com/{vi|en}/services/{slug}/`, `provider` trỏ `#organization`.
- `0` tham chiếu `@id` treo (`#service-cems-wqms`, `#service-plc-hmi-scada` đã được dọn sạch).

## 06. Navigation & Mega Menu
- `src/navigation/navigation-data.ts`:
  - `about-company` EN: `About HAILAM E&C` → `About Hải Lam E&C`.
  - `about-why-us` EN: `Why HAILAM E&C` → `Why Hải Lam E&C`.
  - `service-engineering-outsourcing`: VI `'Dịch vụ kỹ thuật thuê ngoài'`; mô tả VI `'Hồ sơ E&I, I&C, bản vẽ 2D và hỗ trợ kỹ thuật từ xa.'`, EN `'E&I and I&C documentation, 2D drawings and remote engineering support.'` (gỡ `CAD/BIM`).
- Đồng bộ Mega Menu tĩnh trong `index.html`, `vi/index.html`, `en/index.html`.

## 07. Footer VI/EN
- Đồng bộ tagline và copyright trên `index.html`, `vi/index.html`, `en/index.html`, `scripts/generate-service-pages.ts`, `scripts/generate-knowledge-pages.ts`, `scripts/generate-project-pages.ts`:
  - Brand heading (trên các trang subpage): `Hải Lam E&C`.
  - VI tagline: `Đo lường & Điều khiển · Tự động hóa · Điện công nghiệp` / `Giải pháp kỹ thuật dự án và dịch vụ kỹ thuật thuê ngoài.`
  - EN tagline: `Instrumentation & Control · Automation · Industrial Electrical` / `Industrial Engineering & Remote Engineering Services.`
  - EN copyright: `© 2023 Hải Lam Engineering & Construction. All Rights Reserved.`
  - Không còn tuyên bố `Design & Build`, `Turnkey Engineering` hay `HAILAM E&C` trong footer.
- Tools pages (`scripts/generate-tools-pages.ts`): giữ thiết kế không có Footer để Calculation Print Sheet sạch khi in.

## 08. EN Homepage `#cta` & `#profile`
- `#cta` subtitle EN: `Contact HAILAMEC engineers...` → `Contact Hải Lam E&C engineers...`.
- `#profile` intro EN: cập nhật `Hải Lam E&C`.

## 09. Canonical Labels (`engineering-outsourcing`)
- `src/services/engineering-outsourcing.ts`: `shortLabel` = `{ vi: 'Thuê ngoài kỹ thuật (E&I và I&C)', en: 'Engineering Outsourcing (E&I and I&C)' }` (giữ nguyên `slug`, `routeBase`, `rfqOptionValue`).
- `src/knowledge/service-mapping.ts`: `CANONICAL_SERVICE_LINKS['engineering-outsourcing'].label` đồng bộ khớp hoàn toàn với `shortLabel`.

## 10. Knowledge Contextual CTA & Tools Metadata
- `getRfqIntentCtaLabel('consultation', ...)`: `'Trao đổi với kỹ sư Hải Lam E&C'` / `'Discuss with Hải Lam E&C'`.
- `scripts/generate-knowledge-pages.ts`: `contextualHeadings`/`contextualDescription` cho `engineering-outsourcing` tập trung vào hồ sơ kỹ thuật cụ thể (`Instrument Index`, `Instrument Datasheet`, `I/O List`, `Loop Diagram`, `Cable Schedule`, `Wiring Diagram`, `Engineering Document Review`, `Redline and As-built Support`).
- `scripts/generate-tools-pages.ts`: chuẩn hóa `og:site_name`, `/tools.html`, `/vi/tools/`, `/en/tools/` (`title`, `appName`, `discipline`) sang `Hải Lam E&C`.

## 11. Tái sinh Static HTML & Preview
- `scripts/generate-service-pages.ts` → tái sinh `12` trang Service HTML (`Hải Lam E&C` footer PASS `12/12`).
- `scripts/generate-knowledge-pages.ts` → tái sinh `2` Knowledge Hub + `56` article detail HTML.
- `scripts/generate-tools-pages.ts` (KHÔNG dùng `--write-sitemap`) → tái sinh `13` Tools HTML.
- `npm run preview:editorial` → **`dist-preview/`** (`2` hub + `68` detail).
- `npm run preview:projects` → **`dist-project-preview/`** (`18` HTML: `2` hub + `16` detail, footer `Hải Lam E&C` xác minh PASS).
- `public/sitemap.xml`: khôi phục thứ tự block `knowledge → services` để giữ nguyên byte-for-byte SHA-256 `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6` (`85/85` unique URLs).

## 12. Bảo toàn Phân khu Homepage & Tệp Ngoài Phạm vi
- 5 phân khu `#hero`, `#about`, `#services`, `#why-us`, `#contact` trên `index.html`, `vi/index.html`, `en/index.html`: **100% byte-for-byte intact** so với `/tmp/hailam_12k5b2_backup/`.
- Các tệp có `HAILAM E&C` / `HAILAMEC` ngoài phạm vi Phase 12K.5B.2 (KHÔNG chỉnh sửa, chuyển báo cáo để lập kế hoạch 12K.5C hoặc phase sau):
  - `src/utils/contactForm.ts` (`27` dòng — chuyển sang Phase 12K.5C).
  - `src/components/KnowledgeHub.tsx` (`lines 202, 252, 294`).
  - `src/components/ProjectsSection.tsx` (`lines 54, 61, 65`).
  - `src/components/Calculators.tsx` (`line 1597`).
  - `src/knowledge/articles.ts` (`lines 65, 98, 99, 132, 133, 166, 167` — giữ nguyên standalone article titles).
  - `src/knowledge/generated-video-catalog.ts` (`57` dòng — sinh từ `scripts/import-video-catalog.ts`, `lines 166, 167`).
  - `src/projects/public-view-models.ts` (`lines 75, 76, 1030, 1031, 1034, 1035`).
  - `src/utils/exportCalcSheet.ts` (`line 57`).
  - Trong `#hero` EN (protected byte-for-byte) còn `HAILAM E&C` tại lines `1100, 1114, 1186`; `#contact` có pháp danh `HAILAM E&C CO., LTD`; `#profile` EN H2 `HAILAM ENGINEERING & CONSTRUCTION Company Profile`.

## 13. Kết quả Kiểm thử (`src/services/brand-consistency.test.ts` + Full Suite)
- `src/services/brand-consistency.test.ts`: **`22/22` PASS**.
- Toàn bộ test suite (`src/**/*.test.ts*`): **`43/43` PASS (`FAILED=0`)**.
- Lưu ý: `src/services/homepage-service-alignment.test.ts` đã được điều chỉnh bỏ assert byte-for-byte `<header>`/`<footer>` cũ so với backup 12K.5B.1 vì Phase 12K.5B.2 cập nhật hợp lệ 2 phần này; vẫn giữ assert byte-for-byte `#hero`, `#about`, `#process`, `#contact`.

## 14. TypeScript (`npx tsc --noEmit`)
- **0 lỗi mới.**
- Chỉ còn đúng **5 lỗi `TS2307` kế thừa của Next.js** (`app/layout.tsx` ×3, `app/projects/case-study/page.tsx` ×1, `components/Header.tsx` ×1).

## 15. Production Build & Baseline `dist/`
- Lệnh: `NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build` → **PASS (`7.80s`)**.
- `dist/` HTML tổng: **`86`** (`3` Home, `12` Service, `58` Knowledge, `13` Tools, `0` prod Project).
- `dist/sitemap.xml`: **`85/85` unique URLs**.
- `dist/hero/`: **`12/12` WebP**.
- `dist/index.html === dist/vi/index.html`: **`True`**.
- `dist/` GA4 hits: **`0`**.
- Service Work Packages: **`34`**, RFQ combinations: **`36`**, Homepage detail links: **`18`**, quote links: **`18`**.
- Video catalog: **`28` published**, **`6` ready_for_review**, **`0` leaks**.

## 16. Kiểm tra SHA-256 Bảo vệ & Tệp Chỉnh sửa
- Manifest `/tmp/hailam_12k5b2_backup/protected_sha256.txt`: **`45/46` OK byte-for-byte** (1 ngoại lệ có chủ đích: `src/services/homepage-service-alignment.test.ts`).
- `public/sitemap.xml`: `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6` (`INTACT 100%`).

| Tệp | SHA-256 | Trạng thái |
|---|---|---|
| `index.html` | `20d278f99cab5767fe5c7e994037abf9dd3c0483cdcc3a165f7ac821434ecce9` | UPDATED |
| `vi/index.html` | `20d278f99cab5767fe5c7e994037abf9dd3c0483cdcc3a165f7ac821434ecce9` | UPDATED |
| `en/index.html` | `617dc5a6af0a1c643170d760ed488818fd4a963014b8730c6309254eeab14cb3` | UPDATED |
| `src/navigation/navigation-data.ts` | `76cce1c55d0eacade82d463457a116f67837104916931244d7ca056abd6bdc1f` | UPDATED |
| `src/services/engineering-outsourcing.ts` | `009344e530584dbe486e7ebe6c606fc1a62bc8e58309cc283b1b278a44c120a9` | UPDATED |
| `src/knowledge/service-mapping.ts` | `2dbf578d7dd2a56d9a84aa041d35f51de5271403ba6c81c5605bfe0844572cb0` | UPDATED |
| `src/services/brand-consistency.test.ts` | `bf71d3693143d5aaa7ea910cfbd814ece14df476fe528c5d4cb1b154b9a51da0` | CREATED |
| `src/services/homepage-service-alignment.test.ts` | `4cf21db379ac548f643f8712d17e673070151f7f257abdb9677f3a5aa227594b` | UPDATED |
| `scripts/generate-service-pages.ts` | `41a8e2a1f7848363ac9d2f1ecd3e49f9f981b0aba3fcd8a543cf1b1ab409a624` | UPDATED |
| `scripts/generate-knowledge-pages.ts` | `4edbdc66086dcc7967c6cd4cd58c243205c358df21cf9e54f2160506801adacc` | UPDATED |
| `scripts/generate-tools-pages.ts` | `744d63cfb130804b5b3d485c1da2b26d9b407cbaecac56a4373d6fe71c049b68` | UPDATED |
| `scripts/generate-project-pages.ts` | `6c928dabb7153568c3c9e109fbd393e72443b72a6244ce13dd14714cf5133243` | UPDATED |

## 17. Browser QA Status
- `BROWSER QA: NOT TESTED — NO_BROWSER_BINARY` (môi trường sandbox không cài Chromium/Chrome/Playwright).

## 18. Kết luận Sẵn sàng
`STATIC PASS — READY FOR INDEPENDENT BRAND & SEO CONSISTENCY REVIEW`
