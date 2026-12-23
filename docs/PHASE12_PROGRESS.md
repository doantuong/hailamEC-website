# HAILAM E&C — PHASE 12 PROGRESS

**Cập nhật lần cuối:** 2026-12-22  
**Trạng thái hiện tại:** `PHASE 12C.5-R1 COMPLETE — READY FOR INDEPENDENT RELEASE REVIEW` *(chưa bắt đầu Phase 12D; chưa commit/push/deploy)*.  
**Số dự án đã được chủ sở hữu phê duyệt:** **`0`** (`PROJECT_RECORDS = []`, không có bản ghi dự án giả hay chưa xác minh được xuất bản).  
**Trạng thái Phase 11 & Baseline:** Nguyên vẹn (`86` HTML, `85` sitemap URLs, `56` bài kiến thức song ngữ, `12` trang dịch vụ, `28` video `published` / `6` `ready_for_review`, `5` công cụ tính, thống kê trang chủ `12+`, `15+`, `10`, `IEC / TCVN`).

---

## 1. Bảng checkpoint đã hoàn tất

| Checkpoint | Tên công việc | Trạng thái | Kết quả chính |
|---|---|---|---|
| **12A.1–12A.4** | Audit & Specification Consolidation | `DONE` *(Docs)* | Kiểm kê `src/data/projects.ts`, `public/projects/`, di sản Next.js và hợp nhất bộ tài liệu `docs/PHASE12_*.md` |
| **12B & 12B.1** | Type-Safe Project Data Architecture & Validation Fixes | `DONE` *(Isolated)* | Xây dựng `src/projects/{types,project-data,validation,registry,media-inspection.node}.ts`, sửa 4 lỗi kiểm định xuất bản; `19/19` suite trong `projects.test.ts` PASS |
| **12C.1** | Bilingual Engineering Capabilities Data | `DONE` | Phê duyệt Option B; tạo `src/projects/capabilities.ts` (6 bản ghi năng lực & hạng mục bàn giao song ngữ) và `capabilities.test.ts` (`9/9` PASS) |
| **12C.2 & 12C.2-R1** | Industrial Engineering SVG Illustrations & Accuracy Refinement | `DONE` | 6 sơ đồ SVG nội tuyến `viewBox="0 0 480 300"` dưới `src/components/projects/diagrams/`, `detail="compact"` & `detail="full"`, tách kênh `AI-01`/`AI-02`/`AO-01`/`DI-01`/`DO-01`, `capability-diagrams.test.tsx` (`24/24` tổ hợp PASS) |
| **12C.3** | Engineering Capabilities UI & Interactive Modal | `DONE` | Thay thế danh mục dự án chưa xác minh trên `ProjectsSection.tsx` bằng `CapabilityCard`, `CapabilityGrid`, `CapabilityDiagramModal`, scoped CSS `src/projects.css` (`17,723 bytes` gzip JS) |
| **12C.4** | Navigation Consistency & Commercial RFQ Conversion | `DONE` | Cập nhật nhãn `#projects` trên `index.html`, `vi/index.html`, `en/index.html`; thêm `capability-links.ts`, `CapabilityActions.tsx`, CTA `ENGINEERING SUPPORT` (`18,784 bytes` gzip JS) |
| **12C.5** | Responsive Refinement, Diagram Zoom & Final QA | `DONE` | Loại bỏ `min-width: 900/1200/1500px`, đồng bộ zoom fit-to-view + giữ tâm cuộn, `dvw`/`dvh` modal + ẩn `FloatingContact`, `capability-modal-zoom.test.tsx` PASS |
| **12C.5-R1** | Mobile Capability Header Overlap Correction | `DONE` *(Static QA Pass; Browser `NOT TESTED`)* | Khắc phục xung đột selector `header { position: sticky; height: 80px; z-index: 1000 }` trên `index/vi/en` bằng `.hl-cap-header, .hl-cap-section header.hl-cap-header` (`position: static; top: auto; height: auto; min-height: 0; z-index: auto; background: transparent; box-shadow: none;`), bảo toàn `.site-header`; `17/17` suite PASS, `ProjectsSection` JS `19,756 bytes` / CSS `2,977 bytes` gzip |
| **12D–12G** | Static Project Case Study Pages & Media Integration | **`NOT STARTED`** | Chỉ bắt đầu sau khi kiểm thử trình duyệt độc lập xác nhận sạch chồng lấn và có dữ liệu dự án được phê duyệt |

---

## 2. Kiểm soát dữ liệu & nguyên tắc đã xác minh

- **Cô lập dữ liệu cũ & zero dữ liệu giả:** `ProjectsSection.tsx` không import `src/data/projects.ts`, không dùng Unsplash, không xuất bản dự án chưa kiểm chứng (`PROJECT_RECORDS = []`).
- **Tích hợp thương mại & RFQ:** `7+7` liên kết dịch vụ/RFQ song ngữ khớp hoàn toàn với `resolveRfqQueryPrefill()` và `ALL_SERVICE_PAGES`, không tự động gửi form hay bật GA4.
- **Báo cáo chi tiết:** Xem `docs/PHASE12C_RELEASE_REPORT.md`.
- **Kiểm thử trình duyệt thực tế:** **`NOT TESTED`** (môi trường container không có binary Chromium/Chrome/Playwright).
