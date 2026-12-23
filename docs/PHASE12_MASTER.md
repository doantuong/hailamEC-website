# HAILAM E&C — PHASE 12 MASTER SPECIFICATION

**Tài liệu:** Đặc tả kỹ thuật và lộ trình tổng thể Phase 12 — Project Portfolio Architecture  
**Website:** `https://hailamec.com/`  
**Ngày lập:** 2026-12-22  
**Trạng thái:** `PHASE 12A COMPLETE — CHƯA BẮT ĐẦU PHASE 12B`

---

## 1. Baseline đã xác minh (`VERIFIED IN SOURCE`)

- **Kiến trúc:** React 19, TypeScript, Vite 6, Tailwind CSS 4, Static Multi-Page Generation, GitHub Pages, GitHub Actions (không backend, không database, không hosting trả phí).
- **Trạng thái sản phẩm hiện tại:**
  - `86` trang HTML production (`dist/`).
  - `85` URL duy nhất trong `public/sitemap.xml`.
  - `28` chủ đề video kỹ thuật `published` (`TikTok=28`, `Facebook Reel=6`, `YouTube=0`) và `6` chủ đề giữ `ready_for_review` (`HLVID-002`, `003`, `004`, `010`, `024`, `030`).
  - `56` trang bài viết kiến thức song ngữ (`28` VI + `28` EN).
  - `6` dịch vụ kỹ thuật Phase 10 / `12` trang dịch vụ song ngữ.
  - `5` công cụ tính toán kỹ thuật (`voltage-drop`, `motor-rated-current`, `plc-analog-scaling`, `plc-io-estimator`, `4-20ma-loop-scaling`).
- **Thống kê trang chủ (`index.html`, `vi/index.html`, `en/index.html`):** `12+` năm kinh nghiệm | `15+` dự án hoàn thành | `10` kỹ sư chuyên môn | `IEC / TCVN`.
- **Portfolio hiện tại:** `4` bản ghi dự án đang chờ xác nhận chủ sở hữu, `5` tệp JPG hỏng trong `public/projects/`, `4` URL Unsplash bên ngoài, `1` trang Next.js di sản không hoạt động (`app/projects/case-study/page.tsx`).

---

## 2. Nguyên tắc bảo mật kho mã công khai (Public Repository Confidentiality)

**`MANDATORY POLICY` — Coi source repository là công khai:**
- **Loại bỏ khỏi `dist/` KHÔNG bảo vệ dữ liệu mật đã commit lên repository công khai.**
- Tuyệt đối **không** lưu dữ liệu thật nhạy cảm trong repo, kể cả khi đặt trạng thái `draft` hoặc `internal_only`.
- Danh sách **cấm lưu** trong repository:
  - Hợp đồng gốc, hóa đơn gốc, thông tin tài khoản ngân hàng.
  - Chữ ký khách hàng, thông tin liên hệ riêng tư khách hàng.
  - Bản vẽ kỹ thuật bảo mật, khung tên (title block) chưa che thông tin.
  - Danh tính khách hàng chưa được phép công bố, tài liệu bằng chứng nội bộ, dữ liệu vận hành nhạy cảm.
- Repository chỉ được chứa **mô tả công khai đã làm sạch (sanitized)** và các trường điều khiển biên tập không nhạy cảm. Chủ sở hữu lưu giữ toàn bộ bằng chứng gốc ngoài repository công khai.

---

## 3. Lộ trình tổng thể Phase 12

| Phase | Tên giai đoạn | Mục tiêu | Phạm vi triển khai | Tệp dự kiến tác động | Phụ thuộc | Đầu vào chủ sở hữu cần có | Tiêu chí chấp nhận | Bảo vệ hồi quy & Rollback |
|---|---|---|---|---|---|---|---|---|
| **12A** | Inventory & Planning | Kiểm toán & chuẩn hóa tài liệu đặc tả | `12A.1` kiểm kê nguồn, `12A.2` độ tin cậy & media, `12A.3` UI/UX/SEO/kiến trúc, `12A.4` tài liệu | `docs/PHASE12_*.md` *(không chạm source)* | Phase 11G.1 | Không bắt buộc | Đủ 6 tài liệu đặc tả, SHA-256 source không đổi | Không chạm production; hoàn tác bằng xóa docs nếu cần |
| **12B** | Type-Safe Project Data Architecture | Xây dựng mô hình dữ liệu & validator 4 trục độc lập | Khởi tạo registry **0 dự án đã duyệt** (không bịa dữ liệu mẫu), viết validator chặn xuất bản sai và unit test | `src/projects/types.ts`, `src/projects/project-data.ts`, `src/projects/registry.ts`, `src/projects/projects.test.ts` | 12A hoàn tất | Không bắt buộc để dựng khung (cần xác nhận khi thêm dữ liệu thật) | `npx tsx --test` pass, `0` lỗi TS trong `src/`, baseline `86/85` giữ nguyên khi `0` dự án `published` | Không đụng Phase 11, RFQ hay service registry; rollback bằng git revert |
| **12C** | Premium Portfolio Interface | Nâng cấp giao diện graphite – deep forest green – mint – white | `ProjectCard`, `ProjectFilters` (accessible `aria-pressed`), trạng thái rỗng, nâng cấp `ProjectsSection.tsx`, CSS riêng, SVG kỹ thuật fallback | `src/components/ProjectsSection.tsx`, `src/components/projects/ProjectCard.tsx`, `src/components/projects/ProjectFilters.tsx`, `src/projects-entry.tsx`, `src/projects.css` | 12B | Quyết định cách hiển thị khi `0` dự án `published` (năng lực trung lập vs ẩn section dự án) | Không phụ thuộc fallback Unsplash trùng URL, hỗ trợ bàn phím, lưới cân đối, không phình bundle trang khác | Tách entry riêng, giữ nguyên anchor `#projects`; rollback độc lập qua git |
| **12D** | Static Bilingual Case Study Pages | Tái sử dụng mẫu static generator Phase 10/11 | Tạo script sinh `/vi/projects/`, `/en/projects/`, `/vi/projects/{slug}/`, `/en/projects/{slug}/` gắn marker HTML, tích hợp `vite.config.ts`, preview cô lập `dist-preview/` | `scripts/generate-project-pages.ts`, `vite.config.ts`, `package.json`, `scripts/build-editorial-preview.ts` | 12B, 12C | Dữ liệu dự án thật đã duyệt (hoặc test cô lập `/tmp` khi `0` dự án thật) | Lifecycle sim `0 → N → 0` gỡ sạch trang sinh tự động, bảo toàn trang viết tay; khi `0` dự án giữ `86` HTML / `85` sitemap URLs | Marker `<!-- hailam-generated:project-page -->` ngăn xóa nhầm file thủ công |
| **12E** | Project Media Integration | Tích hợp ảnh thực tế sạch NDA & gallery an toàn | Áp dụng cấu trúc `public/projects/{slug}/`, WebP `16:10`, fallback state React có giới hạn, thay/gỡ 5 file JPG hỏng | `public/projects/{slug}/*`, `src/components/projects/ProjectGallery.tsx` | 12C, 12D | **Bắt buộc:** ảnh thật đã duyệt bản quyền & rà soát NDA theo `Template G` | Đúng magic bytes, `width`/`height` chống CLS, `alt`/`caption` VI/EN, không retry request lỗi lặp | Giữ SVG fallback nội bộ nếu ảnh lỗi; rollback theo từng thư mục `{slug}` |
| **12F** | Commercial & Technical Cross-Linking | Liên kết 2 chiều với hệ sinh thái Phase 10/11 | Nối dự án ↔ 6 dịch vụ, ↔ 28 bài video `published`, ↔ 5 công cụ tính, → RFQ deep-link hiện có | `scripts/generate-service-pages.ts`, `scripts/generate-knowledge-pages.ts`, `src/components/Calculators.tsx`, `src/projects/registry.ts` | 12B–12D | Duyệt mapping ưu tiên thương mại | Không lộ 6 chủ đề `ready_for_review` (`HLVID-002/003/004/010/024/030`), giữ nguyên `src/utils/contactForm.ts` | Tách bảng metadata nhẹ tránh kéo nội dung đầy đủ sang `/tools/` hay `/services/` |
| **12G** | SEO & Indexing | Chuẩn hóa SEO & Schema.org trung thực | Canonical sạch, `hreflang` VI/EN + `x-default`, BreadcrumbList, `CollectionPage`/`ItemList`, `CreativeWork`/`TechArticle`, cập nhật `sitemap.xml` | `scripts/generate-project-pages.ts`, `public/sitemap.xml` | 12D, 12E | Xác nhận dự án nào được công khai index | Không index trang rỗng (`0` dự án), không bịa rating/ngày/giá, `0` dự án unverified lọt `sitemap.xml` | Giữ `robots.txt` và cổng `publicationStatus === 'published'` |
| **12-FINAL** | Regression & Release Verification | Kiểm thử hồi quy toàn diện trước phát hành | Chạy toàn bộ test suite, `tsc`, mô phỏng lifecycle, quét rò rỉ nội dung mật/restricted, đối chiếu SHA-256, QA trình duyệt thật | `docs/PHASE12_RELEASE_REPORT.md` *(và dọn di sản `app/projects/case-study/page.tsx` nếu được duyệt)* | 12B–12G | Ký duyệt của chủ sở hữu trước khi đồng bộ GitHub / deploy | `0` lỗi TS `src/`/`scripts/`, Phase 11 nguyên vẹn, thống kê `12+ / 15+ / 10` giữ nguyên, checklist trình duyệt rõ ràng | Quy trình rollback: đổi `publicationStatus` → rebuild → tự gỡ trang |

---

## 4. Kiến trúc URL & quy tắc không index trang rỗng (`RECOMMENDED`)

- **Routes tương lai:**
  - `/vi/projects/` và `/en/projects/`
  - `/vi/projects/{slug}/` và `/en/projects/{slug}/`
- **Bảo toàn:** giữ nguyên các anchor `#projects` trên `/`, `/vi/`, `/en/`.
- **Khởi tạo ở mức `0` dự án được duyệt:**
  - Registry được khởi tạo **rỗng hoặc toàn bộ ở `unverified` / không xuất bản** — **không** tạo dữ liệu dự án giả để lấp đầy.
  - Khi số dự án `published = 0`: **giữ nguyên baseline `86` HTML / `85` sitemap URLs**; **không** đưa trang thư viện rỗng vào `public/sitemap.xml` và **không** cho phép index trang rỗng (trừ khi chủ sở hữu phê duyệt riêng một trang landing năng lực có nội dung thực chất).

---

## 5. Đặc tả nhẹ TypeScript Registry & Data Contract (`RECOMMENDED`)

Tái sử dụng quy ước của `src/services/types.ts` và `src/knowledge/types.ts` (không thêm dependency, không thêm backend). Tách rõ 8 trường kiểm soát độc lập:

| Trường | Giá trị đề xuất | Vai trò kiểm soát |
|---|---|---|
| `companyRole` *(Company involvement)* | `direct_contractor` \| `subcontractor` \| `equipment_supplier` \| `engineering_service_provider` \| `team_experience` \| `demonstration_only` | Tách biệt rõ dự án công ty, nhà thầu phụ, cung cấp thiết bị, dịch vụ kỹ thuật, kinh nghiệm cá nhân và ví dụ minh họa |
| `engagementType` *(Engagement type)* | `turnkey_project` \| `equipment_supply` \| `engineering_outsourcing` \| `commissioning_service` \| `troubleshooting` \| `advisory_demo` | Loại hình hợp tác thương mại |
| `engineeringDisciplines` *(Engineering discipline)* | Mảng `ServiceSlug` (6 slug Phase 10) | Đồng bộ bộ lọc và trang dịch vụ |
| `projectStatus` *(Project completion status)* | `completed` \| `in_progress` \| `engineering_reference` | Phân biệt hạng mục đã hoàn tất với đang làm/tham khảo |
| `verificationStatus` *(Verification status)* | `unverified` \| `owner_confirmed` \| `evidence_reviewed` | Ngăn xuất bản nội dung chưa xác minh |
| `publicationStatus` *(Publication status)* | `draft` \| `ready_for_review` \| `published` \| `archived` | Kiểm soát build & sitemap |
| `confidentialityLevel` *(Confidentiality)* | `public` \| `anonymized` \| `internal_only` | Ngăn lộ danh tính khách hàng hoặc tài liệu mật |
| `mediaApproval` *(Media approval)* | `boolean` *(cấp dự án + từng ảnh)* | Ngăn hiển thị ảnh chưa duyệt bản quyền/NDA |

**Quy tắc khóa an toàn (`assertProjectPublishable`):**
- Cấm `published` khi `verificationStatus === 'unverified'` hoặc `publicationApproval !== true`.
- Cấm `published` khi `confidentialityLevel === 'internal_only'`.
- Khi `confidentialityLevel === 'anonymized'`, bắt buộc bỏ trống `approvedClientName`.
- `team_experience` bắt buộc gắn nhãn kinh nghiệm cá nhân đội ngũ; `demonstration_only` cấm dùng ngôn từ `"đã triển khai / bàn giao"`.
- Chỉ truyền metadata nhẹ (không truyền full body/deliverables) sang các bundle trang chủ, `/services/`, `/knowledge/` và `/tools/`.

---

## 6. Ưu tiên thương mại ban đầu (Initial Commercial Priorities)

Giữ nguyên **6 slug dịch vụ hiện có** (không tạo thêm trang dịch vụ mới). *Equipment Supply* được triển khai như **một phân loại portfolio bổ sung** (`engagementType: 'equipment_supply'` / `companyRole: 'equipment_supplier'`).

| Thứ tự ưu tiên | Lĩnh vực thương mại | Service Slug tương ứng | Số video `published` (primary) | Ghi chú liên kết tương lai |
|---:|---|---|---:|---|
| 1 | **Instrumentation & Control** | `instrumentation-control` | **14** | Ưu tiên nối bài đo mức, lưu lượng, van điều khiển, 4–20mA |
| 2 | **Engineering Outsourcing** | `engineering-outsourcing` | **9** | Ưu tiên nối Instrument Index, Datasheet, I/O List, Loop Diagram, Cable Schedule, P&ID |
| 3 | **Instrument & Equipment Supply** | *(Phân loại portfolio — gắn chính `instrumentation-control` hoặc `industrial-electrical`)* | *(dùng chung 14 bài I&C)* | Không cần tạo service landing page mới |
| 4 | **Industrial Automation** | `industrial-automation` | **3** | Nối `HLVID-001`, `018`, `033` |
| 5 | **Commissioning & Troubleshooting** | `commissioning-troubleshooting` | **2** | Nối `HLVID-005`, `034` |
| 6 | **Environmental Monitoring** | `environmental-monitoring` | **0** *(secondary: `HLVID-017`)* | Dẫn về trang dịch vụ CEMS/WQMS + `HLVID-017` |
| 7 | **Industrial Electrical Engineering** | `industrial-electrical` | **0** *(secondary: `HLVID-008`)* | Dẫn về trang dịch vụ + `HLVID-008` + công cụ `voltage-drop`, `motor-rated-current` |

*(Cấm liên kết công khai tới 6 chủ đề đang giữ `ready_for_review`: `HLVID-002`, `003`, `004`, `010`, `024`, `030`.)*

---

## 7. Cấu trúc tài liệu Phase 12

- `docs/PHASE12_MASTER.md` — Đặc tả & lộ trình tổng thể (tài liệu này).
- `docs/PHASE12_PROGRESS.md` — Tiến độ và checkpoint đã hoàn tất.
- `docs/PHASE12_PROJECT_AUDIT.md` — Tổng hợp kiểm toán & ma trận rủi ro P0–P3.
- `docs/PHASE12_PROJECT_INVENTORY.md` — Hồ sơ từng bản ghi dự án hiện có & di sản.
- `docs/PHASE12_MEDIA_INVENTORY.md` — Kiểm kê 5 ảnh hỏng, 4 URL Unsplash & chuẩn media tương lai.
- `docs/PHASE12_OWNER_INPUT.md` — Bộ 7 mẫu thu thập thông tin thực tế (trống) dành cho chủ sở hữu.
