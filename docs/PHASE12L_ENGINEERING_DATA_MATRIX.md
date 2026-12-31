# PHASE 12L — ENGINEERING DATA MATRIX (`HL-DEMO-WTP-001`)

> **Trạng thái tài liệu:** `ILLUSTRATIVE SAMPLE` — `NOT FOR CONSTRUCTION`
> **Lưu ý pháp lý & kỹ thuật:** Hồ sơ minh họa được xây dựng nhằm giới thiệu phương pháp lập và rà soát tài liệu kỹ thuật của Hải Lam E&C. Dữ liệu được giả lập và **không sử dụng cho thiết kế chi tiết, lựa chọn thiết bị, thi công hoặc vận hành**. Không tuyên bố đã được kỹ sư độc lập phê duyệt hay khách hàng nghiệm thu.

---

## 01. Project Master Metadata

| Thuộc tính | Giá trị |
| :--- | :--- |
| Project Code | `HL-DEMO-WTP-001` |
| Project Name (VI) | Hệ thống bơm và đo lường nước công nghệ |
| Project Name (EN) | Process Water Pumping & Instrumentation System |
| Discipline | Đo lường & Điều khiển (I&C) / Instrumentation & Control |
| Revision | `R01` (Reconciled Illustrative Snapshot) / `R00` (As-Received Simulated Input) |
| Document Status | `ILLUSTRATIVE SAMPLE` (R01) / `AS-RECEIVED SAMPLE` (R00) |
| Drawing Status | `NOT FOR CONSTRUCTION` |
| Company Legal Name | `Hải Lam Engineering & Construction` |
| Brand Name | `Hải Lam E&C` |
| Project Type | Hồ sơ minh họa kỹ thuật / Illustrative Engineering Demonstration |

---

## 02. Master Document Register (`ES-01`..`ES-09`)

Tổng số tài liệu mẫu: **9 tài liệu** (`7` tài liệu đầu vào `source_input` + `2` tài liệu đầu ra rà soát `review_output`).

| ID | Document Number | Title (VI / EN) | Role | Rev (R01) | Anchor | Available Formats | Related Services |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `ES-01` | `HL-DEMO-WTP-001-PID-001` | Trích đoạn sơ đồ P&ID / P&ID Extract | `source_input` | `R01` | `pid-extract` | HTML, PDF, DWG | `instrumentation-control`, `engineering-outsourcing` |
| `ES-02` | `HL-DEMO-WTP-001-INS-001` | Danh mục thiết bị đo và điều khiển / Instrument Index | `source_input` | `R01` | `instrument-index` | HTML, CSV, XLSX | `instrumentation-control`, `engineering-outsourcing` |
| `ES-03` | `HL-DEMO-WTP-001-IOL-001` | Danh mục tín hiệu vào/ra / I/O List | `source_input` | `R01` | `io-list` | HTML, CSV, XLSX | `instrumentation-control`, `industrial-automation`, `engineering-outsourcing` |
| `ES-04` | `HL-DEMO-WTP-001-DS-001` | Phiếu thông số kỹ thuật thiết bị đo / Instrument Datasheet | `source_input` | `R01` | `instrument-datasheet` | HTML, PDF, XLSX | `instrumentation-control`, `engineering-outsourcing` |
| `ES-05` | `HL-DEMO-WTP-001-LD-001` | Sơ đồ vòng đo / Instrument Loop Diagram | `source_input` | `R01` | `loop-diagram` | HTML, PDF, DWG | `instrumentation-control`, `commissioning-troubleshooting` |
| `ES-06` | `HL-DEMO-WTP-001-CS-001` | Danh mục cáp / Cable Schedule | `source_input` | `R01` | `cable-schedule` | HTML, CSV, XLSX | `instrumentation-control`, `engineering-outsourcing` |
| `ES-07` | `HL-DEMO-WTP-001-JBS-001` | Bảng phân bổ đấu nối hộp nối / Junction Box Schedule | `source_input` | `R01` | `junction-box-schedule` | HTML, CSV, XLSX | `instrumentation-control`, `engineering-outsourcing` |
| `ES-08` | `HL-DEMO-WTP-001-DR-001` | Danh mục sai lệch hồ sơ kỹ thuật / Engineering Discrepancy Register | `review_output` | `R01` | `discrepancy-register` | HTML, CSV, XLSX | `engineering-outsourcing`, `instrumentation-control` |
| `ES-09` | `HL-DEMO-WTP-001-ER-001` | Báo cáo rà soát hồ sơ kỹ thuật / Engineering Review Report | `review_output` | `R01` | `engineering-review-report` | HTML, PDF | `engineering-outsourcing`, `instrumentation-control` |

> **Lưu ý:** `availableFormats` khai báo định dạng dự kiến ở các phase kế tiếp; Phase 12L.1 **chỉ** xây dựng nền tảng dữ liệu TypeScript và kiểm thử tự động (chưa tạo HTML, PDF, DWG, CSV, XLSX).

---

## 03. Supporting Equipment Register (5 Equipment Records)

Được quản lý và đếm **tách biệt hoàn toàn** với 4 primary instrument tags.

| Equipment ID | Category | Name (VI / EN) | Related Docs |
| :--- | :--- | :--- | :--- |
| `TK-101` | `tank` | Bồn chứa nước công nghệ / Process Water Storage Tank | `ES-01`, `ES-02` |
| `P-101` | `pump` | Bơm nước công nghệ / Process Water Pump | `ES-01`, `ES-02`, `ES-04`, `ES-05` |
| `JB-101` | `junction_box` | Hộp nối tín hiệu hiện trường / Field Junction Box | `ES-05`, `ES-06`, `ES-07` |
| `PLC-01` | `controller` | Bộ điều khiển lập trình PLC / Programmable Logic Controller | `ES-02`, `ES-03`, `ES-04`, `ES-05`, `ES-06`, `ES-07` |
| `HMI-01` | `hmi` | Giao diện người–máy HMI / Human Machine Interface | `ES-05` |

---

## 04. Primary Instrument Index (`ES-02`, 4 Tags)

| Tag | Type (EN) | Service (EN) | Signal Standard | System | I/O Types | Range | Range Kind | Equipment | Docs |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `PT-101` | Pressure Transmitter | Process Water Pump Discharge Pressure | `4–20 mA` | `PLC-01` | `AI` | `0–10 bar` | `defined_sample` | `P-101` | `ES-01..ES-07` |
| `FT-102` | Flow Transmitter | Process Water Flow | `4–20 mA` | `PLC-01` | `AI` | `0–100 m³/h` | `illustrative_assumption` | `P-101` | `ES-01..ES-03`, `ES-06..ES-07` |
| `LT-103` | Level Transmitter | Process Water Storage Tank Level | `4–20 mA` | `PLC-01` | `AI` | `0–5 m` | `illustrative_assumption` | `TK-101` | `ES-01..ES-03`, `ES-06..ES-07` |
| `XV-104` | On/Off Valve | Process Water Isolation | `24 VDC DI/DO` | `PLC-01` | `DO`, `DI` | `N/A` (`null`) | `not_applicable` | `TK-101`, `P-101` | `ES-01..ES-03`, `ES-06..ES-07` |

- `XV-104` có `digitalConfiguration: { diCount: 2, doCount: 1 }`. Không tuyên bố SIL, ESD hoặc safety function.
- Đơn vị áp suất minh họa cho `PT-101` là `bar` (chưa gán `barg` hoặc `bara` khi chưa xác nhận cơ sở đo).

---

## 05. Master I/O List (`ES-03`, 6 Logical Signals)

| Signal ID | Parent Tag | Description (EN) | I/O Type | Logical Channel | Signal Standard | System | Engineering Range | Basis | Docs |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `PT101_PV` | `PT-101` | Discharge Pressure | `AI` | `AI-01` | `4–20 mA` | `PLC-01` | `0–10 bar` | `defined_sample` | `ES-01..ES-07` |
| `FT102_PV` | `FT-102` | Process Water Flow | `AI` | `AI-02` | `4–20 mA` | `PLC-01` | `0–100 m³/h` | `illustrative` | `ES-01..ES-03`, `ES-06..ES-07` |
| `LT103_PV` | `LT-103` | Storage Tank Level | `AI` | `AI-03` | `4–20 mA` | `PLC-01` | `0–5 m` | `illustrative` | `ES-01..ES-03`, `ES-06..ES-07` |
| `XV104_OPEN_CMD` | `XV-104` | Open Command | `DO` | `DO-01` | `24 VDC DI/DO` | `PLC-01` | `N/A` | — | `ES-01..ES-03`, `ES-06..ES-07` |
| `XV104_OPEN_FB` | `XV-104` | Open Position Feedback | `DI` | `DI-01` | `24 VDC DI/DO` | `PLC-01` | `N/A` | — | `ES-01..ES-03`, `ES-06..ES-07` |
| `XV104_CLOSED_FB` | `XV-104` | Closed Position Feedback | `DI` | `DI-02` | `24 VDC DI/DO` | `PLC-01` | `N/A` | — | `ES-01..ES-03`, `ES-06..ES-07` |

### Dynamic I/O Summary (`computeIoSummary`)

| Snapshot | AI | AO | DI | DO | TOTAL |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `RECONCILED_SAMPLE_R01` | `3` | `0` | `2` | `1` | `6` |
| `AS_RECEIVED_SAMPLE` (`R00`) | `3` | `0` | `1` | `1` | `5` |

---

## 06. PT-101 Sample Datasheet Matrix (`ES-04`, Groups A–F)

Tổng số trường: **29 trường** = **13** `defined_sample` + **16** `to_be_confirmed` (`TBC`).

| Group | Title (EN) | Total Fields | `defined_sample` | `to_be_confirmed` (TBC) | Key Fields |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `A` | General Information | 5 | 5 | 0 | `PT-101`, `Process Water Pump Discharge Pressure`, `Pressure Transmitter`, `PID-001`, `HL-DEMO-WTP-001` |
| `B` | Process Conditions | 5 | 1 | 4 | Fluid=`Process Water`; Operating/Design Pressure & Temp = `TBC` |
| `C` | Measuring Data | 5 | 3 | 2 | LRV=`0 bar`, URV=`10 bar`, Unit=`bar`; Accuracy & Measurement Reference (Gauge/Abs) = `TBC` |
| `D` | Electrical & Signal Interface | 5 | 4 | 1 | `4–20 mA`, `PLC-01`, `PT101_PV`, `AI-01`; Supply Requirements = `TBC` |
| `E` | Mechanical Requirements | 4 | 0 | 4 | Process Connection, Wetted Material, Enclosure Rating, Mounting = `TBC` |
| `F` | Additional Requirements | 5 | 0 | 5 | Hazardous Area, Calibration, Manufacturer, Model, Certification = `TBC` |

- Không suy diễn `designPressure` từ dải đo `0–10 bar`.
- Không xuất hiện `barg` hoặc `bara` trong bất kỳ giá trị nào của datasheet.
- 16 trường `TBC` được validator báo ở mức `severity: 'info'` (`TBC_FIELD`), **không** phải lỗi dữ liệu.

---

## 07. PT-101 Loop Reference & Linear Scaling (`ES-05`)

- **Đường dẫn tín hiệu logic:** `PT-101` → `CBL-PT101-01` → `JB-101` → `CBL-JB101-01` → `PLC-01 / AI-01` → `HMI-PT101`
- **Hàm tính:** `computeLinearScalingPoints(0, 10, 'bar', [4, 8, 12, 16, 20])`

| Current (mA) | % Span | Engineering Value | Unit |
| :---: | :---: | :---: | :---: |
| `4` | `0%` | `0` | `bar` |
| `8` | `25%` | `2.5` | `bar` |
| `12` | `50%` | `5` | `bar` |
| `16` | `75%` | `7.5` | `bar` |
| `20` | `100%` | `10` | `bar` |

- Đồng bộ P0 với `src/services/instrumentation-control.ts` (`PT-101`, `JB-101`, `AI-01`, `HMI-PT101`, `4–20 mA`, `0–10 bar`, `12.00 mA` ↔ `5.00 bar`).
- Không bao gồm hướng dẫn đấu nối cầu đấu vật lý, nguồn cấp thực tế hoặc phân loại NAMUR NE 43.

---

## 08. Logical Cable Schedule (`ES-06`, 5 Cable References)

| Cable ID | Associated Tags | Signal IDs | From | To | Category | Docs |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CBL-PT101-01` | `PT-101` | `PT101_PV` | `PT-101` | `JB-101` | `analog` | `ES-02`, `ES-03`, `ES-05`, `ES-06`, `ES-07` |
| `CBL-FT102-01` | `FT-102` | `FT102_PV` | `FT-102` | `JB-101` | `analog` | `ES-02`, `ES-03`, `ES-06`, `ES-07` |
| `CBL-LT103-01` | `LT-103` | `LT103_PV` | `LT-103` | `JB-101` | `analog` | `ES-02`, `ES-03`, `ES-06`, `ES-07` |
| `CBL-XV104-01` | `XV-104` | `XV104_OPEN_CMD`, `XV104_OPEN_FB`, `XV104_CLOSED_FB` | `XV-104` | `JB-101` | `digital` | `ES-02`, `ES-03`, `ES-06`, `ES-07` |
| `CBL-JB101-01` | `PT-101`, `FT-102`, `LT-103`, `XV-104` | Toàn bộ 6 tín hiệu | `JB-101` | `PLC-01` | `mixed_marshalling` | `ES-02`, `ES-03`, `ES-05`, `ES-06`, `ES-07` |

- Không gán tiết diện cáp, chiều dài, cấp bảo vệ, routing vật lý, đấu nối shield, tiếp địa hay phù hợp Ex.

---

## 09. Logical Junction Box Allocation Schedule (`ES-07`, 6 Entries)

| Junction Box | Tag | Signal ID | Incoming Cable | Outgoing Cable | Logical Connection Ref | Destination |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `JB-101` | `PT-101` | `PT101_PV` | `CBL-PT101-01` | `CBL-JB101-01` | `JB101-LGC-AI01` | `PLC-01 / AI-01` |
| `JB-101` | `FT-102` | `FT102_PV` | `CBL-FT102-01` | `CBL-JB101-01` | `JB101-LGC-AI02` | `PLC-01 / AI-02` |
| `JB-101` | `LT-103` | `LT103_PV` | `CBL-LT103-01` | `CBL-JB101-01` | `JB101-LGC-AI03` | `PLC-01 / AI-03` |
| `JB-101` | `XV-104` | `XV104_OPEN_CMD` | `CBL-XV104-01` | `CBL-JB101-01` | `JB101-LGC-DO01` | `PLC-01 / DO-01` |
| `JB-101` | `XV-104` | `XV104_OPEN_FB` | `CBL-XV104-01` | `CBL-JB101-01` | `JB101-LGC-DI01` | `PLC-01 / DI-01` |
| `JB-101` | `XV-104` | `XV104_CLOSED_FB` | `CBL-XV104-01` | `CBL-JB101-01` | `JB101-LGC-DI02` | `PLC-01 / DI-02` |

---

## 10. End-to-End Traceability Matrix

`Instrument Tag → Signal ID → I/O Reference → Cable Reference → Junction Box → Document Reference`

| Instrument Tag | Signal ID | I/O Reference | Field Cable → Trunk Cable | Junction Box (Logical Ref) | Document References |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `PT-101` | `PT101_PV` | `PLC-01 / AI-01` (`AI`) | `CBL-PT101-01` → `CBL-JB101-01` | `JB-101` (`JB101-LGC-AI01`) | `ES-01`, `ES-02`, `ES-03`, `ES-04`, `ES-05`, `ES-06`, `ES-07` |
| `FT-102` | `FT102_PV` | `PLC-01 / AI-02` (`AI`) | `CBL-FT102-01` → `CBL-JB101-01` | `JB-101` (`JB101-LGC-AI02`) | `ES-01`, `ES-02`, `ES-03`, `ES-06`, `ES-07` |
| `LT-103` | `LT103_PV` | `PLC-01 / AI-03` (`AI`) | `CBL-LT103-01` → `CBL-JB101-01` | `JB-101` (`JB101-LGC-AI03`) | `ES-01`, `ES-02`, `ES-03`, `ES-06`, `ES-07` |
| `XV-104` | `XV104_OPEN_CMD` | `PLC-01 / DO-01` (`DO`) | `CBL-XV104-01` → `CBL-JB101-01` | `JB-101` (`JB101-LGC-DO01`) | `ES-01`, `ES-02`, `ES-03`, `ES-06`, `ES-07` |
| `XV-104` | `XV104_OPEN_FB` | `PLC-01 / DI-01` (`DI`) | `CBL-XV104-01` → `CBL-JB101-01` | `JB-101` (`JB101-LGC-DI01`) | `ES-01`, `ES-02`, `ES-03`, `ES-06`, `ES-07` |
| `XV-104` | `XV104_CLOSED_FB` | `PLC-01 / DI-02` (`DI`) | `CBL-XV104-01` → `CBL-JB101-01` | `JB-101` (`JB101-LGC-DI02`) | `ES-01`, `ES-02`, `ES-03`, `ES-06`, `ES-07` |

---

## 11. Engineering Discrepancy Register (`ES-08`, `DR-001`..`DR-005`)

Tất cả 5 sai lệch đều được phát hiện **động** bởi `detectReviewFindings(AS_RECEIVED_SAMPLE, RECONCILED_SAMPLE_R01)` (không hardcode kết quả tổng hợp).

| Finding ID | Category | Tag / Signal | Source vs Comparison | `AS_RECEIVED` (`R00`) Status | `RECONCILED` (`R01`) Value & Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `DR-001` | `missing_instrument_tag` | `LT-103` | `ES-01` (present) vs `ES-02` (missing) | `For Clarification` | `LT-103 included in ES-02` (`Resolved in Illustrative Revision`) |
| `DR-002` | `instrument_range_mismatch` | `PT-101` / `PT101_PV` | `ES-04` (`0–10 bar`) vs `ES-03` (`0–16 bar`) | `For Clarification` | `0–10 bar` (`Resolved in Illustrative Revision`) |
| `DR-003` | `missing_signal_feedback` | `XV-104` / `XV104_CLOSED_FB` | `ES-01` (required) vs `ES-03` (missing) | `For Clarification` | `XV104_CLOSED_FB (DI / DI-02)` (`Resolved in Illustrative Revision`) |
| `DR-004` | `cable_reference_mismatch` | `PT-101` / `PT101_PV` | `ES-05` (`CBL-PT101-01`) vs `ES-06` (`CBL-PT101-02`) | `Open` | `CBL-PT101-01` (`Resolved in Illustrative Revision`) |
| `DR-005` | `missing_document_reference` | `FT-102` / `FT102_PV` | `ES-03` (missing `ES-01`) vs `ES-01` | `Open` | `ES-01 linked in R01` (`Resolved in Illustrative Revision`) |

> Trạng thái hợp lệ duy nhất được phép: `'Open'`, `'For Clarification'`, `'Resolved in Illustrative Revision'`. Mọi trạng thái mang hàm ý phê duyệt (`Approved`, `Client Approved`, `IFC`, `Certified`, `Verified on Site`) đều bị validator từ chối.

---

## 12. Engineering Review Summary Comparison (`ES-09`)

Kết quả tính toán động từ `computeEngineeringReviewSummary()`:

| Chỉ số | `AS_RECEIVED_SAMPLE` (`R00`) | `RECONCILED_SAMPLE_R01` (`R01`) |
| :--- | :---: | :---: |
| Total Sample Documents | `9` | `9` |
| Source Documents Reviewed (`source_input`) | `7` | `7` |
| Review Output Documents (`review_output`) | `2` | `2` |
| Total Equipment Records | `5` | `5` |
| Total Instrument Tags | `3` | `4` |
| I/O Summary (`AI / AO / DI / DO / TOTAL`) | `3 / 0 / 1 / 1 / 5` | `3 / 0 / 2 / 1 / 6` |
| Total Cable References | `5` | `5` |
| Total Junction Box Entries | `6` | `6` |
| Total Findings (`DR-001`..`DR-005`) | `5` | `5` |
| Outstanding Clarifications | `5` | `0` |
| Reconciled Findings | `0` | `5` |

---

## 13. Automated Validation Outcomes

| Dataset | `isValid` | Structural Errors | Cross-Reference Errors | Review Discrepancies | Informational (`TBC_FIELD`) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `RECONCILED_SAMPLE_R01` | `true` | `0` | `0` | `0` | `16` |
| `AS_RECEIVED_SAMPLE` (`R00`) | `false` | `0` | `7` | `7` | `16` |

- Trong `AS_RECEIVED_SAMPLE`, 7 `review_discrepancy` gồm 5 mã `DR-001..DR-005` cộng 2 cảnh báo dây chuyền (`ANALOG_RANGE_MISMATCH` cho `PT101_PV`, `INVALID_DIGITAL_CONFIG` cho `XV-104`); 7 `cross_reference` phát sinh do thiếu `LT-103` và `XV104_CLOSED_FB` trong bảng gốc mà `CBL-*` / `JB101-LGC-*` vẫn tham chiếu tới.

---

## 14. P0 Website Service Parity

Kiểm chứng tự động qua test `#12` trong `src/engineering-samples/engineering-samples-data.test.ts`:
- `src/services/instrumentation-control.ts`: khớp `PT-101`, `JB-101`, `AI-01`, `HMI-PT101`, `4–20 mA`, `0–10 bar`, và điểm quy đổi giữa dải `12.00 mA` ↔ `50%` ↔ `5.00 bar`.
- `src/services/engineering-outsourcing.ts`: khớp toàn bộ 4 tag `PT-101`, `FT-102`, `LT-103`, `XV-104` và `signalStandard`.

---

## 15. Bilingual Coverage (`VI / EN`)

- Mọi trường mô tả hướng người đọc sử dụng kiểu `LocalizedText = { readonly vi: string; readonly en: string }`.
- Validator (`MISSING_BILINGUAL_TEXT`) xác nhận cả `vi` và `en` đều khác rỗng sau `trim()` trên project metadata, 9 documents, 5 equipment, 4 instruments, 6 signals, và 5 findings.

---

## 16. Known Engineering Limitations & Out-of-Scope Items

- Dữ liệu chỉ ở mức **tham chiếu logic**, không có kích thước/chiều dài/routing cáp, đấu nối cầu đấu vật lý, sơ đồ nguồn, tiếp địa/shield, Ex/hazardous area, độ chính xác thiết bị, vật liệu tiếp xúc lưu chất, hãng/model.
- Chưa có phê duyệt của kỹ sư độc lập; không dùng cho thiết kế chi tiết, mua sắm, thi công hoặc vận hành.
- Không có bất kỳ file HTML, UI, CSS, CSV, XLSX, PDF, DWG, route mới hay thay đổi sitemap nào trong Phase 12L.1.
