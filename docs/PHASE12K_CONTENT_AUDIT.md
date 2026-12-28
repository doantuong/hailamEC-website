# HAILAM E&C — PHASE 12K CONTENT & TECHNICAL AUDIT

**Phiên bản:** Rev.01 (Phase 12K.1)  
**Ngày lập:** 2026-12-26  
**Mục tiêu:** Đánh giá toàn diện kiến trúc `ServicePageData`, cơ chế render 7 component dịch vụ, hệ thống RFQ và hiện trạng thương mại của cả 6 trang dịch vụ VI/EN trước khi triển khai Phase 12K.2–12K.4.

---

## 1. Technical Audit: Kiến trúc `ServicePageData` & Hệ thống Render

### 1.1 Schema `ServicePageData` (`src/services/types.ts`) & Cách Render (`scripts/generate-service-pages.ts`)
Thứ tự render thực tế trên cả 12 file HTML tĩnh (`/vi|en/services/<slug>/index.html`) được cố định bởi `buildServicePageHtml()` (dòng 244–264 của `scripts/generate-service-pages.ts`):

| # | Section / Field trong `ServicePageData` | Component & DOM ID | Bắt buộc / Tùy chọn | Tóm tắt hành vi render & liên kết thương mại |
|---|---|---|---|---|
| 1 | `seo` (`title`, `description`, `serviceType`) | `<head>` JSON-LD (`WebPage`, `BreadcrumbList`, `Service`) + `<meta>` | Bắt buộc | Unique 6/6 dịch vụ VI/EN, ép buộc bởi `src/services/registry.test.ts` |
| 2 | `hero` (`eyebrow`, `h1`, `description`, `primaryCta`, `secondaryCta`, `diagramCaption`, `audienceNote`) | `ServiceHero` + `ServiceHeroDiagram` (SVG riêng từng slug) | Bắt buộc | `primaryCta` cứng URL `/{lang}/?service={slug}&intent=quote#contact`; `secondaryCta` trỏ `#deliverables`; `audienceNote` trả lời câu hỏi **dành cho ai** |
| 3 | `capabilities` (`heading`, `intro`, 8 cards × 4 bullets) | `ServiceCapabilities` (`#capabilities`) | Bắt buộc | Grid 4 cột desktop; trình bày 8 nhóm năng lực cốt lõi |
| 4 | `technicalScope` (`layout?: 'grid' \| 'split'`, `groups`, `note`) | `ServiceTechnicalScopeSection` (`#technical-scope`) | **Tùy chọn** | Mới có trên **3/6** dịch vụ (`instrumentation-control`, `industrial-automation`, `environmental-monitoring`); **thiếu trên 3/6** (`engineering-outsourcing`, `industrial-electrical`, `commissioning-troubleshooting`) |
| 5 | `deliverables` (`columns`, `rows`, `formatNote`) | `ServiceDeliverables` (`#deliverables`) | Bắt buộc | Bảng 4 cột (`Hồ sơ / Hạng mục`, `Đầu vào`, `Đầu ra`, `Định dạng`); đã giải thích trực diện mối quan hệ Input → Output |
| 6 | `sample` (`docTitle`, `columns` 5 cột, `rows`, `metrics?`, `relationChain?`, `explanationItems?`, `ctaLabel`) | `ServiceDeliverables` (`#sample-document`) | Bắt buộc | CTA cố định `/{lang}/?service={slug}&intent=sample#contact`; bảng mẫu 5 cột cứng (`tagNo`, `instrumentType`, `service`, `signal`, `system`) + khối `relationChain`/`metrics` tùy chọn (mới có ở I&C) |
| 7 | `customerInputs` (`heading`, `intro`, `items`, `note`) | `ServiceCustomerInputsSection` (`#customer-inputs`) | **Tùy chọn** | Có trên **4/6** dịch vụ; **đang thiếu trên `engineering-outsourcing` (P0!) và `industrial-electrical` (P2)** — đây là lỗ hổng lớn khiến khách hàng phải tự suy luận đầu vào từ bảng Deliverables/FAQ |
| 8 | `review` (`eyebrow`, `heading`, `description`, `checks`, `outputs`, `scopeNote`) | `ServiceWorkflow` (`#document-review`) | Bắt buộc | Nền tối nổi bật; nêu rõ 2 cột: `Hạng mục kiểm tra` vs `Kết quả đầu ra` + disclaimer phạm vi nội bộ (không phải thẩm tra chứng nhận bên thứ 3) |
| 9 | `workflow` (`steps` 6 bước) | `ServiceWorkflow` (`#workflow`) | Bắt buộc | Grid 6 bước tuần tự (`01` → `06`) |
| 10 | `challenges` (`heading`, `intro`, `items`) | `ServiceWorkflow` (`#challenges`) | **Tùy chọn** | Chỉ mới có trên **2/6** dịch vụ (`instrumentation-control`, `industrial-automation`); **đang thiếu trên `engineering-outsourcing` (P0!), `industrial-electrical`, `environmental-monitoring`, `commissioning-troubleshooting`** |
| 11 | `insight` (`eyebrow`, `heading`, `intro`, `points`, `note`, `ctaLabel`, `ctaIntent`) | `ServiceDetailsSections` (`#technical-guidance`) | **Tùy chọn** | Chỉ mới có trên **2/6** (`industrial-electrical`, `environmental-monitoring`); cho phép gắn CTA theo `ctaIntent` (`quote`/`sample`/`consultation`) |
| 12 | `industries` (`heading`, `intro`, `items`) | `ServiceIndustriesSection` (`#industries`) | **Tùy chọn** | Có trên **5/6** dịch vụ; **đang thiếu trên `engineering-outsourcing` (P0!)** |
| 13 | `engagement` (`options` A/B/C: `title`, `description`, `fit`, `disclaimer`) | `ServiceWorkflow` (`#engagement`) | Bắt buộc | 3 card phương án hợp tác; giải thích ranh giới giá/tiến độ phụ thuộc đầu vào thực tế |
| 14 | `whyHailam` (`heading`, `intro`, `items`) | `ServiceWorkflow` (`#why-hailam`) | Bắt buộc | 3 hoặc 6 điểm mạnh phối hợp đa bộ môn (không bịa dự án/chứng chỉ) |
| 15 | `relatedKnowledge` (`topics`, `matchSlugs`, `fallbackLabel`, `hubLinkLabel`) | `ServiceFAQ` (`#related-knowledge`) | Bắt buộc | Render tối đa 6 bài `published` qua `resolvePublishedRelatedKnowledge()` (ưu tiên `TOPIC_SERVICE_MAP`, sau đó `matchSlugs`). Hiện có 28 bài published trên hệ thống |
| 16 | `relatedTools` (`toolSlugs` ≥ 2) | `ServiceFAQ` (`#related-tools`) | Bắt buộc | Trỏ trực tiếp tới 5 công cụ tính toán `/vi|en/tools/<slug>/`; kiểm chứng bởi `registry.test.ts` |
| 17 | `relatedServiceSlugs` | `ServiceFAQ` (`#related-services`) | Tùy chọn (nhưng có ở 6/6) | Gợi ý tối đa 3 dịch vụ liên kết ngang qua `getRelatedServices()` |
| 18 | `faq` (`items`: bắt buộc **đúng 8 câu**) | `ServiceFAQ` (`#faq`) | Bắt buộc (`=== 8`) | `<details>` mở sẵn câu #1; `registry.test.ts` khóa cứng `length === 8` |
| 19 | `finalCta` (`heading`, `description`, `primaryCta`, `secondaryCta`) | `ServiceFAQ` (`#rfq`) | Bắt buộc | `primaryCta` → `?service={slug}&intent=quote#contact`; `secondaryCta` → `?service={slug}&intent=consultation#contact` |

### 1.2 Kiểm chứng ràng buộc trong `src/services/registry.test.ts` & `src/utils/contactForm.ts`
- **Không cần đổi schema `ServicePageData` hoặc tạo framework mới:** Tất cả 8 câu hỏi thương mại cốt lõi (dành cho ai, vấn đề gì, phạm vi, đầu vào, bàn giao, quy trình, điểm cần xác nhận trước báo giá, bước tiếp theo) đều có thể giải quyết trọn vẹn bằng cách điền đầy đủ các trường tùy chọn sẵn có (`technicalScope`, `customerInputs`, `challenges`, `insight`, `industries`, `sample.metrics`/`relationChain`) và tái cấu trúc nội dung `capabilities`, `engagement`, `faq`.
- **Ràng buộc test cứng (`registry.test.ts`):**
  - Đúng 6 slug trong `EXPECTED_SLUGS`; `routeBase === 'services/' + slug`.
  - Unique `seo.title` & `seo.description` VI/EN.
  - `faq.items.length === 8` (bắt buộc đúng 8 câu/dịch vụ).
  - `relatedTools.toolSlugs.length >= 2` và mọi slug phải thuộc `CALCULATOR_SPECS` (`voltage-drop`, `motor-rated-current`, `plc-analog-scaling`, `plc-io-estimator`, `4-20ma-loop-scaling`).
  - `rfqOptionValue === ALLOWED_RFQ_SERVICE_MAP[slug]` (6 chuỗi cố định trong `contactForm.ts`).
  - `getRelatedServices` trả `>= 2` dịch vụ và không self-reference.
- **Ràng buộc CSS/Mobile (`12I.6B.2-R1` & `services-entry.tsx`):**
  - Nút `insight.ctaLabel` đã dùng `max-w-full whitespace-normal text-center` — an toàn ở `320px`.
  - Nút `hero.primaryCta`, `hero.secondaryCta`, `sample.ctaLabel`, `finalCta.primaryCta`, `finalCta.secondaryCta` đang dùng `whitespace-nowrap` -> khi nâng cấp copy tiếng Anh/tiếng Việt, phải giữ độ dài nhãn CTA ngắn gọn (tối đa ~24–28 ký tự) để không gây tràn ngang ở viewport `320px`.
- **Cơ chế RFQ (`src/utils/contactForm.ts`):**
  - `resolveRfqQueryPrefill()` hỗ trợ chính xác 6 slug dịch vụ và 3 intent (`quote`, `sample`, `consultation`) với bộ template `RFQ_SERVICE_PREFILL_TEMPLATES` riêng từng dịch vụ.
  - **Không sửa `contactForm.ts`**. Toàn bộ link CTA trên 6 trang dịch vụ giữ nguyên query `?service={slug}&intent={quote|sample|consultation}#contact`.

---

## 2. Đánh Giá Hiện Trạng & Khoảng Trống Thương Mại Theo Từng Dịch Vụ

### 2.1 `[P0]` Instrumentation & Control (`instrumentation-control`)
- **Hiện trạng nội dung:** Là trang dịch vụ I&C đầy đủ nhất hiện tại: đã có `technicalScope` (3 nhóm), `customerInputs` (6 mục), `challenges` (3 pain points kỹ thuật), `industries` (8 ngành), `sample.metrics` (6 chỉ số) và `sample.relationChain` (`P&ID -> Instrument Index -> Datasheet -> I/O List -> Loop Diagram -> Cable Schedule -> Calibration & Loop Check`). Đã link 3 tool (`4-20ma-loop-scaling`, `plc-analog-scaling`, `plc-io-estimator`) và 6 bài Knowledge khớp sát I&C.
- **Điểm mạnh:** Chiều sâu kỹ thuật tốt, nhấn mạnh chuỗi truy xuất tag từ P&ID đến loop check, phản ánh đúng định vị I&C là chuyên môn lõi; ngôn từ trung thực, có disclaimer cho công tác review nội bộ.
- **Điểm yếu / Khoảng trống thương mại:**
  1. **Thiếu `insight` (`#technical-guidance`):** Chưa có khối "Những nội dung cần làm rõ trước khi nhận báo giá I&C" (tổng số tag/I/O, mức độ hoàn thiện P&ID, yêu cầu khu vực nguy hiểm/hợp chuẩn hay ranh giới supply vs engineering-only).
  2. **Work package chưa đóng gói rõ ràng cho người mua:** `capabilities` liệt kê theo phân loại kỹ thuật (Pressure/Flow/Temp/Level, Analytical, Control Valves) nhưng chưa gắn thành **7 gói công việc có thể đặt hàng tách lẻ hoặc gộp gói** (Instrument Selection, P&ID Review, Instrument Index, Datasheet, I/O Reconciliation, Loop/Wiring, I&C Document Review) như định hướng thương mại.
  3. **Thiếu `engineering-outsourcing` trong `relatedServiceSlugs`:** Hiện `relatedServiceSlugs` là `['industrial-automation', 'environmental-monitoring', 'commissioning-troubleshooting']`, bỏ mất liên kết P0-to-P0 sang `engineering-outsourcing` (nơi tiếp nhận các gói work package hồ sơ I&C cho EPC/nhà thầu nước ngoài).
  4. **Điểm chồng lấn giữa các section:** `capabilities` mục 08 và `workflow` bước 06 đều nói về Calibration & Loop Check dễ gây cảm giác trùng lặp nếu không phân tách rõ "hồ sơ biểu mẫu & hỗ trợ kỹ thuật" vs "dịch vụ đo kiểm/hiệu chuẩn có cấp chứng chỉ".
- **Tuyên bố cần chủ sở hữu xác minh (`[CẦN XÁC MINH]`):**
  - Mục `02` & `04` & `08` trong `capabilities` và `deliverables` đề cập: *Instrument Selection / Analytical Instrumentation / Control Valves / Calibration & Loop Check Records*. Cần phân biệt rõ: Hải Lam **tư vấn lựa chọn kỹ thuật & lập bảng thông số (vendor-neutral selection & datasheet)**, hay **trực tiếp cung cấp/nhập khẩu thiết bị đo & van điều khiển**, và **Calibration Sheet chỉ là biểu mẫu ghi nhận khi loop check hiện trường hay có phòng/thiết bị hiệu chuẩn chuẩn được công nhận (ISO/IEC 17025 / kiểm định hợp chuẩn)?** (Lưu ý trong FAQ #8 đã ghi "theo yêu cầu QA/QC dự án", nhưng cần nhất quán không để hiểu nhầm là đơn vị kiểm định pháp lý).
  - Việc sử dụng phần mềm chuyên dụng (ví dụ SmartPlant Instrumentation / AVEVA Instrumentation / AutoCAD / Excel) khi làm Instrument Index & Loop Diagram — hiện source chỉ nhắc "CAD/Excel/khung tên mẫu của khách hàng" (rất an toàn), chưa nêu tên phần mềm bản quyền cụ thể nào.
- **Đề xuất cải thiện (Phase 12K.2):** Bổ sung khối `insight` (cần xác nhận gì trước khi báo giá I&C + CTA `intent: 'consultation'`); tổ chức lại `capabilities` & `engagement` phản ánh 7 work packages I&C; cập nhật `relatedServiceSlugs` ưu tiên `['engineering-outsourcing', 'industrial-automation', 'commissioning-troubleshooting']`; làm rõ ranh giới: I&C Engineering & Integration vs Equipment Supply vs Statutory Calibration.

---

### 2.2 `[P0]` Engineering Outsourcing (`engineering-outsourcing`)
- **Hiện trạng nội dung:** Là trang được tạo sớm nhất nên **thiếu hàng loạt section cấu trúc thương mại mới**:
  - `technicalScope`: **KHÔNG CÓ** (`undefined`)
  - `customerInputs`: **KHÔNG CÓ** (`undefined`)
  - `challenges`: **KHÔNG CÓ** (`undefined`)
  - `insight`: **KHÔNG CÓ** (`undefined`)
  - `industries`: **KHÔNG CÓ** (`undefined`)
  - `sample.metrics` & `sample.relationChain`: **KHÔNG CÓ**
- **Điểm mạnh:** `hero.audienceNote` đã định vị đúng phân khúc EPC/tư vấn/tích hợp tại Đông Nam Á, Úc, Hoa Kỳ; `review` có 6 checks rất thực tế; `faq` có 8 câu hỏi thương mại chuẩn (template khách hàng, NDA/bảo mật, review tài liệu, tiếng Anh); 6 bài Knowledge liên quan cực kỳ khớp (`HLVID-006`, `008`, `009`, `011`, `013`, `014`).
- **Điểm yếu / Khoảng trống thương mại (Nghiêm trọng với dịch vụ P0):**
  1. **Thiếu tới 5/5 section bổ trợ thương mại:** Khách hàng EPC hoặc công ty kỹ thuật tại Mỹ/Úc/Singapore vào trang này **không thấy** Customer Inputs (khách hàng phải gửi P&ID, title block, template gì?), **không thấy** Challenges (vì sao các team kỹ thuật nước ngoài bị quá tải drafting/reconciliation I&C?), **không thấy** Technical Scope (phạm vi phần mềm/chuẩn định dạng/tài liệu E&I & I&C nào được nhận), **không thấy** Pre-quote Checklist (`insight`), và **không thấy** Target Markets/Sectors (`industries`).
  2. **Mất khớp nhẹ với nhãn ngắn `BIM` trên CTA/Nav:** `rfqOptionValue` là `'Global Remote Engineering / BIM'` và `shortLabel` có `(E&I, I&C, CAD/BIM)`, nhưng nội dung trong `engineering-outsourcing.ts` gần như **chỉ nói về Excel/CSV/CAD I&C và gần như không đề cập phạm vi CAD/BIM cụ thể** (hoặc không có disclaimer nếu chưa làm Revit MEP/Plant 3D chuyên sâu). Cần làm rõ thực chất năng lực CAD/2D drafting so với BIM 3D.
  3. **Thiếu mục `Redline & As-built Documentation Support` rõ rệt:** Hiện mới lướt qua ở `capabilities` 07/08, chưa tách thành gói dịch vụ rõ cho giai đoạn hoàn công/cải tạo (brownfield).
  4. **Chưa có ví dụ cụ thể về múi giờ/chuẩn giao tiếp quốc tế & ranh giới thương mại:** Cần nhấn mạnh hỗ trợ tiếng Anh kỹ thuật, định dạng template của khách hàng (US/AU/SG standards như ISA/IEC/NEC/AS-NZS ở mức áp dụng theo template khách hàng cung cấp), đồng thời **tuyệt đối không tuyên bố đã có hợp đồng tại Mỹ, Úc, Singapore**.
- **Tuyên bố cần chủ sở hữu xác minh (`[CẦN XÁC MINH]`):**
  - **Phạm vi `CAD/BIM` trong tên dịch vụ:** Nhãn hiện tại là `Engineering Outsourcing (E&I, I&C, CAD/BIM)` và `Global Remote Engineering / BIM`. Chủ sở hữu cần xác nhận Hải Lam thực sự cung cấp **BIM 3D (Revit / Navisworks / Plant 3D)** ở mức độ nào, hay trọng tâm thực tế là **2D CAD (AutoCAD/EPLAN) + Engineering Data (Excel/CSV/SPI-ready tables)**? Nếu chỉ làm 2D CAD & dữ liệu kỹ thuật, cần trình bày trung thực thay vì quảng bá BIM 3D quá mức.
  - **Redline & As-built Support:** Cần xác nhận làm việc dựa trên bản mark-up PDF/scan từ công trường do khách hàng gửi (remote as-built update) hay có hỗ trợ khảo sát đo vẽ tại hiện trường (chỉ tại Việt Nam).
  - **Năng lực làm việc trên công cụ cụ thể:** AutoCAD Electrical, EPLAN, ETAP, SmartPlant Instrumentation (SPI), Revit — hiện source chưa nêu tên phần mềm bản quyền nào; không được tự ý thêm tên phần mềm khi chủ sở hữu chưa xác nhận giấy phép/năng lực.
- **Đề xuất cải thiện (Phase 12K.2):** Bổ sung đủ 5 section còn thiếu (`technicalScope`, `customerInputs`, `challenges`, `insight`, `industries`) + `sample.metrics`/`relationChain`; định vị rõ 7 Work Packages chuẩn (P&ID Instrument Extraction, Instrument Index WP, I/O List WP, Instrument Datasheet WP, Loop Diagram & Cable Schedule WP, Engineering Document Review, Redline & As-built Support); nhấn mạnh tiếp cận thị trường Mỹ, Úc, Singapore với ngôn từ trung thực; CTA ưu tiên `sample` và `quote`.

---

### 2.3 `[P1]` Industrial Automation (`industrial-automation`)
- **Hiện trạng nội dung:** Khá tốt về mặt kỹ thuật: đã có `technicalScope` (Ethernet, Serial/Fieldbus, Supervisory Data Exchange), `customerInputs` (6 mục), `challenges` (3 mục: Modbus byte-order, Alarm flooding, Undocumented legacy logic), `industries` (8 ngành), `sample` mapping Pump P-101.
- **Điểm mạnh:** Phân biệt rõ logic PLC, HMI, SCADA, FAT/SAT, truyền thông và modernization; ngôn từ kỹ thuật chính xác, tránh chém gió.
- **Điểm yếu / Khoảng trống thương mại:**
  1. **Thiếu `insight` (`#technical-guidance`):** Chưa có checklist ngắn gọn giúp chủ nhà máy hoặc OEM chuẩn bị thông tin trước khi xin báo giá PLC/SCADA (đặc biệt với hệ nâng cấp/migration vốn rất hay thiếu source code gốc).
  2. **Chưa rõ 5 Work Packages thương mại:** Hiện 8 mục `capabilities` dàn trải (Remote I/O, Historian, DCS interfacing...). Cần quy tụ rõ 5 nhóm bài toán khách hàng hay mua nhất: (1) PLC/HMI/SCADA Engineering, (2) Existing System Assessment, (3) Device Integration (VFD/Meter/Analyzer/Package), (4) Control System Upgrade/Migration, (5) FAT/SAT Support.
  3. **Chưa nhấn mạnh rủi ro "mất mã nguồn PLC cũ / không có Control Narrative":** Đây là pain point phổ biến nhất ở Việt Nam; nếu nêu rõ Hải Lam xử lý đánh giá hệ cũ trước khi báo giá nâng cấp sẽ tăng chuyển đổi `intent=consultation` rất mạnh.
- **Tuyên bố cần chủ sở hữu xác minh (`[CẦN XÁC MINH]`):**
  - **Các hãng PLC/SCADA cụ thể (Siemens, Rockwell/Allen-Bradley, Schneider, Mitsubishi, Omron, Ignition, WinCC...):** Hiện file `industrial-automation.ts` không ghi tên hãng cụ thể (tránh cam kết quá phạm vi), nhưng bản mô tả thương mại cần xác nhận chủ sở hữu muốn giữ **trung lập nền tảng (platform-agnostic theo yêu cầu dự án)** hay nêu đích danh các họ PLC/SCADA thế mạnh.
  - **Cung cấp phần cứng tủ điều khiển PLC (panel fabrication) vs chỉ lập trình & hồ sơ phần mềm (engineering/software):** Cần phân định rõ để đồng bộ với `industrial-electrical`.
- **Đề xuất cải thiện (Phase 12K.3):** Thêm `insight` cho pre-quote PLC/SCADA & legacy upgrade; cập nhật `engagement.options` & `capabilities` bám sát 5 Work Packages; bổ sung `sample.metrics`/`relationChain` (nếu hữu ích, không trùng lặp); giữ CTA chính `quote` và `consultation`.

---

### 2.4 `[P1]` Environmental Monitoring (`environmental-monitoring`)
- **Hiện trạng nội dung:** Đã có `technicalScope` (CEMS / WQMS), `customerInputs` (6 mục), `insight` (`ctaIntent: 'quote'` — đã fix overflow 320px ở Phase 12I.6B.2-R1), `industries` (8 ngành), FAQ #2 xử lý rất tốt ranh giới pháp lý ("không cam kết đảm bảo tuân thủ pháp lý hay chứng nhận kiểm định").
- **Điểm mạnh:** Rất an toàn về mặt pháp lý môi trường (CEMS/WQMS tại Việt Nam chịu quy định nghiêm ngặt của Thông tư 10/2021/TT-BTNMT & QCVN); phần FAQ giải thích sắc bén chênh lệch số liệu Analyzer vs Data Logger.
- **Điểm yếu / Khoảng trống thương mại:**
  1. **Thiếu `challenges` (`#challenges`):** Khách hàng sở hữu trạm CEMS/WQMS cũ thường gặp 3 vấn đề thực tế: (a) dữ liệu Analyzer không đồng bộ/sai scaling trên Data Logger, (b) đường truyền về Sở TN&MT hoặc máy chủ trung tâm bị gián đoạn/thiếu log đối soát, (c) thiết bị phân tích cũ hư hỏng cần thay thế tương thích hoặc bảo trì định kỳ. Thiếu section `challenges` làm trang chưa chạm đúng "nỗi đau" của người vận hành trạm.
  2. **Chưa gắn rõ với 5 Work Packages:** Assessment trạm hiện hữu, Lựa chọn & thay thế thiết bị phân tích tương thích, Tích hợp dữ liệu (Logger/SCADA/Transmission), Nâng cấp hệ thống, Bảo trì định kỳ.
  3. **`relatedKnowledge` hiện đang khớp chệch hướng:** Kết quả kiểm tra thực tế cho thấy `resolvePublishedRelatedKnowledge` đang trả về 6 bài đo mức/lưu lượng (`nguyen-ly-guided-wave-radar`, `chon-radar-hay-ultrasonic...`, `nguyen-ly-luu-luong-ke-dien-tu`...) do chưa có bài chuyên sâu CEMS/WQMS được xuất bản (`published`) và `matchSlugs` chứa `'radar'`, `'ultrasonic'`, `'flow'`. Đây là thông tin cần ghi nhận để đội nội dung Knowledge Hub lưu ý (không sửa ngoài phạm vi 12K).
- **Tuyên bố cần chủ sở hữu xác minh (`[CẦN XÁC MINH]`):**
  - **Cung cấp/thay thế thiết bị phân tích khí thải/nước thải (Equipment Selection & Replacement):** Cần xác nhận Hải Lam hỗ trợ **tư vấn lựa chọn kỹ thuật, tích hợp tín hiệu & lắp đặt thay thế** hay **trực tiếp cung ứng phần cứng analyzer / phối hợp với nhà cung cấp & đơn vị kiểm định được cấp phép (VILAS/VIMCERTS)**?
  - **Bảo trì định kỳ (Periodic Maintenance) & Onsite Testing:** Phân định rõ bảo trì kỹ thuật phần đo lường – truyền thông – tủ điện – logger của Hải Lam so với dịch vụ quan trắc/hiệu chuẩn kiểm định định kỳ có giá trị pháp lý (do đơn vị có chứng nhận VIMCERTS thực hiện).
- **Đề xuất cải thiện (Phase 12K.3):** Thêm section `challenges` (3 pain points thực tế của trạm CEMS/WQMS); tổ chức lại `capabilities` & `engagement` theo 5 work packages; nhấn mạnh hợp tác minh bạch: Hải Lam làm phần tích hợp kỹ thuật/Data Logger/SCADA/bảo trì kỹ thuật, phối hợp cùng đơn vị kiểm định được cấp phép khi cần nghiệm thu pháp lý.

---

### 2.5 `[P1]` Commissioning & Troubleshooting (`commissioning-troubleshooting`)
- **Hiện trạng nội dung:** Đã có `customerInputs` (6 mục) và `industries` (8 ngành), nhưng **thiếu 3 section**:
  - `technicalScope`: **KHÔNG CÓ**
  - `challenges`: **KHÔNG CÓ**
  - `insight`: **KHÔNG CÓ**
- **Điểm mạnh:** Rất chặt chẽ về an toàn công trường và kỳ vọng thương mại (nêu rõ không cam kết sửa chữa cố định thời gian hay trực khẩn cấp 24/7, không mở tủ mang điện trái quy trình, không bypass interlock); bảng `sample` (`DIAGNOSTIC TRACE · STALE SCADA VALUE`) minh họa rất thuyết phục cách truy vết lỗi xuyên 4 lớp (Field → JB → PLC → SCADA).
- **Điểm yếu / Khoảng trống thương mại:**
  1. **Thiếu `challenges` và `technicalScope`:** Khách hàng cần chạy thử hoặc xử lý lỗi thường không biết nên chọn gói nào giữa "hỗ trợ từ xa rà soát log/sơ đồ" vs "cử kỹ sư xuống công trường" và lỗi nào thuộc phạm vi xử lý (I/O, loop 4–20 mA, truyền thông Modbus/PROFINET, sai scaling, mismatch sơ đồ).
  2. **Thiếu `insight` (`#technical-guidance`):** Cần một checklist chuẩn bị trước khi yêu cầu Troubleshooting/Commissioning (LOTO readiness, ảnh hiện trường/mã lỗi, backup PLC/SCADA, sơ đồ đấu nối hiện có) để khách hàng gửi yêu cầu chất lượng hơn, tránh mất thời gian trao đổi qua lại.
  3. **Chưa định hình 5 Work Packages:** Loop Check Support, I/O Verification, Signal Troubleshooting, Communication Troubleshooting, Technical Investigation (Root-Cause & Corrective Plan).
- **Tuyên bố cần chủ sở hữu xác minh (`[CẦN XÁC MINH]`):**
  - **Phạm vi địa lý hỗ trợ hiện trường (Onsite Commissioning):** Cần xác nhận khu vực ưu tiên cử kỹ sư trực tiếp (TP.HCM, Khánh Hòa, các KCN Việt Nam) vs phạm vi hỗ trợ từ xa (Remote Diagnostics cho dự án ở xa/quốc tế).
  - **Mức độ can thiệp thiết bị điện trung/cao thế hoặc sửa chữa phần cứng hãng:** Trong source mới chỉ ghi kiểm tra đấu nối/mạch điều khiển/hạ thế theo LOTO và an toàn — cần giữ nguyên ranh giới này (không nhận thí nghiệm cao thế/sửa board mạch chuyên sâu trừ khi có đối tác).
- **Đề xuất cải thiện (Phase 12K.3):** Bổ sung `technicalScope` (chia theo lớp kiểm tra: Field Loop & Signals / PLC I/O & Logic / Industrial Comms & SCADA), `challenges` (3 sự cố kinh điển: tín hiệu chập chờn/sai scaling, lỗi giao tiếp mất gói, thiếu tài liệu as-built khi cải tạo), và `insight` (hướng dẫn chuẩn bị thông tin sự cố/FAT/SAT để nhận báo giá & lịch hỗ trợ).

---

### 2.6 `[P2]` Industrial Electrical (`industrial-electrical`)
- **Hiện trạng nội dung:** Có `insight` (`How to Prepare Information for an Electrical Panel Quotation`) và `industries`, nhưng **thiếu 3 section**:
  - `technicalScope`: **KHÔNG CÓ**
  - `customerInputs`: **KHÔNG CÓ** (dù `insight` đã nêu các điểm cần chuẩn bị báo giá tủ, vẫn thiếu block `#customer-inputs` chuẩn hóa)
  - `challenges`: **KHÔNG CÓ**
- **Điểm mạnh:** Giữ nguyên tắc kỹ thuật rất nghiêm túc ("No Assumed Safety Ratings" — không tự bịa dòng cắt ngắn mạch kA hay cấp bảo vệ IP/Form khi thiếu lưới nguồn; nêu rõ không chốt cỡ cáp/CB chỉ từ `15 kW / 400 V`); bổ trợ tốt cho Automation và I&C.
- **Điểm yếu / Khoảng trống thương mại:**
  1. **Định vị còn đứng độc lập hơi tách rời chiến lược lõi I&C & Automation:** Chưa làm rõ vai trò **Electrical-Control Interface** (giao diện giữa tủ MCC/tủ điện phân phối với tín hiệu điều khiển PLC/SCADA, tiếp điểm trạng thái Run/Trip/Local-Remote, VFD, Soft Starter, thiết bị đo điện năng). Đây chính là điểm khác biệt giúp Hải Lam (lợi thế I&C + Automation) thắng các đơn vị điện thuần túy.
  2. **Thiếu `technicalScope` và `customerInputs` chuẩn hóa:** Khách hàng xưởng lắp tủ, EPC hoặc nhà máy khó đối chiếu ngay phạm vi (Load List, SLD, MCC/Control Panel Engineering, Cable Schedule, E&I Interface) và danh sách 6–8 đầu vào cần gửi.
  3. **Thiếu `challenges`:** Chưa nêu các vấn đề thực tế như: thiếu đồng bộ giữa bản vẽ tủ MCC và PLC I/O List, BOM không khớp SLD, thiếu cable schedule dẫn tới dư/thiếu cáp khi kéo dây.
- **Tuyên bố cần chủ sở hữu xác minh (`[CẦN XÁC MINH]`):**
  - **Thiết kế hồ sơ kỹ thuật điện vs Gia công lắp ráp tủ điện (Panel Fabrication) vs Thi công lắp đặt (Site Installation):** Cần xác nhận ranh giới rõ ràng: Hải Lam thực hiện **tư vấn thiết kế hồ sơ kỹ thuật điện & tích hợp điều khiển**, hay **có xưởng lắp ráp tủ điện trực tiếp / thông qua đối tác gia công tủ**?
  - **Tính toán ngắn mạch / phối hợp bảo vệ bằng phần mềm chuyên dụng (ETAP / EPLAN):** Source hiện dùng cụm từ an toàn *"Electrical Calculation Support (preliminary voltage drop, starting method check)"* — không tuyên bố kiểm định an toàn điện hay thẩm duyệt PCCC/đóng điện lưới trung thế nếu chưa có chứng chỉ/đối tác.
- **Đề xuất cải thiện (Phase 12K.4):** Định vị lại theo hướng **Power-to-Control & Panel Engineering Support**; bổ sung `technicalScope`, `customerInputs`, `challenges`; nhấn mạnh gói **Electrical-Control Interface Review** liên kết trực tiếp sang `industrial-automation` và `instrumentation-control`.

---

## 3. Phân Định 3 Tầng Năng Lực (Content Integrity Guardrail)

Để tránh mọi rủi ro tuyên bố quá sự thật (EPC trọn gói, chứng chỉ kiểm định, kinh nghiệm quốc tế chưa xác thực), toàn bộ nội dung Phase 12K sẽ áp dụng phân tầng minh bạch:

1. **Năng lực cốt lõi (Core Engineering Capabilities — Thực hiện trực tiếp):**
   - Thiết kế & chuẩn hóa hồ sơ **Instrumentation & Control (I&C)**: Instrument Selection (vendor-neutral), P&ID Review, Instrument Index, Datasheet, I/O List, Loop Diagram, Hook-up, Cable Schedule, Material Take-Off, tài liệu QA/QC Loop Check.
   - **Engineering Outsourcing / Remote Engineering** (E&I, I&C data & CAD deliverables cho EPC, tư vấn, SI; ưu tiên tiếp cận thị trường Mỹ, Úc, Singapore bằng giao tiếp tiếng Anh và quy chuẩn tài liệu theo template dự án).
   - **PLC / HMI / SCADA & Industrial Comms** programming, FDS, Cause & Effect, Tag DB, tích hợp thiết bị/trạm quan trắc Data Logger & truyền dữ liệu, hỗ trợ Commissioning/Loop check/Troubleshooting kỹ thuật.
   - **Electrical Design & Power-to-Control Documentation** (Load List, SLD, Panel Schedule, MCC/Control Interface, Cable Schedule).

2. **Giải pháp tích hợp (Integrated Systems — Kỹ thuật tích hợp + cung ứng theo cấu hình thỏa thuận):**
   - Tích hợp trạm quan trắc CEMS/WQMS (tủ trạm, Data Logger, SCADA nội bộ, truyền dữ liệu).
   - Cung cấp thiết bị đo/cảm biến/tủ điều khiển tích hợp (nếu chủ sở hữu xác nhận phạm vi supply thương mại kèm gói kỹ thuật).

3. **Dịch vụ phối hợp với đối tác / đơn vị có thẩm quyền (Partner-Coordinated / Statutory Boundaries):**
   - Kiểm định/hiệu chuẩn thiết bị có cấp chứng chỉ pháp lý (VILAS / VIMCERTS / ISO 17025) hoặc nghiệm thu phê duyệt cơ quan môi trường (CEMS/WQMS).
   - Gia công cơ khí vỏ tủ quy mô lớn, thi công lắp đặt cơ điện ngoài phạm vi hạ thế/đo lường, thí nghiệm đóng điện trung/cao thế, hoặc thẩm tra/thẩm duyệt pháp lý độc lập.

---

## 4. Kết luận Audit & Điều kiện Chuyển sang Phase 12K.2–12K.4

- Toàn bộ kiến trúc TypeScript + static generator + RFQ prefill hiện tại **đủ sức đáp ứng 100% mục tiêu thương mại Rev.01 mà không cần chỉnh sửa schema, React components hay `contactForm.ts`**.
- Hai dịch vụ **P0** (`instrumentation-control` và `engineering-outsourcing`) khác biệt rõ về độ hoàn thiện cấu trúc: `instrumentation-control` chỉ thiếu `insight` và tái định vị work package; trong khi `engineering-outsourcing` thiếu tới 5 section tùy chọn (`technicalScope`, `customerInputs`, `challenges`, `insight`, `industries`) nên cần bổ sung trọng tâm ở **Phase 12K.2**.
- Các điểm gắn cờ `[CẦN XÁC MINH]` trong `docs/PHASE12K_CONTENT_MATRIX.md` cần được giữ ở mức diễn đạt an toàn (hoặc xác nhận lại với chủ sở hữu trước khi xuất bản chính thức) để bảo toàn tuyệt đối uy tín kỹ thuật của Hải Lam E&C.
