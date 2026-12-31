# WEBSITE PRE-GITHUB SYNC QA REPORT — HẢI LAM E&C

- **Ngày kiểm định:** `2026-12-31`
- **Mốc mã nguồn:** Sau tích hợp `Phase 12L-FINAL (Patch R01)`
- **Tên miền mục tiêu:** `https://hailamec.com`
- **Email RFQ cấu hình:** `info@hailamec.com` (chỉ kiểm tra cấu hình, không gửi email thật)
- **Kết luận sẵn sàng đồng bộ:** **`B. STATIC PASS — READY FOR FINAL OWNER REVIEW`**

## 1. Phạm vi Hồi quy Toàn Website (`88` HTML Production)

| Hạng mục kiểm tra | Kết quả | Chi tiết xác minh thực tế |
| :--- | :---: | :--- |
| Tổng HTML production (`dist/`) | `PASS` | `88` tệp HTML |
| Trang chủ song ngữ (`index.html === vi/index.html`) | `PASS` | Khớp từng byte (`true`), có liên kết tới `/vi/engineering-samples/` và `/en/engineering-samples/` |
| Hero Carousel (6 slide, timing, không progress bar) | `PASS` | `6` slide (`slide-01..slide-06`), `HERO_AUTOPLAY_INTERVAL_MS = 3000`, `HERO_CROSSFADE_DURATION_MS = 600`, `12` Hero WebP trong `dist/assets/aistudio/`, `0` progress bar |
| Dịch vụ P0 Portfolio CTAs | `PASS` | `4` trang có CTA trỏ `#sample-documents` (`vi`/`en` × `instrumentation-control` & `engineering-outsourcing`) |
| Knowledge Hub & Video Catalog | `PASS` | `56` trang bài viết (`28` VI + `28` EN), `catalog:validate` xác nhận `28` published, `6` `ready_for_review`, `0` rò rỉ |
| Công cụ kỹ thuật (Tools / Calculators) | `PASS` | `13` trang HTML (`tools.html` + `vi`/`en` hub + 5 máy tính × 2 ngôn ngữ) |
| Dự án Production (`PROJECT_RECORDS`) | `PASS` | `0` HTML dự án trong `dist/` (`PROD_PROJECTS_HTML = 0`), `18` HTML preview cô lập trong `dist-project-preview/` |
| Portfolio Hồ sơ mẫu (`ES-01..ES-09`) | `PASS` | `9/9` `<details>/<summary>`, `0` summary-only, `18` liên kết RFQ theo tài liệu (`ES-01..ES-08` `quote`, `ES-09` `consultation`), `8/8` tệp tải xuống tĩnh R01 |
| Liên kết nội bộ (internal `href`) | `PASS` | `0` liên kết gãy trên `88` HTML |
| Tài nguyên nội bộ (`src`, `srcset`, CSS/JS/icon/preload) | `PASS` | `0` tài nguyên gãy trên `88` HTML |
| Anchor nội bộ (`#fragment`) | `PASS` | `0` anchor gãy trên `88` HTML |
| Liên kết rỗng / `#` / `javascript:` | `PASS` | `0` |
| Duplicate HTML `id` | `PASS` | `0` trên `88` HTML |
| Mixed content (`http://`) | `PASS` | `0` |
| GA4 / Tracking trong build GA4 tắt | `PASS` | `0` dấu vết `G-*` hoặc `googletagmanager.com/gtag` |
| Email nhận RFQ `info@hailamec.com` | `PASS` | Có mặt trên cả bản VI và EN |
| Full Automated Test Suite | `PASS` | **`60/60` PASS, `0` FAIL** |
| Protected SHA-256 Baseline | `PASS` | **`74/74` UNCHANGED** |

## 2. Kiểm định Technical SEO & Structured Data (`88` HTML)

| Hạng mục | Kết quả | Chi tiết |
| :--- | :---: | :--- |
| `<title>` | `PASS` | `0` trang thiếu |
| `<meta name="description">` | `PASS` | `0` trang thiếu |
| `<html lang="...">` | `PASS` | `0` trang thiếu |
| `<link rel="canonical">` | `PASS` | `0` trang thiếu |
| `<link rel="alternate" hreflang="...">` | `PASS` | `0` trang thiếu |
| Exactly one `<h1>` per page | `PASS` | `0` trang vi phạm |
| JSON-LD syntax validity | `PASS` | `0` lỗi parse JSON |
| `public/sitemap.xml` vs `dist/sitemap.xml` | `PASS` | Trùng khớp byte, `85` URL duy nhất, SHA-256 `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6`, loại trừ `engineering-samples` và `projects` |
| `dist/robots.txt` | `PASS` | `User-agent: *`, `Allow: /`, `Sitemap: https://hailamec.com/sitemap.xml` |
| `noindex,follow` trên Engineering Samples | `PASS` | Cả `/vi/engineering-samples/` và `/en/engineering-samples/` |
| OpenGraph `og:title` | `P2` | `2` trang thiếu (`vi`/`en/engineering-samples/`, đang `noindex,follow` và ngoài sitemap) |
| Heading hierarchy (`h1..h6`) | `P2` | `3` trang chủ (`index.html`, `vi/index.html`, `en/index.html`) có `h2 -> h4` kế thừa (`Tư Vấn & Khảo Sát`) |

## 3. Kiểm tra Cấu hình Đồng bộ GitHub Pages (Chế độ Chỉ Đọc)

Không có bất kỳ thay đổi nào được thực hiện đối với các tệp dưới đây:

- **`.github/workflows/deploy.yml`:** `PASS`
  - Trigger: `push` (`main`, `master`) và `workflow_dispatch`.
  - Môi trường: `ubuntu-latest`, `actions/setup-node@v4` với `node-version: 20`, `cache: npm`.
  - Cài đặt & build: `npm ci` → `npm run build` với `VITE_GA4_MEASUREMENT_ID: ${{ vars.VITE_GA4_MEASUREMENT_ID }}` và `VITE_ANALYTICS_REQUIRE_CONSENT: 'true'`.
  - Xuất bản: `actions/upload-pages-artifact@v3` với `path: ./dist` → `actions/deploy-pages@v4`.
  - Không phụ thuộc Python.
- **`package.json` & `package-lock.json`:** `PASS`
  - Tên khớp: `hailamec-final`, `lockfileVersion: 3`, `package-lock.json` hiện diện (`158 KB`).
  - `vite` spec `^6.2.0` (locked `6.4.2`).
  - Script `build` chạy đầy đủ 5 generator (`import-video-catalog`, `generate-knowledge-pages`, `generate-service-pages`, `generate-project-pages`, `generate-engineering-samples`) trước `vite build`.
  - Lưu ý: không có script `"lint"` trong `package.json`.
- **`vite.config.ts`:** `PASS`
  - `base: '/'` phù hợp custom domain `hailamec.com`.
  - `rollupOptions.input` tự động phát hiện services, knowledge details, projects, và engineering samples.
- **`.gitignore`:** `PASS`
  - Không loại trừ `*.pdf`, `*.xlsx`, `*.zip`, hay `public/engineering-samples/*` nên cả 8 tệp tải xuống tĩnh sẽ được đưa lên Git đầy đủ khi sync.
- **`.env*`:** `PASS`
  - Chỉ tồn tại `.env.example` (`495 B`), không có `.env` chứa secret.

## 4. Hạng mục Cần Chủ Sở Hữu Dọn / Rà soát Trước Khi Sync GitHub

1. **Dọn tệp đính kèm tạm trong `public/assets/aistudio/` (khuyến nghị trước khi publish public):**
   - `public/assets/aistudio/HL12L_e2ed9be9.txt` (`535,219` B)
   - `public/assets/aistudio/Paste_December_31__2026_-_11_23AM_11e61f1e` (`32,542` B)
   - *Lưu ý:* **Giữ nguyên** cả 12 tệp Hero `.webp` trong thư mục này.
2. **Kiểm tra trực quan trên trình duyệt thật (do runtime thiếu browser binary):**
   - Kiểm tra bố cục desktop/mobile tại `320px–1920px`, khối `.hl-es-files`, và tải thử 8 tệp với JS bật/tắt.
   - Mở trực tiếp 4 PDF, 2 XLSX (xác nhận công thức ES-05), và 2 CSV ZIP trong Microsoft Excel / PDF viewer để xác nhận hiển thị dấu tiếng Việt.
3. **Biến môi trường GitHub Actions:** Đảm bảo `vars.VITE_GA4_MEASUREMENT_ID` tiếp tục để trống / `DISABLED` cho đến khi chủ sở hữu phê duyệt kích hoạt analytics.
4. **Cấu hình tên miền / DNS / email:** Không thay đổi trong lượt này; xác nhận thủ công nếu triển khai.

## 5. Kết luận Phát hành

- `P0 = 0`, `P1 = 0`.
- Trạng thái hiện tại: **`B. STATIC PASS — READY FOR FINAL OWNER REVIEW`**.
- **Không** thực hiện `git commit`, `git push`, đồng bộ GitHub, deploy GitHub Pages, hay kích hoạt GA4 trong lượt này.
