import { isSafeLocalAssetPath } from './video';
import type {
  KnowledgeArticleCardData,
  KnowledgeCategoryId,
  Lang,
} from './types';

export type TechnicalCoverFamily =
  | 'pressure-transmitter'
  | 'temperature-sensor'
  | 'loop-4-20ma'
  | 'flowmeter'
  | 'radar-level'
  | 'ultrasonic-level'
  | 'control-valve'
  | 'plc-network'
  | 'industrial-comm'
  | 'electrical-panel'
  | 'instrument-index'
  | 'engineering-doc'
  | 'pid-diagram'
  | 'cable-jbox'
  | 'commissioning-check'
  | 'energy-conversion'
  | 'signal-analysis';

export type CoverSurfaceTone =
  | 'graphite'
  | 'forest'
  | 'slate'
  | 'teal'
  | 'blueprint';

export interface CoverSurfacePalette {
  bg: string;
  bgEnd: string;
  grid: string;
  gridMajor: string;
  border: string;
  accent: string;
  secondary: string;
  muted: string;
  panel: string;
  label: string;
}

export const COVER_SURFACE_PALETTES: Record<CoverSurfaceTone, CoverSurfacePalette> = {
  graphite: {
    bg: '#0E1716',
    bgEnd: '#142422',
    grid: '#1A2D2A',
    gridMajor: '#24403B',
    border: '#315C52',
    accent: '#55E6C1',
    secondary: '#7DE2D1',
    muted: '#6C948A',
    panel: '#122220',
    label: '#E5F7F2',
  },
  forest: {
    bg: '#0D221D',
    bgEnd: '#12332B',
    grid: '#17362E',
    gridMajor: '#224C41',
    border: '#377061',
    accent: '#63EBC7',
    secondary: '#93E6D4',
    muted: '#7CA89C',
    panel: '#112D26',
    label: '#EAFBF6',
  },
  slate: {
    bg: '#121B20',
    bgEnd: '#1A272E',
    grid: '#1E2C34',
    gridMajor: '#2A3F4B',
    border: '#3C5E6B',
    accent: '#5FDAC8',
    secondary: '#8CCFE0',
    muted: '#7A99A5',
    panel: '#17232A',
    label: '#E8F3F5',
  },
  teal: {
    bg: '#0E2022',
    bgEnd: '#143033',
    grid: '#163033',
    gridMajor: '#21454A',
    border: '#336C72',
    accent: '#55E6C1',
    secondary: '#7AD9E8',
    muted: '#74A1A8',
    panel: '#122A2E',
    label: '#E6F8FA',
  },
  blueprint: {
    bg: '#101F29',
    bgEnd: '#162C3A',
    grid: '#1A3140',
    gridMajor: '#244459',
    border: '#376784',
    accent: '#69E4D2',
    secondary: '#95D2F2',
    muted: '#7EA5BE',
    panel: '#132633',
    label: '#EAF4FA',
  },
};

export interface CoverMeta {
  family: TechnicalCoverFamily;
  badgeLabel: Record<Lang, string>;
  schematicCode: string;
  tone: CoverSurfaceTone;
}

const COVER_LABELS: Record<
  TechnicalCoverFamily,
  { badgeLabel: Record<Lang, string>; schematicCode: string; tone: CoverSurfaceTone }
> = {
  'pressure-transmitter': {
    badgeLabel: { vi: 'Áp suất & Chênh áp', en: 'Pressure & DP' },
    schematicCode: 'DP · PT',
    tone: 'graphite',
  },
  'temperature-sensor': {
    badgeLabel: { vi: 'Đo nhiệt độ RTD / TC', en: 'Temperature RTD / TC' },
    schematicCode: 'TE · TT',
    tone: 'slate',
  },
  'loop-4-20ma': {
    badgeLabel: { vi: 'Vòng lặp tín hiệu 4–20 mA', en: '4–20 mA Signal Loop' },
    schematicCode: 'I-LOOP',
    tone: 'forest',
  },
  flowmeter: {
    badgeLabel: { vi: 'Đo lưu lượng công nghiệp', en: 'Flow Measurement' },
    schematicCode: 'FE · FT',
    tone: 'teal',
  },
  'radar-level': {
    badgeLabel: { vi: 'Đo mức Radar / GWR', en: 'Radar / GWR Level' },
    schematicCode: 'LT · GWR',
    tone: 'blueprint',
  },
  'ultrasonic-level': {
    badgeLabel: { vi: 'Đo mức siêu âm', en: 'Ultrasonic Level' },
    schematicCode: 'LT · US',
    tone: 'slate',
  },
  'control-valve': {
    badgeLabel: { vi: 'Van điều khiển & Actuator', en: 'Control Valve & Actuator' },
    schematicCode: 'CV · FV',
    tone: 'forest',
  },
  'plc-network': {
    badgeLabel: { vi: 'PLC & Tự động hóa', en: 'PLC & Automation' },
    schematicCode: 'PLC · I/O',
    tone: 'graphite',
  },
  'industrial-comm': {
    badgeLabel: { vi: 'Truyền thông công nghiệp', en: 'Industrial Network' },
    schematicCode: 'ETH · MB',
    tone: 'blueprint',
  },
  'electrical-panel': {
    badgeLabel: { vi: 'Điện công nghiệp & Tủ MCC', en: 'Industrial Electrical' },
    schematicCode: 'MCC · BUS',
    tone: 'slate',
  },
  'instrument-index': {
    badgeLabel: { vi: 'Instrument Index & I/O List', en: 'Instrument Index & I/O' },
    schematicCode: 'TAG · I/O',
    tone: 'blueprint',
  },
  'engineering-doc': {
    badgeLabel: { vi: 'Hồ sơ & Đặc tính kỹ thuật', en: 'Engineering Specs & Docs' },
    schematicCode: 'SPEC · DS',
    tone: 'slate',
  },
  'pid-diagram': {
    badgeLabel: { vi: 'P&ID & Ma trận liên động', en: 'P&ID & Cause-Effect' },
    schematicCode: 'P&ID · CE',
    tone: 'teal',
  },
  'cable-jbox': {
    badgeLabel: { vi: 'Cáp tín hiệu & Đấu nối JB', en: 'Cable Schedule & JB' },
    schematicCode: 'JB · SHLD',
    tone: 'graphite',
  },
  'commissioning-check': {
    badgeLabel: { vi: 'Chạy thử & Kiểm tra Loop', en: 'Commissioning & Loop Check' },
    schematicCode: 'SAT · CHK',
    tone: 'forest',
  },
  'energy-conversion': {
    badgeLabel: { vi: 'Năng lượng & Môi trường', en: 'Energy & Environment' },
    schematicCode: 'PV · H2',
    tone: 'teal',
  },
  'signal-analysis': {
    badgeLabel: { vi: 'Phân tích tín hiệu & HART', en: 'Signal Analysis & HART' },
    schematicCode: 'HART · AI',
    tone: 'blueprint',
  },
};

function fold(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase();
}

/**
 * Resolves an original lightweight technical cover family from actual topic metadata
 * (slug, title, category) without relying on internal editorial IDs.
 */
export function resolveTechnicalCover(input: {
  slug: string;
  title: string;
  category: KnowledgeCategoryId;
}): CoverMeta {
  const hay = fold(`${input.slug.replace(/-/g, ' ')} ${input.title}`);

  let family: TechnicalCoverFamily;

  if (
    hay.includes('hydrogen') ||
    hay.includes('mat troi') ||
    hay.includes('solar') ||
    hay.includes('cems') ||
    hay.includes('wqms') ||
    input.category === 'energy-efficiency' ||
    input.category === 'environmental-monitoring'
  ) {
    family = 'energy-conversion';
  } else if (hay.includes('control valve') || hay.includes('van dieu khien') || hay.includes('actuator')) {
    family = 'control-valve';
  } else if (
    hay.includes('guided wave') ||
    hay.includes('gwr') ||
    (hay.includes('radar') && !hay.includes('ultrasonic') && !hay.includes('sieu am'))
  ) {
    family = 'radar-level';
  } else if (hay.includes('ultrasonic') || hay.includes('sieu am')) {
    family = 'ultrasonic-level';
  } else if (hay.includes('radar') && (hay.includes('ultrasonic') || hay.includes('sieu am'))) {
    family = 'radar-level';
  } else if (hay.includes('level transmitter') || hay.includes('do muc')) {
    family = 'radar-level';
  } else if (
    hay.includes('vortex') ||
    hay.includes('flowmeter') ||
    hay.includes('luu luong') ||
    hay.includes('dien tu')
  ) {
    family = 'flowmeter';
  } else if (
    hay.includes('temperature') ||
    hay.includes('nhiet do') ||
    hay.includes('rtd') ||
    hay.includes('thermocouple') ||
    hay.includes('pt100')
  ) {
    family = 'temperature-sensor';
  } else if (
    hay.includes('chenh ap') ||
    hay.includes('differential pressure') ||
    hay.includes(' dp ') ||
    hay.includes('ap suat') ||
    hay.includes('pressure')
  ) {
    family = 'pressure-transmitter';
  } else if (
    hay.includes('commissioning') ||
    hay.includes('loop check') ||
    hay.includes('xac nhan loop') ||
    hay.includes('troubleshoot') ||
    hay.includes('xu ly su co') ||
    hay.includes('chay thu') ||
    hay.includes('su co') ||
    hay.includes('startup')
  ) {
    family = 'commissioning-check';
  } else if (
    hay.includes('rj45') ||
    hay.includes('modbus') ||
    hay.includes('profinet') ||
    hay.includes('ethernet') ||
    hay.includes('truyen thong') ||
    hay.includes('industrial network')
  ) {
    family = 'industrial-comm';
  } else if (
    hay.includes('cable schedule') ||
    hay.includes('tuyen cap') ||
    hay.includes('shield') ||
    hay.includes('nhieu tin hieu')
  ) {
    family = 'cable-jbox';
  } else if (
    hay.includes('loop diagram') ||
    hay.includes('truyen duoc bao xa') ||
    hay.includes('how far') ||
    hay.includes('4-20') ||
    hay.includes('4–20')
  ) {
    family = 'loop-4-20ma';
  } else if (
    hay.includes('instrument index') ||
    hay.includes('i/o list') ||
    hay.includes('io list')
  ) {
    family = 'instrument-index';
  } else if (
    hay.includes('cause') ||
    hay.includes('p&id') ||
    hay.includes('p id') ||
    hay.includes('p-id')
  ) {
    family = 'pid-diagram';
  } else if (
    hay.includes('instrument specification') ||
    hay.includes('instrument datasheet') ||
    hay.includes('instrument selection') ||
    hay.includes('ho so thiet ke') ||
    hay.includes('deliverables')
  ) {
    family = 'engineering-doc';
  } else if (
    hay.includes('hart') ||
    hay.includes('0-10') ||
    hay.includes('0–10') ||
    hay.includes('signal presence')
  ) {
    family = 'signal-analysis';
  } else if (
    hay.includes('electrical') ||
    hay.includes('mcc') ||
    hay.includes('busbar') ||
    hay.includes('tu dien') ||
    input.category === 'industrial-electrical'
  ) {
    family = 'electrical-panel';
  } else if (
    hay.includes('plc') ||
    hay.includes('scada') ||
    hay.includes('cam bien') ||
    input.category === 'plc-scada' ||
    input.category === 'industrial-automation'
  ) {
    family = 'plc-network';
  } else if (input.category === 'engineering-practice') {
    family = 'engineering-doc';
  } else if (input.category === 'instrumentation') {
    family = 'pressure-transmitter';
  } else {
    family = 'signal-analysis';
  }

  return { family, ...COVER_LABELS[family] };
}

/**
 * Returns a verified local thumbnail URL only when present and safe.
 * Never returns decorative cover assets as verified video thumbnails.
 */
export function getVerifiedCardThumbnail(
  card: Pick<KnowledgeArticleCardData, 'image' | 'verifiedThumbnailUrl'>
): { src: string; alt: string } | null {
  if (card.image?.src && isSafeLocalAssetPath(card.image.src)) {
    return { src: card.image.src, alt: card.image.alt };
  }
  if (card.verifiedThumbnailUrl && isSafeLocalAssetPath(card.verifiedThumbnailUrl)) {
    return { src: card.verifiedThumbnailUrl, alt: '' };
  }
  return null;
}
