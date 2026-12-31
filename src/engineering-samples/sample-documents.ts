import type { SampleDocument } from './types';

const DISCIPLINE_IC = {
  vi: 'Đo lường & Điều khiển (I&C)',
  en: 'Instrumentation & Control',
} as const;

/**
 * Master Document Register containing exactly 9 illustrative sample documents (ES-01..ES-09).
 * ES-01..ES-07 are source input documents; ES-08..ES-09 are review output documents.
 */
export const SAMPLE_DOCUMENTS: readonly SampleDocument[] = [
  {
    id: 'ES-01',
    documentNumber: 'HL-DEMO-WTP-001-PID-001',
    title: {
      vi: 'Trích đoạn sơ đồ P&ID',
      en: 'P&ID Extract',
    },
    revision: 'R01',
    status: 'ILLUSTRATIVE SAMPLE',
    drawingStatus: 'NOT FOR CONSTRUCTION',
    discipline: DISCIPLINE_IC,
    role: 'source_input',
    anchor: 'pid-extract',
    description: {
      vi: 'Trích đoạn sơ đồ công nghệ minh họa vị trí PT-101, FT-102, LT-103 và XV-104 trên cụm bồn TK-101 và bơm P-101.',
      en: 'Illustrative P&ID extract depicting PT-101, FT-102, LT-103, and XV-104 around storage tank TK-101 and pump P-101.',
    },
    purpose: {
      vi: 'Làm tài liệu nguồn định danh tag thiết bị đo, thiết bị công nghệ và ranh giới giao tiếp tín hiệu.',
      en: 'Serves as the source reference for instrument tags, process equipment, and logical signal boundaries.',
    },
    relatedDocumentIds: ['ES-02', 'ES-03', 'ES-04', 'ES-05', 'ES-08'],
    availableFormats: ['HTML', 'PDF', 'DWG'],
    relatedServiceSlugs: ['instrumentation-control', 'engineering-outsourcing'],
  },
  {
    id: 'ES-02',
    documentNumber: 'HL-DEMO-WTP-001-INS-001',
    title: {
      vi: 'Danh mục thiết bị đo và điều khiển',
      en: 'Instrument Index',
    },
    revision: 'R01',
    status: 'ILLUSTRATIVE SAMPLE',
    drawingStatus: 'NOT FOR CONSTRUCTION',
    discipline: DISCIPLINE_IC,
    role: 'source_input',
    anchor: 'instrument-index',
    description: {
      vi: 'Bảng tổng hợp 4 mã tag chính (PT-101, FT-102, LT-103, XV-104) cùng loại tín hiệu, dải đo minh họa và liên kết hồ sơ.',
      en: 'Consolidated register of 4 primary tags (PT-101, FT-102, LT-103, XV-104) with signal types, illustrative ranges, and document links.',
    },
    purpose: {
      vi: 'Quản lý danh mục tag thống nhất xuyên suốt các tài liệu kỹ thuật hạ nguồn.',
      en: 'Maintains a unified tag register across downstream engineering deliverables.',
    },
    relatedDocumentIds: ['ES-01', 'ES-03', 'ES-04', 'ES-05', 'ES-06', 'ES-07', 'ES-08'],
    availableFormats: ['HTML', 'CSV', 'XLSX'],
    relatedServiceSlugs: ['instrumentation-control', 'engineering-outsourcing'],
  },
  {
    id: 'ES-03',
    documentNumber: 'HL-DEMO-WTP-001-IOL-001',
    title: {
      vi: 'Danh mục tín hiệu vào/ra',
      en: 'I/O List',
    },
    revision: 'R01',
    status: 'ILLUSTRATIVE SAMPLE',
    drawingStatus: 'NOT FOR CONSTRUCTION',
    discipline: DISCIPLINE_IC,
    role: 'source_input',
    anchor: 'io-list',
    description: {
      vi: 'Danh mục 6 điểm tín hiệu logic (3 AI, 0 AO, 2 DI, 1 DO) kết nối về PLC-01 với mã kênh tham chiếu minh họa.',
      en: 'Register of 6 logical signals (3 AI, 0 AO, 2 DI, 1 DO) mapped to PLC-01 using illustrative channel references.',
    },
    purpose: {
      vi: 'Làm cơ sở đối chiếu tín hiệu, dải quy đổi và phân bổ kênh giữa I&C và PLC.',
      en: 'Provides the cross-check basis for signal counts, scaling ranges, and channel allocation between I&C and PLC.',
    },
    relatedDocumentIds: ['ES-01', 'ES-02', 'ES-04', 'ES-05', 'ES-06', 'ES-07', 'ES-08'],
    availableFormats: ['HTML', 'CSV', 'XLSX'],
    relatedServiceSlugs: ['instrumentation-control', 'industrial-automation', 'engineering-outsourcing'],
  },
  {
    id: 'ES-04',
    documentNumber: 'HL-DEMO-WTP-001-DS-001',
    title: {
      vi: 'Phiếu thông số kỹ thuật thiết bị đo',
      en: 'Instrument Datasheet',
    },
    revision: 'R01',
    status: 'ILLUSTRATIVE SAMPLE',
    drawingStatus: 'NOT FOR CONSTRUCTION',
    discipline: DISCIPLINE_IC,
    role: 'source_input',
    anchor: 'instrument-datasheet',
    description: {
      vi: 'Cấu trúc phiếu đặc tả kỹ thuật mẫu cho cảm biến áp suất PT-101 gồm 6 nhóm A–F, phân tách rõ giá trị mẫu và hạng mục TBC.',
      en: 'Structured sample specification sheet for pressure transmitter PT-101 across groups A–F, separating sample values from TBC fields.',
    },
    purpose: {
      vi: 'Minh họa cách quản lý điều kiện quá trình, dải đo và thông tin cần xác nhận trước khi mua sắm.',
      en: 'Demonstrates tracking of process conditions, measuring ranges, and open clarifications prior to procurement.',
    },
    relatedDocumentIds: ['ES-01', 'ES-02', 'ES-03', 'ES-05', 'ES-08'],
    availableFormats: ['HTML', 'PDF', 'XLSX'],
    relatedServiceSlugs: ['instrumentation-control', 'engineering-outsourcing'],
  },
  {
    id: 'ES-05',
    documentNumber: 'HL-DEMO-WTP-001-LD-001',
    title: {
      vi: 'Sơ đồ vòng đo',
      en: 'Instrument Loop Diagram',
    },
    revision: 'R01',
    status: 'ILLUSTRATIVE SAMPLE',
    drawingStatus: 'NOT FOR CONSTRUCTION',
    discipline: DISCIPLINE_IC,
    role: 'source_input',
    anchor: 'loop-diagram',
    description: {
      vi: 'Đường đi tín hiệu logic của vòng đo PT-101 từ hiện trường qua JB-101 đến PLC-01/AI-01 và hiển thị HMI-PT101.',
      en: 'Logical signal path for PT-101 from field through JB-101 to PLC-01/AI-01 and HMI-PT101 display.',
    },
    purpose: {
      vi: 'Minh họa mối liên kết giữa tag, cáp, hộp nối, kênh I/O và bảng quy đổi tuyến tính 4–20 mA.',
      en: 'Illustrates traceability across tag, cables, junction box, I/O channel, and linear 4–20 mA scaling.',
    },
    relatedDocumentIds: ['ES-01', 'ES-02', 'ES-03', 'ES-04', 'ES-06', 'ES-07', 'ES-08'],
    availableFormats: ['HTML', 'PDF', 'DWG'],
    relatedServiceSlugs: ['instrumentation-control', 'commissioning-troubleshooting'],
  },
  {
    id: 'ES-06',
    documentNumber: 'HL-DEMO-WTP-001-CS-001',
    title: {
      vi: 'Danh mục cáp',
      en: 'Cable Schedule',
    },
    revision: 'R01',
    status: 'ILLUSTRATIVE SAMPLE',
    drawingStatus: 'NOT FOR CONSTRUCTION',
    discipline: DISCIPLINE_IC,
    role: 'source_input',
    anchor: 'cable-schedule',
    description: {
      vi: 'Danh mục 5 mã tham chiếu cáp logic (CBL-PT101-01, CBL-FT102-01, CBL-LT103-01, CBL-XV104-01, CBL-JB101-01).',
      en: 'Register of 5 logical cable references (CBL-PT101-01, CBL-FT102-01, CBL-LT103-01, CBL-XV104-01, CBL-JB101-01).',
    },
    purpose: {
      vi: 'Liên kết logic giữa thiết bị hiện trường, hộp nối JB-101 và hệ thống PLC-01 mà không định cỡ hay bố trí tuyến vật lý.',
      en: 'Tracks logical associations across field instruments, JB-101, and PLC-01 without physical sizing or routing.',
    },
    relatedDocumentIds: ['ES-02', 'ES-03', 'ES-05', 'ES-07', 'ES-08'],
    availableFormats: ['HTML', 'CSV', 'XLSX'],
    relatedServiceSlugs: ['instrumentation-control', 'engineering-outsourcing'],
  },
  {
    id: 'ES-07',
    documentNumber: 'HL-DEMO-WTP-001-JBS-001',
    title: {
      vi: 'Bảng phân bổ đấu nối hộp nối',
      en: 'Junction Box Schedule',
    },
    revision: 'R01',
    status: 'ILLUSTRATIVE SAMPLE',
    drawingStatus: 'NOT FOR CONSTRUCTION',
    discipline: DISCIPLINE_IC,
    role: 'source_input',
    anchor: 'junction-box-schedule',
    description: {
      vi: 'Bảng phân bổ tham chiếu logic cho 6 tín hiệu đi qua hộp nối minh họa JB-101.',
      en: 'Logical termination allocation schedule for the 6 signals routed through illustrative junction box JB-101.',
    },
    purpose: {
      vi: 'Đảm bảo khả năng truy xuất cáp đến, cáp đi và kênh PLC đích cho từng tín hiệu.',
      en: 'Ensures end-to-end traceability of incoming cable, outgoing cable, and destination PLC channel per signal.',
    },
    relatedDocumentIds: ['ES-02', 'ES-03', 'ES-05', 'ES-06', 'ES-08'],
    availableFormats: ['HTML', 'CSV', 'XLSX'],
    relatedServiceSlugs: ['instrumentation-control', 'engineering-outsourcing'],
  },
  {
    id: 'ES-08',
    documentNumber: 'HL-DEMO-WTP-001-DR-001',
    title: {
      vi: 'Danh mục sai lệch hồ sơ kỹ thuật',
      en: 'Engineering Discrepancy Register',
    },
    revision: 'R01',
    status: 'ILLUSTRATIVE SAMPLE',
    drawingStatus: 'NOT FOR CONSTRUCTION',
    discipline: DISCIPLINE_IC,
    role: 'review_output',
    anchor: 'discrepancy-register',
    description: {
      vi: 'Nhật ký ghi nhận 5 sai lệch giả lập (DR-001..DR-005) phát hiện khi đối chiếu bộ hồ sơ đầu vào AS_RECEIVED_SAMPLE.',
      en: 'Log of 5 illustrative discrepancies (DR-001..DR-005) detected when reconciling the AS_RECEIVED_SAMPLE input package.',
    },
    purpose: {
      vi: 'Theo dõi bằng chứng sai lệch, tác động tiềm ẩn, đề xuất xử lý và trạng thái đối chiếu sang R01.',
      en: 'Tracks discrepancy evidence, potential impact, recommended action, and illustrative reconciliation status in R01.',
    },
    relatedDocumentIds: ['ES-01', 'ES-02', 'ES-03', 'ES-04', 'ES-05', 'ES-06', 'ES-09'],
    availableFormats: ['HTML', 'CSV', 'XLSX'],
    relatedServiceSlugs: ['engineering-outsourcing', 'instrumentation-control'],
  },
  {
    id: 'ES-09',
    documentNumber: 'HL-DEMO-WTP-001-ER-001',
    title: {
      vi: 'Báo cáo rà soát hồ sơ kỹ thuật',
      en: 'Engineering Review Report',
    },
    revision: 'R01',
    status: 'ILLUSTRATIVE SAMPLE',
    drawingStatus: 'NOT FOR CONSTRUCTION',
    discipline: DISCIPLINE_IC,
    role: 'review_output',
    anchor: 'engineering-review-report',
    description: {
      vi: 'Báo cáo tổng hợp phạm vi rà soát, thống kê tài liệu/I/O, kết quả phát hiện sai lệch và giới hạn kỹ thuật của bộ mẫu.',
      en: 'Summary report capturing review scope, document/I/O counts, discrepancy outcomes, and engineering limitations.',
    },
    purpose: {
      vi: 'Tổng kết minh bạch phương pháp kiểm tra chéo hồ sơ I&C và các hạng mục cần chủ đầu tư/đội dự án xác nhận.',
      en: 'Summarizes I&C cross-checking methodology and open clarifications requiring project team confirmation.',
    },
    relatedDocumentIds: ['ES-01', 'ES-02', 'ES-03', 'ES-04', 'ES-05', 'ES-06', 'ES-07', 'ES-08'],
    availableFormats: ['HTML', 'PDF'],
    relatedServiceSlugs: ['engineering-outsourcing', 'instrumentation-control'],
  },
];
