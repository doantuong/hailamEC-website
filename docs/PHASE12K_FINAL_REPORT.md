# HẢI LAM E&C — PHASE 12K FINAL REPORT (REV.01)

- **Ngày lập báo cáo:** 2026-12-28 (cập nhật `R03`: 2026-12-28)
- **Phạm vi nghiệm thu:** Toàn bộ Phase 12K (`12K.0` → `12K.5C.2-R1` → `12K-FINAL` → `12K-FINAL-R02` → `12K-FINAL-R03`)
- **Môi trường kiểm toán:** Workspace tĩnh tại `/app/applet` (Node.js v22.24.0, Vite, TypeScript; **bản vá `R02` chỉ sửa `Calculators.tsx` + `analytics-service-mapping.test.ts`; bản vá `R03` chỉ sửa `contactForm.ts` + `rfq-template-sync.test.ts`**)
- **Tình trạng Browser QA trong phiên:** `BROWSER QA: NOT TESTED — NO_BROWSER_BINARY`
- **Trạng thái nghiệm thu cuối cùng:** `STATIC PASS — RELEASE CANDIDATE READY FOR INDEPENDENT CHROMIUM QA`

---

## 1. Tổng quan toàn bộ Phase 12K

Phase 12K nâng cấp toàn diện hệ thống thương mại B2B song ngữ Việt–Anh của **Hải Lam E&C** (**Hải Lam Engineering & Construction**) trên nền tảng static-first hiện hữu (`86` trang HTML production, `0` trang dự án chưa xác thực ngoài production), bao phủ từ nội dung kỹ thuật–thương mại `6` dịch vụ cốt lõi, định vị trang chủ, chuẩn hóa thương hiệu toàn cầu, tối ưu hệ thống báo giá RFQ (`11` dịch vụ, `36` prefill, sửa lỗi đồng bộ template Chromium), tới toàn vẹn dữ liệu đo lường analytics không PII và không kích hoạt GA4 thật.

Toàn bộ kết quả kiểm toán tại **Phase 12K-FINAL** được xác minh trên **nguyên trạng mã nguồn sau `12K.5C.2-R1`** — không chỉnh sửa bất kỳ tệp production, test hay cấu hình build nào.

---

## 2. Tóm tắt kiến trúc & phạm vi thay đổi theo từng Phase

| Giai đoạn | Hạng mục chính | Kết quả chốt |
|---|---|---|
| **12K.0** | Workspace Recovery & Baseline Verification | Xác nhận đọc `14` tệp nền, quyền ghi/xóa `docs/`, baseline `12I-FINAL` & `12J.3-R2` nguyên vẹn |
| **12K.1** | Commercial Service Content Architecture (Rev.01) | Thiết kế mô hình **34 work packages** (`7+7+5+5+5+5`) và ma trận VI/EN (`PHASE12K_CONTENT_AUDIT.md`, `PHASE12K_CONTENT_MATRIX.md`) |
| **12K.2 / 12K.2-R1** | P0 Commercial Upgrade (`IC` + `EO`) & R1 Fix | `IC-01..IC-07` + `REF`, `WP-01..WP-07` + `REF`, gỡ tuyên bố `100%`, thêm `service-p0-content.test.ts` (`38/38` PASS, Independent Chromium QA PASS) |
| **12K.3 / 12K.3-R1** | P1 Commercial Upgrade (`IA`, `EM`, `CT`) & R1 Refinement | `IA-01..05`, `EM-01..05`, `CT-01..05` + `REF-1..3`, tăng cường gói bảo trì định kỳ `EM-05` & tinh gọn copy `CT` (`39/39` PASS, Independent Chromium QA `120/120` PASS) |
| **12K.4** | P2 Commercial Upgrade (`industrial-electrical`) | `IE-01..IE-05` + `REF-1..3`, mẫu `Motor M-101` + `MCC–PLC Interface Review`, `service-p2-content.test.ts` (`40/40` PASS, Independent Chromium QA `40/40` PASS) |
| **12K.5A** | Commercial Copy Polish & Service UI Refinement | Tinh chỉnh B2B copy P2, lưới `#related-services` count-aware (`1/2/3/4`), gợi ý cuộn ngang `#sample-document`, `service-commercial-polish.test.ts` (`41/41` PASS, Independent Chromium QA `240/240` PASS) |
| **12K.5B.1** | Homepage Positioning & Six-Service Alignment | Đồng bộ `#services` (`6` thẻ ưu tiên, `data-service-slug`, `18` detail + `18` quote links, ảnh `/hero/*.webp`) & `#why-us` (`4` VI / `3` EN) trên `/`, `/vi/`, `/en/`, `homepage-service-alignment.test.ts` (`42/42` PASS, Independent Chromium QA `60/60` PASS) |
| **12K.5B.2** | Global Corporate Branding, Navigation, Footer & SEO | Chuẩn hóa hiển thị `Hải Lam E&C`, JSON-LD `6` `Service`, gỡ `CAD/BIM` & `Turnkey` khỏi nav/footer/Knowledge/Tools, `brand-consistency.test.ts` (`43/43` PASS) |
| **12K.5C.1** | Bilingual RFQ & Commercial Contact Optimization | Chuẩn hóa `11` nhãn `<select id="rfq-service">` (giữ nguyên value kỹ thuật), `18` templates VI/EN, `Hải Lam E&C` subject/body, `rfq-commercial.test.ts` (`44/44` PASS) |
| **12K.5C.2** | Service Analytics Mapping & Tracking Integrity | Chuẩn hóa `11` canonical categories + `instrumentation_cems` passthrough, sửa `3` RFQ options, ưu tiên `data-service-slug`, `service_category` allowlist, `analytics-service-mapping.test.ts` (`45/45` PASS) |
| **12K.5C.2-R1** | RFQ Service Template Synchronization Fix (P1) | Sửa bug Chromium giữ template cũ khi đổi `#rfq-service` từ query URL, theo dõi quyền sở hữu template, `rfq-template-sync.test.ts` (`16/16` checks, `180/180` transitions, `46/46` PASS) |
| **12K-FINAL** | Commercial Website Final Audit & Release Candidate | Tổng kiểm toán toàn hệ thống, khóa baseline SHA-256, đóng gói Clean Source ZIP & lập bộ tài liệu bàn giao (`46/46` PASS) |

---

## 3. Kết quả kiểm tra nội dung thương mại `6` dịch vụ

Kiểm toán trực tiếp dữ liệu TypeScript (`src/services/*.ts`) và `12` trang HTML dịch vụ trong `dist/{vi,en}/services/*/index.html`:

- **Tổng số gói công việc thương mại:** **`34` Work Packages** (loại trừ `REF` / `REF-1..3`), phân bổ chính xác:
  - `instrumentation-control` (**P0**): `7` (`IC-01..IC-07`) + `REF`, `6` challenges, `3` technicalScope groups, `10` inputs, `12` deliverables, `4` sample rows, `6` workflow steps, `3` engagement options, `5` insight points, `3` related services, `3` related tools, `8+8` FAQs.
  - `engineering-outsourcing` (**P0**): `7` (`WP-01..WP-07`) + `REF`, `3` challenges, `2` technicalScope groups, `10` inputs, `8` deliverables, `4` sample rows, `6` workflow steps, `3` engagement options, `4` insight points, `3` related services, `2` related tools, `8+8` FAQs.
  - `industrial-automation` (**P1**): `5` (`IA-01..IA-05`) + `REF-1..3`, `3` challenges, `3` technicalScope groups, `6` inputs, `13` deliverables, `5` sample rows, `6` workflow steps, `3` engagement options, `4` insight points, `3` related services, `4` related tools, `8+8` FAQs.
  - `industrial-electrical` (**P2**): `5` (`IE-01..IE-05`) + `REF-1..3`, `6` challenges, `3` technicalScope groups, `10` inputs, `12` deliverables, `4` sample rows (`Motor M-101` + `MCC–PLC`), `6` workflow steps, `3` engagement options, `9` insight points, `4` related services (grid 2×2), `2` related tools, `8+8` FAQs.
  - `environmental-monitoring` (**P1**): `5` (`EM-01..EM-05` gồm bảo trì định kỳ `EM-05`) + `REF-1..3`, `3` challenges, `2` technicalScope groups, `9` inputs, `17` deliverables, `4` sample rows, `6` workflow steps, `3` engagement options, `4` insight points, `3` related services, `3` related tools, `8+8` FAQs.
  - `commissioning-troubleshooting` (**P1**): `5` (`CT-01..CT-05`) + `REF-1..3`, `3` challenges, `3` technicalScope groups, `8` inputs, `11` deliverables, `4` sample rows (`STALE SCADA VALUE`), `6` workflow steps, `3` engagement options, `4` insight points, `3` related services, `4` related tools, `8+8` FAQs.
- **Tổng số FAQ song ngữ:** **`96` FAQ items (`6 × 8 × 2`)** trong cả dữ liệu nguồn lẫn `<details>` render thực tế trên `12` trang HTML (`8` FAQ mỗi trang).
- **Ranh giới thương mại & an toàn:** Giữ chặt nguyên tắc LOTO, không bypass interlock, không thi công trung/cao thế ngoài phạm vi hạ thế–điều khiển, không tự nhận công nhận hiệu chuẩn ISO/IEC 17025 hay cấp chứng nhận môi trường, không cam kết trực khẩn cấp 24/7.

---

## 4. Kết quả kiểm tra nhất quán thương hiệu (`A–F`)

Quét toàn bộ `86` tệp HTML trong `dist/`, bundle JS/CSS trong `dist/assets/` và mã nguồn `src/`:

| Nhóm phân loại | Chuỗi kiểm tra | Kết quả trong `dist/` HTML & phân tích chi tiết |
|---|---|---|
| **A — UI khách hàng (HTML tĩnh chính)** | `HAILAMEC` (không phải domain `hailamec.com`), `CAD/BIM`, `BIM 3D`, `ISO/IEC 17025`, `VIMCERTS`, `Guaranteed performance` | **`0` lần xuất hiện** trong `86` trang HTML `dist/`. |
| **A — Thông tin pháp lý / Schema / Knowledge JSON-LD** | `HAILAM E&C` (`72` hits trong `86` HTML) | Chỉ xuất hiện có chủ đích tại: (1) JSON-LD `Organization.alternateName` & `<p class="contact-legal-short">HAILAM E&C CO., LTD</p>` trên `3` trang chủ; (2) JSON-LD `name` bài Knowledge/Tools kế thừa (`... \| HAILAM E&C`). Toàn bộ `<title>`, `<header>`, `<footer>`, `og:site_name` và nội dung thương mại chính dùng **`Hải Lam E&C`**. |
| **A — React chunk phụ thuộc nguồn cũ** | `HAILAMEC` trong `FAQSection-DAdTfXwL.js` (`src/data/faqs.ts`), `Tổng thầu EPC cơ điện` trong `service-mapping-DbJt6OZ5.js` (`src/knowledge/articles.ts` L162) | Ghi nhận tồn tại ở lớp React/data kế thừa (không nằm trong HTML tĩnh SEO chính; đưa vào P3 backlog, không sửa code ở phase nghiệm thu). |
| **B — Technical option value bảo toàn** | `Global Remote Engineering / BIM`, `Turnkey EPC Project` | Giữ nguyên làm `<option value="...">` kỹ thuật trong `<select id="rfq-service">` (`index.html`, `vi/index.html`, `en/index.html`) và `ALLOWED_RFQ_SERVICE_MAP`; UI hiển thị nhãn đã chuẩn hóa (`Dịch vụ kỹ thuật thuê ngoài` / `Engineering Outsourcing` và `Phối hợp kỹ thuật dự án E&I` / `E&I Project Engineering Support`). |
| **C — Legacy analytics IDs** | `instrumentation_cems`, `Turnkey EPC` (key map) | Giữ trong bảng tương thích ngược `src/utils/analytics.ts`; `resolveServiceCardCategory()` ưu tiên `data-service-slug` nên không phát nhầm trên thẻ trang chủ. |
| **D — Legacy CSS selectors** | `.service-img[data-label="Turnkey EPC"]`, `#hailamec-floating-contact-root` | Selector CSS nội bộ được giữ lại nhằm bảo toàn style không vỡ giao diện. |
| **E — Internal / Legacy files không bundle** | `src/calculators/AICopilot.tsx`, `src/calculators/CalculatorApp.tsx` | Không được import vào bất kỳ entrypoint Vite production nào (`0` tham chiếu trong `dist/`). |
| **F — Ranh giới an toàn / pháp lý & định hướng thị trường** | `24/7` (`4` hits trên `commissioning-troubleshooting`), `Singapore` / `Australia` / `USA` | `24/7` là câu phủ định rõ ràng ở FAQ #1 (`"không cung cấp dịch vụ trực khẩn cấp 24/7"` / `"does not provide 24/7 emergency standby"`). Các tên quốc gia chỉ xuất hiện ở ví dụ placeholder form (`e.g., Vietnam, Australia, USA`) và đối tượng đội ngũ dự án quốc tế hỗ trợ từ xa, **không tuyên bố dự án đã thi công**. |

---

## 5. Kết quả kiểm tra trang chủ VI/EN & hành trình khách hàng

Kiểm tra trực tiếp `dist/index.html`, `dist/vi/index.html`, `dist/en/index.html`:

- **Thứ tự 6 thẻ dịch vụ (`#services`):** `instrumentation-control` → `engineering-outsourcing` → `industrial-automation` → `industrial-electrical` → `environmental-monitoring` → `commissioning-troubleshooting` trên cả `3` trang chủ.
- **Liên kết hành trình khách hàng:**
  - `6 × 3 = 18` detail links (`/{lang}/services/{slug}/`).
  - `6 × 3 = 18` quote links (`/{lang}/?service={slug}&intent=quote#contact`).
  - Card 06 giữ CTA gọi trực tiếp `tel:+84364518980` (`0364 518 980`).
- **About & Why Us & Contact:**
  - `#about` có đúng `2` trụ cột (`hl-about-pillar-title`: giải pháp kỹ thuật công nghiệp & dịch vụ kỹ thuật thuê ngoài từ xa).
  - `#why-us`: `4` `.feature-item` (VI) và `3` `.feature-item` (EN).
  - Hotline `+84364518980` và Email `info@hailamec.com` hiện diện đầy đủ trên cả `3` trang chủ.
  - Anchor kế thừa `#service-instrumentation`, `#service-epc`, `#hero`, `#about`, `#services`, `#why-us`, `#projects`, `#process`, `#cta`, `#technical`, `#profile`, `#contact` nguyên vẹn; ID HTML trùng lặp = **`0`**.
- **Tính toàn vẹn liên kết toàn site:** Quét toàn bộ `86` HTML trong `dist/` ghi nhận **`0` broken internal hrefs**, **`0` broken hash anchors**, **`0` project link leaks** (`/projects/`).

---

## 6. Kết quả kiểm tra hệ thống RFQ (`contactForm.ts`)

- **Homepage `<select id="rfq-service">`:** Đúng `1` placeholder + **`11` selectable options**, giữ nguyên `100%` `value` kỹ thuật, khớp nhãn VI/EN chuẩn hóa.
- **Tập hợp prefill & chuyển đổi dịch vụ:**
  - **`36/36` RFQ query prefill combinations** (`6` slugs × `3` intents × `2` langs) hợp lệ.
  - **`180/180` service transitions** (`6` nguồn × `5` đích × `3` intents × `2` langs) vượt qua mô phỏng DOM thật (`src/utils/rfq-template-sync.test.ts`, **`16/16` PASS**), xác nhận sửa triệt để bug Chromium `Environmental Monitoring → Industrial Electrical` (`Body` không còn dính CEMS/WQMS).
- **Bảo vệ dữ liệu & bảo mật đầu vào:**
  - Bảo toàn nội dung khi người dùng nhập (`input`), dán (`paste`), cắt (`cut`), xóa sạch (`""`), Browser restore khi init, hoặc Browser autofill âm thầm.
  - Chuyển sang `5` dịch vụ phụ xóa template do hệ thống quản lý (không xóa nội dung người dùng nhập); quay lại `6` dịch vụ chính khôi phục đúng `activeIntent`.
  - Hủy draft cũ (`draftRevision`) và loại bỏ kết quả async clipboard lạc hậu sau khi đổi dịch vụ; chống gán listener trùng khi gọi lại `initContactForm()`.
  - Bảo toàn Unicode tiếng Việt, lọc CRLF tránh header injection (`RFQ_SUBJECT_MAX_LENGTH = 180`), ngưỡng fallback `RFQ_MAILTO_URL_THRESHOLD = 2000` / `RFQ_GMAIL_URL_THRESHOLD = 3500`, không tự động gửi email, chỉ tạo draft tới `info@hailamec.com`.
- **Bộ test RFQ:** `contactForm.test.ts` PASS + `rfq-commercial.test.ts` (`28/28` PASS) + `rfq-template-sync.test.ts` (`16/16` PASS).

---

## 7. Kết quả kiểm tra Analytics & Privacy (`analytics.ts`)

- **Ánh xạ chuẩn:**
  - **`6/6` public service slugs** map chuẩn sang canonical categories (`PUBLIC_SERVICE_SLUG_MAP`).
  - **`11/11` RFQ `<option>` values** map chuẩn (`0` dịch vụ cốt lõi rơi về `general_engineering`).
  - **`11` canonical categories + `1` legacy passthrough (`instrumentation_cems`)** cho nhãn mơ hồ cũ; Card 01 phát `instrumentation_control`, Card 05 phát `environmental_monitoring` (nhờ ưu tiên `data-service-slug`).
- **Tập sự kiện & bảo mật dữ liệu:**
  - Đầy đủ nhóm sự kiện RFQ (`rfq_start`, `rfq_validation_success`, `rfq_draft_generated`, `rfq_gmail_click`, `rfq_mailto_click`, `rfq_copy_click`), tương tác liên hệ (`contact_{phone|zalo|whatsapp|messenger|email}_click`), `service_interest`, `company_profile_click`, `calculator_used`, `technical_article_search`, `language_switch`.
  - `ALLOWED_PARAM_KEYS` & `ALLOWED_EMITTED_SERVICE_CATEGORIES` chặn hoàn toàn PII (`email`, `phone`, `name`, `company`), nội dung email draft và free-text chưa chuẩn hóa; `buildSanitizedPageLocation()` chỉ giữ UTM an toàn.
- **Kiểm tra trên bundle production (`dist/assets/*.js`):** **`0` chuỗi Measurement ID `G-...` thật**, cấu hình mặc định `VITE_GA4_MEASUREMENT_ID=DISABLED`, `VITE_ANALYTICS_REQUIRE_CONSENT=true`, **`0` request mạng GA4 thực** trong `30/30` kiểm tra của `analytics-service-mapping.test.ts`.

---

## 8. Kết quả kiểm tra Hero Slider

- **HTML & Tài nguyên ảnh:** `6` slides (`hero-slide-01..06`) trên cả `/`, `/vi/`, `/en/`; **`12/12` tệp `.webp` desktop + mobile** trong `public/hero/` khớp `dist/hero/`; bộ đếm `.hl-hero-counter` (`01 / 06`), **không** có progress bar.
- **Hành vi & CSS (`src/hero/`):** Autoplay `3000ms`, crossfade `600ms`, khởi tạo `manuallyPaused = false`, hỗ trợ bàn phím (`ArrowLeft`/`ArrowRight`), swipe pointer/touch, `prefers-reduced-motion`, SVG trong nút điều khiển đặt `pointer-events: none` tránh lệch hit-test, không xung đột với Floating Contact. **`17/17` checks trong `hero-slider.test.ts` PASS**.

---

## 9. Kết quả kiểm tra Shared Header, Mobile Drawer, Responsive & Print CSS

- Quét toàn bộ **`85/85` trang production chính** (`dist/tools.html` là trang redirect legacy hợp lệ):
  - `85/85` có `<div class="top-bar hl-topbar">`, `<header class="site-header hl-site-header...">`, cơ chế `.mobile-menu-toggle` + `#hl-mobile-drawer`, và `<link rel="stylesheet" ...>` nằm trong `<head>`.
  - **`0` trang có HTML ID trùng lặp** trên toàn bộ `86` tệp HTML `dist/`.
- `site-header-render.test.tsx`, `mobile-drawer.test.ts`, `floating-contact-visibility.test.ts`, `service-header-integration.test.ts`, `knowledge-header-integration.test.ts`, `tools-header-integration.test.ts`, `project-header-integration.test.ts` đều **PASS** (`100%`).

---

## 10. Kết quả kiểm tra SEO, Metadata, Sitemap & Legacy Exceptions

- **Kho trang HTML production (`dist/`):** **`86` tệp HTML** gồm `3` Home (`dist/index.html`, `dist/vi/index.html`, `dist/en/index.html`), `12` Service (`6` VI + `6` EN), `58` Knowledge (`29` VI + `29` EN gồm Hub + `28` bài), `13` Tools (`dist/tools.html` legacy redirect + `12` trang `dist/{vi,en}/tools/*`), và **`0` trang Project production**.
- **Tính đồng nhất trang chủ VI:** `index.html === vi/index.html` khớp SHA-256 ở cả source (`f39022d867ebc7d2bb228c96fd043f50a1eeb284820fdb692460e19704848b40`) lẫn `dist/` build output.
- **Metadata & JSON-LD:**
  - `73/73` trang Home, Service và Knowledge có đủ `<title>`, `<meta name="description">`, đúng `1` `<h1>`, `canonical`, `hreflang="vi"`, `hreflang="en"`, `hreflang="x-default"` và JSON-LD hợp lệ.
  - **Ngoại lệ hợp lệ đã xác minh:**
    1. `dist/tools.html`: trang chuyển hướng legacy `<meta http-equiv="refresh" ... /vi/tools/>` không nằm trong `sitemap.xml`.
    2. `12` trang `dist/{vi,en}/tools/*`: có đủ `canonical`, `hreflang="vi"`, `hreflang="en"`, JSON-LD, `1` `<h1>` (không phát `hreflang="x-default"` theo thiết kế Phase 11).
- **Sitemap (`public/sitemap.xml` === `dist/sitemap.xml`):** SHA-256 `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6`, chứa đúng **`85/85` URL duy nhất**, **`85/85` URL ánh xạ tồn tại tệp HTML trong `dist/`**, **`0` URL `/projects/`**.

---

## 11. Kết quả kiểm tra Video Catalog & Project Lifecycle Guard

- **Video Catalog (`content/video-catalog.csv`):** **`28` video `published`** và **`6` video `ready_for_review`** (`HLVID-002`, `HLVID-003`, `HLVID-004`, `HLVID-010`, `HLVID-024`, `HLVID-030`).
- **Kiểm tra rò rỉ trong `dist/`:** **`0` slug, `0` URL TikTok/Facebook/YouTube, `0` thẻ video/JSON-LD/sitemap** của `6` video `ready_for_review` xuất hiện trong `dist/`. (Lưu ý kỹ thuật: mã ID khóa tra cứu tĩnh `HLVID-*` trong bảng mapping `VIDEO_TOPIC_SERVICE_MAP` của `src/knowledge/service-mapping.ts` chỉ là khóa ánh xạ dịch vụ không chứa URL/nội dung video và được `publication-lifecycle.test.ts` xác nhận an toàn).
- **Project Portfolio Guard:** `src/projects/project-data.ts` giữ nguyên `PROJECT_RECORDS = []` (`0` bản ghi public). `npm run preview:projects` sinh đúng **`18` HTML preview nội bộ** (`2` Hub + `16` Case Study) tại `dist-project-preview/` tách biệt hoàn toàn khỏi `dist/`.

---

## 12. Kết quả kiểm tra Automated Tests

- Thực thi toàn bộ `find src -name '*.test.ts' -o -name '*.test.tsx' | sort` qua `npx tsx` sau `npm run preview:projects`:
  - **Tổng số test suites:** **`46`**
  - **PASS:** **`46 / 46`** (`100%`)
  - **FAIL:** **`0`**

---

## 13. Kết quả kiểm tra TypeScript Check

- Lệnh: `npx tsc --noEmit`
- **Exit code:** `2`
- **Chi tiết:** Còn đúng **`5` lỗi `TS2307` kế thừa** từ bộ file Next.js gốc không dùng trong Vite static build (`app/layout.tsx` dòng 1, 2, 4; `app/projects/case-study/page.tsx` dòng 2; `components/Header.tsx` dòng 4).
- **Lỗi mới phát sinh trong Phase 12K:** **`0`**.

---

## 14. Kết quả kiểm tra Double Production Build & Bundle Sizes

Thực thi **2 lần build production liên tiếp** với `NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`:

- **Build #1:** `PASS` (`7.66s`) — **Build #2:** `PASS` (`7.52s`)
- **Đối chiếu SHA-256 toàn bộ cây `dist/` giữa Build #1 và Build #2:** `diff` trả về **rỗng (`0` sai khác)** — build hoàn toàn tất định (`100%` deterministic).
- **Kích thước Bundle `dist/assets/` (Build #1 & #2 giống hệt nhau):**

| Tệp Bundle | Raw Size | Gzip Size |
|---|---|---|
| `language-switcher-noJadqp0.js` | `267.89 kB` | `82.56 kB` |
| `service-mapping-DbJt6OZ5.js` | `199.36 kB` | `51.73 kB` |
| `knowledge-entry-B11vejWc.js` | `101.74 kB` | `23.90 kB` |
| `ProjectsSection-kSYuJZWb.js` | `81.91 kB` | `19.76 kB` |
| `tools-entry-DFpG6bTn.js` | `73.29 kB` | `16.76 kB` |
| `index-Zn8d2SxL.js` | `13.12 kB` | `4.98 kB` |
| `FloatingContact-DJ7cyf5D.js` | `12.85 kB` | `4.61 kB` |
| `ConsentBanner-6ZHXIBpe.js` | `4.77 kB` | `2.06 kB` |
| `services-entry-CREUImSZ.js` | `4.74 kB` | `1.88 kB` |
| `FAQSection-DAdTfXwL.js` | `3.73 kB` | `1.84 kB` |
| `site-header-controller-C3il1qmR.js` | `1.05 kB` | `0.55 kB` |
| `index-CwmN3pUb.css` | `136.37 kB` | `24.12 kB` |
| `tools-entry-BQKgt3KG.css` | `86.73 kB` | `15.57 kB` |
| `services-entry-lfEwWe8t.css` | `81.16 kB` | `14.46 kB` |
| `knowledge-entry-DevGE_sf.css` | `79.45 kB` | `13.97 kB` |
| `language-switcher-DaWLsh7t.css` | `22.22 kB` | `4.25 kB` |
| `ProjectsSection-vnCEXhlQ.css` | `13.32 kB` | `2.98 kB` |
| `site-header-controller--KaiFD9s.css` | `3.69 kB` | `1.22 kB` |

---

## 15. Kết quả kiểm tra Browser QA & Giới hạn môi trường

- **Trạng thái phiên kiểm toán hiện tại:** `BROWSER QA: NOT TESTED — NO_BROWSER_BINARY` (môi trường Linux container không cài `chromium`, `chromium-browser`, `google-chrome` hoặc `playwright`).
- **Hồ sơ Browser QA từ các đợt trước (chủ sở hữu đã xác nhận độc lập):** `12K.3-R1` (`120/120` responsive, `18/18` RFQ, `48/48` FAQ), `12K.4` (`40/40` responsive, `36/36` RFQ, `16/16` IE FAQ), `12K.5A` (`240/240` service responsive), `12K.5B.1 + 12K.5B.2` (`60/60` homepage responsive, `18/18` homepage RFQ, `24/24` print checks).
- **Hạng mục bắt buộc chủ sở hữu kiểm tra lại trên Chromium trước khi publish chính thức:** Chuỗi hành trình sau `12K.5C.1`, `12K.5C.2` và bản vá `12K.5C.2-R1` (`Environmental Monitoring → Industrial Electrical`, `320px/390px/768px/1440px`, tương tác nhập/dán/cắt/xóa/autofill và Console `0` JS errors / `0` network calls tới GA4).

---

## 16. Danh sách tồn đọng mức thấp / ngoài phạm vi (P3 Backlog)

Không có lỗi mức P0, P1 hoặc P2 nào cản trở phát hành. Ghi nhận các điểm tồn đọng P3 ngoài phạm vi Phase 12K (không tự ý sửa để giữ nguyên trạng mã nguồn):

1. Các tệp React/Next.js kế thừa hoặc chưa tích hợp hoàn chỉnh: `src/components/FAQSection.tsx` (`src/data/faqs.ts` còn chữ `HAILAMEC` ở 2 câu FAQ mount vào `#react-faq-root`), `src/components/KnowledgeHub.tsx`, `src/components/ProjectsSection.tsx`, `src/components/Calculators.tsx`, `src/knowledge/articles.ts` (dòng 162 có nhãn ngành `{ vi: 'Tổng thầu EPC cơ điện', en: 'Turnkey EPC Project' }`), `src/utils/exportCalcSheet.ts`, `src/knowledge/generated-video-catalog.ts`, và các tệp Next.js `app/*` / `components/Header.tsx` gây 5 lỗi `TS2307` kế thừa.
2. `12` trang `dist/{vi,en}/tools/*` không có thẻ `<link rel="alternate" hreflang="x-default">` (giữ nguyên hành vi từ Phase 11).
3. `package.json` chưa định nghĩa script `lint` (tình trạng kế thừa).

---

## 17. Baseline SHA-256 trước và sau kiểm toán

Đã lưu toàn bộ bảng băm `346` tệp nguồn trước kiểm toán (`pre_audit_sha256.txt`) và đối chiếu lại sau khi hoàn tất toàn bộ bước build, test, audit và viết tài liệu:

- **Số tệp mã nguồn production (`src/`, `scripts/`, `index.html`, `vi/`, `en/`, `public/`, `content/`, `package.json`, `vite.config.ts`, `tsconfig.json`, `.env.example`, `.github/`), test (`*.test.ts*`) bị thay đổi trong 12K-FINAL:** **`0` tệp** (`100%` nguyên vẹn).
- **Checksum chốt sau `12K.5C.2-R1` (đối chiếu khớp 100%):**
  - `src/utils/contactForm.ts`: `0166d1f6ea7e84d4a3de2aa304868602c5bab041739be5253bcf834ae42dc389`
  - `src/utils/analytics.ts`: `b3b21108e39fe57e8eb39425a2e85aa72ed8de2f3fb55167b8e8a58a62ea4ce2`
  - `src/utils/rfq-template-sync.test.ts`: `6dd2a30c97ce87d3ee2d8b56e877f897f3e806d206d6e9a82bed1ce8ef48480b`
  - `public/sitemap.xml`: `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6`
  - `public/robots.txt`: `4c430bfe7f72327b64c687baef099a226fb01d90df6faa963e6a571babcaa996`
  - `index.html` === `vi/index.html`: `f39022d867ebc7d2bb228c96fd043f50a1eeb284820fdb692460e19704848b40`
  - `en/index.html`: `ea16fa66f0596493be44e0b4ece0306b506f83227b4b2c667bc7e5f57b3ac10e`
  - `src/projects/project-data.ts`: `a468247c572e0d587ca9bedb7f82bd6e8d45d9c05c9f25f780fd6ef1431656a1`
  - `content/video-catalog.csv`: `c2da98c37e6759f081adafa5e8d020de26c1a0a44a4e7eb4b3f3f9196734a93a`
- **Các tệp duy nhất được tạo/cập nhật trong `12K-FINAL`:**
  1. `docs/PHASE12K_FINAL_REPORT.md` *(tạo mới)*
  2. `docs/PHASE12K_RELEASE_CHECKLIST.md` *(tạo mới)*
  3. `docs/PHASE12K_OWNER_VERIFICATION.md` *(tạo mới)*
  4. `docs/PHASE12K_PROGRESS.md` *(cập nhật trạng thái cuối)*

---

## 18. Quy chuẩn đóng gói Clean Source ZIP & Xác minh build độc lập

- **Tệp phát hành source sạch:** `../HAILAM-PHASE12K-FINAL-SOURCE-R01.zip` (`/app/HAILAM-PHASE12K-FINAL-SOURCE-R01.zip`).
- **Bao gồm đầy đủ để rebuild:** `index.html`, `vi/`, `en/`, `tools.html`, `index.css`, `index.tsx`, `src/`, `scripts/`, `components/`, `app/`, `public/`, `content/`, `docs/`, `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json`, `next.config.js`, `metadata.json`, `.env.example`, `.gitignore`, `.github/`.
- **Loại trừ tuyệt đối:** `node_modules/`, `dist/`, `dist-project-preview/`, `dist-preview/`, `.project-preview-src/`, `.preview-src/`, `.git/`, `.aistudio/` (chứa file ZIP artifact phiên cũ), tệp `.env` riêng tư (nếu có), cache/log/OS/backup tạm và nested ZIP.
- **Kiểm tra độc lập sau đóng gói:** Giải nén sang thư mục tạm sạch không có `/tmp/hailam_*`, kiểm tra `npm run preview:projects`, `npx tsc --noEmit`, `NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build` và toàn bộ `46/46` test suites để chứng minh gói ZIP tự lập hoàn toàn (`0` phụ thuộc thư mục backup bên ngoài).

---

## 19. Hướng dẫn bàn giao & kiểm tra độc lập cho Chủ sở hữu

Chủ sở hữu thực hiện theo đúng hai tài liệu đi kèm:
- `docs/PHASE12K_OWNER_VERIFICATION.md` — Quy trình tự chạy build sạch từ ZIP, mở Preview trên Chromium thực tế (`320px/390px/768px/1440px`), và xác minh bug fix `12K.5C.2-R1` cùng GA4/Consent.
- `docs/PHASE12K_RELEASE_CHECKLIST.md` — Bảng kiểm tra Go/No-Go, cấu hình GA4 khi sẵn sàng (hoặc giữ `DISABLED`), phát hành GitHub/Static Hosting và quy trình rollback.

---

## 20. Bản vá bổ sung Phase 12K-FINAL-R02 — Calculator Analytics Integrity Fix

> **Ghi chú nguồn áp dụng:** Không tìm thấy file đính kèm `HAILAM-12K-Analytics-PATCH-R02.zip` trong workspace nên đã áp dụng trực tiếp bản vá chuẩn lên đúng **2 tệp** được chỉ định:

1. **`src/components/Calculators.tsx`** (`SHA-256`: `84a677c8c991f7e1672ac97d22f0ce7db5c22ccea599903e3e160cb32cce07c1` → `448204debdba453a8c55fe405f685b8fdceb28b839ce9dd22c71da8afbdce942`)
   - Bổ sung `normalizeServiceCategory` vào import từ `../utils/analytics`.
   - Tại CTA `Request Detailed Engineering`, thay `service_category: spec.serviceCategory` bằng `service_category: normalizeServiceCategory(serviceSlug)` (tái sử dụng `serviceSlug` hiện có từ `mapCalculatorCategoryToServiceSlug()`).
   - Không thay đổi công thức tính toán, giao diện hay RFQ routing.
2. **`src/utils/analytics-service-mapping.test.ts`** (`SHA-256`: `666d5d66eff3068469d3c2600e1c762d65d4e6ebc3f7be4dab8d92556f9529b4` → `3f9a3d45e9dc022b30c348f4fefccfc10ed9d81d868a4fb303868feff01368b2`)
   - Bổ sung regression test **`#31`** xác nhận toàn bộ `5` calculator trên cả `VI` và `EN` (`10/10` kiểm tra) phát `service_category` chuẩn khớp với dịch vụ đích của RFQ consultation sau khi đi qua `sanitizeAnalyticsParams()`.

### Kết quả kiểm chứng sau bản vá `R02`
- **Analytics mapping tests (`analytics-service-mapping.test.ts`):** **`31/31` PASS** (`0` network calls).
- **RFQ template sync (`rfq-template-sync.test.ts`):** **`16/16` PASS** (**`180/180` transitions**).
- **Full test suite:** **`46/46` PASS** (`project-header-integration.test.ts` xác nhận PASS sau khi chạy `npm run preview:projects` sinh `18` HTML preview tại `dist-project-preview/`).
- **TypeScript (`npx tsc --noEmit`):** exit `2`, chỉ còn đúng **`5` lỗi `TS2307` Next.js kế thừa**, **`0` lỗi mới**.
- **Production build (`NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`):** **`PASS` (`12.19s`)** — **`86` HTML**, **`85/85` unique sitemap URLs**, **`12` Hero WebP**, **`0` GA4 Measurement IDs** trong `dist/assets/*.js`.
- **Bundle thay đổi:** `tools-entry` (`73.29 kB`, gzip `16.77 kB`), `language-switcher` (`267.90 kB`, gzip `82.57 kB`).
- **Tệp bảo vệ nguyên vẹn SHA-256:**
  - `src/utils/contactForm.ts`: `0166d1f6ea7e84d4a3de2aa304868602c5bab041739be5253bcf834ae42dc389`
  - `src/utils/analytics.ts`: `b3b21108e39fe57e8eb39425a2e85aa72ed8de2f3fb55167b8e8a58a62ea4ce2`
  - `public/sitemap.xml`: `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6`
- **Lưu ý gói ZIP:** Gói `../HAILAM-PHASE12K-FINAL-SOURCE-R01.zip` được đóng gói trước bản vá `R02` (không yêu cầu đóng gói lại trong phạm vi `R02`).

---

## 21. Bản vá bổ sung Phase 12K-FINAL-R03 — RFQ Restored Service Consistency Fix

> **Ghi chú nguồn áp dụng:** Không tìm thấy file đính kèm `HAILAM-12K-RFQ-PATCH-R03.zip` trong workspace nên đã áp dụng trực tiếp bản vá chuẩn lên đúng **2 tệp** được chỉ định:

1. **`src/utils/contactForm.ts`** (`SHA-256`: `0166d1f6ea7e84d4a3de2aa304868602c5bab041739be5253bcf834ae42dc389` → `0150e15fa284c1110cad4755e104ddab2846098224ef3e8b3faf042882088a2b`)
   - Trong `applyRfqQueryPrefillInternal()`, bổ sung 2 điều kiện ngay trước `prefill.messageTemplate`:
     `serviceControl instanceof HTMLSelectElement &&` và `serviceControl.value === prefill.serviceOptionValue &&`.
   - Ngăn trình duyệt tự chèn template sai dịch vụ khi `<select id="rfq-service">` được khôi phục khác với tham số URL; giữ nguyên mọi hành vi khi dịch vụ trùng URL.
2. **`src/utils/rfq-template-sync.test.ts`** (`SHA-256`: `6dd2a30c97ce87d3ee2d8b56e877f897f3e806d206d6e9a82bed1ce8ef48480b` → `f9caaa74f78d377ac896a32c55098859c4e386da7ea9f6d8ae25bf29a025cc76`)
   - Bổ sung regression test **`#17`** kiểm tra `18` trường hợp (`2` ngôn ngữ × `3` intent × `3` trạng thái dịch vụ khôi phục: `Industrial Electrical Engineering`, `Electrical Panel Design`, `Environmental Monitoring (CEMS/WQMS)`), xác nhận chặn chèn template sai, bảo toàn trường hợp trùng URL và không rò rỉ template sai vào bản nháp Gmail/Mailto.

### Kết quả kiểm chứng sau bản vá `R03`
- **Project preview (`npm run preview:projects`):** **`PASS` (`2.82s`, `18` HTML preview)**.
- **RFQ template sync (`rfq-template-sync.test.ts`):** **`17/17` PASS** (gồm **`180/180` transitions** và **`18/18` restored-service cases**).
- **Analytics mapping (`analytics-service-mapping.test.ts`):** **`31/31` PASS** (`R02` nguyên vẹn).
- **Full test suite:** **`46/46` PASS (`FAIL = 0`)**.
- **TypeScript (`npx tsc --noEmit`):** exit `2`, chỉ còn đúng **`5` lỗi `TS2307` Next.js kế thừa**, **`0` lỗi mới**.
- **Production build (`NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`):** **`PASS` (`12.07s`)** — **`86` HTML**, **`85/85` unique sitemap URLs**, **`12/12` Hero WebP**, **`0` GA4 Measurement IDs** trong `dist/assets/*.js`.
- **Bundle sau `R03`:** `language-switcher` (`267.96 kB`, gzip `82.58 kB`).
- **Tệp bảo vệ nguyên vẹn SHA-256:**
  - `src/utils/analytics.ts`: `b3b21108e39fe57e8eb39425a2e85aa72ed8de2f3fb55167b8e8a58a62ea4ce2`
  - `src/components/Calculators.tsx` (`R02`): `448204debdba453a8c55fe405f685b8fdceb28b839ce9dd22c71da8afbdce942`
  - `src/utils/analytics-service-mapping.test.ts` (`R02`): `3f9a3d45e9dc022b30c348f4fefccfc10ed9d81d868a4fb303868feff01368b2`
  - `public/sitemap.xml`: `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6`

---

## 22. Kết luận nghiệm thu

`STATIC PASS — RELEASE CANDIDATE READY FOR INDEPENDENT CHROMIUM QA`
