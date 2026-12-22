# HAILAM E&C — BÁO CÁO QA TỔNG HỢP & SẴN SÀNG XUẤT BẢN (PHASE 11-FINAL.1)

**Ngày kiểm thử:** 2026-12-21  
**Trạng thái catalog thực tế trong workspace:** `0` `published`, `34` `ready_for_review` (`content/video-catalog.csv` nguyên vẹn)  
**Trạng thái Git/Deploy:** Chưa commit, chưa push, chưa đồng bộ GitHub, chưa deploy.

---

## 1. Các lỗi hồi quy đã tái hiện & xử lý triệt để

| Nhiệm vụ | Hiện tượng trước khi sửa | Nguyên nhân gốc | Cách xử lý & Bằng chứng | Trạng thái |
|---|---|---|---|---|
| **Task A** | Khi giả lập 10 hoặc 34 bài xuất bản, trang hub `dist-preview/` phình lên `47` / `71` thẻ và log ghi sai `34 ready_for_review` | `scripts/build-editorial-preview.ts` ghép `[...getVisibleArticles(), ...previewVideoEntries]`, trùng các bài đã `published` | Thêm `buildEditorialPreviewCatalog()` trong `src/knowledge/articles.ts` chống trùng theo `topicId` & `slug`, loại `draft`/`archived`, giữ đúng **37** mục duy nhất ở mọi trạng thái `0 / 10 / 34`; log báo chính xác `published` vs `ready_for_review` | `PASS` |
| **Task B** | `5/10` file test (`articles`, `content-preservation`, `phase11b`, `video-catalog`, `video`) thất bại khi có `>= 1` video xuất bản | Nhiều assertion giả định cứng `0` video xuất bản (`length === 3`, `ready_for_review === 34`, `published === 0`) | Tái cấu trúc cả 5 file test kiểm tra đối chiếu động theo CSV + fixture cố định, giữ nguyên toàn bộ kiểm tra nghiêm ngặt và thêm `src/knowledge/publication-lifecycle.test.ts` | `PASS` (`11/11` file test) |
| **Task C** | `resolvePublishedRelatedKnowledge()` trong `scripts/generate-service-pages.ts` chỉ dò `matchSlugs` theo chuỗi con, bỏ sót `HLVID-006` trên `engineering-outsourcing` và bỏ qua `TOPIC_SERVICE_MAP` | Thiếu tích hợp bản đồ dịch vụ chính tắc (`TOPIC_SERVICE_MAP` / `resolveArticleServiceMapping`) | Nâng cấp thứ tự ưu tiên 3 tầng (`Priority 1: primaryService`, `Priority 2: secondaryServices`, `Priority 3: matchSlugs` cho bài ngoài catalog), giới hạn `<= 6`, kiểm thử VI & EN | `PASS` |
| **Task D** | Chưa có tài liệu vận hành & checklist xuất bản tiếng Việt hoàn chỉnh | Cần tài liệu chuẩn cho quy trình 15 bước và Wave 1 sign-off | Hoàn thiện `docs/VIDEO_CONTENT_MANAGEMENT.md`, `docs/PHASE11_PUBLICATION_CHECKLIST.md`, `docs/PHASE11_QA.md`, cập nhật `docs/PHASE11_MASTER.md` & `docs/PHASE11_PROGRESS.md` | `PASS` |

---

## 2. Kết quả mô phỏng vòng đời A–F trong `/tmp` (`0 -> 10 -> 34 -> 10 -> 0 -> 34`)

Mỗi kịch bản chạy đầy đủ trên bản sao cô lập `/tmp/hailam_p11f1_sim`: `import-video-catalog.ts`, `generate-knowledge-pages.ts`, `generate-service-pages.ts`, toàn bộ `11/11` bộ unit test, `npm run build` (`NODE_ENV=production`), và `npm run preview:editorial`.

| Kịch bản | Trạng thái | Unit tests | HTML trong `dist/` | Sitemap `<loc>` | Card Hub `dist/` (`VI/EN`) | Card Hub `dist-preview/` (`VI/EN`) | Rò rỉ HTML (`HLVID` / `reviewNotice` / banner) | Canonical / Hreflang |
|---|---|---:|---:|---:|---:|---:|---:|---|
| **A** | `0` published | `11/11` PASS | `30` | `29` | `3/3` | `37/37` | `0 / 0 / 0` | `PASS` |
| **B** | `10` published (Wave 1) | `11/11` PASS | `50` | `49` | `13/13` | `37/37` | `0 / 0 / 0` | `PASS` |
| **C** | `34` published (Tất cả) | `11/11` PASS | `98` | `97` | `37/37` | `37/37` | `0 / 0 / 0` | `PASS` |
| **D** | Rút 24 → `10` (Wave 1) | `11/11` PASS | `50` | `49` | `13/13` | `37/37` | `0 / 0 / 0` (xóa 48 HTML) | `PASS` |
| **E** | Rút hết → `0` | `11/11` PASS | `30` | `29` | `3/3` | `37/37` | `0 / 0 / 0` (xóa 20 HTML) | `PASS` |
| **F** | Tái xuất bản → `34` | `11/11` PASS | `98` | `97` | `37/37` | `37/37` | `0 / 0 / 0` | `PASS` |

---

## 3. Đánh giá hiệu năng bundle chỉ đọc (Production `NODE_ENV=production`)

| Chỉ số JS (`dist/assets/`) | `0` published (A) | `10` published (B) | `34` published (C) |
|---|---|---|---|
| `tools-entry-*.js` (raw / gzip) | `72.78 kB` / `16.78 kB` | `72.78 kB` / `16.78 kB` | `72.78 kB` / `16.78 kB` |
| `knowledge-entry-*.js` (raw / gzip) | `78.38 kB` / `18.69 kB` | `78.38 kB` / `18.70 kB` | `78.38 kB` / `18.69 kB` |
| `articles-*.js` (chunk dùng chung, raw / gzip) | `49.70 kB` / `16.51 kB` | `99.44 kB` / `28.83 kB` | `219.54 kB` / `57.17 kB` |
| `analytics-*.js` (raw / gzip) | `200.32 kB` / `63.32 kB` | `200.32 kB` / `63.32 kB` | `200.32 kB` / `63.32 kB` |

- **Phát hiện thực tế:** Các trang công cụ tính toán (`/tools/*`) chỉ nạp `analytics-*.js`, `tools-entry-*.js`, và chunk dùng chung `articles-*.js`. Khi xuất bản `10` hoặc `34` bài, chunk `articles-*.js` **nạp sẵn toàn bộ khối nội dung chi tiết song ngữ (`content.vi` + `content.en`)** do `Calculators.tsx` import `getVisibleArticles()` từ `articles.ts`.
- **Khuyến nghị tối ưu sau này (không refactor ngoài phạm vi trong Phase 11-FINAL.1):** Tách riêng chỉ mục metadata nhẹ (`PUBLISHED_VIDEO_INDEX` không chứa mảng `content`) cho `Calculators.tsx` và `KnowledgeHub.tsx`, giữ khối `content` chỉ dùng tại build-time trong `scripts/generate-knowledge-pages.ts`.

---

## 4. Kết quả kiểm tra tự động trong Workspace thực (`0` published)
- **TypeScript (`src/` & `scripts/`):** `0` lỗi biên dịch.
- **Unit tests (`npx tsx --test`):** `11/11` file test đạt (`formulas`, `articles`, `content-preservation`, `phase11b`, `phase11c-f`, `publication-lifecycle`, `video-catalog`, `video`, `registry`, `contactForm`, `exportCalcSheet`).
- **Tạo trang dịch vụ (`generate-service-pages.ts`):** `12` trang dịch vụ song ngữ ổn định, không rò rỉ `HLVID-*` hay `reviewNotice`.

---

## 5. Giới hạn kiểm thử trình duyệt & phát video thực tế (`NOT TESTED`)
- Môi trường container không cài đặt Chromium hoặc Playwright (`which chromium chromium-browser google-chrome` trả về rỗng; không cài gói mới theo ràng buộc dự án).
- Do đó **mọi mục sau được báo cáo trung thực là `NOT TESTED` (chưa kiểm thử thực tế trên trình duyệt):**
  - Giao diện responsive trực quan `360px` – `1440px`
  - Tải khung nhúng `<iframe>` thực tế của TikTok / Facebook Reel / YouTube
  - Phát video thực tế (`PLAYBACK_CONFIRMED`)
  - Trạng thái bật fallback 9 giây khi nền tảng chặn iframe
  - Tự kiểm tra nút bấm & điều hướng RFQ bằng click chuột trên trình duyệt thật
- Lưu ý: Kiểm tra `curl -I` từ Phase 11A chỉ xác nhận mã HTTP `200` tại thời điểm kiểm tra, không chứng minh khả năng phát video bên trong iframe.

---

## 6. Tệp được bảo vệ (Kiểm tra SHA-256)
Toàn bộ 14 tệp được bảo vệ (`content/video-catalog.csv`, `content/video-topics-part1.ts`, `content/video-topics-part2.ts`, `content/video-topics-content.ts`, `src/services/registry.ts`, `src/utils/contactForm.ts`, `src/utils/analytics.ts`, `src/engineering/formulas.ts`, `src/utils/exportCalcSheet.ts`, `package.json`, `package-lock.json`, `vite.config.ts`, `public/robots.txt`, `.github/workflows/deploy.yml`) và `docs/PHASE11_VIDEO_AUDIT.md` đều **nguyên vẹn 100%**.
