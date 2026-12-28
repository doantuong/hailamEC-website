# HAILAM E&C — PHASE 12K PROGRESS

**Cập nhật:** 2026-12-28  
**Trạng thái hiện tại:** `PHASE 12K-FINAL-R03 DONE — STATIC PASS — RELEASE CANDIDATE READY FOR INDEPENDENT CHROMIUM QA`  
**Tiền đề:** Toàn bộ các giai đoạn Phase 12K (`12K.0`, `12K.1`, `12K.2 / 12K.2-R1`, `12K.3 / 12K.3-R1`, `12K.4`, `12K.5A`, `12K.5B.1`, `12K.5B.2`, `12K.5C.1`, `12K.5C.2`, `12K.5C.2-R1`, `12K-FINAL`, `12K-FINAL-R02`, và `12K-FINAL-R03`) đã hoàn tất kiểm toán tĩnh và cập nhật tài liệu bàn giao.

---

## 1. Bảng Checkpoint Phase 12K (12K.0 – 12K-FINAL)

| Giai đoạn | Hạng mục | Phạm vi chính | Trạng thái |
|---|---|---|---|
| **12K.0** | Workspace Recovery & Baseline Verification | Xác nhận đọc 14 tệp nền tảng, kiểm tra write/delete trong `docs/`, xác nhận Phase 12K chưa triển khai và baseline 12I-FINAL / 12J.3-R2 nguyên vẹn | `DONE` |
| **12K.1** | Commercial Service Content Architecture — Rev.01 | Technical audit schema `ServicePageData` & 7 component; phân tích thương mại 6 dịch vụ; thiết kế mô hình **34 work packages (7+7+5+5+5+5)** & ma trận nội dung VI/EN (`PHASE12K_PROGRESS.md`, `PHASE12K_CONTENT_AUDIT.md`, `PHASE12K_CONTENT_MATRIX.md`) | `DONE` |
| **12K.2 / 12K.2-R1** | P0 Commercial Upgrade & R1 Consistency Fix (`instrumentation-control` + `engineering-outsourcing`) | Triển khai nâng cấp P0 VI/EN và bản sửa R1 (`IC-01..IC-07` + `REF`, `WP-01..WP-07` + `REF`, gỡ `Đối chiếu 100%`, chuẩn hóa B2B copy & CTAs, thêm `service-p0-content.test.ts`, tái sinh 12 HTML, `38/38` suites PASS, Chromium QA độc lập PASS) | `DONE` |
| **12K.3 / 12K.3-R1** | P1 Commercial Upgrade & R1 Commercial Refinement (`IA`, `EM`, `CT`) | Triển khai **15 work packages VI/EN** (`IA-01..05`, `EM-01..05`, `CT-01..05` + `REF-1..3`); tinh chỉnh R1 cho `EM-05` (bảo trì định kỳ, 6 deliverables, 9 inputs, Option C, FAQ #6, final CTA) & `CT` (Hero CTA/audienceNote, tinh gọn disclaimer 24/7 về FAQ #1, 8 inputs, final CTA); **`39/39` suites PASS**, production build PASS | `DONE` |
| **12K.4** | P2 Commercial Upgrade — Industrial Electrical | Triển khai nâng cấp nội dung thương mại VI/EN vào `src/services/industrial-electrical.ts` (`IE-01..IE-05`, `REF-1..REF-3`, 6 challenges, 10 inputs, 12 deliverables, M-101 + MCC–PLC interface review, 3 engagement options, 8 FAQs); tạo `src/services/service-p2-content.test.ts` (`34` work packages, `36/36` RFQ combinations); tái sinh 12 HTML dịch vụ; **`40/40` suites PASS** | `DONE` |
| **12K.5A** | Commercial Copy Polish & Service UI Refinement | Tinh chỉnh commercial copy P2 (`REF-1`, `formatNote`, `engagement.disclaimer`, `FAQ #6`, 2 metric mẫu `Motor M-101`); cập nhật lưới `#related-services` count-aware (`1→1`, `2/4→2`, `3→3`) & gỡ `HAILAM E&C`; thêm gợi ý cuộn ngang mobile/print-hidden cho `#sample-document`; cập nhật `service-p2-content.test.ts`, thêm `service-commercial-polish.test.ts` (`12/12` PASS); tái sinh 12 HTML dịch vụ; **`41/41` suites PASS** | `DONE` |
| **12K.5B.1** | Homepage Corporate Positioning & Six-Service Alignment | Đồng bộ `#services` (6 thẻ theo thứ tự ưu tiên, `data-service-slug`, 6 detail links + 18 RFQ links, giữ legacy anchors & analytics keys, thay Unsplash bằng `/hero/*.webp`) và `#why-us` (4 VI / 3 EN) trên `index.html`, `vi/index.html`, `en/index.html`; tạo `src/services/homepage-service-alignment.test.ts`; **`42/42` suites PASS**, build `16.70s` | `DONE` |
| **12K.5B.2** | Global Corporate Branding, Navigation, Footer & SEO Consistency | Chuẩn hóa thương hiệu hiển thị `Hải Lam E&C` (đầy đủ `Hải Lam Engineering & Construction`) trên SEO/OG/Twitter, JSON-LD (`7→6` `Service`), Mega Menu, Footer, Knowledge CTA, Tools metadata và `engineering-outsourcing` `shortLabel`; tạo `src/services/brand-consistency.test.ts` (`22/22` PASS); tái sinh HTML; **`43/43` suites PASS**, build `7.80s` | `DONE` |
| **12K.5C.1** | Bilingual RFQ & Commercial Contact Optimization | Chuẩn hóa 11 nhãn dịch vụ `<select id="rfq-service">` (giữ nguyên toàn bộ value kỹ thuật), 18 template `quote`/`sample`/`consultation` VI/EN, `Hải Lam E&C` subject/body/fallback, ánh xạ `RFQ_SERVICE_DISPLAY_LABELS`, copy `#contact` & hướng dẫn bảo mật; tạo `src/utils/rfq-commercial.test.ts` (`28/28` PASS); **`44/44` suites PASS**, build `7.68s` | `DONE` |
| **12K.5C.2** | Service Analytics Mapping & Conversion Tracking Integrity | Sửa 3 RFQ option values rơi về `general_engineering` trong `src/utils/analytics.ts`, thêm 11 canonical categories + `instrumentation_cems` legacy passthrough, ưu tiên `data-service-slug` trên `.service-card`, enforce allowlist `service_category`; tạo `src/utils/analytics-service-mapping.test.ts` (`30/30` PASS); **`45/45` suites PASS**, build `7.65s` | `DONE` |
| **12K.5C.2-R1** | RFQ Service Template Synchronization Fix (P1) | Sửa lỗi Chromium khi đổi `#rfq-service` từ query URL nhưng `#rfq-message` giữ template cũ; bổ sung theo dõi quyền sở hữu template (`activeIntent`, `lastAutoAppliedTemplate`, `userEditedMessage`), đồng bộ trước `validateLiveForm()` và draft, bảo vệ dữ liệu nhập/dán/cắt/xóa/autofill; tạo `src/utils/rfq-template-sync.test.ts` (`16/16` PASS, `180/180` transitions); **`46/46` suites PASS**, build `7.82s` | `DONE` |
| **12K.6** | Cross-Page Commercial Parity & QA Verification | Đã thực hiện toàn diện trong đợt tổng kiểm toán `12K-FINAL`: `46/46` suites PASS, `2×` deterministic builds, `npx tsc --noEmit` (`0` lỗi mới), quét `86` HTML `dist/` (`0` dup IDs, `0` broken links, `0` `/projects/` leaks) | `DONE` |
| **12K-FINAL** | Phase 12K Final Report & Source Handover | Tổng nghiệm thu toàn bộ Phase 12K; đóng gói `../HAILAM-PHASE12K-FINAL-SOURCE-R01.zip` & kiểm chứng build độc lập; ban hành `PHASE12K_FINAL_REPORT.md`, `PHASE12K_RELEASE_CHECKLIST.md`, `PHASE12K_OWNER_VERIFICATION.md` | `DONE` |

---

## 2. Baseline Kỹ Thuật & Thứ Tự Ưu Tiên Thương Mại

### 2.1 Định vị & Trụ cột kinh doanh
- **Chuyên môn cốt lõi:** Instrumentation & Control (I&C).
- **Trụ cột 1 — Industrial Engineering & Project Solutions:** I&C, PLC/HMI/SCADA Automation, Environmental Monitoring (CEMS/WQMS), Commissioning & Troubleshooting, Industrial Electrical Engineering.
- **Trụ cột 2 — Engineering Outsourcing & Remote Engineering:** Dịch vụ hỗ trợ kỹ thuật từ xa (E&I, I&C, chuẩn hóa dữ liệu & hồ sơ kỹ thuật 2D CAD) cho nhà thầu EPC, tư vấn thiết kế và đơn vị tích hợp (phục vụ định hướng đội dự án quốc tế tại Đông Nam Á, Singapore, Úc và Hoa Kỳ — không tuyên bố hợp đồng hay dự án quốc tế chưa xác thực).

### 2.2 Thứ tự ưu tiên nâng cấp thương mại (Phase 12K.2 – 12K.4)
| Mức ưu tiên | Slug dịch vụ | RFQ Option Value (`ALLOWED_RFQ_SERVICE_MAP`) | Phase triển khai | Trạng thái |
|---|---|---|---|---|
| **P0** | `instrumentation-control` | `Instrumentation & Control` | **12K.2 / 12K.2-R1** | `DONE` |
| **P0** | `engineering-outsourcing` | `Global Remote Engineering / BIM` | **12K.2 / 12K.2-R1** | `DONE` |
| **P1** | `industrial-automation` | `PLC / SCADA Programming` | **12K.3** | `DONE` |
| **P1** | `environmental-monitoring` | `Environmental Monitoring (CEMS/WQMS)` | **12K.3** | `DONE` |
| **P1** | `commissioning-troubleshooting` | `Commissioning & Troubleshooting` | **12K.3** | `DONE` |
| **P2** | `industrial-electrical` | `Industrial Electrical Engineering` | **12K.4** | `DONE` |

### 2.3 Ràng buộc bảo toàn xuyên suốt Phase 12K.1 – 12K.3
- **Phase 12K.1:** Chỉ tạo 3 tài liệu kiến trúc trong `docs/`; không sửa mã nguồn hay chạy production build. Đã hiệu chỉnh lỗi tổng số work package trong tài liệu 12K.1 từ `29` thành **`34` (`7 + 7 + 5 + 5 + 5 + 5`)**.
- **Phase 12K.2 & 12K.2-R1:** Chỉ sửa đúng 2 tệp dữ liệu P0 (`src/services/instrumentation-control.ts`, `src/services/engineering-outsourcing.ts`), tạo `src/services/service-p0-content.test.ts` và tái sinh HTML dịch vụ.
- **Phase 12K.3:** Chỉ sửa đúng 3 tệp dữ liệu P1 (`src/services/industrial-automation.ts`, `src/services/environmental-monitoring.ts`, `src/services/commissioning-troubleshooting.ts`), tạo `src/services/service-p1-content.test.ts` và tái sinh 12 HTML dịch vụ qua `scripts/generate-service-pages.ts`.
- **Không sửa các thành phần bảo vệ:** 2 tệp dịch vụ P0 đã duyệt (`instrumentation-control.ts`, `engineering-outsourcing.ts`), `service-p0-content.test.ts`, tệp P2 (`industrial-electrical.ts`), Homepage (`index.html`, `vi/index.html`, `en/index.html`), Hero Slider (`3000ms` autoplay, `600ms` crossfade, 6 slides), Shared Site Header, Mobile Drawer, Corporate About Rev.01 (`#about`), Knowledge Hub, `src/knowledge/service-mapping.ts`, Engineering Tools, Portfolio & Case Study (`PROJECT_RECORDS = []`), `src/utils/contactForm.ts`, `src/utils/analytics.ts`, `public/sitemap.xml`, `package.json`, `vite.config.ts`, `.github/workflows/deploy.yml`.

---

## 3. Baseline SHA-256 Trước & Sau Phase 12K.5B.1

| Nhóm tệp | Tệp | SHA-256 Sau Phase 12K.5A | SHA-256 Sau Phase 12K.5B.1 | Trạng thái |
|---|---|---|---|---|
| Service Data (P0) | `src/services/instrumentation-control.ts` | `aeaf67ef6dead0bf757c32db0e20a8fd281a99985fda794dfc5de8f964bf4998` | `aeaf67ef6dead0bf757c32db0e20a8fd281a99985fda794dfc5de8f964bf4998` | `INTACT 100%` |
| Service Data (P0) | `src/services/engineering-outsourcing.ts` | `72982b3fbeef0a82a2b685edff62e9258baa63aec00c47b415aa35816f2ebf7d` | `72982b3fbeef0a82a2b685edff62e9258baa63aec00c47b415aa35816f2ebf7d` | `INTACT 100%` |
| P0 Regression Test | `src/services/service-p0-content.test.ts` | `1366fb4ae0311adf4ea257537c3ca6fc86464da85e1621c9572f060af6c90599` | `1366fb4ae0311adf4ea257537c3ca6fc86464da85e1621c9572f060af6c90599` | `INTACT 100%` |
| Service Data (P1) | `src/services/industrial-automation.ts` | `25b9569e6cc3a6e9a1b8da72e0e8c23f2679202b28fddfdf7cbe49f55b8db5dc` | `25b9569e6cc3a6e9a1b8da72e0e8c23f2679202b28fddfdf7cbe49f55b8db5dc` | `INTACT 100%` |
| Service Data (P1) | `src/services/environmental-monitoring.ts` | `b6a2d12205811495c12da08ef4209d146b9fdad95d3fb8edbe3578535713baa2` | `b6a2d12205811495c12da08ef4209d146b9fdad95d3fb8edbe3578535713baa2` | `INTACT 100%` |
| Service Data (P1) | `src/services/commissioning-troubleshooting.ts` | `c1cda5956b1901d2d579efe50b4aaef349ea3f7b885bf954a68b591017137a2e` | `c1cda5956b1901d2d579efe50b4aaef349ea3f7b885bf954a68b591017137a2e` | `INTACT 100%` |
| P1 Regression Test | `src/services/service-p1-content.test.ts` | `5313dbb51ac2598381b080dcba45df5b4f000a910f5b085c1c99d69112adb570` | `5313dbb51ac2598381b080dcba45df5b4f000a910f5b085c1c99d69112adb570` | `INTACT 100%` |
| Service Data (P2) | `src/services/industrial-electrical.ts` | `1e44f5587b01ac4b45d310155e14d7b0bafdde443c31d4063db1b4799e5aaa02` | `1e44f5587b01ac4b45d310155e14d7b0bafdde443c31d4063db1b4799e5aaa02` | `INTACT 100%` |
| P2 Regression Test | `src/services/service-p2-content.test.ts` | `8a6a36d3d024d2909d1c2354a61ec83a1c8e7bdce3d6e836ada938fd692dafb2` | `8a6a36d3d024d2909d1c2354a61ec83a1c8e7bdce3d6e836ada938fd692dafb2` | `INTACT 100%` |
| Polish Test Suite | `src/services/service-commercial-polish.test.ts` | `b06510f5410828489e7c0a1bb0ea33c306968809153c45858bba4307a78ae3dd` | `b06510f5410828489e7c0a1bb0ea33c306968809153c45858bba4307a78ae3dd` | `INTACT 100%` |
| Homepage Align Test | `src/services/homepage-service-alignment.test.ts` | *(mới)* | `50f3784d1c2bcd22a3fb4ec941a82889798ec165b0bb02b96200b83e4aea8ccc` | `CREATED (12K.5B.1)` |
| Service UI | `src/components/services/ServiceFAQ.tsx` | `ab289734285e9c0cf5fc89af5e9eeb02b029c637c6475b6461b5f8ff324100b3` | `ab289734285e9c0cf5fc89af5e9eeb02b029c637c6475b6461b5f8ff324100b3` | `INTACT 100%` |
| Service UI | `src/components/services/ServiceDeliverables.tsx` | `23e8edbeb856ea87868597284cfebeaca1ce45ce214c4a1d939abb420da52866` | `23e8edbeb856ea87868597284cfebeaca1ce45ce214c4a1d939abb420da52866` | `INTACT 100%` |
| Service Core | `src/services/types.ts` | `a4f7f2ffe4ef8667e13c9baa1e0f3a1d5432756c912c4e0c5c3221e7e38a1301` | `a4f7f2ffe4ef8667e13c9baa1e0f3a1d5432756c912c4e0c5c3221e7e38a1301` | `INTACT 100%` |
| Service Core | `src/services/registry.ts` | `5e38616cf7db300b9e06fdb7468c8f7cfda493a2c4de3b4ab591d697840682e6` | `5e38616cf7db300b9e06fdb7468c8f7cfda493a2c4de3b4ab591d697840682e6` | `INTACT 100%` |
| Service Generator | `scripts/generate-service-pages.ts` | `1c8b491b579512b6c9d95bac331bf1360fba61b0278b262bb96633c79fc19c00` | `1c8b491b579512b6c9d95bac331bf1360fba61b0278b262bb96633c79fc19c00` | `INTACT 100%` |
| Knowledge Generator | `scripts/generate-knowledge-pages.ts` | `f5c18dfe99981374a6ed3e21bf8220fd34e258752fd7bacfc5ab18368b81ed2a` | `f5c18dfe99981374a6ed3e21bf8220fd34e258752fd7bacfc5ab18368b81ed2a` | `INTACT 100%` |
| Navigation Links | `src/navigation/navigation-links.ts` | `617cc2505abf707bd4b2dbb79fe34da33479c4029f6bd9ce2bdd59caf930ff2c` | `617cc2505abf707bd4b2dbb79fe34da33479c4029f6bd9ce2bdd59caf930ff2c` | `INTACT 100%` |
| Knowledge Mapping | `src/knowledge/service-mapping.ts` | `b5a7f285d0f50338ebd5a18bd82bcbfe61a850cd641d17e35df67ad24f0ab3c3` | `b5a7f285d0f50338ebd5a18bd82bcbfe61a850cd641d17e35df67ad24f0ab3c3` | `INTACT 100%` |
| RFQ System | `src/utils/contactForm.ts` | `19cc86816052cc2375ecb8611b32577450c822a00e40131738abac4de14ed206` | `19cc86816052cc2375ecb8611b32577450c822a00e40131738abac4de14ed206` | `INTACT 100%` |
| Analytics | `src/utils/analytics.ts` | `6cde433e331256857fc2323d336c49aba90810aa5cd0012a1e02ce2c8a767398` | `6cde433e331256857fc2323d336c49aba90810aa5cd0012a1e02ce2c8a767398` | `INTACT 100%` |
| Floating Contact | `components/FloatingContact.tsx` | `e61b2eafc860db43e85c67cf43d3325ee03710d8eb88efd997ac7a0b9cb91008` | `e61b2eafc860db43e85c67cf43d3325ee03710d8eb88efd997ac7a0b9cb91008` | `INTACT 100%` |
| Hero Slider | `src/hero/hero-types.ts` | `3ebfbaf17aa2e025c9f134cd589c3a03b604196c58e0932b70b5129e4184608c` | `3ebfbaf17aa2e025c9f134cd589c3a03b604196c58e0932b70b5129e4184608c` | `INTACT 100%` |
| Hero Slider | `src/hero/hero-slider.ts` | `4c05b9eadd384da18095a935b44e9b862316f4621c1511db9997ecd3524b4e69` | `4c05b9eadd384da18095a935b44e9b862316f4621c1511db9997ecd3524b4e69` | `INTACT 100%` |
| Homepage | `index.html` | `bcb20e99f5006eedc73570bae6e50152948deab07f93cae35ef8deac5fc65e0c` | `6623344b2a13b70333b525ff920a7fe34b7d43e7346e36467f222e701893b789` | `UPDATED (12K.5B.1)` |
| Homepage | `vi/index.html` | `bcb20e99f5006eedc73570bae6e50152948deab07f93cae35ef8deac5fc65e0c` | `6623344b2a13b70333b525ff920a7fe34b7d43e7346e36467f222e701893b789` | `UPDATED (12K.5B.1)` |
| Homepage | `en/index.html` | `8c75e7a8ce477a306c9c0b9c06eb6455624d6e55efcfb94d2fbafb746716f551` | `2cde1a51ca0d736fd7fde138aa35cb7e9cbd745cb5a9c5bca71a734f19af3fb8` | `UPDATED (12K.5B.1)` |
| Core Styles/Entry | `index.css` | `f63d23a7913ffba1e55b8fbf59ba13cc02ffaefde56cc5bafc240d02db76bd41` | `f63d23a7913ffba1e55b8fbf59ba13cc02ffaefde56cc5bafc240d02db76bd41` | `INTACT 100%` |
| Core Styles/Entry | `index.tsx` | `73e0de8558f63a8cdda5b4fb405bc520b48777f214faef651d2da3c07d41c161` | `73e0de8558f63a8cdda5b4fb405bc520b48777f214faef651d2da3c07d41c161` | `INTACT 100%` |
| SEO / Robots | `public/robots.txt` | `4c430bfe7f72327b64c687baef099a226fb01d90df6faa963e6a571babcaa996` | `4c430bfe7f72327b64c687baef099a226fb01d90df6faa963e6a571babcaa996` | `INTACT 100%` |
| SEO / Sitemap | `public/sitemap.xml` | `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6` | `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6` | `INTACT 100%` |
| Video Catalog | `content/video-catalog.csv` | `c2da98c37e6759f081adafa5e8d020de26c1a0a44a4e7eb4b3f3f9196734a93a` | `c2da98c37e6759f081adafa5e8d020de26c1a0a44a4e7eb4b3f3f9196734a93a` | `INTACT 100%` |
| Portfolio Data | `src/projects/project-data.ts` | `a468247c572e0d587ca9bedb7f82bd6e8d45d9c05c9f25f780fd6ef1431656a1` | `a468247c572e0d587ca9bedb7f82bd6e8d45d9c05c9f25f780fd6ef1431656a1` | `INTACT 100%` |
| Manifest / Config | `package.json` | `599f494890fdd5263aa6d60917d5425878d22e2e0382005932547512e677ffd0` | `599f494890fdd5263aa6d60917d5425878d22e2e0382005932547512e677ffd0` | `INTACT 100%` |
| Lockfile | `package-lock.json` | `3659c20e9acb96fdd7a4e05bfa78b3388a09c7af45930441ce26f0aab4645d9c` | `3659c20e9acb96fdd7a4e05bfa78b3388a09c7af45930441ce26f0aab4645d9c` | `INTACT 100%` |
| Build Config | `vite.config.ts` | `ca3badd0bbdd28cb97b85f7556c03fe7be892c1019026636971747cf6f746a4` | `ca3badd0bbdd28cb97b85f7556c03fe7be892c1019026636971747cf6f746a4` | `INTACT 100%` |
| TS Config | `tsconfig.json` | `8641deb29adfd1958488d1951f0d5ddf3013f498aa67ce0f621e347f0ef608d2` | `8641deb29adfd1958488d1951f0d5ddf3013f498aa67ce0f621e347f0ef608d2` | `INTACT 100%` |
| CI/CD | `.github/workflows/deploy.yml` | `b4de397563f72c5f1efa632650d3da5df0030a3281e66fd879e0c658229feb31` | `b4de397563f72c5f1efa632650d3da5df0030a3281e66fd879e0c658229feb31` | `INTACT 100%` |

---

## 4. Tóm Tắt Kết Quả Thực Hiện & Kiểm Chứng Phase 12K.2-R1

1. **R1-A — Đồng bộ số lượng Work Package & thẻ bổ trợ (`REF`):**
   - `instrumentation-control.ts`: Cập nhật `capabilities.heading` (`Phạm vi kỹ thuật Đo lường & Điều khiển` / `Instrumentation & Control Engineering Scope`) & `intro`; đổi nhãn 7 gói chính từ `01..07` sang `IC-01..IC-07`; chuyển card bổ trợ thứ 8 từ `08` sang **`REF`** với tiêu đề `Phạm vi thiết bị và trách nhiệm tích hợp` / `Equipment Scope & Integration Responsibilities` (giữ nguyên 8 card, không sửa `ServiceCapabilities.tsx`).
   - `engineering-outsourcing.ts`: Cập nhật `capabilities.heading` (`Phạm vi dịch vụ kỹ thuật thuê ngoài` / `Engineering Outsourcing Scope`) & `intro`; giữ nguyên `WP-01..WP-07`; chuyển card bổ trợ thứ 8 từ `08` sang **`REF`** với tiêu đề `Chuẩn hóa dữ liệu và quản lý hồ sơ bàn giao` / `Engineering Data & Document Management`.
2. **R1-B — Gỡ tuyên bố tỷ lệ `100%` chưa kiểm chứng:**
   - Trong `engineering-outsourcing.ts` (`WP-01`), thay câu `"Đối chiếu 100% theo bản vẽ cung cấp..."` (VI/EN) bằng mô tả đối chiếu theo phạm vi và phiên bản P&ID được cung cấp, ghi nhận thông tin thiếu/chưa rõ để khách hàng xác nhận.
   - Bảo toàn nguyên vẹn ví dụ kỹ thuật `4–20 mA` / `12.00 mA → 50% Span` trong `instrumentation-control.ts`.
3. **R1-C — Chuẩn hóa câu chữ thương mại B2B VI/EN:**
   - `engineering-outsourcing.ts`: Hero Primary CTA EN cập nhật thành `Request a Quote` (VI giữ `Yêu cầu báo giá gói hồ sơ`); cập nhật `hero.audienceNote` gọn gàng không liệt kê tên quốc gia trong Hero; thay thế viết tắt `ĐNA`, `AU`, `US`, `SEA` bằng tên đầy đủ trong `industries`; bỏ cách diễn đạt hạ thấp đơn vị vẽ CAD khác ở `challenges`.
   - `instrumentation-control.ts`: Sample CTA EN cập nhật thành `Request Sample Documents` (VI giữ `Yêu cầu hồ sơ mẫu I&C`).
4. **Kiểm chứng hồi quy & build sản xuất:**
   - Tạo mới `src/services/service-p0-content.test.ts` (12 nhóm kiểm tra hồi quy).
   - Tái sinh 12 HTML qua `npx tsx scripts/generate-service-pages.ts`.
   - Chạy toàn bộ **`38/38` test suites** → **PASS** (gồm `registry.test.ts` 6/6, `service-header-integration.test.ts` 26/26, `service-p0-content.test.ts` PASS, `12/12` RFQ round-trip P0 PASS).
   - `npx tsc --noEmit`: chỉ còn **5 lỗi `TS2307` kế thừa của Next.js**, **0 lỗi mới**.
   - Production build (`VITE_GA4_MEASUREMENT_ID=DISABLED`, `VITE_ANALYTICS_REQUIRE_CONSENT=true`): **PASS (8.06s)** — `86` HTML (`3` Home, `12` Service, `58` Knowledge, `13` Tools gồm `dist/tools.html` + 12 `vi|en/tools/*`, `0` prod Project), `85/85` unique sitemap URLs, `12/12` Hero WebP, `index.html === vi/index.html`, `0` GA4 activation.
   - Browser QA cho bản R1: **`NOT TESTED — NO_BROWSER_BINARY`** (bản 12K.2 trước R1 đã được Chromium QA độc lập xác nhận `80/80` responsive checks PASS).
   - Báo cáo chi tiết: xem `docs/PHASE12K2_RELEASE_REPORT.md`.

### Tóm Tắt Kết Quả Thực Hiện & Kiểm Chứng Phase 12K.3
1. **15 Work Packages thương mại VI/EN (3 dịch vụ P1 × 5 gói + 3 thẻ tham chiếu duy nhất `REF-1..REF-3`):**
   - `industrial-automation.ts`: `IA-01..IA-05` (`PLC/HMI/SCADA Engineering`, `Existing System Assessment`, `Device Integration & Replacement`, `Control System Upgrade`, `FAT/SAT Support`) + `REF-1..REF-3`; bổ sung `insight` (`ctaIntent: 'consultation'`), thêm `Existing System Assessment Report` vào `deliverables` (13 dòng); giữ trung lập nền tảng và tách rõ phần mềm vs gia công tủ điện.
   - `environmental-monitoring.ts`: `EM-01..EM-05` (`CEMS/WQMS System Assessment`, `Equipment Selection & Replacement`, `Data Integration & Transmission`, `System Upgrade`, `Periodic Maintenance`) + `REF-1..REF-3`; bổ sung `challenges` (3 thẻ), giữ `technicalScope` (`layout: 'split'`) và `insight` (`ctaIntent: 'quote'`); giữ chặt ranh giới không cam kết tuân thủ pháp lý/VIMCERTS/ISO 17025.
   - `commissioning-troubleshooting.ts`: `CT-01..CT-05` (`Loop Check Support`, `I/O Verification`, `Signal Troubleshooting`, `Communication Troubleshooting`, `Technical Investigation`) + `REF-1..REF-3`; bổ sung `technicalScope` (3 nhóm), `challenges` (3 thẻ), `insight` (`ctaIntent: 'consultation'`); giữ `sample` (`STALE SCADA VALUE` + `explanationItems`), `FAQ #5` và ranh giới LOTO/no-bypass/no-24-7/no-MV-HV.
2. **Kiểm chứng hồi quy & build sản xuất:**
   - Tạo `src/services/service-p1-content.test.ts` (`18/18` RFQ prefills P1, unique React keys `REF-1..REF-3`, safety/legal/brand-casing/CTA checks).
   - Chạy `npx tsx scripts/generate-service-pages.ts` tái sinh 12 HTML dịch vụ (cập nhật đầy đủ 6 trang P1 và làm mới `<section id="related-services">` trên các trang P0/P2 liên kết tới P1).
   - **`39/39` test suites PASS** (gồm `project-header-integration.test.ts` sau `npm run preview:projects`).
   - `npx tsc --noEmit`: chỉ còn **5 lỗi `TS2307` kế thừa của Next.js**, **0 lỗi mới**.
   - Production build (`VITE_GA4_MEASUREMENT_ID=DISABLED`, `VITE_ANALYTICS_REQUIRE_CONSENT=true`): **PASS (7.41s)** — `86` HTML, `85/85` unique sitemap URLs, `12/12` Hero WebP, `0` GA4 hits, `index.html === vi/index.html`.
   - Browser QA: **`NOT TESTED — NO_BROWSER_BINARY`**.
   - Báo cáo chi tiết: xem `docs/PHASE12K3_RELEASE_REPORT.md`.

### Tóm Tắt Kết Quả Thực Hiện & Kiểm Chứng Phase 12K.3-R1
1. **Environmental Monitoring (`environmental-monitoring.ts`):** Giữ nguyên `EM-01..EM-05` & `REF-1..REF-3`; nâng cấp `EM-05` (`Bảo trì định kỳ hệ thống quan trắc CEMS/WQMS` / `Periodic CEMS & WQMS Maintenance`), phân bổ phạm vi sang `technicalScope` và `review`; mở rộng `customerInputs` (9 mục + lưu ý bảo mật); nâng cấp Option C (`Bảo trì định kỳ và hỗ trợ vận hành` / `Periodic Maintenance & Operations Support`); tích hợp đủ **6 Maintenance Deliverables** (tổng 17 dòng); cập nhật scope boundaries về vật tư/phụ tùng/sửa chữa phát sinh báo giá riêng; thay FAQ #6; tinh chỉnh `finalCta`.
2. **Commissioning & Troubleshooting (`commissioning-troubleshooting.ts`):** Giữ nguyên `CT-01..CT-05` & `REF-1..REF-3`; cập nhật Hero `primaryCta` (`Yêu cầu báo giá hỗ trợ` / `Request a Quote`) và `audienceNote`; tinh gọn disclaimer lặp lại `24/7` / `fixed repair time` khỏi Hero/`REF-3`/`technicalScope`/`review`, tập trung vào FAQ #1 trong khi giữ nguyên toàn bộ LOTO/no-bypass/MOC; chuẩn hóa 8 `customerInputs` (+ lưu ý không gửi mật khẩu/source code); tinh chỉnh `finalCta`.
3. **Kiểm chứng:** `service-p1-content.test.ts` PASS (`18/18` RFQ prefills), **`39/39` test suites PASS**, `npx tsc --noEmit` (`0` lỗi mới, 5 lỗi Next.js TS2307 kế thừa), production build PASS (`18.53s`, `86` HTML, `85/85` sitemap URLs, `28` published / `6` ready_for_review videos, `12/12` Hero WebP, `0` GA4 hits, `index.html === vi/index.html`). Browser QA: **`NOT TESTED — NO_BROWSER_BINARY`**.
4. **Báo cáo chi tiết:** xem `docs/PHASE12K3_R1_RELEASE_REPORT.md`.

### Tóm Tắt Kết Quả Thực Hiện & Kiểm Chứng Phase 12K.4
1. **Industrial Electrical (`src/services/industrial-electrical.ts`):** Chuyển từ `01..08` sang **5 work packages (`IE-01..IE-05`) + 3 reference cards (`REF-1..REF-3`)**; giữ nguyên `slug`, `rfqOptionValue`, `shortLabel`; nâng cấp Hero VI/EN, SEO VI/EN, 6 `challenges`, `technicalScope` (3 nhóm), 10 `customerInputs`, 12 `deliverables`, mẫu `Motor M-101` + `MCC–PLC Interface Review` kèm disclaimer chuẩn, 3 phương án hợp tác (`A/B/C`), workflow 6 bước, `insight` (`ctaIntent: 'quote'`, 9 điểm, không mô tả upload file), 8 FAQ song ngữ (FAQ #6 trung thực về gia công tủ điện), `relatedServiceSlugs` (4 dịch vụ, không tự tham chiếu, không `equipment-supply`) và `relatedTools` (`motor-rated-current`, `voltage-drop`).
2. **Tổng quy mô thương mại toàn hệ thống:** **34 Work Packages (`IC=7 + WP=7 + IA=5 + EM=5 + CT=5 + IE=5`)** và **36/36 RFQ prefill combinations PASS**.
3. **Kiểm chứng:** Tạo `src/services/service-p2-content.test.ts` (22 nhóm kiểm tra + 36/36 RFQ), tái sinh 12 HTML dịch vụ, **`40/40` test suites PASS**, `npx tsc --noEmit` (`0` lỗi mới, đúng 5 lỗi Next.js `TS2307` kế thừa), production build PASS (`19.41s`, `86` HTML, `85/85` unique sitemap URLs, `28` published / `6` ready_for_review videos, `0` leaks, `12/12` Hero WebP, `index.html === vi/index.html`, `0` GA4 hits). Browser QA: **`NOT TESTED — NO_BROWSER_BINARY`**.
4. **Báo cáo chi tiết:** xem `docs/PHASE12K4_RELEASE_REPORT.md`.

### Tóm Tắt Kết Quả Thực Hiện & Kiểm Chứng Phase 12K.5A
1. **Commercial Copy Polish (`src/services/industrial-electrical.ts`):** Tinh chỉnh câu chữ hướng khách hàng B2B cho `REF-1` (Voltage Scope VI/EN), `deliverables.formatNote` (VI/EN), `engagement.disclaimer` (VI/EN), `FAQ #6` (VI/EN) — gỡ bỏ các cách diễn đạt nội bộ/phòng thủ nhưng giữ nguyên ranh giới kỹ thuật & thương mại; cập nhật 2 giá trị mẫu `Motor M-101` (`"TBD Check"` → `"To confirm"`, `"Not Assumed"` → `"Pending inputs"`).
2. **Service UI Refinement (`src/components/services/`):**
   - `ServiceFAQ.tsx`: Áp dụng lưới `#related-services` linh hoạt theo số lượng thẻ (`1 → 1 col`, `2/4 → 2 cols md+`, `3 → 3 cols md+`) giúp trang `industrial-electrical` (4 thẻ) hiển thị cân đối 2×2 và 5 dịch vụ còn lại (3 thẻ) hiển thị 3 cột; bỏ `HAILAM E&C` khỏi subtitle `#related-services`.
   - `ServiceDeliverables.tsx`: Thêm gợi ý cuộn ngang chỉ hiển thị trên mobile và ẩn khi in (`md:hidden print:hidden`) ngay phía trên vùng cuộn của bảng `#sample-document` (VI: `Vuốt ngang để xem đầy đủ bảng dữ liệu`, EN: `Swipe horizontally to view the full table`).
3. **Kiểm chứng:** Cập nhật `src/services/service-p2-content.test.ts`, tạo mới `src/services/service-commercial-polish.test.ts` (`12/12` checks PASS), tái sinh 12 HTML dịch vụ, **`41/41` test suites PASS** (`FAILED=0`), `36/36` RFQ combinations PASS, `npx tsc --noEmit` (`0` lỗi mới, đúng 5 lỗi Next.js `TS2307` kế thừa), production build PASS (`16.92s`, `86` HTML, `85/85` unique sitemap URLs, `12` service HTML xác minh đủ grid & swipe hint, `28` published / `6` ready_for_review videos, `0` leaks, `12/12` Hero WebP, `index.html === vi/index.html`, `0` GA4 hits). Browser QA: **`NOT TESTED — NO_BROWSER_BINARY`**.
4. **Báo cáo chi tiết:** xem `docs/PHASE12K5A_RELEASE_REPORT.md`.

### Tóm Tắt Kết Quả Thực Hiện & Kiểm Chứng Phase 12K.5B.1
1. **Homepage `#services` & `.service-img` (`index.html`, `vi/index.html`, `en/index.html`):**
   - Đồng bộ byte-for-byte `index.html === vi/index.html`.
   - Thay thế URL ảnh nền Unsplash của 6 thẻ dịch vụ bằng bộ ảnh `/hero/*.webp` đã duyệt, bảo toàn toàn bộ 6 selector `.service-img[data-label="..."]` kế thừa và bổ sung selector ghi đè `.service-card[data-service-slug="environmental-monitoring"] .service-img`.
   - Tổ chức lại đúng **6 thẻ dịch vụ** theo thứ tự ưu tiên: `01 instrumentation-control`, `02 engineering-outsourcing`, `03 industrial-automation`, `04 industrial-electrical`, `05 environmental-monitoring`, `06 commissioning-troubleshooting`.
   - Bảo toàn legacy anchors (`#service-instrumentation`, `#smart-dashboard`, `#service-epc`), không dùng `data-service-id` (tránh làm suy giảm sự kiện analytics trong `analytics.ts` về `general_engineering`), sử dụng `data-service-slug` và tạm ánh xạ Card 05 qua `data-label="I&C and CEMS"` (`instrumentation_cems`).
   - Đầy đủ 6 detail links (`/{lang}/services/{slug}/`), 18 quote links trang chủ (`6×3` truyền `resolveRfqQueryPrefill`), `aria-label` tuân thủ WCAG 2.5.3, giữ nút `tel:+84364518980` trên Card 06 (`Gọi tư vấn kỹ thuật` / `Call for Technical Support`).
2. **Homepage `#why-us` (VI & EN):**
   - VI: giữ bố cục 2×2 với **4** `.feature-item` định vị I&C, phối hợp Electrical/Automation, hồ sơ có thể đối chiếu và phạm vi linh hoạt.
   - EN: giữ bố cục 3 cột cân đối `.features-grid-en` với **3** `.feature-item` tích hợp đầy đủ 4 chủ đề tương đương.
3. **Bảo toàn tuyệt đối các phân khu HTML ngoài phạm vi:** Hero, Header, Navigation, Mobile Drawer, About, Projects, FAQ, Process, CTA, Technical, Profile, Contact, Footer, SEO metadata và inline scripts giữ nguyên byte-for-byte so với bản sao lưu ngoài repo (`/tmp/hailam_12k5b1_backup/`).
4. **Kiểm chứng:** Tạo mới `src/services/homepage-service-alignment.test.ts` PASS, **`42/42` test suites PASS** (`FAILED=0`), `npx tsc --noEmit` (`0` lỗi mới, đúng 5 lỗi Next.js `TS2307` kế thừa), production build PASS (`16.70s`, `86` HTML, `85/85` unique sitemap URLs, `12` service, `58` Knowledge, `13` Tools, `0` prod project, `28` published / `6` ready_for_review videos, `0` leaks, `12/12` Hero WebP, `index.html === vi/index.html`, `0` GA4 hits), `34/34` tệp bảo vệ khớp SHA-256 100%. Browser QA: **`NOT TESTED — NO_BROWSER_BINARY`**.
5. **Báo cáo chi tiết:** xem `docs/PHASE12K5B1_RELEASE_REPORT.md`.

### Tóm Tắt Kết Quả Thực Hiện & Kiểm Chứng Phase 12K.5B.2
1. **Chuẩn hóa thương hiệu hiển thị `Hải Lam E&C` & Full Brand `Hải Lam Engineering & Construction`:**
   - Homepage `index.html`, `vi/index.html` (`index.html === vi/index.html` byte-for-byte): `<title>` (`48` chars), `<meta name="description">` (`146` chars), `og:title`/`og:description`/`og:site_name`, `twitter:title`/`twitter:description`, JSON-LD (`Organization` giữ nguyên legal name `HAI LAM ENGINEERING & CONSTRUCTION`, `alternateName: ["HAILAM E&C", "Hải Lam E&C"]`, email/phone/sameAs; hợp nhất `7 → 6` `Service` objects với URL thực tế `https://hailamec.com/vi/services/{slug}/`, gỡ `CAD/BIM` và `#service-cems-wqms`/`#service-plc-hmi-scada`), Mega Menu (`Dịch vụ kỹ thuật thuê ngoài`), Footer tagline & liên kết EO.
   - Homepage `en/index.html`: `<title>` (`51` chars), `<meta name="description">` (`148` chars — trong ngưỡng `120–160`), `og:*`, `twitter:*`, JSON-LD (`6` `Service` objects trỏ `/en/services/{slug}/`), Mega Menu (`About Hải Lam E&C`, `Why Hải Lam E&C`), `#cta` subtitle (`HAILAMEC` → `Hải Lam E&C`), `#profile` intro, Footer tagline & copyright (`© 2023 Hải Lam Engineering & Construction. All Rights Reserved.`).
   - Toàn bộ 5 phân khu bảo vệ `#hero`, `#about`, `#services`, `#why-us`, `#contact` giữ nguyên **100% byte-for-byte** so với bản sao lưu `/tmp/hailam_12k5b2_backup/`.
2. **Navigation, Canonical Labels, Generators & Knowledge CTA:**
   - `src/navigation/navigation-data.ts`: chuẩn hóa `about-company`, `about-why-us`, `service-engineering-outsourcing` (gỡ `CAD/BIM`, VI `'Dịch vụ kỹ thuật thuê ngoài'`).
   - `src/services/engineering-outsourcing.ts` & `src/knowledge/service-mapping.ts`: đồng bộ `shortLabel` / `CANONICAL_SERVICE_LINKS['engineering-outsourcing'].label` (`'Thuê ngoài kỹ thuật (E&I và I&C)'` / `'Engineering Outsourcing (E&I and I&C)'`) và `getRfqIntentCtaLabel('consultation', ...)` (`'Trao đổi với kỹ sư Hải Lam E&C'` / `'Discuss with Hải Lam E&C'`).
   - `scripts/generate-service-pages.ts`, `scripts/generate-knowledge-pages.ts`, `scripts/generate-project-pages.ts`: chuẩn hóa Footer brand/tagline/copyright, `og:site_name`, Knowledge contextual CTA heading/description (ưu tiên `Instrument Index`, `Instrument Datasheet`, `I/O List`, `Loop Diagram`, `Cable Schedule`, `Wiring Diagram`, `Engineering Document Review`, `Redline and As-built Support`).
   - `scripts/generate-tools-pages.ts`: chuẩn hóa `og:site_name`, `/tools.html`, `/vi/tools/`, `/en/tools/` (`title`, `appName`, `discipline`) sang `Hải Lam E&C`; giữ không thêm Footer để bảo toàn Print Sheet sạch.
3. **Tái sinh & kiểm chứng:**
   - Tái sinh Service, Knowledge, Tools (không dùng `--write-sitemap`), `npm run preview:editorial` (`dist-preview/`), `npm run preview:projects` (`18` HTML trong `dist-project-preview/`). Đã khôi phục đúng thứ tự block `knowledge → services` trong `public/sitemap.xml` giữ nguyên SHA-256 `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6` (`85/85` unique URLs).
   - Tạo `src/services/brand-consistency.test.ts` (**`22/22` PASS**); điều chỉnh `src/services/homepage-service-alignment.test.ts` bỏ kiểm tra byte-for-byte `<header>`/`<footer>` cũ so với backup 12K.5B.1 (giữ nguyên assert byte-for-byte `#hero`, `#about`, `#process`, `#contact`).
   - **`43/43` test suites PASS (`FAILED=0`)**.
   - `npx tsc --noEmit`: **0 lỗi mới**, chỉ đúng **5 lỗi `TS2307` Next.js kế thừa**.
   - Production build (`VITE_GA4_MEASUREMENT_ID=DISABLED`, `VITE_ANALYTICS_REQUIRE_CONSENT=true`): **PASS (`7.80s`)** — `86` HTML (`3` Home, `12` Service, `58` Knowledge, `13` Tools, `0` prod Project), `85/85` unique sitemap URLs, `12/12` Hero WebP, `dist/index.html === dist/vi/index.html`, `0` GA4 hits.
   - SHA-256 bảo vệ: **`45/46` khớp byte-for-byte** (ngoại lệ duy nhất: `src/services/homepage-service-alignment.test.ts` cập nhật assert 12K.5B.1 cho phép `<header>`/`<footer>` 12K.5B.2).
   - Browser QA: **`BROWSER QA: NOT TESTED — NO_BROWSER_BINARY`**.
4. **Báo cáo chi tiết:** xem `docs/PHASE12K5B2_RELEASE_REPORT.md`.

### SHA-256 Các Tệp Chỉnh Sửa / Tạo Mới Tại Phase 12K.5B.2
| Tệp | SHA-256 Sau Phase 12K.5B.2 | Ghi chú |
|---|---|---|
| `index.html` | `20d278f99cab5767fe5c7e994037abf9dd3c0483cdcc3a165f7ac821434ecce9` | UPDATED (SEO/JSON-LD/Mega/Footer) |
| `vi/index.html` | `20d278f99cab5767fe5c7e994037abf9dd3c0483cdcc3a165f7ac821434ecce9` | UPDATED (byte-identical `index.html`) |
| `en/index.html` | `617dc5a6af0a1c643170d760ed488818fd4a963014b8730c6309254eeab14cb3` | UPDATED (SEO/JSON-LD/Mega/CTA/Footer) |
| `src/navigation/navigation-data.ts` | `76cce1c55d0eacade82d463457a116f67837104916931244d7ca056abd6bdc1f` | UPDATED |
| `src/services/engineering-outsourcing.ts` | `009344e530584dbe486e7ebe6c606fc1a62bc8e58309cc283b1b278a44c120a9` | UPDATED (`shortLabel`) |
| `src/knowledge/service-mapping.ts` | `2dbf578d7dd2a56d9a84aa041d35f51de5271403ba6c81c5605bfe0844572cb0` | UPDATED |
| `src/services/brand-consistency.test.ts` | `bf71d3693143d5aaa7ea910cfbd814ece14df476fe528c5d4cb1b154b9a51da0` | CREATED (`22/22` PASS) |
| `src/services/homepage-service-alignment.test.ts` | `4cf21db379ac548f643f8712d17e673070151f7f257abdb9677f3a5aa227594b` | UPDATED (bỏ assert header/footer 12K.5B.1) |
| `scripts/generate-service-pages.ts` | `41a8e2a1f7848363ac9d2f1ecd3e49f9f981b0aba3fcd8a543cf1b1ab409a624` | UPDATED |
| `scripts/generate-knowledge-pages.ts` | `4edbdc66086dcc7967c6cd4cd58c243205c358df21cf9e54f2160506801adacc` | UPDATED |
| `scripts/generate-tools-pages.ts` | `744d63cfb130804b5b3d485c1da2b26d9b407cbaecac56a4373d6fe71c049b68` | UPDATED |
| `scripts/generate-project-pages.ts` | `6c928dabb7153568c3c9e109fbd393e72443b72a6244ce13dd14714cf5133243` | UPDATED |
| `public/sitemap.xml` | `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6` | INTACT 100% |

### Tóm Tắt Kết Quả Thực Hiện & Kiểm Chứng Phase 12K.5C.1
1. **`<select id="rfq-service">` & Copy `#contact` (`index.html`, `vi/index.html`, `en/index.html`):**
   - `index.html === vi/index.html` byte-for-byte (`f39022d867ebc7d2bb228c96fd043f50a1eeb284820fdb692460e19704848b40`).
   - Giữ đúng **1 placeholder + 11 option dịch vụ**, giữ nguyên **100% giá trị `value` kỹ thuật**, sắp xếp lại theo thứ tự ưu tiên `01..11` và chuẩn hóa nhãn hiển thị VI/EN (gỡ `CAD/BIM` và `EPC` khỏi nhãn khách hàng).
   - Cập nhật `.rfq-heading` (`Trao đổi yêu cầu kỹ thuật` / `Discuss Your Engineering Requirements`), `.rfq-intro` và `.rfq-notes` (hướng dẫn bảo mật không gửi mật khẩu/tài liệu mật; giữ trung thực chỉ tạo email nháp, không cam kết thời hạn 24 giờ).
   - Giữ nguyên byte-for-byte `#hero`, `#about`, `#services`, `#why-us`, `#cta`, `#profile`, `<header>`, `<footer>`.
2. **RFQ Templates & Email Draft Builder (`src/utils/contactForm.ts`):**
   - Thêm `RFQ_SERVICE_DISPLAY_LABELS` ánh xạ đủ 11 option value sang nhãn hiển thị VI/EN; `buildRfqEmailDraft()` tự ánh xạ khi `serviceLabel` trống hoặc bằng `serviceValue`, ngăn `Global Remote Engineering / BIM` và `Turnkey EPC Project` lọt vào subject/body.
   - Chuẩn hóa toàn bộ **18 template VI/EN (`6` quote + `6` sample + `6` consultation)**, `safeDefaultSubject`, `rawSubject` và EN body salutation sang **`Hải Lam E&C`** / **`Hải Lam Engineering & Construction`**.
   - Giữ nguyên `ALLOWED_RFQ_SERVICE_MAP`, `ALLOWED_RFQ_INTENTS`, `RFQ_MAILTO_URL_THRESHOLD`, `RFQ_GMAIL_URL_THRESHOLD`, `RFQ_SUBJECT_MAX_LENGTH`, sanitize/XSS/header-injection, clipboard/manual fallback và analytics hooks (`src/utils/analytics.ts` không chỉnh sửa).
3. **Kiểm chứng:**
   - Tạo `src/utils/rfq-commercial.test.ts` (**`28/28` PASS**). Điều chỉnh `src/services/homepage-service-alignment.test.ts` bỏ assert `'contact'` đối chiếu backup 12K.5B.1 (giữ `#hero`, `#about`, `#process` byte-for-byte).
   - **`44/44` test suites PASS (`FAILED=0`)**.
   - `npx tsc --noEmit`: **0 lỗi mới**, đúng **5 lỗi `TS2307` Next.js kế thừa**.
   - Production build (`VITE_GA4_MEASUREMENT_ID=DISABLED`, `VITE_ANALYTICS_REQUIRE_CONSENT=true`): **PASS (`7.68s`)** — `86` HTML, `85/85` unique sitemap URLs, `12/12` Hero WebP, `dist/index.html === dist/vi/index.html`, `0` GA4 hits, `18` project preview HTML (`dist-project-preview/`).
   - SHA-256 bảo vệ: **`116/117` khớp byte-for-byte** (ngoại lệ duy nhất: `src/services/homepage-service-alignment.test.ts`).
   - Browser QA: **`BROWSER QA: NOT TESTED — NO_BROWSER_BINARY`**.
4. **Báo cáo chi tiết:** xem `docs/PHASE12K5C1_RELEASE_REPORT.md`.

### SHA-256 Các Tệp Chỉnh Sửa / Tạo Mới Tại Phase 12K.5C.1
| Tệp | SHA-256 Sau Phase 12K.5C.1 | Ghi chú |
|---|---|---|
| `index.html` | `f39022d867ebc7d2bb228c96fd043f50a1eeb284820fdb692460e19704848b40` | UPDATED (`#contact`) |
| `vi/index.html` | `f39022d867ebc7d2bb228c96fd043f50a1eeb284820fdb692460e19704848b40` | UPDATED (byte-identical `index.html`) |
| `en/index.html` | `ea16fa66f0596493be44e0b4ece0306b506f83227b4b2c667bc7e5f57b3ac10e` | UPDATED (`#contact`) |
| `src/utils/contactForm.ts` | `d62318a9d71a065ab654e80346aa25ee6f45acaa130e8c6c36c80168e338e90e` | UPDATED (templates, labels, subject/body) |
| `src/utils/rfq-commercial.test.ts` | `48b1ce04f2a61da31e3cf60038c0571ab769500cb75058f263fc7cff2f17468a` | CREATED (`28/28` PASS) |
| `src/services/homepage-service-alignment.test.ts` | `74786e336069414f97bab8ae5ecdca1c200defdce1802765185a672754ea6498` | UPDATED (bỏ assert `#contact` backup 12K.5B.1) |

---

### Tóm Tắt Kết Quả Thực Hiện & Kiểm Chứng Phase 12K.5C.2
1. **Analytics Service Mapping (`src/utils/analytics.ts`):**
   - Giữ nguyên legacy `ServiceCategory` union cho `src/engineering/formulas.ts` và `src/knowledge/service-mapping.ts` (không sửa cả 2 tệp).
   - Bổ sung `CanonicalAnalyticsServiceCategory` (**11 danh mục chuẩn**: 6 dịch vụ công khai + `plant_maintenance`, `ei_project_support`, `smart_dashboard`, `other_technical_support`, `general_engineering`) và `AnalyticsServiceCategory` (`CanonicalAnalyticsServiceCategory | 'instrumentation_cems'`).
   - Ánh xạ chính xác: **6 service slugs**, **11 canonical passthrough**, **11 RFQ option values** (sửa đủ 3 lỗi rơi về `general_engineering`: `Industrial Electrical Engineering` → `industrial_electrical`, `Environmental Monitoring (CEMS/WQMS)` → `environmental_monitoring`, `Commissioning & Troubleshooting` → `commissioning_troubleshooting`), **6 legacy `data-label`**, **5 legacy category IDs**, legacy section anchors (có/không `#`), và **12 footer links `/vi|/en/services/{slug}/`**.
   - Bổ sung `resolveServiceCardCategory()` ưu tiên: `data-service-slug` → `data-service-id` → `.service-img[data-label]` → `serviceCard.id` → `'general_engineering'`. Tách biệt Card 01 (`instrumentation_control`) và Card 05 (`environmental_monitoring`) dù dùng chung `data-label="I&C and CEMS"`.
   - Áp dụng allowlist nghiêm ngặt `ALLOWED_EMITTED_SERVICE_CATEGORIES` ngay trong `sanitizeAnalyticsParams()` cho `service_category` (từ chối free text / nhãn chưa chuẩn hóa).
   - **Không chỉnh sửa `src/utils/contactForm.ts`:** Do `contactForm.ts` đã gọi `normalizeServiceCategory(...)`, mọi sự kiện RFQ (`service_interest`, `rfq_validation_success`, `rfq_draft_generated`, `rfq_gmail_click`, `rfq_mailto_click`, `rfq_copy_click`) tự động phát danh mục chuẩn mà giữ nguyên 100% SHA-256 Phase 12K.5C.1 (`rfq_start` giữ nguyên chỉ gửi `{ page_language }`).
2. **Kiểm chứng:**
   - Tạo `src/utils/analytics-service-mapping.test.ts` (**`30/30` PASS**, mocked DOM/fetch spy, `0` network calls).
   - Cập nhật `src/services/homepage-service-alignment.test.ts` tách rõ `EXPECTED_ANALYTICS_CATEGORIES` (canonical qua `resolveServiceCardCategory`) và `EXPECTED_LEGACY_LABEL_CATEGORIES` (fallback qua `normalizeServiceCategory`).
   - **`45/45` test suites PASS (`FAILED=0`)**; `rfq-commercial.test.ts` (`28/28`), `homepage-service-alignment.test.ts` (PASS), `service-p2-content.test.ts` (PASS), `brand-consistency.test.ts` (`22/22`).
   - `npm run preview:projects`: **PASS** (`18` HTML trong `dist-project-preview/`).
   - `npx tsc --noEmit`: exit `2`, **0 lỗi mới**, chỉ đúng **5 lỗi `TS2307` Next.js kế thừa**.
   - Production build (`NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true`): **PASS (`7.65s`)** — `86` HTML (`3` Home, `12` Service, `58` Knowledge, `13` Tools gồm `dist/tools.html` + 12 `vi|en/tools/*`, `0` prod Project), `85/85` unique sitemap URLs (`ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6`), `12/12` Hero WebP, `dist/index.html === dist/vi/index.html`, `28` published / `6` ready_for_review videos, `0` active GA4 tags / `0` Measurement ID thực.
   - SHA-256 bảo vệ: **`115/115` khớp byte-for-byte (`PROTECTED_FAIL=0`)**.
   - So sánh JS bundle: `language-switcher` `263.72 kB → 266.10 kB` (`+2.38 kB` raw; gzip `81.81 kB → 82.10 kB`, `+0.29 kB`); 10 chunk JS còn lại giữ nguyên raw size.
   - Browser QA: **`BROWSER QA: NOT TESTED — NO_BROWSER_BINARY`**.
3. **Báo cáo chi tiết:** xem `docs/PHASE12K5C2_RELEASE_REPORT.md`.

### SHA-256 Các Tệp Chỉnh Sửa / Tạo Mới Tại Phase 12K.5C.2
| Tệp | SHA-256 Sau Phase 12K.5C.2 | Ghi chú |
|---|---|---|
| `src/utils/analytics.ts` | `b3b21108e39fe57e8eb39425a2e85aa72ed8de2f3fb55167b8e8a58a62ea4ce2` | UPDATED (canonical map, slug priority, allowlist) |
| `src/utils/analytics-service-mapping.test.ts` | `666d5d66eff3068469d3c2600e1c762d65d4e6ebc3f7be4dab8d92556f9529b4` | CREATED (`30/30` PASS) |
| `src/services/homepage-service-alignment.test.ts` | `c891a2c2cbad7f5d26c9d2a5a9bb1cb39839c2affb3f0dc684834a8013ab9ef5` | UPDATED (canonical vs legacy fallback asserts) |

---

### Tóm Tắt Kết Quả Thực Hiện & Kiểm Chứng Phase 12K.5C.2-R1
1. **Nguyên nhân gốc (Confirmed Chromium Bug):** `applyRfqQueryPrefill()` chỉ điền một lần lúc tải trang và không trả lại `intent` hay template đã áp dụng; `handleFieldEdit()` không đồng bộ lại `#rfq-message` khi đổi `#rfq-service`, khiến `Subject` lấy dịch vụ mới nhưng `Body` giữ template cũ (ví dụ `CEMS/WQMS`).
2. **Bản vá (`src/utils/contactForm.ts`):**
   - Thêm ánh xạ ngược `RFQ_SERVICE_OPTION_TO_KEY` và helper `resolveRfqServiceKeyFromOptionValue()` an toàn với prototype keys.
   - Tách `applyRfqQueryPrefillInternal()` (giữ nguyên chữ ký công khai `applyRfqQueryPrefill()` và 3 biểu thức static guard).
   - Theo dõi chặt quyền sở hữu bằng `RfqTemplateSyncState` (`activeIntent`, `lastAutoAppliedTemplate`, `userEditedMessage`), so sánh chuỗi gốc chính xác (không dựa vào `isUntouchedRfqTemplate()` hay `.trim()`).
   - Bảo vệ tuyệt đối nội dung người dùng trên `input`, `paste`, `cut`, `change`, dữ liệu có sẵn/khôi phục khi init, xóa thủ công về `""`, và cả trường hợp autofill âm thầm trước khi đổi `#rfq-service`.
   - Đồng bộ template diễn ra **trước** `validateLiveForm()`, cập nhật trạng thái lỗi `#rfq-message` nếu cần, bump `draftRevision`, hủy draft cũ khi không hợp lệ và bảo vệ async clipboard race; không phát sự kiện tổng hợp hay analytics trùng.
   - Khi chuyển sang 5 dịch vụ phụ (hoặc placeholder `""`), xóa template do hệ thống quản lý (không xóa nội dung người dùng); khi quay lại 1 trong 6 dịch vụ chính mà chưa nhập nội dung, tự điền template khớp intent ban đầu. Truy cập `#contact` không có RFQ query giữ nguyên hành vi cũ.
3. **Kiểm chứng:**
   - Tạo `src/utils/rfq-template-sync.test.ts` (**`16/16` PASS**, gồm đầy đủ ma trận **`180/180` transitions**: `6 × 5 × 3 × 2`, thực thi trực tiếp `initContactForm()` và sự kiện DOM thật).
   - **`46/46` test suites PASS (`FAILED=0`)**.
   - `npm run preview:projects`: **PASS (`1.67s`, `18` HTML)**.
   - `npx tsc --noEmit`: exit `2`, **0 lỗi mới**, chỉ đúng **5 lỗi `TS2307` Next.js kế thừa**.
   - Production build (`NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true`): **PASS (`7.82s`)** — `86` HTML (`3` Home, `12` Service, `58` Knowledge, `13` Tools, `0` prod Project), `85/85` unique sitemap URLs, `12/12` Hero WebP, `dist/index.html === dist/vi/index.html`, `28` `published` / `6` `ready_for_review` videos, `0` active GA4 HTML tags.
   - SHA-256 bảo vệ: **`43/43` OK (`PROTECTED_FAIL=0`)**, gồm `src/utils/analytics.ts` nguyên vẹn (`b3b21108e39fe57e8eb39425a2e85aa72ed8de2f3fb55167b8e8a58a62ea4ce2`).
   - Browser QA: **`BROWSER QA: NOT TESTED — NO_BROWSER_BINARY`**.
4. **Báo cáo chi tiết:** xem `docs/PHASE12K5C2_R1_RELEASE_REPORT.md`.

### SHA-256 Các Tệp Chỉnh Sửa / Tạo Mới Tại Phase 12K.5C.2-R1
| Tệp | SHA-256 Sau Phase 12K.5C.2-R1 | Ghi chú |
|---|---|---|
| `src/utils/contactForm.ts` | `0166d1f6ea7e84d4a3de2aa304868602c5bab041739be5253bcf834ae42dc389` | UPDATED (template ownership sync) |
| `src/utils/rfq-template-sync.test.ts` | `6dd2a30c97ce87d3ee2d8b56e877f897f3e806d206d6e9a82bed1ce8ef48480b` | CREATED (`16/16` PASS, `180/180` transitions) |

---

## 5. Trạng Thái R1-D — Hạng Mục Đã Xử Lý & Hạng Mục Chuyển Tiếp (12K.6 / 12K-FINAL)

### Đã xử lý tại Phase 12K.5B.1, 12K.5B.2, 12K.5C.1, 12K.5C.2 & 12K.5C.2-R1
- **Homepage `#services` & `#why-us` (VI & EN):** Hoàn tất tại Phase 12K.5B.1 (Independent Chromium QA PASS).
- **SEO Metadata / OpenGraph / Twitter / JSON-LD (`7 → 6` `Service`), Mega Menu, Footer, Knowledge CTA, Tools metadata & `shortLabel` `engineering-outsourcing`:** Hoàn tất tại Phase 12K.5B.2 (Independent Chromium QA PASS).
- **Bilingual RFQ `<select id="rfq-service">`, 18 templates VI/EN, `Hải Lam E&C` subject/body & privacy helper text:** Hoàn tất tại Phase 12K.5C.1 (static PASS).
- **Analytics service mapping, `data-service-slug` priority & `service_category` allowlist (`src/utils/analytics.ts`):** Hoàn tất tại Phase 12K.5C.2 (static PASS).
- **RFQ service template synchronization fix (`src/utils/contactForm.ts`):** Hoàn tất tại Phase 12K.5C.2-R1 (static PASS; chờ Independent RFQ Re-test).

### Đã hoàn tất nghiệm thu tĩnh tại Phase 12K-FINAL (2026-12-28)
1. **Tổng kiểm toán không chỉnh sửa mã nguồn production (`0` file `src/` / `scripts/` / `HTML` bị thay đổi):**
   - **`46/46` test suites PASS (`FAILED = 0`)**, `npm run preview:projects` PASS (`18` HTML preview nội bộ), `npx tsc --noEmit` giữ đúng `5` lỗi `TS2307` Next.js kế thừa (`0` lỗi mới).
   - **`2×` consecutive production builds** (`NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`) cho kết quả hoàn toàn tất định (`0` byte khác biệt giữa 2 lần build).
   - Xác minh đủ `86` HTML production (`3` Home, `12` Services, `58` Knowledge, `13` Tools gồm `dist/tools.html` redirect + `12` tools pages, `0` Project production), `85/85` unique sitemap URLs, `34` work packages, `96` FAQs, `36` RFQ prefill combinations, `180/180` RFQ service transitions, `28` `published` / `6` `ready_for_review` videos (`0` leak), `12/12` Hero WebP, `dist/index.html === dist/vi/index.html`, `0` GA4 activation.
2. **Đóng gói Clean Source ZIP & Tài liệu bàn giao:**
   - Tạo gói mã nguồn sạch `../HAILAM-PHASE12K-FINAL-SOURCE-R01.zip` và kiểm chứng giải nén độc lập trong thư mục tạm sạch (không phụ thuộc `/tmp/hailam_*`).
   - Xem chi tiết tại: `docs/PHASE12K_FINAL_REPORT.md`, `docs/PHASE12K_RELEASE_CHECKLIST.md`, `docs/PHASE12K_OWNER_VERIFICATION.md`.
3. **Chờ bước cuối của Chủ sở hữu (Independent Chromium QA):**
   - `BROWSER QA: NOT TESTED — NO_BROWSER_BINARY` trong container hiện tại; chủ sở hữu thực hiện kiểm tra lại bug fix `12K.5C.2-R1` (`Environmental Monitoring → Industrial Electrical`) và responsive/analytics theo hướng dẫn trong `docs/PHASE12K_OWNER_VERIFICATION.md`.
   - Các chuỗi `HAILAM E&C` / `HAILAMEC` còn ở React/data phụ ngoài HTML tĩnh chính (`KnowledgeHub.tsx`, `ProjectsSection.tsx`, `Calculators.tsx`, `articles.ts` L162, `generated-video-catalog.ts`, `import-video-catalog.ts`, `public-view-models.ts`, `exportCalcSheet.ts`, `FAQSection.tsx` / `data/faqs.ts`) được giữ nguyên trong P3 backlog để không thay đổi phạm vi Phase 12K.

### Đã hoàn tất bản vá Phase 12K-FINAL-R02 — Calculator Analytics Integrity Fix (2026-12-28)
- **Phạm vi sửa đúng 2 tệp** (không có file đính kèm `HAILAM-12K-Analytics-PATCH-R02.zip` trong workspace nên áp dụng trực tiếp):
  1. `src/components/Calculators.tsx` (`448204debdba453a8c55fe405f685b8fdceb28b839ce9dd22c71da8afbdce942`): import `normalizeServiceCategory` từ `../utils/analytics` và thay `service_category: spec.serviceCategory` bằng `service_category: normalizeServiceCategory(serviceSlug)` tại CTA `Request Detailed Engineering`.
  2. `src/utils/analytics-service-mapping.test.ts` (`3f9a3d45e9dc022b30c348f4fefccfc10ed9d81d868a4fb303868feff01368b2`): thêm regression test `#31` cho `5` calculator × `2` ngôn ngữ VI/EN (`10/10` đối chiếu RFQ consultation target qua `sanitizeAnalyticsParams()`).
- **Kết quả kiểm chứng:** `analytics-service-mapping.test.ts` **`31/31` PASS**, `rfq-template-sync.test.ts` **`16/16` PASS (`180/180` transitions)**, full test suite **`46/46` PASS** (sau `npm run preview:projects`), `npx tsc --noEmit` exit `2` (`5` lỗi Next.js `TS2307` kế thừa, `0` lỗi mới), production build **`PASS` (`12.19s`)** (`86` HTML, `85/85` unique sitemap URLs, `12` Hero WebP, `0` GA4 Measurement IDs).
- **Bảo toàn:** `src/utils/contactForm.ts` (`0166d1f6ea7e84d4a3de2aa304868602c5bab041739be5253bcf834ae42dc389`), `src/utils/analytics.ts` (`b3b21108e39fe57e8eb39425a2e85aa72ed8de2f3fb55167b8e8a58a62ea4ce2`), `public/sitemap.xml` (`ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6`) giữ nguyên 100%.

### Đã hoàn tất bản vá Phase 12K-FINAL-R03 — RFQ Restored Service Consistency Fix (2026-12-28)
- **Phạm vi sửa đúng 2 tệp** (không có file đính kèm `HAILAM-12K-RFQ-PATCH-R03.zip` trong workspace nên áp dụng trực tiếp):
  1. `src/utils/contactForm.ts` (`0150e15fa284c1110cad4755e104ddab2846098224ef3e8b3faf042882088a2b`): bổ sung `serviceControl instanceof HTMLSelectElement && serviceControl.value === prefill.serviceOptionValue &&` trước `prefill.messageTemplate` trong `applyRfqQueryPrefillInternal()`.
  2. `src/utils/rfq-template-sync.test.ts` (`f9caaa74f78d377ac896a32c55098859c4e386da7ea9f6d8ae25bf29a025cc76`): bổ sung regression test `#17` kiểm tra `18` trường hợp (`2` ngôn ngữ × `3` intent × `3` trạng thái dịch vụ khôi phục), xác nhận không chèn template sai và không rò rỉ vào bản nháp Gmail/Mailto.
- **Kết quả kiểm chứng:** `npm run preview:projects` PASS (`18` HTML), `rfq-template-sync.test.ts` **`17/17` PASS (`180/180` transitions)**, `analytics-service-mapping.test.ts` **`31/31` PASS**, full test suite **`46/46` PASS**, `npx tsc --noEmit` exit `2` (`5` lỗi Next.js `TS2307` kế thừa, `0` lỗi mới), production build **`PASS` (`12.07s`)** (`86` HTML, `85/85` unique sitemap URLs, `12/12` Hero WebP, `0` GA4 Measurement IDs).
- **Bảo toàn:** `src/utils/analytics.ts`, `src/components/Calculators.tsx` (`R02`), `src/utils/analytics-service-mapping.test.ts` (`R02`), `public/sitemap.xml` giữ nguyên `100%` SHA-256.

**Kết luận:** `STATIC PASS — RELEASE CANDIDATE READY FOR INDEPENDENT CHROMIUM QA`




