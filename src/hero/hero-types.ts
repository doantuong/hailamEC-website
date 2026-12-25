export type HeroLang = 'vi' | 'en';

export type HeroServiceSlug =
  | 'instrumentation-control'
  | 'industrial-automation'
  | 'industrial-electrical'
  | 'environmental-monitoring'
  | 'engineering-outsourcing'
  | 'commissioning-troubleshooting';

export type HeroRfqIntent = 'consultation' | 'quote' | 'sample';

export interface HeroFocalPoint {
  desktop: string;
  mobile: string;
}

export interface HeroSlideDimensions {
  desktopWidth: number;
  desktopHeight: number;
  mobileWidth: number;
  mobileHeight: number;
}

export interface HeroSlideSpec {
  readonly id: string;
  readonly index: number;
  readonly code: string;
  readonly category: string;
  readonly navLabel: string;
  readonly title: Readonly<Record<HeroLang, string>>;
  readonly description: Readonly<Record<HeroLang, string>>;
  readonly alt: Readonly<Record<HeroLang, string>>;
  readonly service: HeroServiceSlug;
  readonly intent: HeroRfqIntent;
  readonly imageDesktop: string;
  readonly imageMobile: string;
  readonly focal: HeroFocalPoint;
  readonly dimensions: HeroSlideDimensions;
  readonly secondaryKind: 'anchor' | 'service';
}

export const HERO_AUTOPLAY_INTERVAL_MS = 3000;
export const HERO_CROSSFADE_DURATION_MS = 600;
export const HERO_LANG_SWITCH_STORAGE_KEY = 'hailam_hero_lang_switch_slide';
export const HERO_LANG_SWITCH_TTL_MS = 30000;

export const HERO_CTA_LABELS: Readonly<Record<HeroRfqIntent, Readonly<Record<HeroLang, string>>>> = {
  consultation: {
    vi: 'Trao đổi với kỹ sư',
    en: 'Talk to an Engineer',
  },
  quote: {
    vi: 'Yêu cầu báo giá',
    en: 'Request a Quote',
  },
  sample: {
    vi: 'Yêu cầu hồ sơ mẫu',
    en: 'Request Samples',
  },
};

export const HERO_SECONDARY_LABELS = {
  capabilities: {
    vi: 'Khám phá năng lực',
    en: 'Explore Capabilities',
  },
  service: {
    vi: 'Xem dịch vụ',
    en: 'View Service',
  },
} as const;

export const HERO_SLIDES: readonly HeroSlideSpec[] = [
  {
    id: 'slide-01',
    index: 0,
    code: '01',
    category: '01 / INSTRUMENTATION & CONTROL',
    navLabel: 'I&C',
    title: {
      vi: 'Đo lường & Điều khiển cho nhà máy công nghiệp',
      en: 'Instrumentation & Control for Industrial Plants',
    },
    description: {
      vi: 'Hải Lam E&C thiết kế, cung cấp thiết bị, tích hợp và chạy thử hệ thống đo lường, điều khiển và tự động hóa công nghiệp.',
      en: 'HAILAM E&C designs, supplies, integrates and commissions instrumentation, control and automation systems for industrial plants.',
    },
    alt: {
      vi: 'Thiết bị đo áp suất và van điều khiển lắp đặt trên đường ống công nghiệp',
      en: 'Industrial pressure transmitter and control valve mounted on process piping',
    },
    service: 'instrumentation-control',
    intent: 'consultation',
    imageDesktop: '/hero/01-instrumentation-control.webp',
    imageMobile: '/hero/01-instrumentation-control-mobile.webp',
    focal: { desktop: '82% 56%', mobile: '78% 52%' },
    dimensions: {
      desktopWidth: 2048,
      desktopHeight: 1152,
      mobileWidth: 960,
      mobileHeight: 540,
    },
    secondaryKind: 'anchor',
  },
  {
    id: 'slide-02',
    index: 1,
    code: '02',
    category: '02 / INDUSTRIAL AUTOMATION',
    navLabel: 'Automation',
    title: {
      vi: 'Tự động hóa PLC • HMI • SCADA • DCS',
      en: 'Industrial Automation PLC • HMI • SCADA • DCS',
    },
    description: {
      vi: 'Lập trình, tích hợp và nâng cấp hệ thống điều khiển, giám sát vận hành cho nhà máy.',
      en: 'Programming, integration and upgrades for plant control and monitoring systems.',
    },
    alt: {
      vi: 'Phòng điều khiển tự động hóa công nghiệp với màn hình SCADA và tủ điện PLC',
      en: 'Industrial automation control room with SCADA monitors and PLC cabinets',
    },
    service: 'industrial-automation',
    intent: 'consultation',
    imageDesktop: '/hero/02-industrial-automation.webp',
    imageMobile: '/hero/02-industrial-automation-mobile.webp',
    focal: { desktop: '91% 60%', mobile: '78% 56%' },
    dimensions: {
      desktopWidth: 2048,
      desktopHeight: 1152,
      mobileWidth: 960,
      mobileHeight: 540,
    },
    secondaryKind: 'service',
  },
  {
    id: 'slide-03',
    index: 2,
    code: '03',
    category: '03 / INDUSTRIAL ELECTRICAL',
    navLabel: 'Electrical',
    title: {
      vi: 'Giải pháp điện công nghiệp',
      en: 'Industrial Electrical Engineering',
    },
    description: {
      vi: 'Thiết kế hệ thống điện, tủ điều khiển và phân phối nguồn cho dây chuyền sản xuất.',
      en: 'Electrical system design, control panels and power distribution for production lines.',
    },
    alt: {
      vi: 'Hệ thống tủ điện phân phối và thang máng cáp trong phòng điện công nghiệp',
      en: 'Industrial switchgear cabinets and cable trays inside a plant electrical room',
    },
    service: 'industrial-electrical',
    intent: 'quote',
    imageDesktop: '/hero/03-industrial-electrical.webp',
    imageMobile: '/hero/03-industrial-electrical-mobile.webp',
    focal: { desktop: '72% 55%', mobile: '68% 52%' },
    dimensions: {
      desktopWidth: 2048,
      desktopHeight: 1152,
      mobileWidth: 960,
      mobileHeight: 540,
    },
    secondaryKind: 'service',
  },
  {
    id: 'slide-04',
    index: 3,
    code: '04',
    category: '04 / ENVIRONMENTAL MONITORING',
    navLabel: 'CEMS/WQMS',
    title: {
      vi: 'Quan trắc môi trường tự động và liên tục',
      en: 'Continuous Environmental Monitoring',
    },
    description: {
      vi: 'Tích hợp hệ thống quan trắc khí thải CEMS và nước thải WQMS, thu thập và truyền dữ liệu.',
      en: 'Continuous emissions and water quality monitoring with integrated data acquisition and transmission.',
    },
    alt: {
      vi: 'Trạm quan trắc nước thải tự động WQMS tại nhà máy xử lý công nghiệp',
      en: 'Automated industrial wastewater quality monitoring station WQMS',
    },
    service: 'environmental-monitoring',
    intent: 'consultation',
    imageDesktop: '/hero/04-environmental-monitoring.webp',
    imageMobile: '/hero/04-environmental-monitoring-mobile.webp',
    focal: { desktop: '70% 52%', mobile: '66% 50%' },
    dimensions: {
      desktopWidth: 2048,
      desktopHeight: 1152,
      mobileWidth: 960,
      mobileHeight: 540,
    },
    secondaryKind: 'service',
  },
  {
    id: 'slide-05',
    index: 4,
    code: '05',
    category: '05 / ENGINEERING OUTSOURCING',
    navLabel: 'Engineering',
    title: {
      vi: 'Thuê ngoài kỹ thuật cho dự án công nghiệp',
      en: 'Engineering Outsourcing for Industrial Projects',
    },
    description: {
      vi: 'Hỗ trợ nhà thầu EPC và đơn vị tư vấn lập Instrument Index, Datasheet, I/O List và Loop Diagram.',
      en: 'Instrument indexes, datasheets, I/O lists and loop diagrams for EPC contractors and engineering consultants.',
    },
    alt: {
      vi: 'Kỹ sư Hải Lam E&C triển khai bản vẽ P&ID, mô hình 3D và danh mục thiết bị đo trên ba màn hình',
      en: 'HAILAM E&C engineer working on P&ID drawings, 3D modeling and instrument index across triple monitors',
    },
    service: 'engineering-outsourcing',
    intent: 'sample',
    imageDesktop: '/hero/05-engineering-outsourcing.webp',
    imageMobile: '/hero/05-engineering-outsourcing-mobile.webp',
    focal: { desktop: '96% 48%', mobile: '84% 42%' },
    dimensions: {
      desktopWidth: 2048,
      desktopHeight: 1152,
      mobileWidth: 960,
      mobileHeight: 540,
    },
    secondaryKind: 'service',
  },
  {
    id: 'slide-06',
    index: 5,
    code: '06',
    category: '06 / COMMISSIONING & TROUBLESHOOTING',
    navLabel: 'Commissioning',
    title: {
      vi: 'Chạy thử và xử lý sự cố hệ thống',
      en: 'Commissioning & Troubleshooting',
    },
    description: {
      vi: 'Kiểm tra vòng tín hiệu, hiệu chỉnh thiết bị và xử lý sự cố hệ thống điện, đo lường và điều khiển.',
      en: 'Loop checks, instrument calibration and troubleshooting for electrical and control systems.',
    },
    alt: {
      vi: 'Kỹ sư chạy thử dùng thiết bị hiệu chuẩn kiểm tra transmitter áp suất tại hiện trường',
      en: 'Commissioning engineer performing a field loop check on a pressure transmitter',
    },
    service: 'commissioning-troubleshooting',
    intent: 'consultation',
    imageDesktop: '/hero/06-commissioning-troubleshooting.webp',
    imageMobile: '/hero/06-commissioning-troubleshooting-mobile.webp',
    focal: { desktop: '80% 38%', mobile: '70% 34%' },
    dimensions: {
      desktopWidth: 2048,
      desktopHeight: 1125,
      mobileWidth: 960,
      mobileHeight: 527,
    },
    secondaryKind: 'service',
  },
];

export function buildHeroPrimaryHref(lang: HeroLang, slide: HeroSlideSpec): string {
  return `/${lang}/?service=${slide.service}&intent=${slide.intent}#contact`;
}

export function buildHeroSecondaryHref(lang: HeroLang, slide: HeroSlideSpec): string {
  if (slide.secondaryKind === 'anchor') {
    return '#services';
  }
  return `/${lang}/services/${slide.service}/`;
}
