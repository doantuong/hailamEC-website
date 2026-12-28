# HẢI LAM E&C — PHASE 12K.5B.1 RELEASE REPORT
## Homepage Corporate Positioning & Six-Service Alignment (Rev.01)

**Ngày cập nhật:** 2026-12-27  
**Trạng thái:** `STATIC PASS — READY FOR INDEPENDENT HOMEPAGE REVIEW`  
**Phạm vi:** Chỉ đồng bộ `<section id="services">`, `<section id="why-us">` và quy tắc CSS ảnh nền `.service-img` trên `index.html`, `vi/index.html`, `en/index.html`. Không bắt đầu Phase 12K.5B.2 hoặc Phase 12K.5C.

---

## 1. Tệp đã tạo và chỉnh sửa

- **Chỉnh sửa:**
  - `index.html` (`#services`, `#why-us`, CSS `.service-img`)
  - `vi/index.html` (đồng bộ byte-for-byte với `index.html`)
  - `en/index.html` (`#services`, `#why-us`, CSS `.service-img`)
  - `docs/PHASE12K_PROGRESS.md`
- **Tạo mới:**
  - `src/services/homepage-service-alignment.test.ts`
  - `docs/PHASE12K5B1_RELEASE_REPORT.md`
- **Sao lưu ngoài repo:** `/tmp/hailam_12k5b1_backup/` (`index.html`, `vi_index.html`, `en_index.html`).

---

## 2. Phân khu `#services` — Trước & Sau

### Tiếng Việt (`index.html` & `vi/index.html`)
- **Trước:** H2 cũ gồm 6 thẻ theo thứ tự `industrial-automation` (`#smart-dashboard`), `industrial-electrical` (`#service-epc`, *Tổng Thầu Thi Công Cơ Điện (EPC)*), `instrumentation-control` + `environmental-monitoring` gộp chung (`#service-instrumentation`), `engineering-outsourcing` (*Kỹ Thuật Thuê Ngoài & CAD/BIM*), *Bảo Trì & Ổn Định Vận Hành Nhà Máy* (`Industrial Maintenance`), *Hỗ Trợ Xử Lý Sự Cố Tự Động Hóa Theo Yêu Cầu* (`Automation Diagnostics`). Liên kết báo giá trỏ `#contact` chung.
- **Sau:** H2 **`Dịch vụ kỹ thuật công nghiệp`**; đoạn mở đầu định vị lõi Đo lường & Điều khiển (I&C), hỗ trợ chủ đầu tư/EPC/SI theo từng gói công việc hoặc phối hợp theo dự án (không còn `CAD/BIM`, không còn tổng thầu EPC trọn gói).

### Tiếng Anh (`en/index.html`)
- **Trước:** H2 `Core Engineering Capabilities`, 6 thẻ cũ tương ứng (`Turnkey Electrical & M&E EPC Contracting`, `Engineering Outsourcing & CAD/BIM Support`, gộp `I&C` + `Environmental Monitoring`, `Plant Maintenance & Operational Reliability`, v.v.).
- **Sau:** H2 **`Industrial Engineering Services`**; đoạn mở đầu: *"With Instrumentation & Control (I&C) at the core of our engineering capabilities, Hải Lam E&C supports plant owners, EPC contractors and system integrators with engineering design, documentation, system integration and commissioning support. Services can be delivered as individual work packages or coordinated to meet project requirements."*

---

## 3. Sáu thẻ dịch vụ VI / EN (đúng thứ tự ưu tiên)

| # | `data-service-slug` | Legacy `id` | `data-label` | Tiêu đề VI | Tiêu đề EN |
|---|---|---|---|---|---|
| 01 | `instrumentation-control` | `service-instrumentation` | `I&C and CEMS` | Đo lường & Điều khiển (I&C) | Instrumentation & Control Engineering |
| 02 | `engineering-outsourcing` | — | `Remote Engineering / BIM` | Dịch vụ kỹ thuật thuê ngoài | Engineering Outsourcing |
| 03 | `industrial-automation` | `smart-dashboard` | `PLC/SCADA & Automation` | Tự động hóa công nghiệp | Industrial Automation |
| 04 | `industrial-electrical` | `service-epc` | `Turnkey EPC` | Kỹ thuật điện công nghiệp | Industrial Electrical Engineering |
| 05 | `environmental-monitoring` | — | `I&C and CEMS` | Quan trắc môi trường | Environmental Monitoring |
| 06 | `commissioning-troubleshooting` | — | `Automation Diagnostics` | Chạy thử & Xử lý sự cố | Commissioning & Troubleshooting |

Mỗi thẻ có đúng 1 dòng lead (`<p><strong>...</strong></p>`) và 4 đầu mục (`<ul><li>...</li></ul>`):
- **01 IC (VI):** Rà soát P&ID và lập Instrument Index · Lựa chọn thiết bị đo và lập Instrument Datasheet · Xây dựng I/O List, Loop Diagram và Cable Schedule · Đối chiếu hồ sơ và chuẩn bị kiểm tra vòng tín hiệu.
- **01 IC (EN):** P&ID review and Instrument Index development · Instrument selection and datasheet preparation · I/O lists, loop diagrams and cable schedules · Document reconciliation and loop-check preparation.
- **02 EO (VI):** Bóc tách thiết bị và dữ liệu từ P&ID · Lập Instrument Index, Datasheet và I/O List · Triển khai bản vẽ kỹ thuật 2D và hồ sơ cáp · Rà soát tài liệu, cập nhật Redline và As-built.
- **02 EO (EN):** P&ID instrument and engineering data extraction · Instrument indexes, datasheets and I/O lists · 2D engineering drawings and cable documentation · Document reviews, redlines and as-built updates.
- **03 IA (VI):** Lập trình và hỗ trợ kỹ thuật PLC/HMI · Thiết kế giao diện giám sát SCADA · Tích hợp tín hiệu, thiết bị và truyền thông · Rà soát hệ thống hiện hữu và hỗ trợ nâng cấp.
- **03 IA (EN):** PLC and HMI programming support · SCADA visualization and supervision · Signal, equipment and communication integration · Existing system reviews and upgrade support.
- **04 IE (VI):** Electrical Load List và sơ đồ đơn tuyến SLD · Thiết kế kỹ thuật tủ MCC và tủ điều khiển · Cable Schedule và sơ đồ đấu nối · Rà soát giao diện MCC, VFD và PLC.
- **04 IE (EN):** Electrical load lists and single line diagrams · MCC and control panel engineering · Cable schedules and termination diagrams · MCC, VFD and PLC interface reviews.
- **05 EM (VI):** Hệ thống quan trắc CEMS và WQMS · Tích hợp thiết bị phân tích và Data Logger · Kiểm tra tín hiệu và truyền dữ liệu · Bảo trì định kỳ và hỗ trợ vận hành trạm.
- **05 EM (EN):** CEMS and water quality monitoring systems · Analyzer and data logger integration · Signal verification and data transmission · Periodic maintenance and operations support.
- **06 CT (VI):** Kiểm tra tín hiệu và chuẩn bị Loop Check · Hỗ trợ FAT, SAT và chạy thử hệ thống · Chẩn đoán sự cố PLC, HMI và SCADA · Rà soát lỗi thiết bị đo và truyền thông.
- **06 CT (EN):** Signal verification and loop-check preparation · FAT, SAT and commissioning support · PLC, HMI and SCADA troubleshooting · Instrumentation and communication fault reviews.

---

## 4. Detail Links & 5. RFQ Links & WCAG 2.5.3

- **Detail links:** 6 thẻ × 3 trang chủ (`index.html`, `vi/index.html`, `en/index.html`) = **18 detail links** theo mẫu `/{lang}/services/{slug}/` (`Xem chi tiết →` / `View Service →`).
- **RFQ links:** 6 thẻ × 3 trang chủ = **18 quote links** theo mẫu `/{lang}/?service={slug}&intent=quote#contact` (`Yêu cầu báo giá →` / `Request a Quote →`), tất cả đều đi qua `resolveRfqQueryPrefill` và khớp `normalizeServiceCategory()`. Kết hợp bộ test P2 đảm bảo đủ **36/36** tổ hợp RFQ trang dịch vụ.
- **Card 06 hotline:** Giữ `tel:+84364518980` với nhãn `Gọi tư vấn kỹ thuật →` (VI) / `Call for Technical Support →` (EN).
- **WCAG 2.5.3:** Tất cả `aria-label` bắt đầu bằng đúng văn bản nhãn hiển thị và phân biệt duy nhất theo dịch vụ.

---

## 6. Ánh xạ hình ảnh trước / sau & 7. Tính toàn vẹn CSS selector

| Selector kế thừa | Ảnh trước (Unsplash) | Ảnh sau (đã duyệt `/hero/*.webp`) | Trạng thái |
|---|---|---|---|
| `.service-img[data-label="PLC/SCADA & Automation"]` | `photo-1580894732444-8ecded7900cd` | `/hero/02-industrial-automation.webp` | Selector giữ nguyên |
| `.service-img[data-label="Turnkey EPC"]` | `photo-1473341304170-971dccb5ac1e` | `/hero/03-industrial-electrical.webp` | Selector giữ nguyên |
| `.service-img[data-label="I&C and CEMS"]` | `photo-1581092335397-9583eb92d232` | `/hero/01-instrumentation-control.webp` | Selector giữ nguyên |
| `.service-img[data-label="Remote Engineering / BIM"]` | `photo-1581094794329-c8112a89af12` | `/hero/05-engineering-outsourcing.webp` | Selector giữ nguyên |
| `.service-img[data-label="Industrial Maintenance"]` | `photo-1581091226825-a6a2a5aee158` | `/hero/04-environmental-monitoring.webp` | Selector giữ an toàn (gỡ khỏi Card 05 DOM) |
| `.service-img[data-label="Automation Diagnostics"]` | `photo-1581092160562-40aa08e78837` | `/hero/06-commissioning-troubleshooting.webp` | Selector giữ nguyên |
| `.service-card[data-service-slug="environmental-monitoring"] .service-img` | *(mới)* | `/hero/04-environmental-monitoring.webp` | Override riêng cho Card 05 |

`<link rel="preconnect" href="https://images.unsplash.com" crossorigin>` được giữ nguyên theo yêu cầu của `src/hero/hero-slider.test.ts:468` và các phần khác của trang. Cả 6 tệp `/hero/*.webp` đều tồn tại thực tế trên đĩa.

---

## 8. Tính toàn vẹn khóa Analytics & 9. Legacy Anchors

- `src/utils/analytics.ts` ưu tiên đọc `data-service-id` trước `data-label`. Do các slug như `instrumentation-control` chưa nằm trong `EXACT_SERVICE_IDENTIFIER_MAP`, việc gắn `data-service-id="{slug}"` sẽ làm toàn bộ 6 sự kiện tụt về `'general_engineering'`.
- **Giải pháp Phase 12K.5B.1:** Dùng `data-service-slug="{slug}"` cho định danh ngữ nghĩa và **không** gắn `data-service-id`; giữ nguyên `data-label` tương thích cũ:
  - Card 01 (`instrumentation-control`): `data-label="I&C and CEMS"` → `instrumentation_cems`
  - Card 02 (`engineering-outsourcing`): `data-label="Remote Engineering / BIM"` → giữ khóa cũ
  - Card 03 (`industrial-automation`): `data-label="PLC/SCADA & Automation"` → giữ khóa cũ
  - Card 04 (`industrial-electrical`): `data-label="Turnkey EPC"` → giữ khóa cũ
  - Card 05 (`environmental-monitoring`): chuyển từ `Industrial Maintenance` (`plant_maintenance`) sang `data-label="I&C and CEMS"` (`instrumentation_cems`) tạm thời cho đến khi tách khóa riêng tại **Phase 12K.5C**.
  - Card 06 (`commissioning-troubleshooting`): `data-label="Automation Diagnostics"` → giữ khóa cũ
- **Legacy anchors bảo toàn 100%:** `#services`, `#service-instrumentation` (Card 01 `instrumentation-control`), `#smart-dashboard` (Card 03 `industrial-automation`), `#service-epc` (Card 04 `industrial-electrical`). Không có ID trùng lặp.

---

## 10. Phân khu `#why-us` — Trước & Sau

### Tiếng Việt (4 `.feature-item`, bố cục 2×2 `.features-grid`)
- **Trước:** H2 `Tại Sao Chọn Hải Lam E&C?`, phụ đề `Your Trusted Partner for Industrial Engineering Solutions.` (Turnkey Solution, Thực Chiến Công Nghiệp, Tối Ưu Hiệu Quả, Đồng Hành Dài Hạn).
- **Sau:** H2 **`Tại sao chọn Hải Lam E&C?`**, phụ đề `Định hướng chuyên sâu về Đo lường & Điều khiển với phạm vi phối hợp rõ ràng theo từng dự án.`
  1. `Chuyên môn về Đo lường & Điều khiển`
  2. `Phối hợp kỹ thuật Electrical và Automation`
  3. `Hồ sơ kỹ thuật có thể đối chiếu`
  4. `Phạm vi hợp tác linh hoạt theo dự án`

### Tiếng Anh (3 `.feature-item`, bố cục 3 cột `.features-grid.features-grid-en`)
- **Trước:** H2 `Why Partner With HAILAMEC?`, phụ đề `Global standards, optimized overhead, and seamless integration.` (Cost-Effective Offshore Engineering, International Standards Compliance, Seamless Communication & Workflow).
- **Sau:** H2 **`Why Work With Hải Lam E&C?`**, phụ đề `Focused Instrumentation & Control engineering with clear, project-based coordination.`
  1. `Instrumentation & Control Expertise` (gộp phối hợp Electrical và Automation)
  2. `Traceable Engineering Documentation`
  3. `Flexible Project-Based Engineering Support`

---

## 11. Các phân khu HTML được bảo vệ

Đối chiếu byte-for-byte với bản sao lưu ngoài repo `/tmp/hailam_12k5b1_backup/`: **Header, Navigation, Mobile Drawer, Hero, About, Process, Contact, Footer** cùng SEO metadata và inline scripts giữ nguyên **100%**.

---

## 12–15. Kiểm thử, TypeScript, Production Build & Dist Baseline

- **Unit/Integration Tests:** `42/42 PASS` (`FAILED=0`), gồm:
  - `npx tsx src/services/homepage-service-alignment.test.ts` → PASS (`3/3` trang chủ, `18` quote links, `18` detail links, `4/3` why-us items, `34` WP).
  - `service-p0-content.test.ts` → PASS
  - `service-p1-content.test.ts` → PASS (`18/18` RFQ)
  - `service-p2-content.test.ts` → PASS (`34` WP, `36/36` RFQ)
  - `service-commercial-polish.test.ts` → PASS (`12/12`)
  - `npm run preview:projects` → `dist-project-preview/` (`18` HTML pages) OK.
- **TypeScript (`npx tsc --noEmit`):** Exit 2 — **0 lỗi mới**, đúng **5 lỗi `TS2307` kế thừa của Next.js** (`app/layout.tsx` ×3, `app/projects/case-study/page.tsx` ×1, `components/Header.tsx` ×1).
- **Production Build:** `NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build` → **PASS (`16.70s`)**.
- **`dist/` Baseline:**
  - `86` HTML tổng (`3` Home, `12` Service, `58` Knowledge, `13` Tools, `0` prod Project)
  - `85/85` unique sitemap URLs
  - `12/12` Hero WebP (`3000ms` autoplay, `600ms` crossfade, không có progress bar)
  - `dist/index.html === dist/vi/index.html` (`true`)
  - `0` GA4 HTML hits
  - `28` published / `6` ready_for_review videos, `0` unpublished leaks

---

## 16. Kiểm tra SHA-256

### Tệp được phép thay đổi / tạo mới
| Tệp | SHA-256 mới | Trạng thái |
|---|---|---|
| `index.html` | `6623344b2a13b70333b525ff920a7fe34b7d43e7346e36467f222e701893b789` | `UPDATED` |
| `vi/index.html` | `6623344b2a13b70333b525ff920a7fe34b7d43e7346e36467f222e701893b789` | `UPDATED` (`=== index.html`) |
| `en/index.html` | `2cde1a51ca0d736fd7fde138aa35cb7e9cbd745cb5a9c5bca71a734f19af3fb8` | `UPDATED` |
| `src/services/homepage-service-alignment.test.ts` | `50f3784d1c2bcd22a3fb4ec941a82889798ec165b0bb02b96200b83e4aea8ccc` | `CREATED` |

### 34/34 tệp bảo vệ (khớp 100%)
- `index.css`: `f63d23a7913ffba1e55b8fbf59ba13cc02ffaefde56cc5bafc240d02db76bd41`
- `index.tsx`: `73e0de8558f63a8cdda5b4fb405bc520b48777f214faef651d2da3c07d41c161`
- `src/services/instrumentation-control.ts`: `aeaf67ef6dead0bf757c32db0e20a8fd281a99985fda794dfc5de8f964bf4998`
- `src/services/engineering-outsourcing.ts`: `72982b3fbeef0a82a2b685edff62e9258baa63aec00c47b415aa35816f2ebf7d`
- `src/services/industrial-automation.ts`: `25b9569e6cc3a6e9a1b8da72e0e8c23f2679202b28fddfdf7cbe49f55b8db5dc`
- `src/services/environmental-monitoring.ts`: `b6a2d12205811495c12da08ef4209d146b9fdad95d3fb8edbe3578535713baa2`
- `src/services/commissioning-troubleshooting.ts`: `c1cda5956b1901d2d579efe50b4aaef349ea3f7b885bf954a68b591017137a2e`
- `src/services/industrial-electrical.ts`: `1e44f5587b01ac4b45d310155e14d7b0bafdde443c31d4063db1b4799e5aaa02`
- `src/services/types.ts`: `a4f7f2ffe4ef8667e13c9baa1e0f3a1d5432756c912c4e0c5c3221e7e38a1301`
- `src/services/registry.ts`: `5e38616cf7db300b9e06fdb7468c8f7cfda493a2c4de3b4ab591d697840682e6`
- `src/services/service-p0-content.test.ts`: `1366fb4ae0311adf4ea257537c3ca6fc86464da85e1621c9572f060af6c90599`
- `src/services/service-p1-content.test.ts`: `5313dbb51ac2598381b080dcba45df5b4f000a910f5b085c1c99d69112adb570`
- `src/services/service-p2-content.test.ts`: `8a6a36d3d024d2909d1c2354a61ec83a1c8e7bdce3d6e836ada938fd692dafb2`
- `src/services/service-commercial-polish.test.ts`: `b06510f5410828489e7c0a1bb0ea33c306968809153c45858bba4307a78ae3dd`
- `src/components/services/ServiceFAQ.tsx`: `ab289734285e9c0cf5fc89af5e9eeb02b029c637c6475b6461b5f8ff324100b3`
- `src/components/services/ServiceDeliverables.tsx`: `23e8edbeb856ea87868597284cfebeaca1ce45ce214c4a1d939abb420da52866`
- `src/utils/contactForm.ts`: `19cc86816052cc2375ecb8611b32577450c822a00e40131738abac4de14ed206`
- `src/utils/analytics.ts`: `6cde433e331256857fc2323d336c49aba90810aa5cd0012a1e02ce2c8a767398`
- `src/navigation/navigation-links.ts`: `617cc2505abf707bd4b2dbb79fe34da33479c4029f6bd9ce2bdd59caf930ff2c`
- `src/knowledge/service-mapping.ts`: `b5a7f285d0f50338ebd5a18bd82bcbfe61a850cd641d17e35df67ad24f0ab3c3`
- `src/projects/project-data.ts`: `a468247c572e0d587ca9bedb7f82bd6e8d45d9c05c9f25f780fd6ef1431656a1`
- `src/hero/hero-types.ts`: `3ebfbaf17aa2e025c9f134cd589c3a03b604196c58e0932b70b5129e4184608c`
- `src/hero/hero-slider.ts`: `4c05b9eadd384da18095a935b44e9b862316f4621c1511db9997ecd3524b4e69`
- `components/FloatingContact.tsx`: `e61b2eafc860db43e85c67cf43d3325ee03710d8eb88efd997ac7a0b9cb91008`
- `scripts/generate-service-pages.ts`: `1c8b491b579512b6c9d95bac331bf1360fba61b0278b262bb96633c79fc19c00`
- `scripts/generate-knowledge-pages.ts`: `f5c18dfe99981374a6ed3e21bf8220fd34e258752fd7bacfc5ab18368b81ed2a`
- `package.json`: `599f494890fdd5263aa6d60917d5425878d22e2e0382005932547512e677ffd0`
- `package-lock.json`: `3659c20e9acb96fdd7a4e05bfa78b3388a09c7af45930441ce26f0aab4645d9c`
- `vite.config.ts`: `ca3badd0bbdd28cb97b85f7556c03fe7be892c1019026636971747cf6f746a4`
- `tsconfig.json`: `8641deb29adfd1958488d1951f0d5ddf3013f498aa67ce0f621e347f0ef608d2`
- `public/robots.txt`: `4c430bfe7f72327b64c687baef099a226fb01d90df6faa963e6a571babcaa996`
- `public/sitemap.xml`: `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6`
- `content/video-catalog.csv`: `c2da98c37e6759f081adafa5e8d020de26c1a0a44a4e7eb4b3f3f9196734a93a`
- `.github/workflows/deploy.yml`: `b4de397563f72c5f1efa632650d3da5df0030a3281e66fd879e0c658229feb31`

---

## 17–19. Browser QA, Hạn chế & Hạng mục chuyển tiếp

- **Browser QA:** `BROWSER QA: NOT TESTED — NO_BROWSER_BINARY`
- **Hạn chế đã biết:** Thiếu binary trình duyệt trong container; 5 lỗi `TS2307` kế thừa của Next.js; Card 05 tạm chia sẻ khóa `instrumentation_cems`; bản sao lưu gốc đặt ngoài repo tại `/tmp/hailam_12k5b1_backup/`.
- **Chuyển tiếp sang Phase 12K.5B.2:** Rà soát SEO metadata / OpenGraph / JSON-LD (`CAD/BIM`, EPC copy), Footer copy và `shortLabel` trong `src/knowledge/service-mapping.ts`.
- **Chuyển tiếp sang Phase 12K.5C:** Di chuyển `src/utils/analytics.ts` sang khóa slug-based (+ sự kiện riêng `environmental_monitoring`) và chuẩn hóa template `HAILAM E&C` / nhãn `'Global Remote Engineering / BIM'` trong `src/utils/contactForm.ts`.

---

`STATIC PASS — READY FOR INDEPENDENT HOMEPAGE REVIEW`
