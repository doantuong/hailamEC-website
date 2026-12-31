import type { EquipmentRecord, LocalizedText, SampleProject } from './types';

export const SAMPLE_DISCLAIMER: LocalizedText = {
  vi: 'Hồ sơ minh họa được xây dựng nhằm giới thiệu phương pháp lập và rà soát tài liệu kỹ thuật của Hải Lam E&C. Dữ liệu được giả lập và không sử dụng cho thiết kế chi tiết, lựa chọn thiết bị, thi công hoặc vận hành.',
  en: 'Illustrative engineering documents prepared to demonstrate Hải Lam E&C’s documentation and review methodology. The data is simulated and is not intended for detailed design, equipment selection, construction or operation.',
};

export const SAMPLE_PROJECT: SampleProject = {
  projectCode: 'HL-DEMO-WTP-001',
  projectName: {
    vi: 'Hệ thống bơm và đo lường nước công nghệ',
    en: 'Process Water Pumping & Instrumentation System',
  },
  discipline: {
    vi: 'Đo lường & Điều khiển (I&C)',
    en: 'Instrumentation & Control',
  },
  revision: 'R01',
  documentStatus: 'ILLUSTRATIVE SAMPLE',
  drawingStatus: 'NOT FOR CONSTRUCTION',
  companyLegalName: 'Hải Lam Engineering & Construction',
  brandName: 'Hải Lam E&C',
  projectType: {
    vi: 'Hồ sơ minh họa kỹ thuật',
    en: 'Illustrative Engineering Demonstration',
  },
  disclaimer: SAMPLE_DISCLAIMER,
  assumptions: [
    {
      vi: 'Toàn bộ mã tag, dải đo FT-102 (0–100 m³/h) và LT-103 (0–5 m), mã cáp và mã kênh PLC chỉ mang tính minh họa giả định.',
      en: 'All tag numbers, FT-102 (0–100 m³/h) and LT-103 (0–5 m) ranges, cable IDs, and PLC channel references are illustrative assumptions.',
    },
    {
      vi: 'Dải đo PT-101 (0–10 bar) tách biệt hoàn toàn với áp suất thiết kế (design pressure) và áp suất làm việc (operating pressure) vốn ở trạng thái TBC.',
      en: 'PT-101 measuring range (0–10 bar) is distinct from design pressure and operating pressure, both of which remain TBC.',
    },
    {
      vi: 'Không bao gồm định cỡ cáp, chiều dài tuyến cáp, đấu nối vật lý chi tiết, bố trí nối đất/shield hoặc xác nhận an toàn khu vực nguy hiểm.',
      en: 'Excludes cable sizing, routing lengths, physical terminal wiring instructions, earthing/shielding arrangements, and hazardous-area suitability confirmation.',
    },
  ],
};

/**
 * 5 supporting equipment records (counted separately from the 4 primary instrument tags).
 */
export const EQUIPMENT_RECORDS: readonly EquipmentRecord[] = [
  {
    equipmentId: 'TK-101',
    name: {
      vi: 'Bồn chứa nước công nghệ',
      en: 'Process Water Storage Tank',
    },
    category: 'tank',
    description: {
      vi: 'Thiết bị công nghệ minh họa liên kết với cảm biến mức LT-103.',
      en: 'Illustrative process equipment associated with level transmitter LT-103.',
    },
    documentReferences: ['ES-01', 'ES-02'],
  },
  {
    equipmentId: 'P-101',
    name: {
      vi: 'Bơm nước công nghệ',
      en: 'Process Water Pump',
    },
    category: 'pump',
    description: {
      vi: 'Thiết bị công nghệ minh họa liên kết với cảm biến áp suất đầu đẩy PT-101.',
      en: 'Illustrative process equipment associated with discharge pressure transmitter PT-101.',
    },
    documentReferences: ['ES-01', 'ES-02', 'ES-04', 'ES-05'],
  },
  {
    equipmentId: 'JB-101',
    name: {
      vi: 'Hộp nối tín hiệu hiện trường',
      en: 'Field Junction Box',
    },
    category: 'junction_box',
    description: {
      vi: 'Hộp nối trung gian minh họa cho nhóm tín hiệu đo lường và điều khiển.',
      en: 'Illustrative field marshalling junction box for instrumentation and valve signals.',
    },
    documentReferences: ['ES-05', 'ES-06', 'ES-07'],
  },
  {
    equipmentId: 'PLC-01',
    name: {
      vi: 'Bộ điều khiển lập trình PLC',
      en: 'Programmable Logic Controller',
    },
    category: 'controller',
    description: {
      vi: 'Hệ thống điều khiển minh họa tiếp nhận các tín hiệu AI/DI/DO theo tham chiếu logic.',
      en: 'Illustrative control system receiving AI/DI/DO signals via logical channel references.',
    },
    documentReferences: ['ES-02', 'ES-03', 'ES-04', 'ES-05', 'ES-06', 'ES-07'],
  },
  {
    equipmentId: 'HMI-01',
    name: {
      vi: 'Giao diện người–máy HMI',
      en: 'Human Machine Interface',
    },
    category: 'hmi',
    description: {
      vi: 'Trạm hiển thị minh họa chứa đối tượng hiển thị áp suất HMI-PT101.',
      en: 'Illustrative operator display station hosting pressure display reference HMI-PT101.',
    },
    documentReferences: ['ES-05'],
  },
];
