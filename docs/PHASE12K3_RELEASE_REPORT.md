# HẢI LAM E&C — PHASE 12K.3 RELEASE REPORT
## P1 Commercial Services Upgrade — Rev.01

**Ngày phát hành:** 2026-12-27  
**Trạng thái:** `PASS — READY FOR PHASE 12K.4`  
**Tiền đề đã duyệt:** Phase 12K.2-R1 (Independent Chromium QA: `38/38` unit tests PASS, `80/80` responsive checks PASS, `12/12` RFQ actual click PASS, `32/32` FAQ interaction PASS, `0` browser errors, production build PASS).

---

## 1. Phạm vi tệp đã thay đổi & tạo mới

### 1.1 Mã nguồn & kiểm thử
- **Đã cập nhật:**
  - `src/services/industrial-automation.ts`
  - `src/services/environmental-monitoring.ts`
  - `src/services/commissioning-troubleshooting.ts`
- **Đã tạo mới:**
  - `src/services/service-p1-content.test.ts`
- **Tái sinh HTML tĩnh (`npx tsx scripts/generate-service-pages.ts`):**
  - Cập nhật đầy đủ **6 trang P1** (`vi|en/services/{industrial-automation,environmental-monitoring,commissioning-troubleshooting}/index.html`).
  - Làm mới đoạn tóm tắt `<section id="related-services">` trên các trang P0 & P2 có liên kết tới 3 dịch vụ P1 *(các tệp `.ts` P0 và P2 gốc giữ nguyên byte-for-byte)*.
- **Đã cập nhật tài liệu:**
  - `docs/PHASE12K_PROGRESS.md`
  - `docs/PHASE12K_CONTENT_MATRIX.md`
  - `docs/PHASE12K3_RELEASE_REPORT.md` (tệp này)

---

## 2. Triển khai 15 Work Packages VI/EN & 3×3 Thẻ tham chiếu (`REF-1..REF-3`)

Để bảo toàn bố cục lưới 4 cột desktop của `ServiceCapabilities.tsx` (không chỉnh sửa component) đồng thời đảm bảo mỗi `<article key={cap.number}>` có **React key duy nhất** và **không giả dạng gói công việc thứ 6/7/8**, cả 3 dịch vụ P1 dùng:
- **5 thẻ gói công việc chính** mang mã chuẩn (`IA-01..IA-05`, `EM-01..EM-05`, `CT-01..CT-05`).
- **3 thẻ tham chiếu / ranh giới kỹ thuật** mang mã duy nhất **`REF-1`, `REF-2`, `REF-3`**.

| Dịch vụ (Slug) | 5 Work Packages chính | 3 Thẻ tham chiếu (`REF-1..3`) | Mục bổ sung mới |
|---|---|---|---|
| **Industrial Automation** (`industrial-automation`) | `IA-01` PLC / HMI / SCADA Engineering<br>`IA-02` Existing System Assessment<br>`IA-03` Device Integration & Replacement<br>`IA-04` Control System Upgrade<br>`IA-05` FAT / SAT Support | `REF-1` Open Industrial Protocols<br>`REF-2` Historian, Trends & Reporting<br>`REF-3` Platform & Hardware Boundaries | Thêm `insight` (`ctaIntent: 'consultation'`); thêm `Existing System Assessment Report` vào `deliverables` (13 dòng) |
| **Environmental Monitoring** (`environmental-monitoring`) | `EM-01` CEMS / WQMS System Assessment<br>`EM-02` Equipment Selection & Replacement<br>`EM-03` Data Integration & Transmission<br>`EM-04` System Upgrade<br>`EM-05` Periodic Maintenance | `REF-1` Environmental SCADA & Dashboards<br>`REF-2` Onsite Checks & Operator Training<br>`REF-3` Technical & Legal Boundaries | Thêm `challenges` (3 thẻ); giữ `technicalScope` (`layout: 'split'`) và `insight` (`ctaIntent: 'quote'`) |
| **Commissioning & Troubleshooting** (`commissioning-troubleshooting`) | `CT-01` Loop Check Support<br>`CT-02` I/O Verification<br>`CT-03` Signal Troubleshooting<br>`CT-04` Communication Troubleshooting<br>`CT-05` Technical Investigation | `REF-1` Pre-commissioning & Panel Checks<br>`REF-2` FAT, SAT & Punch List Closeout<br>`REF-3` Safety & Support Boundaries | Thêm `technicalScope` (3 nhóm), `challenges` (3 thẻ), `insight` (`ctaIntent: 'consultation'`); giữ `sample` (`STALE SCADA VALUE` + `explanationItems`) |

### 2.1 Hero VI/EN & độ dài CTA an toàn 320px
| Dịch vụ | Hero Primary CTA (VI / EN) | Hero Secondary CTA (VI / EN) |
|---|---|---|
| `industrial-automation` | `Yêu cầu báo giá Automation` / `Request Automation Quote` | `Xem hồ sơ bàn giao` / `View Deliverables` |
| `environmental-monitoring` | `Yêu cầu báo giá CEMS/WQMS` / `Request CEMS/WQMS Quote` | `Xem hồ sơ bàn giao` / `View Deliverables` |
| `commissioning-troubleshooting` | `Yêu cầu hỗ trợ kỹ thuật` / `Request Support Quote` | `Xem hồ sơ bàn giao` / `View Deliverables` |

*(Tất cả nhãn Hero CTA đều ≤ 26 ký tự, đảm bảo an toàn trên viewport 320px với lớp `whitespace-nowrap` trong `ServiceHero.tsx`.)*

### 2.2 Tuân thủ ranh giới thương mại, an toàn & pháp lý
- **Industrial Automation:** Giữ vị thế **trung lập nền tảng** (Modbus RTU/TCP, PROFINET, PROFIBUS, EtherNet/IP, OPC UA; không nêu cam kết đối tác Siemens/Rockwell/Schneider/Mitsubishi); tách rõ kỹ thuật phần mềm vs gia công tủ điện; không bẻ khóa mật khẩu PLC trái phép.
- **Environmental Monitoring:** Tách rõ kỹ thuật tích hợp/Data Logger/truyền dữ liệu/bảo trì định kỳ/thay thế tương thích vs kiểm định pháp lý; không cam kết đảm bảo tuân thủ pháp lý, không tự đặt ngưỡng quy chuẩn bắt buộc, không tuyên bố chứng nhận VIMCERTS hay ISO/IEC 17025.
- **Commissioning & Troubleshooting:** Giữ nguyên cảnh báo **LOTO**, cấm mở tủ đang mang điện, cấm bypass liên động bảo vệ, không cam kết trực khẩn cấp 24/7 hay thời gian sửa chữa cố định, không thí nghiệm trung/cao thế, không chứng nhận hiệu chuẩn phòng thí nghiệm; giữ nguyên phân biệt `FAQ #5` giữa `"Commissioning & Troubleshooting"` và `"Emergency System Troubleshooting"`.
- **Thương hiệu & chất lượng copy:** Thống nhất dùng `Hải Lam E&C` trên toàn bộ 3 tệp P1 (không còn `HAILAM`); không có `OV-0x`, `CẦN XÁC MINH`, giá chưa duyệt, viết tắt `ĐNA/AU/US/SEA` hay cam kết `100%` chưa kiểm chứng.

---

## 3. Kết quả kiểm thử, TypeScript & Production Build

| Hạng mục | Kết quả | Chi tiết |
|---|---|---|
| **P1 Content Regression (`service-p1-content.test.ts`)** | `PASS` | 3 dịch vụ P1, 15 work packages, `REF-1..3` duy nhất, `18/18` RFQ prefills (`3 × 3 × 2`), ranh giới an toàn/pháp lý/CTA |
| **Toàn bộ unit/integration tests (`src/**/*.test.ts*`)** | `39/39 PASS` | Chạy `38/39` ngay lượt đầu (`project-header-integration.test.ts` thiếu `dist-project-preview/`); sau khi chạy `npm run preview:projects`, `project-header-integration.test.ts` **PASS** → **`39/39 PASS`** |
| **TypeScript (`npx tsc --noEmit`)** | `PASS (0 lỗi mới)` | Chỉ còn đúng **5 lỗi `TS2307` kế thừa của Next.js** (`app/layout.tsx`, `app/projects/case-study/page.tsx`, `components/Header.tsx`) |
| **Production Build** (`VITE_GA4_MEASUREMENT_ID=DISABLED`, `VITE_ANALYTICS_REQUIRE_CONSENT=true`) | `PASS (7.41s)` | `TOTAL_HTML=86` (`HOME=3`, `SERVICE=12`, `KNOWLEDGE=58`, `TOOLS=13`, `PROJECT=0`), `SITEMAP=85/85` unique, `HERO_WEBP=12`, `GA4_HTML_HITS=0`, `INDEX_PARITY=true` |
| **P1 HTML Sanity Check** | `PASS` | Cả 6 trang P1 có `REF-1=1`, `REF-2=1`, `REF-3=1`, `OV=0`, đầy đủ trong `dist/` |
| **Browser / Chromium QA** | `NOT TESTED — NO_BROWSER_BINARY` | Môi trường container không có binary Chromium/Chrome/Playwright |

---

## 4. Checksum SHA-256

### 4.1 Tệp cập nhật / tạo mới trong Phase 12K.3
| Tệp | SHA-256 |
|---|---|
| `src/services/industrial-automation.ts` | `25b9569e6cc3a6e9a1b8da72e0e8c23f2679202b28fddfdf7cbe49f55b8db5dc` |
| `src/services/environmental-monitoring.ts` | `7e93c3dad0d9511235d0a036d8457539df8d5f187a4d2ba4bdcbdcef3713eeb3` |
| `src/services/commissioning-troubleshooting.ts` | `d1f46028a13a0c58de5955ce778b2e3e884bad1f5a1031753367af1983e1e509` |
| `src/services/service-p1-content.test.ts` | `197d03d5d19d7ddfb154876b45534545158bdce9a7952f3311064413489c4fbf` |

### 4.2 Tệp bảo vệ đã đối chiếu `100%` khớp
- `src/services/instrumentation-control.ts`: `aeaf67ef6dead0bf757c32db0e20a8fd281a99985fda794dfc5de8f964bf4998`
- `src/services/engineering-outsourcing.ts`: `72982b3fbeef0a82a2b685edff62e9258baa63aec00c47b415aa35816f2ebf7d`
- `src/services/service-p0-content.test.ts`: `1366fb4ae0311adf4ea257537c3ca6fc86464da85e1621c9572f060af6c90599`
- `src/services/industrial-electrical.ts`: `2a248940118b97e5dd6a66caf01ecb78e8119ff89854e77779c90d3059fc9a14`
- `src/utils/contactForm.ts`: `19cc86816052cc2375ecb8611b32577450c822a00e40131738abac4de14ed206`
- `src/knowledge/service-mapping.ts`: `b5a7f285d0f50338ebd5a18bd82bcbfe61a850cd641d17e35df67ad24f0ab3c3`
- `src/utils/analytics.ts`: `6cde433e331256857fc2323d336c49aba90810aa5cd0012a1e02ce2c8a767398`
- `package.json`: `599f494890fdd5263aa6d60917d5425878d22e2e0382005932547512e677ffd0`
- `package-lock.json`: `3659c20e9acb96fdd7a4e05bfa78b3388a09c7af45930441ce26f0aab4645d9c`
- `vite.config.ts`: `ca3badd0bbdd28cb97b85f7556c03fe7be892c1019026636971747cf6f746a4`
- `public/sitemap.xml` & `dist/sitemap.xml`: `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6`
- `.github/workflows/deploy.yml`: `b4de397563f72c5f1efa632650d3da5df0030a3281e66fd879e0c658229feb31`
- `src/projects/project-data.ts`: `a468247c572e0d587ca9bedb7f82bd6e8d45d9c05c9f25f780fd6ef1431656a1`
- `index.html` & `vi/index.html`: `bcb20e99f5006eedc73570bae6e50152948deab07f93cae35ef8deac5fc65e0c`
- `en/index.html`: `8c75e7a8ce477a306c9c0b9c06eb6455624d6e55efcfb94d2fbafb746716f551`
- `src/hero/hero-types.ts`: `3ebfbaf17aa2e025c9f134cd589c3a03b604196c58e0932b70b5129e4184608c`
- `src/hero/hero-slider.ts`: `4c05b9eadd384da18095a935b44e9b862316f4621c1511db9997ecd3524b4e69`

---

## 5. Hướng dẫn Rollback
Nếu cần hoàn nguyên về đúng trạng thái Phase 12K.2-R1:
1. Khôi phục 3 tệp `src/services/industrial-automation.ts`, `src/services/environmental-monitoring.ts`, `src/services/commissioning-troubleshooting.ts` về bản sao lưu có SHA-256 baseline 12K.2-R1 (ghi tại `docs/PHASE12K_PROGRESS.md`).
2. Xóa `src/services/service-p1-content.test.ts`.
3. Chạy lại `npx tsx scripts/generate-service-pages.ts` và `npm run build`.

---

**FINAL STATUS:**  
`PASS — READY FOR PHASE 12K.4.`
