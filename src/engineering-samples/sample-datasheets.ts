import type { InstrumentDatasheet } from './types';

/**
 * Structured sample datasheet for PT-101 (HL-DEMO-WTP-001-DS-001).
 *
 * Strictly separates:
 * - Defined sample values (e.g., Process Water, 0–10 bar measuring range, 4–20 mA, AI-01).
 * - To be confirmed (TBC) engineering parameters (design/operating pressure & temperature,
 *   measurement reference gauge/absolute, accuracy, materials, hazardous area, brand/model).
 *
 * Note: Measuring range (0–10 bar) does NOT imply design pressure or barg/bara basis.
 */
export const PT101_DATASHEET: InstrumentDatasheet = {
  documentId: 'ES-04',
  documentNumber: 'HL-DEMO-WTP-001-DS-001',
  revision: 'R01',
  status: 'ILLUSTRATIVE SAMPLE',
  tag: 'PT-101',
  measuringRange: {
    lower: 0,
    upper: 10,
    unit: 'bar',
    basis: 'defined_sample',
  },
  outputSignal: '4–20 mA',
  systemId: 'PLC-01',
  signalId: 'PT101_PV',
  channelReference: 'AI-01',
  groups: [
    {
      groupCode: 'A',
      title: { vi: 'Thông tin chung', en: 'General Information' },
      fields: [
        {
          key: 'tagNumber',
          label: { vi: 'Mã thiết bị (Tag No.)', en: 'Tag Number' },
          valueKind: 'defined_sample',
          value: 'PT-101',
        },
        {
          key: 'serviceDescription',
          label: { vi: 'Chức năng đo / Dịch vụ', en: 'Service Description' },
          valueKind: 'defined_sample',
          value: 'Process Water Pump Discharge Pressure',
        },
        {
          key: 'instrumentType',
          label: { vi: 'Loại thiết bị', en: 'Instrument Type' },
          valueKind: 'defined_sample',
          value: 'Pressure Transmitter',
        },
        {
          key: 'pidReference',
          label: { vi: 'Tham chiếu P&ID', en: 'P&ID Reference' },
          valueKind: 'defined_sample',
          value: 'HL-DEMO-WTP-001-PID-001',
        },
        {
          key: 'projectReference',
          label: { vi: 'Mã dự án minh họa', en: 'Project Reference' },
          valueKind: 'defined_sample',
          value: 'HL-DEMO-WTP-001',
        },
      ],
    },
    {
      groupCode: 'B',
      title: { vi: 'Điều kiện quá trình', en: 'Process Conditions' },
      fields: [
        {
          key: 'processFluid',
          label: { vi: 'Lưu chất', en: 'Process Fluid' },
          valueKind: 'defined_sample',
          value: 'Process Water',
        },
        {
          key: 'operatingPressure',
          label: { vi: 'Áp suất làm việc', en: 'Operating Pressure' },
          valueKind: 'to_be_confirmed',
          value: null,
        },
        {
          key: 'designPressure',
          label: { vi: 'Áp suất thiết kế', en: 'Design Pressure' },
          valueKind: 'to_be_confirmed',
          value: null,
          note: {
            vi: 'Không suy diễn áp suất thiết kế từ dải đo 0–10 bar.',
            en: 'Design pressure must not be inferred from the 0–10 bar measuring range.',
          },
        },
        {
          key: 'operatingTemperature',
          label: { vi: 'Nhiệt độ làm việc', en: 'Operating Temperature' },
          valueKind: 'to_be_confirmed',
          value: null,
        },
        {
          key: 'designTemperature',
          label: { vi: 'Nhiệt độ thiết kế', en: 'Design Temperature' },
          valueKind: 'to_be_confirmed',
          value: null,
        },
      ],
    },
    {
      groupCode: 'C',
      title: { vi: 'Dữ liệu đo lường', en: 'Measuring Data' },
      fields: [
        {
          key: 'lowerRangeValue',
          label: { vi: 'Giá trị cận dưới (LRV)', en: 'Lower Range Value' },
          valueKind: 'defined_sample',
          value: 0,
          unit: 'bar',
        },
        {
          key: 'upperRangeValue',
          label: { vi: 'Giá trị cận trên (URV)', en: 'Upper Range Value' },
          valueKind: 'defined_sample',
          value: 10,
          unit: 'bar',
        },
        {
          key: 'engineeringUnit',
          label: { vi: 'Đơn vị kỹ thuật', en: 'Engineering Unit' },
          valueKind: 'defined_sample',
          value: 'bar',
        },
        {
          key: 'accuracyRequirement',
          label: { vi: 'Yêu cầu độ chính xác', en: 'Accuracy Requirement' },
          valueKind: 'to_be_confirmed',
          value: null,
        },
        {
          key: 'measurementReference',
          label: { vi: 'Cơ sở đo (Gauge / Absolute)', en: 'Measurement Reference' },
          valueKind: 'to_be_confirmed',
          value: null,
          note: {
            vi: 'Chưa gán barg hoặc bara cho đến khi xác nhận cơ sở đo.',
            en: 'Neither barg nor bara is assigned pending measurement reference confirmation.',
          },
        },
      ],
    },
    {
      groupCode: 'D',
      title: { vi: 'Giao tiếp điện và tín hiệu', en: 'Electrical & Signal Interface' },
      fields: [
        {
          key: 'outputSignal',
          label: { vi: 'Tín hiệu đầu ra', en: 'Output' },
          valueKind: 'defined_sample',
          value: '4–20 mA',
        },
        {
          key: 'controlSystem',
          label: { vi: 'Hệ thống điều khiển', en: 'Control System' },
          valueKind: 'defined_sample',
          value: 'PLC-01',
        },
        {
          key: 'signalReference',
          label: { vi: 'Mã tham chiếu tín hiệu', en: 'Signal Reference' },
          valueKind: 'defined_sample',
          value: 'PT101_PV',
        },
        {
          key: 'channelReference',
          label: { vi: 'Mã kênh logic', en: 'Channel Reference' },
          valueKind: 'defined_sample',
          value: 'AI-01',
        },
        {
          key: 'supplyRequirements',
          label: { vi: 'Yêu cầu nguồn cấp', en: 'Supply Requirements' },
          valueKind: 'to_be_confirmed',
          value: null,
        },
      ],
    },
    {
      groupCode: 'E',
      title: { vi: 'Yêu cầu cơ khí', en: 'Mechanical Requirements' },
      fields: [
        {
          key: 'processConnection',
          label: { vi: 'Kết nối quá trình', en: 'Process Connection' },
          valueKind: 'to_be_confirmed',
          value: null,
        },
        {
          key: 'wettedMaterial',
          label: { vi: 'Vật liệu tiếp xúc lưu chất', en: 'Wetted Material' },
          valueKind: 'to_be_confirmed',
          value: null,
        },
        {
          key: 'enclosureRating',
          label: { vi: 'Cấp bảo vệ vỏ (IP/NEMA)', en: 'Enclosure Rating' },
          valueKind: 'to_be_confirmed',
          value: null,
        },
        {
          key: 'mountingArrangement',
          label: { vi: 'Bố trí lắp đặt', en: 'Mounting Arrangement' },
          valueKind: 'to_be_confirmed',
          value: null,
        },
      ],
    },
    {
      groupCode: 'F',
      title: { vi: 'Yêu cầu bổ sung', en: 'Additional Requirements' },
      fields: [
        {
          key: 'hazardousAreaClassification',
          label: { vi: 'Phân vùng khu vực nguy hiểm', en: 'Hazardous Area Classification' },
          valueKind: 'to_be_confirmed',
          value: null,
        },
        {
          key: 'calibrationRequirement',
          label: { vi: 'Yêu cầu hiệu chuẩn', en: 'Calibration Requirement' },
          valueKind: 'to_be_confirmed',
          value: null,
        },
        {
          key: 'manufacturer',
          label: { vi: 'Hãng sản xuất', en: 'Manufacturer' },
          valueKind: 'to_be_confirmed',
          value: null,
        },
        {
          key: 'model',
          label: { vi: 'Mã model', en: 'Model' },
          valueKind: 'to_be_confirmed',
          value: null,
        },
        {
          key: 'additionalCertification',
          label: { vi: 'Chứng nhận bổ sung', en: 'Additional Certification' },
          valueKind: 'to_be_confirmed',
          value: null,
        },
      ],
    },
  ],
  notes: {
    vi: 'Phiếu đặc tả mẫu dùng để minh họa cấu trúc dữ liệu; các trường TBC phải được xác nhận trước khi phát hành hồ sơ mua sắm hoặc thiết kế chi tiết.',
    en: 'Sample datasheet structure for methodology demonstration; TBC fields must be confirmed prior to procurement or detailed design.',
  },
};

export const INSTRUMENT_DATASHEETS: readonly InstrumentDatasheet[] = [PT101_DATASHEET];
