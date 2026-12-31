# PHASE 12L — ENGINEERING SAMPLE DATA ARCHITECTURE

> **Phạm vi hiện tại:** Phase 12L.1 (Pure Data Foundation — không UI, không HTML, không CSS, không CSV/PDF, không import vào bundle production).

---

## 1. Kiến trúc tổng thể & Nguyên tắc Single Source of Truth

Toàn bộ dữ liệu cho **Engineering Sample Portfolio** (`HL-DEMO-WTP-001`) được định nghĩa tập trung trong thư mục độc lập `src/engineering-samples/`:

- **Một nguồn dữ liệu duy nhất (SSOT):** Thông tin dự án, thiết bị công nghệ, danh mục 9 tài liệu mẫu, 4 tag thiết bị đo, 6 điểm tín hiệu I/O, phiếu thông số `PT-101`, tham chiếu vòng đo `PT-101`, danh mục 5 cáp logic và 6 liên kết hộp nối `JB-101` được liên kết bằng khóa định danh chuẩn (`projectCode`, `id`, `equipmentId`, `tag`, `signalId`, `cableId`, `logicalConnectionReference`).
- **Tách biệt hoàn toàn khỏi giao diện & production bundle:** Không có bất kỳ file nào trong `index.html`, `vi/index.html`, `en/index.html`, `index.tsx`, `src/components/*`, `src/services/*`, `src/utils/*`, `src/navigation/*`, `src/hero/*`, `src/knowledge/*`, `src/engineering/*`, `src/projects/*`, hoặc `scripts/*` import từ `src/engineering-samples/`. Kích thước JS/CSS production trong `dist/assets/` giữ nguyên tuyệt đối.
- **Không phụ thuộc UI hoặc công thức bên ngoài:** `computeLinearScalingPoints()` là hàm thuần (pure function) nằm trong `sample-connections.ts`, không import UI hay metadata ngoài.

---

## 2. Cấu trúc thư mục `src/engineering-samples/`

| Tệp | Trách nhiệm |
| :--- | :--- |
| `types.ts` | Định nghĩa đầy đủ kiểu TypeScript `readonly`: `LocalizedText`, `SampleProject`, `EquipmentRecord`, `SampleDocument`, `InstrumentRecord`, `SignalRecord`, `IoSummary`, `InstrumentDatasheet`, `LoopReference`, `CableRecord`, `JunctionBoxRecord`, `ReviewFinding`, `EngineeringReviewSummary`, `EngineeringSampleDataset`, `ReviewSnapshot`, `ValidationResult`, v.v. |
| `sample-project.ts` | Metadata dự án `HL-DEMO-WTP-001`, tuyên bố giới hạn song ngữ `SAMPLE_DISCLAIMER`, và 5 `EQUIPMENT_RECORDS` (`TK-101`, `P-101`, `JB-101`, `PLC-01`, `HMI-01`). |
| `sample-documents.ts` | Master Document Register gồm 9 tài liệu (`ES-01`..`ES-09`), phân loại rõ `7` `source_input` và `2` `review_output`. |
| `sample-instruments.ts` | 4 bản ghi tag chính (`PT-101`, `FT-102`, `LT-103`, `XV-104`), phân tách `defined_sample`, `illustrative_assumption`, và `not_applicable`. |
| `sample-io-list.ts` | 6 điểm tín hiệu I/O logic (`AI=3, AO=0, DI=2, DO=1, TOTAL=6`) và hàm tính động `computeIoSummary()`. |
| `sample-datasheets.ts` | Phiếu thông số mẫu `PT-101` (`ES-04`, 6 nhóm `A`–`F`, `29` trường = `13` `defined_sample` + `16` `to_be_confirmed`). |
| `sample-connections.ts` | Hàm `computeLinearScalingPoints()`, 5 `CABLE_RECORDS`, 6 `JUNCTION_BOX_RECORDS`, và `PT101_LOOP_REFERENCE`. |
| `sample-review.ts` | Hai snapshot cách ly sâu (`RECONCILED_SAMPLE_R01` & `AS_RECEIVED_SAMPLE`), hàm phát hiện sai lệch động `detectReviewFindings()`, `AS_RECEIVED_FINDINGS`, `RECONCILED_FINDINGS_R01`, và `computeEngineeringReviewSummary()`. |
| `sample-validation.ts` | Động cơ kiểm tra tự động `validateEngineeringSampleData()` bao phủ 25 nhóm quy tắc cấu trúc, tham chiếu chéo, phát hiện sai lệch và cảnh báo thông tin `TBC_FIELD`. |
| `index.ts` | Barrel export tập trung toàn bộ dữ liệu, hàm tính toán, validator và types. |
| `engineering-samples-data.test.ts` | 12 kiểm thử tính toàn vẹn dữ liệu, cô lập snapshot, song ngữ, và đồng bộ P0. |
| `engineering-samples-validation.test.ts` | 18 kiểm thử dương/âm cho bộ validator và phát hiện sai lệch `DR-001`..`DR-005`. |

---

## 3. Chiến lược song ngữ (`VI / EN`)

- Tất cả nội dung hiển thị dùng `LocalizedText = { readonly vi: string; readonly en: string }`.
- Các mã kỹ thuật bất biến (Tag `PT-101`, Signal `PT101_PV`, Cable `CBL-PT101-01`, Document Number `HL-DEMO-WTP-001-PID-001`, Channel `AI-01`, Đơn vị `bar`, `m³/h`, `m`) giữ nguyên không dịch.
- Validator bắt buộc kiểm tra `vi.trim().length > 0 && en.trim().length > 0` trên toàn bộ metadata, documents, equipment, instruments, signals và review findings.

---

## 4. Mô hình quan hệ dữ liệu (Logical Entity Graph)

```
SampleProject (HL-DEMO-WTP-001)
 ├── SampleDocument [ES-01..ES-09] (7 source_input, 2 review_output)
 ├── EquipmentRecord [TK-101, P-101, JB-101, PLC-01, HMI-01]
 ├── InstrumentRecord [PT-101, FT-102, LT-103, XV-104]
 │     ├── associatedEquipmentIds -> EquipmentRecord
 │     ├── documentReferences     -> SampleDocument
 │     └── 1..N SignalRecord [PT101_PV, FT102_PV, LT103_PV, XV104_OPEN_CMD, XV104_OPEN_FB, XV104_CLOSED_FB]
 │           ├── parentTag        -> InstrumentRecord
 │           ├── systemId         -> EquipmentRecord (PLC-01)
 │           └── documentRefs     -> SampleDocument
 ├── InstrumentDatasheet [PT-101 / ES-04]
 │     └── tag / signalId / documentId -> Instrument / Signal / Document
 ├── LoopReference [PT-101 / ES-05]
 │     └── fieldCableId / trunkCableId / junctionBoxId -> Cable / Equipment
 ├── CableRecord [5 logical cables]
 │     └── signalIds / associatedInstrumentTags -> Signal / Instrument
 └── JunctionBoxRecord [6 logical links via JB-101]
       └── incomingCableId / outgoingCableId / signalId / instrumentTag -> Cable / Signal / Instrument
```

---

## 5. Vòng đời Snapshot & Validation

1. **Snapshot `RECONCILED_SAMPLE_R01` (`R01`):** Bộ dữ liệu sạch được clone sâu (`deepClone`) từ nguồn chuẩn. Validator trả về `isValid: true`, `0` structural error, `0` cross-reference error, `0` review discrepancy, `16` informational `TBC_FIELD`.
2. **Snapshot `AS_RECEIVED_SAMPLE` (`R00`):** Được tạo bằng `buildAsReceivedSample()` trên bản clone độc lập với đúng 5 sai lệch có chủ đích (`LT-103` bị xóa khỏi Instrument Index, `PT101_PV` đổi thành `0–16 bar`, `XV104_CLOSED_FB` bị xóa khỏi I/O List, `CBL-PT101-01` đổi thành `CBL-PT101-02`, `FT102_PV` thiếu tham chiếu `ES-01`). Không làm biến đổi `R01`.
3. **Phát hiện động (`detectReviewFindings`):** Duyệt dữ liệu thực tế của `AS_RECEIVED_SAMPLE` so sánh với `RECONCILED_SAMPLE_R01` để sinh mảng `DR-001`..`DR-005`.
4. **Kiểm tra phân loại kết quả (`ValidationResult`):**
   - `structuralErrors` (`severity: 'error'`, `category: 'structural'`): Trùng ID/anchor/tag/kênh, số `NaN/Infinity`, `lower >= upper`, thiếu song ngữ, trạng thái review trái phép, sai tổng số lượng.
   - `crossReferenceErrors` (`severity: 'error'`, `category: 'cross_reference'`): Khóa ngoại hỏng, sai đơn vị, orphan signal/cable.
   - `reviewDiscrepancies` (`severity: 'warning'`, `category: 'review_discrepancy'`): `DR-001..DR-005`, lệch dải đo analog, lệch cấu hình `DI/DO`.
   - `informationalItems` (`severity: 'info'`, `category: 'informational'`): Các trường `to_be_confirmed` (`TBC_FIELD`) trong datasheet.
5. **Diễn giải kết quả:** `0` lỗi validation chỉ xác nhận tính nhất quán nội bộ của dữ liệu minh họa — **không** hàm ý phê duyệt kỹ thuật hay đủ điều kiện thi công.

---

## 6. Định hướng mở rộng (Phase 12L.2+ — chưa triển khai)

Kiến trúc hiện tại đã sẵn sàng để ở các phase sau có thể xây dựng mà không phải sửa lại tầng dữ liệu:
- **Static page generator (VI/EN):** Render trực tiếp từ `SAMPLE_DOCUMENTS` và các snapshot vào trang HTML tĩnh theo định dạng static-first.
- **CSV / Printable Export:** Chuyển đổi thuần từ `INSTRUMENT_RECORDS`, `IO_SIGNAL_RECORDS`, `CABLE_RECORDS`, `JUNCTION_BOX_RECORDS`, `AS_RECEIVED_FINDINGS` sang bảng CSV/print-ready view.
- **Interactive Review Toggle:** So sánh song song `AS_RECEIVED_SAMPLE` (`R00`) và `RECONCILED_SAMPLE_R01` (`R01`) dựa trên dữ liệu đã tách biệt sẵn.
- **Cross-link dịch vụ P0:** Liên kết từ `relatedServiceSlugs` của từng tài liệu mẫu về trang dịch vụ Đo lường & Điều khiển / Gia công kỹ thuật tương ứng.
