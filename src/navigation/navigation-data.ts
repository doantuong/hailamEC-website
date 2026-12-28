import type {
  NavigationDropdown,
  NavigationDropdownId,
  NavigationGroup,
  NavigationLanguage,
  NavigationLink,
  NavigationServiceItem,
  NavigationServiceSlug,
  NavigationToolSlug,
  NavigationTopItem,
} from './navigation-types';

export const NAVIGATION_DESKTOP_BREAKPOINT_PX = 1200;
export const NAVIGATION_HOVER_OPEN_DELAY_MS = 150;
export const NAVIGATION_HOVER_CLOSE_DELAY_MS = 250;

export const NAVIGATION_SERVICE_SLUGS: readonly NavigationServiceSlug[] = [
  'instrumentation-control',
  'environmental-monitoring',
  'industrial-automation',
  'industrial-electrical',
  'engineering-outsourcing',
  'commissioning-troubleshooting',
];

export const NAVIGATION_MOBILE_SERVICE_SLUGS: readonly NavigationServiceSlug[] = [
  'instrumentation-control',
  'industrial-automation',
  'industrial-electrical',
  'environmental-monitoring',
  'engineering-outsourcing',
  'commissioning-troubleshooting',
];

export const NAVIGATION_MOBILE_LABELS: Readonly<
  Record<
    NavigationLanguage,
    {
      readonly drawerAriaLabel: string;
      readonly openMenu: string;
      readonly closeMenu: string;
      readonly home: string;
      readonly about: string;
      readonly services: string;
      readonly capabilities: string;
      readonly knowledge: string;
      readonly tools: string;
      readonly contact: string;
      readonly contactHeading: string;
      readonly exploreAllServices: string;
      readonly allTools: string;
      readonly logoAlt: string;
    }
  >
> = {
  vi: {
    drawerAriaLabel: 'Menu điều hướng chính',
    openMenu: 'Mở menu điều hướng',
    closeMenu: 'Đóng menu',
    home: 'Trang chủ',
    about: 'Giới thiệu',
    services: 'Dịch vụ',
    capabilities: 'Hồ sơ kỹ thuật',
    knowledge: 'Kiến thức',
    tools: 'Công cụ',
    contact: 'Liên hệ',
    contactHeading: 'Thông tin liên hệ',
    exploreAllServices: 'Xem tất cả dịch vụ',
    allTools: 'Xem tất cả công cụ',
    logoAlt: 'Hai Lam Engineering & Construction Logo',
  },
  en: {
    drawerAriaLabel: 'Main navigation menu',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close menu',
    home: 'Home',
    about: 'About',
    services: 'Services',
    capabilities: 'Engineering Capabilities',
    knowledge: 'Knowledge',
    tools: 'Tools',
    contact: 'Contact',
    contactHeading: 'Contact Information',
    exploreAllServices: 'Explore All Services',
    allTools: 'All Engineering Tools',
    logoAlt: 'Hai Lam Engineering & Construction Logo',
  },
};

export const NAVIGATION_TOOL_SLUGS: readonly NavigationToolSlug[] = [
  'voltage-drop',
  'motor-rated-current',
  'plc-analog-scaling',
  'plc-io-estimator',
  '4-20ma-loop-scaling',
];

export const NAVIGATION_CTA_LABELS: Readonly<Record<NavigationLanguage, string>> = {
  vi: 'Yêu cầu báo giá',
  en: 'Request a Quote',
};

export const NAVIGATION_PRIMARY_ITEMS: readonly NavigationTopItem[] = [
  {
    id: 'about',
    kind: 'dropdown',
    label: { vi: 'Giới thiệu', en: 'About' },
    dropdownId: 'about',
  },
  {
    id: 'services',
    kind: 'dropdown',
    label: { vi: 'Dịch vụ', en: 'Services' },
    dropdownId: 'services',
  },
  {
    id: 'capabilities',
    kind: 'link',
    label: { vi: 'Hồ sơ kỹ thuật', en: 'Engineering Capabilities' },
    href: '#projects',
  },
  {
    id: 'knowledge',
    kind: 'dropdown',
    label: { vi: 'Kiến thức', en: 'Knowledge' },
    dropdownId: 'knowledge',
  },
  {
    id: 'tools',
    kind: 'dropdown',
    label: { vi: 'Công cụ', en: 'Tools' },
    dropdownId: 'tools',
  },
];

export const NAVIGATION_ABOUT_ITEMS: readonly NavigationLink[] = [
  {
    id: 'about-company',
    label: { vi: 'Về Hải Lam E&C', en: 'About Hải Lam E&C' },
    href: '#about',
    icon: 'building',
  },
  {
    id: 'about-why-us',
    label: { vi: 'Vì sao chọn Hải Lam', en: 'Why Hải Lam E&C' },
    href: '#why-us',
    icon: 'shield-check',
  },
  {
    id: 'about-process',
    label: { vi: 'Quy trình thực hiện', en: 'Our Workflow' },
    href: '#process',
    icon: 'workflow',
  },
  {
    id: 'about-profile',
    label: { vi: 'Hồ sơ năng lực', en: 'Company Profile' },
    href: '#profile',
    icon: 'file-text',
  },
  {
    id: 'about-contact',
    label: { vi: 'Liên hệ', en: 'Contact Us' },
    href: '#contact',
    icon: 'mail',
  },
];

export const NAVIGATION_SERVICE_GROUPS: readonly NavigationGroup[] = [
  {
    id: 'instrumentation-monitoring',
    title: {
      vi: 'Đo lường & Quan trắc',
      en: 'Instrumentation & Monitoring',
    },
    items: [
      {
        id: 'service-instrumentation-control',
        slug: 'instrumentation-control',
        groupId: 'instrumentation-monitoring',
        label: {
          vi: 'Đo lường & Điều khiển (I&C)',
          en: 'Instrumentation & Control',
        },
        description: {
          vi: 'Thiết bị đo, van điều khiển và hệ thống tín hiệu.',
          en: 'Field instruments, control valves and signal systems.',
        },
        href: '/{lang}/services/instrumentation-control/',
        icon: 'transmitter',
      },
      {
        id: 'service-environmental-monitoring',
        slug: 'environmental-monitoring',
        groupId: 'instrumentation-monitoring',
        label: {
          vi: 'Quan trắc môi trường',
          en: 'Environmental Monitoring',
        },
        description: {
          vi: 'Quan trắc khí thải CEMS và chất lượng nước WQMS.',
          en: 'Continuous emissions and water quality monitoring.',
        },
        href: '/{lang}/services/environmental-monitoring/',
        icon: 'monitoring',
      },
    ],
  },
  {
    id: 'electrical-automation',
    title: {
      vi: 'Điện & Tự động hóa',
      en: 'Electrical & Automation',
    },
    items: [
      {
        id: 'service-industrial-automation',
        slug: 'industrial-automation',
        groupId: 'electrical-automation',
        label: {
          vi: 'Tự động hóa công nghiệp',
          en: 'Industrial Automation',
        },
        description: {
          vi: 'PLC, HMI, SCADA, DCS và tích hợp hệ thống.',
          en: 'PLC, HMI, SCADA, DCS and system integration.',
        },
        href: '/{lang}/services/industrial-automation/',
        icon: 'plc-rack',
      },
      {
        id: 'service-industrial-electrical',
        slug: 'industrial-electrical',
        groupId: 'electrical-automation',
        label: {
          vi: 'Điện công nghiệp',
          en: 'Industrial Electrical',
        },
        description: {
          vi: 'Hệ thống điện, tủ điện và phân phối nguồn.',
          en: 'Electrical systems, panels and power distribution.',
        },
        href: '/{lang}/services/industrial-electrical/',
        icon: 'switchgear',
      },
    ],
  },
  {
    id: 'engineering-services',
    title: {
      vi: 'Dịch vụ kỹ thuật',
      en: 'Engineering Services',
    },
    items: [
      {
        id: 'service-engineering-outsourcing',
        slug: 'engineering-outsourcing',
        groupId: 'engineering-services',
        label: {
          vi: 'Dịch vụ kỹ thuật thuê ngoài',
          en: 'Engineering Outsourcing',
        },
        description: {
          vi: 'Hồ sơ E&I, I&C, bản vẽ 2D và hỗ trợ kỹ thuật từ xa.',
          en: 'E&I and I&C documentation, 2D drawings and remote engineering support.',
        },
        href: '/{lang}/services/engineering-outsourcing/',
        icon: 'drawing',
      },
      {
        id: 'service-commissioning-troubleshooting',
        slug: 'commissioning-troubleshooting',
        groupId: 'engineering-services',
        label: {
          vi: 'Chạy thử & Xử lý sự cố',
          en: 'Commissioning & Troubleshooting',
        },
        description: {
          vi: 'Kiểm tra tín hiệu, chạy thử và khắc phục sự cố.',
          en: 'Loop checks, commissioning and troubleshooting.',
        },
        href: '/{lang}/services/commissioning-troubleshooting/',
        icon: 'checklist',
      },
    ],
  },
];

export const NAVIGATION_SERVICES_FLAT: readonly NavigationServiceItem[] =
  NAVIGATION_SERVICE_GROUPS.flatMap((group) => group.items);

export const NAVIGATION_KNOWLEDGE_ITEMS: readonly NavigationLink[] = [
  {
    id: 'knowledge-hub',
    label: { vi: 'Thư viện kiến thức', en: 'Knowledge Hub' },
    description: {
      vi: 'Bài viết và hướng dẫn kỹ thuật.',
      en: 'Engineering articles and technical guides.',
    },
    href: '/{lang}/knowledge/',
    icon: 'book-open',
  },
  {
    id: 'knowledge-videos',
    label: { vi: 'Video kỹ thuật', en: 'Engineering Videos' },
    description: {
      vi: 'Video đo lường, điện và tự động hóa.',
      en: 'Instrumentation, electrical and automation videos.',
    },
    href: '/{lang}/knowledge/?type=video',
    icon: 'video',
  },
  {
    id: 'knowledge-articles',
    label: { vi: 'Bài viết kỹ thuật', en: 'Technical Articles' },
    description: {
      vi: 'Kiến thức chuyên môn và tài liệu tham khảo.',
      en: 'Engineering insights and reference materials.',
    },
    href: '/{lang}/knowledge/?type=article',
    icon: 'newspaper',
  },
];

export const NAVIGATION_TOOL_ITEMS: readonly NavigationLink[] = [
  {
    id: 'tool-voltage-drop',
    code: '01',
    label: { vi: 'Tính sụt áp', en: 'Voltage Drop' },
    href: '/{lang}/tools/voltage-drop/',
    icon: 'zap',
  },
  {
    id: 'tool-motor-rated-current',
    code: '02',
    label: { vi: 'Dòng điện động cơ', en: 'Motor Rated Current' },
    href: '/{lang}/tools/motor-rated-current/',
    icon: 'gauge',
  },
  {
    id: 'tool-plc-analog-scaling',
    code: '03',
    label: { vi: 'Quy đổi tín hiệu Analog PLC', en: 'PLC Analog Scaling' },
    href: '/{lang}/tools/plc-analog-scaling/',
    icon: 'sliders',
  },
  {
    id: 'tool-plc-io-estimator',
    code: '04',
    label: { vi: 'Ước tính I/O PLC', en: 'PLC I/O Estimator' },
    href: '/{lang}/tools/plc-io-estimator/',
    icon: 'cpu',
  },
  {
    id: 'tool-4-20ma-loop-scaling',
    code: '05',
    label: { vi: 'Quy đổi tín hiệu 4–20 mA', en: '4–20 mA Loop Scaling' },
    href: '/{lang}/tools/4-20ma-loop-scaling/',
    icon: 'activity',
  },
];

export const NAVIGATION_DROPDOWNS: Readonly<Record<NavigationDropdownId, NavigationDropdown>> = {
  about: {
    id: 'about',
    panelId: 'hl-menu-about',
    triggerLabel: { vi: 'Giới thiệu', en: 'About' },
    layout: 'compact',
    items: NAVIGATION_ABOUT_ITEMS,
  },
  services: {
    id: 'services',
    panelId: 'hl-menu-services',
    triggerLabel: { vi: 'Dịch vụ', en: 'Services' },
    layout: 'mega-3col',
    groups: NAVIGATION_SERVICE_GROUPS,
    footerLinks: [
      {
        id: 'services-all',
        label: { vi: 'Xem tất cả dịch vụ', en: 'Explore All Services' },
        href: '#services',
      },
      {
        id: 'services-contact',
        label: { vi: 'Trao đổi với kỹ sư', en: 'Talk to an Engineer' },
        href: '#contact',
      },
    ],
  },
  knowledge: {
    id: 'knowledge',
    panelId: 'hl-menu-knowledge',
    triggerLabel: { vi: 'Kiến thức', en: 'Knowledge' },
    layout: 'knowledge',
    items: NAVIGATION_KNOWLEDGE_ITEMS,
  },
  tools: {
    id: 'tools',
    panelId: 'hl-menu-tools',
    triggerLabel: { vi: 'Công cụ', en: 'Tools' },
    layout: 'tools',
    items: NAVIGATION_TOOL_ITEMS,
    footerLinks: [
      {
        id: 'tools-all',
        label: { vi: 'Xem tất cả công cụ', en: 'All Engineering Tools' },
        href: '/{lang}/tools/',
      },
    ],
  },
};
