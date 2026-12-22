# HAILAM E&C — SỔ TAY QUẢN LÝ & VẬN HÀNH NỘI DUNG VIDEO KỸ THUẬT

**Phiên bản:** Phase 11-FINAL.1  
**Nguồn dữ liệu chính:** `content/video-catalog.csv`, `content/video-topics-part1.ts`, `content/video-topics-part2.ts`, `src/knowledge/service-mapping.ts`  
**Quy tắc cốt lõi:** Không bịa đặt URL, ảnh thumbnail, thời lượng, ngày xuất bản, transcript hoặc số liệu. Mọi nội dung chỉ lên website chính thức (`dist/`) khi chủ sở hữu phê duyệt chuyển `publication_status` sang `published`.

---

## 1. Thêm hoặc cập nhật URL TikTok (`tiktok_url`)
- Mở `content/video-catalog.csv` bằng trình soạn thảo hỗ trợ UTF-8/RFC 4180.
- Điền URL TikTok **chính tắc (canonical)** dạng:  
  `https://www.tiktok.com/@hailam.ec/video/{VIDEO_ID}`
- **Tuyệt đối không dùng:** URL rút gọn (`vm.tiktok.com/...`, `vt.tiktok.com/...`) hoặc URL trang cá nhân (`https://www.tiktok.com/@hailam.ec`).
- Hệ thống tự động loại bỏ query tracking (`?is_from_webapp=1`, v.v.) và kiểm tra trùng lặp `{VIDEO_ID}` trên toàn bộ CSV.

## 2. Thêm hoặc cập nhật URL Facebook Reel (`facebook_url`)
- Điền URL Facebook Reel **chính tắc** dạng:  
  `https://www.facebook.com/reel/{REEL_ID}` (hoặc URL video `/videos/{ID}` hợp lệ).
- **Tuyệt đối không dùng:** liên kết rút gọn `fb.watch/...`, liên kết chia sẻ trung gian `/share/r/...`, hoặc URL trang fanpage chung (`profile.php?id=...`).
- Nếu bài chưa có Facebook Reel, để trống ô `facebook_url`.

## 3. Thêm URL YouTube sau này (`youtube_url`)
- Khi video được tải lên kênh YouTube chính thức của HAILAM E&C, điền `youtube_url` vào đúng hàng `HLVID-*` hiện có (Shorts `https://www.youtube.com/shorts/{ID}` hoặc `https://www.youtube.com/watch?v={ID}`).
- **Quy tắc ưu tiên nền tảng (`youtube > tiktok > facebook`):**
  - Ngay khi bổ sung `youtube_url`, `youtube` tự động trở thành trình phát chính (nhúng qua `https://www.youtube-nocookie.com/embed/...`), còn TikTok và Facebook chuyển thành nút chuyển nguồn ngay trong trình phát và liên kết xem dự phòng bên ngoài.
  - **Không tạo slug hoặc URL trang bài viết mới** — mỗi `topic_id` luôn giữ đúng 1 trang chính tắc `/{vi|en}/knowledge/{slug}/`.

## 4. Bổ sung ảnh thumbnail đã xác minh (`thumbnail`)
- Chỉ điền đường dẫn nội bộ dạng `/images/...` hoặc `/thumbs/...` (file thực tế đặt trong `public/`) hoặc URL `https://` tin cậy đã xác minh thuộc quyền kiểm soát.
- **Khuyến nghị bắt buộc cho quyền riêng tư & tốc độ:** Ưu tiên lưu file ảnh cục bộ `.webp` / `.jpg` (tỷ lệ khớp `9:16` hoặc `16:9`) trong `public/thumbs/` và khai báo `/thumbs/{slug}.webp` để không phát sinh request ra domain bên thứ ba trước khi người dùng nhấn xem video.
- Không dùng ảnh placeholder hoặc ảnh không kiểm chứng nguồn gốc.

## 5. Điền ngày xuất bản thực tế (`published_date`)
- Nhập đúng định dạng ISO: `YYYY-MM-DD` (ví dụ `2026-07-01`) theo ngày phát hành thực tế được chủ sở hữu xác nhận.
- Không tự ý đoán hoặc điền trước ngày tương lai giả lập; để trống nếu chưa chốt ngày phát hành chính thức.

## 6. Điền thời lượng thực tế (`duration_seconds`)
- Nhập số nguyên dương tính bằng **giây** (ví dụ video dài 1 phút 35 giây nhập `95`).
- Bộ nạp (`scripts/import-video-catalog.ts`) tự động chuyển đổi sang định dạng chuẩn ISO 8601 (`PT1M35S`) dùng cho giao diện thẻ video và Schema `VideoObject`.
- Không nhập chuỗi ký tự (`1:35`) hay số `0`/số âm (bộ kiểm tra sẽ báo lỗi và từ chối xuất bản).

## 7. Bảo trì bài viết hướng dẫn kỹ thuật song ngữ VI/EN
- Nội dung chi tiết của `HLVID-001`–`HLVID-017` nằm tại `content/video-topics-part1.ts`; `HLVID-018`–`HLVID-034` nằm tại `content/video-topics-part2.ts` (xuất qua `TOPIC_CONTENT_MAP`).
- Mỗi bài viết bắt buộc có đủ khối nội dung cho cả `vi` và `en` (`paragraph`, `heading`, `list`, `table`, `note`, `formula`).
- **Tính minh bạch nội dung:** Giao diện luôn hiển thị rõ đây là **bài viết hướng dẫn kỹ thuật bổ trợ**, không phải bản chép lời (transcript) nguyên văn của video.
- **Bảo vệ `reviewNotice`:** Các ghi chú rà soát nội bộ (`reviewNotice`) chỉ hiển thị trong `npm run preview:editorial` và **tự động bị loại bỏ** khỏi bản production. Sau khi kỹ sư trưởng xác nhận đã chỉnh sửa xong nội dung kỹ thuật của 6 chủ đề cảnh báo (`HLVID-002`, `003`, `004`, `010`, `024`, `030`), mới gỡ bỏ `reviewNotice` tương ứng.

## 8. Ánh xạ chủ đề sang dịch vụ Phase 10 & công cụ tính toán
- **Dịch vụ Phase 10 chính tắc (`src/knowledge/service-mapping.ts`):** Mọi `HLVID-*` được ánh xạ trong `TOPIC_SERVICE_MAP` tới đúng 6 slug dịch vụ Phase 10 (`engineering-outsourcing`, `instrumentation-control`, `industrial-automation`, `industrial-electrical`, `environmental-monitoring`, `commissioning-troubleshooting`) và 3 intent hợp lệ (`quote`, `sample`, `consultation`).
- **Chiều ngược lại (Trang dịch vụ -> Bài viết):** `scripts/generate-service-pages.ts` tự động chọn tối đa 6 bài **đã xuất bản** cho từng trang dịch vụ theo thứ tự ưu tiên:
  1. `primaryService === service.slug`
  2. `secondaryServices.includes(service.slug)`
  3. Fallback `matchSlugs` chỉ cho bài độc lập ngoài catalog chưa có ánh xạ chính tắc.
- **Công cụ tính toán (`related_tools`):** Cột `related_tools` trong CSV chấp nhận tối đa các slug hợp lệ trong `CALCULATOR_SPECS` phân cách bằng dấu `;` (ví dụ `4-20ma-loop-scaling;voltage-drop`). Khi bài được xuất bản, card liên kết xuất hiện trên trang máy tính tương ứng.

## 9. Chạy bản xem trước biên tập (`npm run preview:editorial`)
- Chạy lệnh:
  ```bash
  NODE_ENV=production npm run preview:editorial
  ```
- Kết quả xuất ra thư mục riêng biệt **`dist-preview/`** (không chạm tới `dist/` hay `public/`):
  - Bao gồm đúng **37 mục duy nhất** trên trang hub preview (`3` bài neo trang chủ + `34` chủ đề `published`/`ready_for_review`), tự động loại bỏ `draft` và `archived`.
  - Hiển thị đầy đủ nội dung chi tiết, bảng kỹ thuật, công thức, danh sách nổi bật Wave 1 và hộp `reviewNotice` nội bộ.
  - Mọi trang xem trước đều gắn `<meta name="robots" content="noindex, nofollow" />`.

## 10. Xuất bản từng đợt chủ đề đã được phê duyệt
1. Đảm bảo chỉ đổi cột `publication_status` của **đúng các `HLVID-*` đã có chữ ký phê duyệt** từ `ready_for_review` → `published`.
2. Điền bổ sung metadata thực tế (nếu có): `published_date`, `duration_seconds`, `thumbnail`, `video_language`, `youtube_url`.
3. Chạy tuần tự quy trình biên dịch & tái tạo trang tĩnh:
   ```bash
   npx tsx scripts/import-video-catalog.ts
   npx tsx scripts/generate-knowledge-pages.ts
   npx tsx scripts/generate-service-pages.ts
   ```
4. Chạy đầy đủ unit tests & build production:
   ```bash
   for t in $(find src -name '*.test.ts' | sort); do npx tsx --test "$t"; done
   NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build
   NODE_ENV=production npm run preview:editorial
   ```

## 11. Rút / gỡ chủ đề đã xuất bản
- Đổi `publication_status` của chủ đề cần rút trong `content/video-catalog.csv` từ `published` về `ready_for_review` (tạm ẩn chờ sửa) hoặc `archived` (ngừng sử dụng hoàn toàn — ẩn khỏi cả editorial preview).
- Chạy lại 3 bước biên dịch ở Mục 10:
  - `generate-knowledge-pages.ts` tự động xóa file HTML tĩnh `vi/knowledge/{slug}/index.html` & `en/knowledge/{slug}/index.html` thuộc sở hữu generator, đồng thời gỡ URL khỏi `public/sitemap.xml`.
  - Nếu tổng số video đủ điều kiện về `0`, `reconcileVideoSitemap()` tự động xóa `public/video-sitemap.xml`.
  - `generate-service-pages.ts` cập nhật lại danh sách bài liên quan trên cả 12 trang dịch vụ.
- Chạy lại production build để làm sạch hoàn toàn `dist/`.

## 12. Kiểm tra `sitemap.xml`, `video-sitemap.xml` và `VideoObject` JSON-LD
- **`VideoObject` JSON-LD:** Chỉ được sinh ra trên trang bài viết chi tiết khi chủ đề ở trạng thái `published`, có URL video hợp lệ **VÀ** có đủ cả `thumbnail` + `published_date` thực tế. Nếu thiếu 1 trong 2 trường này, `buildVideoObjectJsonLd()` trả về `null` (chỉ xuất `TechArticle` + `WebPage` + `BreadcrumbList`, hợp chuẩn Google Structured Data).
- **`public/video-sitemap.xml`:** Tự động được tạo với marker `<!-- hailam-generated:video-sitemap -->` chỉ khi có ít nhất 1 video đủ điều kiện `VideoObject`.
- **`public/sitemap.xml`:** Khối `<!-- hailam-knowledge-articles:start -->` chứa chính xác `2 × N` URL (VI + EN) cho `N` bài standalone đang `published` + 29 URL nền tảng.

## 13. Kiểm tra phát video thủ công trên trình duyệt
Trước khi deploy chính thức mỗi đợt xuất bản, thực hiện kiểm tra trực quan trên trình duyệt thực (Chrome / Safari / Edge, độ rộng `360px`, `768px`, `1280px`):
1. Mở trang Hub `/vi/knowledge/` và `/en/knowledge/`: kiểm tra khung tỷ lệ `9:16`, bộ lọc từ khóa (`4-20mA`, `P&ID`, `PID`, tiếng Việt có/không dấu), bộ lọc loại nội dung (`Video + Bài viết`, `Tất cả`) và bộ sưu tập chủ đề.
2. Mở từng bài viết chi tiết vừa xuất bản: kiểm tra **chưa có iframe tải trước** khi chưa bấm nút phát; nhấn nút phát video (`TikTok` / `YouTube` / `Facebook`), xác nhận khung phát hiển thị đúng hoặc hộp fallback 9 giây + nút **Thử lại** / **Chuyển nền tảng** / **Xem trên TikTok/Facebook/YouTube** hoạt động trơn tru trên mạng doanh nghiệp có tường lửa.
3. Kiểm tra nút dịch vụ Phase 10, liên kết RFQ (`?service=...&intent=...#contact`) điền đúng form liên hệ ở trang chủ, và liên kết từ trang dịch vụ & công cụ tính toán quay lại bài viết.

## 14. Kiểm tra GitHub Actions build & deploy sau khi chủ sở hữu đồng bộ GitHub
- Khi chủ sở hữu chủ động commit và đẩy thay đổi lên nhánh triển khai theo `.github/workflows/deploy.yml`:
  1. Theo dõi tab **Actions** trên GitHub cho workflow triển khai GitHub Pages.
  2. Xác nhận bước build hoàn tất xanh (status `Success`), không phát sinh lỗi thiếu script hay sai đường dẫn tĩnh.
  3. Mở trực tiếp URL production (`https://hailamec.com/vi/knowledge/` và một bài vừa xuất bản) để kiểm tra trên môi trường thật.

## 15. Quy trình Rollback / Khôi phục khẩn cấp
Nếu phát hiện sai sót nghiêm trọng sau khi xuất bản:
1. **Khôi phục dữ liệu:** Dùng `git checkout -- content/video-catalog.csv` (hoặc đổi lại các hàng lỗi về `ready_for_review`).
2. **Tái tạo trạng thái sạch:** Chạy lại chuỗi 3 lệnh ở Mục 10 (`import-video-catalog.ts` → `generate-knowledge-pages.ts` → `generate-service-pages.ts`) và rebuild `dist/`.
3. **Xác nhận không còn vết cũ:** Kiểm tra tổng số HTML trong `dist/`, số lượng `<loc>` trong `dist/sitemap.xml`, và xác nhận không còn file `vi/knowledge/{slug}/index.html` của bài đã rút.
4. Khi chủ sở hữu đẩy bản khôi phục lên GitHub, GitHub Pages sẽ cập nhật lại toàn bộ cây tĩnh sạch trong vài phút.
