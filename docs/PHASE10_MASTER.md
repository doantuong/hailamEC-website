# HAILAM E&C — Phase 10 Master Specification

Tài liệu nội bộ lưu trữ đầy đủ yêu cầu chức năng, kiến trúc, danh mục dịch vụ, ánh xạ RFQ, giới hạn kỹ thuật và tiêu chí nghiệm thu của Phase 10 (10B → 10F → 10-FINAL). **Không đưa vào `public/` hoặc `dist/`, không import vào mã nguồn production.**

## 1. Dự án & Nền tảng
- **Đơn vị:** HAI LAM ENGINEERING & CONSTRUCTION (`HAILAM E&C`)
- **Domain:** `https://hailamec.com/`
- **Stack:** React 19, TypeScript, Vite 6, Tailwind CSS 4, static HTML SSR (`renderToStaticMarkup`), GitHub Actions / GitHub Pages, output `dist/`.
- **Checkpoint đầu vào:** Phase 10A.1 hoàn tất (20 HTML, 19 sitemap URLs, 5 engineering calculators, 7 unit test suites, 34 `ready_for_review` video topics, 0 `published`).

## 2. Trình tự triển khai
1. **10B.1** — Kiến trúc dịch vụ dùng chung (`src/services/registry.ts`, mở rộng `src/services/types.ts`, component dùng chung, `ServiceDiagrams.tsx`, generator & `vite.config.ts`).
2. **10B.2** — `instrumentation-control` (22 HTML / 21 sitemap URLs).
3. **10C** — `industrial-automation` (24 HTML / 23 sitemap URLs).
4. **10D** — `industrial-electrical` (26 HTML / 25 sitemap URLs).
5. **10E** — `environmental-monitoring` (28 HTML / 27 sitemap URLs).
6. **10F** — `commissioning-troubleshooting` (30 HTML / 29 sitemap URLs).
7. **10-FINAL** — Tích hợp toàn diện, kiểm thử hồi quy, kiểm tra responsive, SEO, sitemap idempotency, kiểm tra gỡ bỏ dịch vụ trong bản sao tạm, báo cáo tổng hợp tiếng Việt.

## 3. Danh mục 6 dịch vụ & ánh xạ RFQ (36 tổ hợp)
| # | Slug | Route (VI / EN) | VI H1 | EN H1 | RFQ Option Value |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `engineering-outsourcing` | `/{lang}/services/engineering-outsourcing/` | Dịch vụ thuê ngoài kỹ thuật công nghiệp | Industrial Engineering Outsourcing | `Global Remote Engineering / BIM` (giữ nguyên) |
| 2 | `instrumentation-control` | `/{lang}/services/instrumentation-control/` | Kỹ thuật Đo lường & Điều khiển công nghiệp | Industrial Instrumentation & Control Engineering | `Instrumentation & Control` (giữ nguyên) |
| 3 | `industrial-automation` | `/{lang}/services/industrial-automation/` | Tự động hóa công nghiệp PLC, HMI và SCADA | Industrial Automation, PLC, HMI & SCADA Engineering | `PLC / SCADA Programming` (giữ nguyên) |
| 4 | `industrial-electrical` | `/{lang}/services/industrial-electrical/` | Kỹ thuật điện công nghiệp và hệ thống phân phối điện | Industrial Electrical Engineering & Power Distribution | `Industrial Electrical Engineering` (mới; giữ `Electrical Panel Design`) |
| 5 | `environmental-monitoring` | `/{lang}/services/environmental-monitoring/` | Hệ thống quan trắc môi trường tự động CEMS & WQMS | Continuous Environmental Monitoring Systems | `Environmental Monitoring (CEMS/WQMS)` (mới) |
| 6 | `commissioning-troubleshooting` | `/{lang}/services/commissioning-troubleshooting/` | Chạy thử, kiểm tra và xử lý sự cố hệ thống công nghiệp | Industrial Commissioning & Troubleshooting Services | `Commissioning & Troubleshooting` (mới; giữ `Emergency System Troubleshooting`) |

- **Intents:** `quote`, `sample`, `consultation` × **Ngôn ngữ:** `vi`, `en` × **6 dịch vụ** = **36 tổ hợp**.
- **Định dạng URL:** `/{lang}/?service={service-key}&intent={intent}#contact`.
- Bảo toàn validation, allowlist nghiêm ngặt, từ chối template chưa chỉnh sửa, Gmail draft, mailto, Copy Enquiry, static fallback, không tự gửi/tự mở email, không đưa dữ liệu khách vào URL, không tạo analytics event giả.

## 4. Yêu cầu thiết kế & nội dung (14 mục/trang)
Hệ màu Phase 10A: Graphite (`#101B1A`), Forest Green (`#124E40`), Mint (`#55E6C1`), White (`#FFFFFF`), Red CTA (`#C81010`).
Mỗi trang gồm: Hero + SVG gốc riêng biệt, Năng lực kỹ thuật, Phạm vi thiết bị/công nghệ, Bảng hồ sơ bàn giao, Ví dụ kỹ thuật minh họa (ghi rõ minh họa), Thông tin khách hàng cần cung cấp, Quy trình 6 bước, Thách thức kỹ thuật/Rà soát & lưu ý chuyên ngành, Ngành ứng dụng, Kiến thức kỹ thuật liên quan (chỉ bài `published`), Công cụ tính toán liên quan, Dịch vụ liên quan (liên kết chéo hai chiều), 8 FAQ chuyên biệt, RFQ cuối trang.

## 5. Ràng buộc an toàn & tệp được bảo vệ
- **Không sửa:** `package.json`, `package-lock.json`, `.github/workflows/`, `CNAME`, `public/robots.txt`, `src/engineering/formulas.ts`, `src/utils/exportCalcSheet.ts`, `content/video-catalog.csv`.
- **Không bịa đặt:** khách hàng, dự án, đánh giá, chứng nhận, số liệu kinh nghiệm, đối tác, cỡ cáp/CB cuối cùng (M-101 15 kW), ngưỡng pháp lý hoặc cam kết tuân thủ pháp luật (CEMS/WQMS), hướng dẫn thao tác điện sống/bypass bảo vệ/cam kết 24/7 (Commissioning & Troubleshooting).
- **GA4:** Giữ `DISABLED` (`VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true`).
- **Git / Deploy:** Không commit, push, sync GitHub, deploy, không xuất bản bài viết (`34 ready_for_review / 0 published`).

## 6. Tiêu chí nghiệm thu (10-FINAL)
- Build thành công: **30** HTML pages, **29** sitemap URLs, **12** trang dịch vụ song ngữ, **6** danh mục dịch vụ, **36** tổ hợp RFQ, **5** máy tính kỹ thuật, **34** topic `ready_for_review`, **0** bài mới xuất bản.
- 0 URL có query param trong `sitemap.xml`, 0 trùng lặp khi chạy lại `generate-service-pages.ts` hai lần.
- Thử gỡ bỏ dịch vụ trong bản sao tạm xác nhận dọn dẹp sạch HTML sinh tự động và sitemap.
- 0 lỗi TypeScript mới, 0 request GA4, pass toàn bộ unit tests (7 suite cũ + mở rộng registry/RFQ).
- Responsive sạch tại `360px`, `390px`, `768px`, `1024px`, `1440px`.
