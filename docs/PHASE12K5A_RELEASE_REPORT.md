# HAILAM E&C — PHASE 12K.5A RELEASE REPORT

**Tiêu đề:** Commercial Copy Polish & Service UI Refinement — Revision 01  
**Ngày phát hành:** 2026-12-27  
**Trạng thái:** `STATIC PASS — READY FOR PHASE 12K.5B`  
**Phạm vi dừng:** Dừng trước Phase 12K.5B. Không commit, push, sync GitHub hay deploy.

---

## 1. Tệp Được Tạo Mới, Chỉnh Sửa & Tái Sinh

### Chỉnh sửa trực tiếp (5 tệp)
- `src/services/industrial-electrical.ts` — Tinh chỉnh câu chữ thương mại (`REF-1`, `deliverables.formatNote`, `engagement.disclaimer`, `FAQ #6`) và 2 chỉ số mẫu `Motor M-101`.
- `src/components/services/ServiceFAQ.tsx` — Lưới `#related-services` linh hoạt theo số lượng thẻ (`1→1`, `2/4→2`, `3→3`) và gỡ `HAILAM E&C` khỏi dòng phụ đề.
- `src/components/services/ServiceDeliverables.tsx` — Thêm dòng hướng dẫn cuộn ngang mobile/print-hidden phía trên bảng `#sample-document`.
- `src/services/service-p2-content.test.ts` — Cập nhật kiểm tra hồi quy cho `FAQ #6` và bổ sung chặn cụm từ nội bộ/phòng thủ đã loại bỏ.
- `docs/PHASE12K_PROGRESS.md` — Cập nhật tiến độ Phase 12K.5A, bảng SHA-256 và chuyển `R1-D` sang Phase 12K.5B.

### Tạo mới (2 tệp)
- `src/services/service-commercial-polish.test.ts` — Suite kiểm tra `12/12` checks cho polish nội dung, lưới 2×2 / 3 cột, mobile table hint, M-101, RFQ và tổng 34 Work Packages.
- `docs/PHASE12K5A_RELEASE_REPORT.md` — Báo cáo phát hành này.

### Tái sinh bằng generator hiện hữu (`scripts/generate-service-pages.ts`)
- 12 trang HTML dịch vụ song ngữ dưới `vi/services/*/index.html` và `en/services/*/index.html` (cùng đồng bộ dịch vụ trong `public/sitemap.xml` — hash không đổi).

---

## 2. Commercial Copy Before / After

### A. Voltage Scope (`REF-1` — `src/services/industrial-electrical.ts`)
- **VI Before:** `Tập trung hồ sơ kỹ thuật hạ thế theo phạm vi thực tế, không tuyên bố bao phủ mọi cấp điện áp`
- **VI After:** `Hồ sơ kỹ thuật tập trung vào hệ thống phân phối điện hạ thế, tủ MCC và tủ điều khiển theo phạm vi và yêu cầu thiết kế của từng dự án.`
- **EN Before:** `Scoped strictly to applicable project voltage levels rather than claiming all voltage classes`
- **EN After:** `Engineering documentation focuses on low-voltage power distribution, motor control centers and control panels within the agreed project scope.`

### B. Software & Document Formats (`deliverables.formatNote` — `src/services/industrial-electrical.ts`)
- **VI Before:** `Định dạng XLSX, PDF, DWG hoặc tệp gốc phụ thuộc yêu cầu dự án và khả năng cung cấp thực tế của môi trường phần mềm sử dụng. Hải Lam E&C không tuyên bố bản quyền phần mềm chuyên dụng khi chưa xác nhận.`
- **VI After:** `Hồ sơ có thể được bàn giao dưới định dạng PDF, XLSX, DWG hoặc định dạng kỹ thuật khác theo yêu cầu dự án và phạm vi đã thống nhất. Danh mục hồ sơ và yêu cầu đối với tệp gốc được xác nhận trước khi triển khai.`
- **EN Before:** `Exchange formats (XLSX, PDF, DWG or native files) depend on project requirements and actual software availability. No unverified specialized software licenses are claimed.`
- **EN After:** `Deliverables may be provided in PDF, XLSX, DWG or other agreed engineering formats. The document list and native file requirements are confirmed before work begins.`

### C. Commercial Engagement Disclaimer (`engagement.disclaimer` — `src/services/industrial-electrical.ts`)
- **VI Before:** `Không công khai đơn giá cố định hay cam kết thời gian thực hiện chưa xác nhận. Thi công lắp đặt và cung cấp vật tư không mặc định nằm trong các gói hồ sơ kỹ thuật.`
- **VI After:** `Chi phí và tiến độ thực hiện được xác định dựa trên khối lượng hồ sơ, mức độ phức tạp, dữ liệu đầu vào và yêu cầu bàn giao của từng dự án. Phạm vi cung cấp vật tư và thi công lắp đặt được xác định riêng trong báo giá.`
- **EN Before:** `No public pricing or unconfirmed delivery timelines apply. Site construction, installation and material supply are not included by default in engineering packages.`
- **EN After:** `Fees and delivery schedules are based on document volume, engineering complexity, available inputs and project requirements. Material supply and installation are scoped and quoted separately.`

### D. `#related-services` Subtitle (`src/components/services/ServiceFAQ.tsx`)
- **VI Before:** `Khám phá các dịch vụ kỹ thuật có thể kết hợp trong hệ sinh thái dịch vụ công nghiệp của HAILAM E&C.`
- **VI After:** `Khám phá các dịch vụ kỹ thuật có thể kết hợp với phạm vi công việc của dự án.`
- **EN Before:** `Explore complementary engineering services across HAILAM E&C capabilities.`
- **EN After:** `Explore complementary engineering services for your project requirements.`

---

## 3. FAQ #6 Before / After (`src/services/industrial-electrical.ts`)

- **VI Before:** `Hải Lam E&C tập trung vào lập hồ sơ kỹ thuật, thiết kế tủ MCC/điều khiển và rà soát giao diện Điện – Điều khiển; chúng tôi không tuyên bố sở hữu xưởng sản xuất tủ điện. Phạm vi thiết kế hồ sơ, cung cấp thiết bị, gia công, lắp ráp và thử nghiệm được xác định riêng theo yêu cầu và phương án thực hiện của từng dự án.`
- **VI After:** `Hải Lam E&C tập trung vào thiết kế kỹ thuật, lập hồ sơ tủ điện và phối hợp giao diện điều khiển. Đối với yêu cầu cung cấp thiết bị, gia công, lắp ráp và thử nghiệm, phương án thực hiện và trách nhiệm của các bên sẽ được xác định cụ thể trong báo giá từng dự án.`
- **EN Before:** `Hải Lam E&C focuses on electrical engineering documentation, MCC/control panel design and interface reviews; we do not claim to own a panel fabrication workshop. Engineering documentation, equipment supply, fabrication, assembly and testing scopes are defined separately according to each project’s requirements and execution plan.`
- **EN After:** `Hải Lam E&C focuses on electrical engineering, panel documentation and control interface coordination. Where equipment supply, panel fabrication, assembly or testing is required, the delivery arrangement and responsibilities of each party are defined in the project quotation.`

---

## 4. Lưới `#related-services` (`src/components/services/ServiceFAQ.tsx`)

Quy tắc count-aware:
- `1` thẻ → `grid-cols-1`
- `2` hoặc `4` thẻ → `grid-cols-1 md:grid-cols-2`
- `3` thẻ (hoặc mặc định khác) → `grid-cols-1 md:grid-cols-3`

Kết quả xác minh trên 12 trang HTML dịch vụ đã build:
- `vi/services/industrial-electrical/index.html` & `en/services/industrial-electrical/index.html` (4 thẻ): `mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5`, `HAILAM_REL=0`, `FAQS=8`.
- 10 trang HTML dịch vụ còn lại (3 thẻ mỗi trang): `mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5`, `HAILAM_REL=0`, `FAQS=8`.

---

## 5. Hướng Dẫn Cuộn Ngang Mobile Cho Bảng `#sample-document` (`src/components/services/ServiceDeliverables.tsx`)

- Vị trí: đặt ngay phía trên `<div className="overflow-x-auto">` trong `#sample-document`.
- Class: `md:hidden print:hidden px-4 py-2 bg-[#F9FBFA] border-b border-slate-200 text-xs font-medium text-[#2F7D62] flex items-center gap-1.5`.
- Icon: inline `<svg aria-hidden="true">` mũi tên kép; không dùng animation, button giả, hay JS đo chiều rộng.
- Nội dung:
  - VI: `Vuốt ngang để xem đầy đủ bảng dữ liệu`
  - EN: `Swipe horizontally to view the full table`
- Đã xác nhận xuất hiện đúng 1 lần trên toàn bộ 12/12 trang HTML dịch vụ (VI/EN).

---

## 6. Tinh Chỉnh Mẫu `Motor M-101` (`src/services/industrial-electrical.ts`)

| Nhãn metric | Before | After |
|---|---|---|
| `Local/Remote (PLC)` | `TBD Check` | `To confirm` |
| `Cable / CB Final` | `Not Assumed` | `Pending inputs` |

---

## 7. Kết Quả Kiểm Thử, TypeScript & Production Build

- `npx tsx scripts/generate-service-pages.ts`: **PASS** (`Generated 12 bilingual service page(s) + reconciled service URLs in public/sitemap.xml`).
- `npx tsx src/services/service-commercial-polish.test.ts`: **PASS (`12/12`)**.
- `npx tsx src/services/service-p2-content.test.ts`: **PASS** (`IE-01..IE-05`, `REF-1..REF-3`, `12` deliverables, `6` challenges, `10` inputs, `8` FAQs, `34` total WP, `36/36` RFQ).
- `npx tsx src/services/service-p1-content.test.ts`: **PASS** (`18/18` RFQ).
- `npx tsx src/services/service-p0-content.test.ts`: **PASS** (`12/12` RFQ).
- `npx tsx src/services/registry.test.ts`: **PASS** (`6/6`).
- `npx tsx src/navigation/service-header-integration.test.ts`: **PASS** (`26/26`).
- `npm run preview:projects`: **PASS** (`8 synthetic records -> dist-project-preview/ (18 HTML pages)`).
- Full test suite (`src/**/*.test.ts*`): **`SUMMARY: PASSED=41 FAILED=0`**.
- `npx tsc --noEmit`: **0 lỗi mới**; chỉ còn đúng **5 lỗi `TS2307` kế thừa của Next.js** (`app/layout.tsx`, `app/projects/case-study/page.tsx`, `components/Header.tsx`).
- Production build (`NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`): **PASS (`16.92s`)**.

---

## 8. Baseline `dist/` & Browser QA

| Hạng mục | Kết quả |
|---|---|
| Total HTML | `86` (`HOME=3`, `SERVICE=12`, `KNOWLEDGE=58`, `TOOLS=13`, `PROJECT=0`) |
| Sitemap | `SITEMAP_TOTAL=85`, `SITEMAP_UNIQUE=85` |
| Video catalog | `PUBLISHED=28`, `READY_FOR_REVIEW=6`, `UNPUBLISHED_LEAKS=0` |
| Hero slider | `HERO_WEBP=12`, `HERO_AUTOPLAY_INTERVAL_MS = 3000`, `transition: opacity 600ms ...`, không progress bar |
| Index parity | `INDEX_PARITY=true` (`index.html === vi/index.html`) |
| GA4 html hits | `0` |
| RFQ routing | `36/36` combinations PASS |
| Browser QA | `BROWSER QA: NOT TESTED — NO_BROWSER_BINARY` |

---

## 9. Checksum SHA-256

### Tệp chỉnh sửa / tạo mới trong Phase 12K.5A (5 tệp)
| Tệp | SHA-256 |
|---|---|
| `src/services/industrial-electrical.ts` | `1e44f5587b01ac4b45d310155e14d7b0bafdde443c31d4063db1b4799e5aaa02` |
| `src/services/service-p2-content.test.ts` | `8a6a36d3d024d2909d1c2354a61ec83a1c8e7bdce3d6e836ada938fd692dafb2` |
| `src/services/service-commercial-polish.test.ts` | `b06510f5410828489e7c0a1bb0ea33c306968809153c45858bba4307a78ae3dd` |
| `src/components/services/ServiceFAQ.tsx` | `ab289734285e9c0cf5fc89af5e9eeb02b029c637c6475b6461b5f8ff324100b3` |
| `src/components/services/ServiceDeliverables.tsx` | `23e8edbeb856ea87868597284cfebeaca1ce45ce214c4a1d939abb420da52866` |

### Tệp bảo vệ không đổi (29 đường dẫn mã nguồn/cấu hình — khớp 100%)
| Tệp | SHA-256 |
|---|---|
| `src/services/instrumentation-control.ts` | `aeaf67ef6dead0bf757c32db0e20a8fd281a99985fda794dfc5de8f964bf4998` |
| `src/services/engineering-outsourcing.ts` | `72982b3fbeef0a82a2b685edff62e9258baa63aec00c47b415aa35816f2ebf7d` |
| `src/services/industrial-automation.ts` | `25b9569e6cc3a6e9a1b8da72e0e8c23f2679202b28fddfdf7cbe49f55b8db5dc` |
| `src/services/environmental-monitoring.ts` | `b6a2d12205811495c12da08ef4209d146b9fdad95d3fb8edbe3578535713baa2` |
| `src/services/commissioning-troubleshooting.ts` | `c1cda5956b1901d2d579efe50b4aaef349ea3f7b885bf954a68b591017137a2e` |
| `src/services/service-p0-content.test.ts` | `1366fb4ae0311adf4ea257537c3ca6fc86464da85e1621c9572f060af6c90599` |
| `src/services/service-p1-content.test.ts` | `5313dbb51ac2598381b080dcba45df5b4f000a910f5b085c1c99d69112adb570` |
| `src/services/types.ts` | `a4f7f2ffe4ef8667e13c9baa1e0f3a1d5432756c912c4e0c5c3221e7e38a1301` |
| `src/services/registry.ts` | `5e38616cf7db300b9e06fdb7468c8f7cfda493a2c4de3b4ab591d697840682e6` |
| `scripts/generate-service-pages.ts` | `1c8b491b579512b6c9d95bac331bf1360fba61b0278b262bb96633c79fc19c00` |
| `src/utils/contactForm.ts` | `19cc86816052cc2375ecb8611b32577450c822a00e40131738abac4de14ed206` |
| `src/utils/analytics.ts` | `6cde433e331256857fc2323d336c49aba90810aa5cd0012a1e02ce2c8a767398` |
| `src/knowledge/service-mapping.ts` | `b5a7f285d0f50338ebd5a18bd82bcbfe61a850cd641d17e35df67ad24f0ab3c3` |
| `src/projects/project-data.ts` | `a468247c572e0d587ca9bedb7f82bd6e8d45d9c05c9f25f780fd6ef1431656a1` |
| `src/hero/hero-types.ts` | `3ebfbaf17aa2e025c9f134cd589c3a03b604196c58e0932b70b5129e4184608c` |
| `src/hero/hero-slider.ts` | `4c05b9eadd384da18095a935b44e9b862316f4621c1511db9997ecd3524b4e69` |
| `index.html` | `bcb20e99f5006eedc73570bae6e50152948deab07f93cae35ef8deac5fc65e0c` |
| `vi/index.html` | `bcb20e99f5006eedc73570bae6e50152948deab07f93cae35ef8deac5fc65e0c` |
| `en/index.html` | `8c75e7a8ce477a306c9c0b9c06eb6455624d6e55efcfb94d2fbafb746716f551` |
| `index.css` | `f63d23a7913ffba1e55b8fbf59ba13cc02ffaefde56cc5bafc240d02db76bd41` |
| `index.tsx` | `73e0de8558f63a8cdda5b4fb405bc520b48777f214faef651d2da3c07d41c161` |
| `package.json` | `599f494890fdd5263aa6d60917d5425878d22e2e0382005932547512e677ffd0` |
| `package-lock.json` | `3659c20e9acb96fdd7a4e05bfa78b3388a09c7af45930441ce26f0aab4645d9c` |
| `vite.config.ts` | `ca3badd0bbdd28cb97b85f7556c03fe7be892c1019026636971747cf6f746a4` |
| `tsconfig.json` | `8641deb29adfd1958488d1951f0d5ddf3013f498aa67ce0f621e347f0ef608d2` |
| `public/robots.txt` | `4c430bfe7f72327b64c687baef099a226fb01d90df6faa963e6a571babcaa996` |
| `public/sitemap.xml` | `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6` |
| `content/video-catalog.csv` | `c2da98c37e6759f081adafa5e8d020de26c1a0a44a4e7eb4b3f3f9196734a93a` |
| `.github/workflows/deploy.yml` | `b4de397563f72c5f1efa632650d3da5df0030a3281e66fd879e0c658229feb31` |

*(Ghi chú: `dist/sitemap.xml` cũng giữ nguyên hash `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6`.)*

---

## 10. Hạn Chế Đã Ghi Nhận & Hạng Mục Chuyển Sang Phase 12K.5B

- Môi trường không có Chromium/Playwright binary: `BROWSER QA: NOT TESTED — NO_BROWSER_BINARY`.
- 5 lỗi `TS2307` kế thừa của Next.js không thuộc phạm vi Phase 12K.5A.
- Các hạng mục toàn site thuộc `R1-D` (`shortLabel` `CAD/BIM`, Homepage EPC copy, `HAILAM E&C` trong các template RFQ của `src/utils/contactForm.ts`, đồng bộ nhãn `src/knowledge/service-mapping.ts`) được hoãn sang **Phase 12K.5B**.
