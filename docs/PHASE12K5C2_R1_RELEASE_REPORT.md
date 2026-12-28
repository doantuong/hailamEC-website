# HẢI LAM E&C — PHASE 12K.5C.2-R1 RELEASE REPORT
**RFQ Service Template Synchronization Fix — Priority P1 (Confirmed Chromium Bug)**

- **Ngày cập nhật:** 2026-12-28
- **Trạng thái:** `STATIC PASS — READY FOR INDEPENDENT RFQ RE-TEST AND PHASE 12K-FINAL.`
- **Phạm vi thực hiện:** Chỉ Phase 12K.5C.2-R1. Không triển khai lại các phase đã hoàn tất. Không commit, push, sync GitHub hoặc deploy. Không kích hoạt GA4. Không thêm dependency. Không bắt đầu Phase 12K-FINAL.

---

## 1. Root Cause
Trong `src/utils/contactForm.ts` trước bản vá:
- `applyRfqQueryPrefill()` điền `#rfq-service` và `#rfq-message` duy nhất 1 lần khi `initContactForm()` chạy, đặt `data-rfq-prefill-applied="true"`, và chỉ trả về `boolean` (bỏ mất `intent` và template đã tự điền).
- `handleFieldEdit()` khi nhận sự kiện đổi `#rfq-service` chỉ chạy `validateLiveForm()`, ghi nhận `service_interest`, tăng `draftRevision`, rồi invalidate hoặc cập nhật draft — **không đồng bộ lại `#rfq-message`**.
- Do đó, khi khách mở `/vi/?service=environmental-monitoring&intent=quote#contact` (hoặc `/en/`), đổi sang `Industrial Electrical Engineering`, bổ sung thông tin rồi tạo draft, `Subject` mang tên `Kỹ thuật điện công nghiệp` nhưng `Body` vẫn chứa template `CEMS/WQMS`.

## 2. Exact Files Changed
- **Chỉnh sửa:** `src/utils/contactForm.ts`
- **Tạo mới:** `src/utils/rfq-template-sync.test.ts`
- **Cập nhật tài liệu:** `docs/PHASE12K_PROGRESS.md`
- **Tạo báo cáo:** `docs/PHASE12K5C2_R1_RELEASE_REPORT.md`
- Không sửa bất kỳ tệp HTML, CSS, `src/utils/analytics.ts`, generator, Hero Slider, Navigation hay dữ liệu dịch vụ nào.

## 3. Logic Before & After
- **Trước:** `applyRfqQueryPrefill(form, lang)` điền một chiều lúc khởi tạo; đổi `#rfq-service` giữ nguyên `#rfq-message` cũ.
- **Sau:**
  - Bổ sung `RFQ_SERVICE_OPTION_TO_KEY` và `resolveRfqServiceKeyFromOptionValue()` (kiểm tra `Object.prototype.hasOwnProperty.call(...)`).
  - Tách `applyRfqQueryPrefillInternal()` trả về `{ changed, prefill, appliedService, appliedMessage }` và giữ nguyên chữ ký công khai `applyRfqQueryPrefill(): boolean` (giữ nguyên toàn bộ static guard hiện hữu).
  - Trong `initContactForm()`, duy trì `templateState: RfqTemplateSyncState` (`activeIntent`, `lastAutoAppliedTemplate`, `userEditedMessage`).
  - Khi `#rfq-service` nhận sự kiện `input` hoặc `change`, `syncManagedTemplateForService(target.value)` chạy **trước** `validateLiveForm()`:
    - Nếu chọn 1 trong 6 dịch vụ chính: cập nhật `#rfq-message` bằng `RFQ_SERVICE_PREFILL_TEMPLATES[targetServiceKey][activeIntent][lang]` (tái sử dụng bộ template duy nhất hiện hữu, không nhân bản).
    - Nếu chọn 1 trong 5 dịch vụ phụ (hoặc placeholder `""`): xóa template do hệ thống quản lý về `""` (giữ `userEditedMessage = false` để nếu quay lại dịch vụ chính mà chưa nhập nội dung thì tự điền template khớp intent ban đầu).
    - Đồng bộ lại lỗi/ARIA của `#rfq-message` nếu có thay đổi khi `hasActiveDraft` hoặc `aria-invalid="true"`.
  - Nếu truy cập `#contact` không có RFQ query hợp lệ (hoặc không có `intent`), `activeIntent = null` → giữ nguyên 100% hành vi hiện tại.

## 4. Template Ownership Protection
- Không chỉ dựa vào `isUntouchedRfqTemplate()` và không dùng so sánh `.trim()` làm điều kiện duy nhất.
- Điều kiện cho phép đồng bộ:
  - `!templateState.userEditedMessage`
  - `templateState.activeIntent !== null`
  - So sánh chuỗi gốc chính xác: `messageControlEl.value === (templateState.lastAutoAppliedTemplate ?? '')`
- Nếu không khớp (kể cả autofill âm thầm không phát sự kiện), lập tức khóa `userEditedMessage = true`, `lastAutoAppliedTemplate = null` và ngừng đồng bộ.

## 5. Kết quả ma trận 180 transitions
- **`180/180` PASS**: `6` dịch vụ nguồn × `5` dịch vụ đích khác nguồn × `3` intent (`quote`, `sample`, `consultation`) × `2` ngôn ngữ (`vi`, `en`).
- Xác nhận đúng cả case tái hiện Chromium trên VI & EN: `Environmental Monitoring + quote → Industrial Electrical + quote → bổ sung dòng MCC → tạo draft` (`Subject` đúng `Kỹ thuật điện công nghiệp` / `Industrial Electrical Engineering`, `Body` không còn `CEMS`/`WQMS`).

## 6. Manual Input Protection
Đã kiểm thử trực tiếp qua `initContactForm()` và sự kiện DOM thật:
- Giữ nguyên nội dung đã chỉnh sửa (kể cả thêm duy nhất 1 khoảng trắng cuối chuỗi và cả khi sửa rồi hoàn tác về đúng văn bản gốc via `input`).
- Giữ nguyên nội dung sau sự kiện `paste` (kể cả dán đúng nguyên văn template).
- Giữ nguyên nội dung sau sự kiện `cut`.
- Giữ nguyên message đã chủ động xóa về `""`.
- Giữ nguyên dữ liệu có sẵn / trình duyệt khôi phục khi init.
- Giữ nguyên nội dung autofill âm thầm (không phát sự kiện trước khi đổi dịch vụ).
- Không xóa nội dung người dùng khi chuyển sang 5 dịch vụ phụ.

## 7. Draft Invalidation
- `syncManagedTemplateForService()` luôn hoàn tất trước `validateLiveForm()`.
- Bảo toàn nguyên vẹn `validateRfqInput()`, `isUntouchedRfqTemplate()`, `sanitizeSingleLine()`, `sanitizeMultiline()`, `buildRfqEmailDraft()`, `invalidateRfqDraft()`, `draftRevision`, Gmail/Mailto/Manual Copy fallback và Unicode VI/EN.
- Khi người dùng xóa message làm vô hiệu draft, Gmail/Mailto đặt lại về URL an toàn, `copyBtn.disabled = true`, `draftActionsEl.hidden = true`, `manualCopyTextarea.value = ''`; đổi dịch vụ sau đó không làm sống lại draft cũ.
- Xác nhận promise clipboard cũ bị hủy (`copyStatusEl.hidden === true`) khi đổi dịch vụ giữa lúc sao chép bất đồng bộ.

## 8. Analytics Integrity
- Không phát sự kiện DOM giả để kích hoạt đồng bộ; không gây trùng `rfq_start` / `service_interest` / `rfq_draft_generated`.
- `service_interest` vẫn chỉ phát khi `fieldName === 'service' && event.type === 'change' && target.value.trim() !== ''`.
- Không truyền `email`, `phone`, `name`, `message` vào payload analytics.
- Kiểm tra gọi lại `initContactForm()` lần 2 không nhân đôi listener.

## 9. Unit & Regression Tests
- `src/utils/rfq-template-sync.test.ts`: **`16/16` PASS** (`180/180` transitions).
- `src/utils/contactForm.test.ts`: **PASS (`36/36`)**.
- `src/utils/rfq-commercial.test.ts`: **PASS (`28/28`)**.
- `src/utils/analytics-service-mapping.test.ts`: **PASS (`30/30`)**.
- `src/about/about-commercial-cta.test.ts`: **PASS**.
- Toàn bộ suite `src/**/*.test.ts*`: **`46/46` PASS, `FAIL=0`**.
- `npm run preview:projects`: **PASS (`1.67s`, `18` HTML trong `dist-project-preview/`)**.

## 10. TypeScript (`npx tsc --noEmit`)
- Exit code: `2` — **0 lỗi mới**.
- Chỉ còn đúng **5 lỗi `TS2307` Next.js kế thừa**:
  - `app/layout.tsx` (3 lỗi)
  - `app/projects/case-study/page.tsx` (1 lỗi)
  - `components/Header.tsx` (1 lỗi)

## 11. Production Build & Baseline Verification
- Lệnh: `NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`
- Kết quả: **PASS (`7.82s`)**.
- Bundle `language-switcher`: `266.10 kB` (`82.10 kB` gzip) → `267.89 kB` (`82.57 kB` gzip) (`+1.79 kB` raw / `+0.47 kB` gzip). 10 chunk JS còn lại giữ nguyên raw size.
- Baseline `dist/`:
  - `86` production HTML (`3` Home, `12` Service, `58` Knowledge, `13` Tools gồm `dist/tools.html` + `12` `vi|en/tools/*`, `0` prod Project).
  - `18` isolated Project Preview HTML.
  - `85/85` unique sitemap URLs (`public/sitemap.xml` = `dist/sitemap.xml` = `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6`).
  - `34` work packages, `36/36` RFQ prefill combinations, `18/18` homepage quote links, `11` selectable RFQ options.
  - `28` `published` / `6` `ready_for_review` videos (`0` leak).
  - `12/12` Hero WebP, autoplay `3000ms`, crossfade `600ms`, không progress bar.
  - `dist/index.html === dist/vi/index.html`: `TRUE`.
  - `0` active GA4 HTML tags.

## 12. Protected SHA-256
- Manifest bảo vệ (`/tmp/hailam_12k5c2_r1_backup/protected_sha256.txt`): **`43/43` OK (`PROTECTED_FAIL=0`)**.
- `src/utils/analytics.ts`: `b3b21108e39fe57e8eb39425a2e85aa72ed8de2f3fb55167b8e8a58a62ea4ce2` (INTACT).
- Tệp chỉnh sửa / tạo mới:
  - `src/utils/contactForm.ts`: `d62318a9d71a065ab654e80346aa25ee6f45acaa130e8c6c36c80168e338e90e` → **`0166d1f6ea7e84d4a3de2aa304868602c5bab041739be5253bcf834ae42dc389`**
  - `src/utils/rfq-template-sync.test.ts`: **`6dd2a30c97ce87d3ee2d8b56e877f897f3e806d206d6e9a82bed1ce8ef48480b`**

## 13. Browser QA
- **`BROWSER QA: NOT TESTED — NO_BROWSER_BINARY`**
- Cần kiểm thử độc lập trên Chromium thật cho case `Environmental Monitoring → Industrial Electrical` trên VI/EN tại `320`, `390`, `768`, `1440px` trước khi đóng Phase 12K-FINAL.

## 14. Known Limitations
- Không có trình duyệt Chromium/Playwright trong container để chạy e2e trực tiếp.
- Kiểm thử `rfq-template-sync.test.ts` chạy trực tiếp `initContactForm()` trên in-memory DOM shim để xác thực hành vi controller mà không cần thêm dependency.

## 15. Rollback Instructions
Để hoàn tác riêng bản vá Phase 12K.5C.2-R1 (khôi phục về sau Phase 12K.5C.2):
```bash
cp /tmp/hailam_12k5c2_r1_backup/contactForm.ts src/utils/contactForm.ts
cp /tmp/hailam_12k5c2_r1_backup/PHASE12K_PROGRESS.md docs/PHASE12K_PROGRESS.md
rm -f src/utils/rfq-template-sync.test.ts docs/PHASE12K5C2_R1_RELEASE_REPORT.md
```
Sau đó kiểm tra lại SHA-256 `src/utils/contactForm.ts` khớp `d62318a9d71a065ab654e80346aa25ee6f45acaa130e8c6c36c80168e338e90e` và chạy lại test suite + build.

---

`STATIC PASS — READY FOR INDEPENDENT RFQ RE-TEST AND PHASE 12K-FINAL.`
