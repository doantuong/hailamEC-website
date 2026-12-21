import type { KnowledgeCategory, KnowledgeCategoryId } from './types';

export const KNOWLEDGE_CATEGORIES: readonly KnowledgeCategory[] = [
  {
    id: 'industrial-electrical',
    order: '01',
    label: {
      vi: 'Điện công nghiệp',
      en: 'Industrial Electrical',
    },
    accentLabel: {
      vi: 'IEC · MCC · Tủ điện',
      en: 'IEC · MCC · Switchgear',
    },
    description: {
      vi: 'Thiết kế tủ điện điều khiển, hệ thống phân phối hạ thế, MCC và lựa chọn thiết bị đóng cắt.',
      en: 'Control panel engineering, low-voltage distribution, MCC assemblies, and switchgear selection.',
    },
  },
  {
    id: 'instrumentation',
    order: '02',
    label: {
      vi: 'Đo lường công nghiệp',
      en: 'Instrumentation',
    },
    accentLabel: {
      vi: 'I&C · 4–20 mA · HART',
      en: 'I&C · 4–20 mA · HART',
    },
    description: {
      vi: 'Vòng dòng tín hiệu 4–20 mA, hiệu chuẩn thiết bị đo, đấu nối cảm biến và kiểm tra vòng lặp.',
      en: '4–20 mA signal loops, instrument calibration, field wiring, and loop-checking practice.',
    },
  },
  {
    id: 'plc-scada',
    order: '03',
    label: {
      vi: 'PLC và SCADA',
      en: 'PLC & SCADA',
    },
    accentLabel: {
      vi: 'I/O · Logic · HMI',
      en: 'I/O · Logic · HMI',
    },
    description: {
      vi: 'Nguyên lý PLC, lựa chọn cấu hình I/O, truyền thông công nghiệp và kiến trúc giám sát SCADA.',
      en: 'PLC fundamentals, I/O sizing, industrial networking, and SCADA supervisory architecture.',
    },
  },
  {
    id: 'industrial-automation',
    order: '04',
    label: {
      vi: 'Tự động hóa công nghiệp',
      en: 'Industrial Automation',
    },
    accentLabel: {
      vi: 'DCS · VFD · Tích hợp',
      en: 'DCS · VFD · Integration',
    },
    description: {
      vi: 'Tích hợp dây chuyền sản xuất, điều khiển truyền động, phối hợp hệ thống và vận hành tự động.',
      en: 'Production line integration, drive control, system coordination, and automated plant operations.',
    },
  },
  {
    id: 'environmental-monitoring',
    order: '05',
    label: {
      vi: 'Quan trắc môi trường',
      en: 'Environmental Monitoring',
    },
    accentLabel: {
      vi: 'CEMS · WQMS · Data',
      en: 'CEMS · WQMS · Data',
    },
    description: {
      vi: 'Hệ thống quan trắc khí thải CEMS, quan trắc nước thải tự động WQMS và truyền dữ liệu.',
      en: 'Continuous emission monitoring (CEMS), automated wastewater monitoring (WQMS), and telemetry.',
    },
  },
  {
    id: 'energy-efficiency',
    order: '06',
    label: {
      vi: 'Hiệu quả năng lượng',
      en: 'Energy Efficiency',
    },
    accentLabel: {
      vi: 'EMS · Hệ số công suất',
      en: 'EMS · Power Factor',
    },
    description: {
      vi: 'Theo dõi tiêu thụ điện năng, tối ưu tổn thất đường dây và cải thiện hiệu suất vận hành thiết bị.',
      en: 'Energy metering, feeder loss reduction, and industrial equipment efficiency optimization.',
    },
  },
  {
    id: 'engineering-practice',
    order: '07',
    label: {
      vi: 'Thực hành kỹ thuật',
      en: 'Engineering Practice',
    },
    accentLabel: {
      vi: 'QA/QC · FAT/SAT',
      en: 'QA/QC · FAT/SAT',
    },
    description: {
      vi: 'Quy trình triển khai dự án, kiểm tra nghiệm thu nhà máy/hiện trường và quản lý hồ sơ kỹ thuật.',
      en: 'Project execution workflows, factory/site acceptance testing, and technical documentation practice.',
    },
  },
] as const;

export function getCategoryById(id: KnowledgeCategoryId): KnowledgeCategory {
  return (
    KNOWLEDGE_CATEGORIES.find((cat) => cat.id === id) ?? KNOWLEDGE_CATEGORIES[0]
  );
}
