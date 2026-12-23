import type { BilingualText, ServiceSlug } from '../services/types';
import type { RfqIntent } from '../utils/contactForm';

export type CapabilityDiagramType =
  | 'instrument-index'
  | 'instrument-loop'
  | 'automation-architecture'
  | 'control-panel'
  | 'environmental-monitoring'
  | 'commissioning-checklist';

export interface EngineeringCapability {
  id: string;
  order: number;
  title: BilingualText;
  description: BilingualText;
  deliverables: readonly [string, string, string];
  diagramType: CapabilityDiagramType;
  serviceSlug: ServiceSlug;
  rfqIntent: RfqIntent;
}

/**
 * Lightweight, bilingual engineering capabilities and deliverables dataset
 * (Phase 12C.1).
 *
 * Intentionally decoupled from `PROJECT_RECORDS`, legacy project records,
 * and the knowledge article catalog. Describes core engineering scope and
 * expected deliverables only—no unverified project claims, client names,
 * certifications, or performance figures.
 */
export const ENGINEERING_CAPABILITIES: readonly EngineeringCapability[] = [
  {
    id: 'instrument-index-datasheet',
    order: 1,
    title: {
      vi: 'Instrument Index & Datasheet',
      en: 'Instrument Index & Datasheets',
    },
    description: {
      vi: 'Xây dựng danh mục thiết bị đo, bảng thông số kỹ thuật và tài liệu đặc tính nhất quán theo dữ liệu công nghệ phục vụ thiết kế và mua sắm.',
      en: 'Structured instrument registers, technical datasheets, and specification documents aligned with process data for engineering and procurement.',
    },
    deliverables: [
      'Instrument Index',
      'Instrument Datasheet',
      'Instrument Specification',
    ],
    diagramType: 'instrument-index',
    serviceSlug: 'engineering-outsourcing',
    rfqIntent: 'sample',
  },
  {
    id: 'pid-loop-diagram',
    order: 2,
    title: {
      vi: 'P&ID & Sơ đồ vòng điều khiển',
      en: 'P&ID & Loop Diagrams',
    },
    description: {
      vi: 'Rà soát sơ đồ công nghệ P&ID, thiết lập sơ đồ vòng đo điều khiển và bảng phân phối cáp đảm bảo truy xuất tín hiệu từ hiện trường đến hệ điều khiển.',
      en: 'P&ID markup review, control loop diagrams, and cable schedules supporting clear signal traceability from field instruments to control systems.',
    },
    deliverables: [
      'P&ID Review',
      'Loop Diagram',
      'Cable Schedule',
    ],
    diagramType: 'instrument-loop',
    serviceSlug: 'instrumentation-control',
    rfqIntent: 'consultation',
  },
  {
    id: 'plc-scada-integration',
    order: 3,
    title: {
      vi: 'Tích hợp PLC / SCADA',
      en: 'PLC / SCADA Integration',
    },
    description: {
      vi: 'Lập trình logic điều khiển PLC, cấu hình giao diện giám sát HMI/SCADA và chuẩn hóa danh sách I/O, cảnh báo theo yêu cầu vận hành công nghiệp.',
      en: 'PLC control logic programming, HMI/SCADA screen configuration, and structured I/O and alarm lists tailored to industrial operating requirements.',
    },
    deliverables: [
      'PLC Programming',
      'HMI / SCADA Configuration',
      'I/O & Alarm List',
    ],
    diagramType: 'automation-architecture',
    serviceSlug: 'industrial-automation',
    rfqIntent: 'quote',
  },
  {
    id: 'electrical-control-panel-engineering',
    order: 4,
    title: {
      vi: 'Thiết kế điện & Tủ điều khiển',
      en: 'Electrical & Control Panel Engineering',
    },
    description: {
      vi: 'Thiết kế sơ đồ đơn tuyến, sơ đồ nguyên lý điều khiển và bố trí thiết bị trong tủ điện công nghiệp rõ ràng cho gia công, lắp đặt và bảo trì.',
      en: 'Single line diagrams, control schematics, and panel layouts prepared for clear cabinet fabrication, installation, and maintenance.',
    },
    deliverables: [
      'Single Line Diagram',
      'Control Schematic',
      'Panel Layout',
    ],
    diagramType: 'control-panel',
    serviceSlug: 'industrial-electrical',
    rfqIntent: 'quote',
  },
  {
    id: 'environmental-monitoring',
    order: 5,
    title: {
      vi: 'Quan trắc môi trường CEMS / WQMS',
      en: 'Environmental Monitoring — CEMS / WQMS',
    },
    description: {
      vi: 'Hỗ trợ tích hợp thiết bị phân tích, cấu hình bộ thu thập dữ liệu Data Logger và xây dựng kiến trúc trạm quan trắc khí thải, nước thải công nghiệp.',
      en: 'Analyzer signal integration, Data Logger configuration, and monitoring station architecture for industrial emissions (CEMS) and water quality (WQMS) systems.',
    },
    deliverables: [
      'Analyzer Integration',
      'Data Logger Configuration',
      'Monitoring Architecture',
    ],
    diagramType: 'environmental-monitoring',
    serviceSlug: 'environmental-monitoring',
    rfqIntent: 'consultation',
  },
  {
    id: 'testing-commissioning',
    order: 6,
    title: {
      vi: 'Kiểm tra & Chạy thử hệ thống',
      en: 'Testing & Commissioning',
    },
    description: {
      vi: 'Thực hiện kiểm tra vòng đo, thử nghiệm chức năng hệ thống và lập báo cáo chạy thử phục vụ rà soát kỹ thuật và bàn giao vận hành.',
      en: 'Systematic loop checking, functional testing, and commissioning documentation supporting technical verification and operational handover.',
    },
    deliverables: [
      'Loop Check',
      'Functional Test',
      'Commissioning Report',
    ],
    diagramType: 'commissioning-checklist',
    serviceSlug: 'commissioning-troubleshooting',
    rfqIntent: 'consultation',
  },
];
