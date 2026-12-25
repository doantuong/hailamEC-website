export type NavigationLanguage = 'vi' | 'en';

export type NavigationServiceSlug =
  | 'instrumentation-control'
  | 'industrial-automation'
  | 'industrial-electrical'
  | 'environmental-monitoring'
  | 'engineering-outsourcing'
  | 'commissioning-troubleshooting';

export type NavigationToolSlug =
  | 'voltage-drop'
  | 'motor-rated-current'
  | 'plc-analog-scaling'
  | 'plc-io-estimator'
  | '4-20ma-loop-scaling';

export type NavigationIconId =
  | 'chevron-down'
  | 'arrow-right'
  | 'building'
  | 'shield-check'
  | 'workflow'
  | 'file-text'
  | 'mail'
  | 'transmitter'
  | 'plc-rack'
  | 'switchgear'
  | 'monitoring'
  | 'drawing'
  | 'checklist'
  | 'book-open'
  | 'video'
  | 'newspaper'
  | 'zap'
  | 'gauge'
  | 'sliders'
  | 'cpu'
  | 'activity'
  | 'home'
  | 'layers'
  | 'briefcase'
  | 'wrench'
  | 'phone'
  | 'clock'
  | 'x'
  | 'tiktok'
  | 'facebook';

export type NavigationDropdownId = 'about' | 'services' | 'knowledge' | 'tools';
export type MobileDrawerAccordionId = 'about' | 'services' | 'knowledge' | 'tools';

export interface MobileDrawerContactItem {
  readonly kind: 'phone' | 'email' | 'hours' | 'tiktok' | 'facebook';
  readonly label: string;
  readonly href?: string;
  readonly external?: boolean;
}

export interface MobileDrawerController {
  open: () => void;
  close: (options?: { restoreFocus?: boolean; immediate?: boolean }) => void;
  toggle: () => void;
  isOpen: () => boolean;
  getOpenAccordionId: () => MobileDrawerAccordionId | null;
  toggleAccordion: (id: MobileDrawerAccordionId) => void;
  closeAllAccordions: (immediate?: boolean) => void;
  destroy: () => void;
}

export interface NavigationLink {
  readonly id: string;
  readonly label: Readonly<Record<NavigationLanguage, string>>;
  readonly description?: Readonly<Record<NavigationLanguage, string>>;
  readonly href: string;
  readonly icon?: NavigationIconId;
  readonly code?: string;
}

export interface NavigationServiceItem extends NavigationLink {
  readonly slug: NavigationServiceSlug;
  readonly groupId: 'instrumentation-monitoring' | 'electrical-automation' | 'engineering-services';
  readonly description: Readonly<Record<NavigationLanguage, string>>;
  readonly icon: NavigationIconId;
}

export interface NavigationGroup {
  readonly id: NavigationServiceItem['groupId'];
  readonly title: Readonly<Record<NavigationLanguage, string>>;
  readonly items: readonly NavigationServiceItem[];
}

export interface NavigationDropdownFooterLink {
  readonly id: string;
  readonly label: Readonly<Record<NavigationLanguage, string>>;
  readonly href: string;
}

export interface NavigationDropdown {
  readonly id: NavigationDropdownId;
  readonly panelId: string;
  readonly triggerLabel: Readonly<Record<NavigationLanguage, string>>;
  readonly layout: 'compact' | 'mega-3col' | 'knowledge' | 'tools';
  readonly items?: readonly NavigationLink[];
  readonly groups?: readonly NavigationGroup[];
  readonly footerLinks?: readonly NavigationDropdownFooterLink[];
}

export interface NavigationTopItem {
  readonly id: string;
  readonly kind: 'dropdown' | 'link';
  readonly label: Readonly<Record<NavigationLanguage, string>>;
  readonly href?: string;
  readonly dropdownId?: NavigationDropdownId;
}

export interface NavigationController {
  open: (id: NavigationDropdownId) => void;
  close: (id?: NavigationDropdownId, restoreFocus?: boolean) => void;
  toggle: (id: NavigationDropdownId) => void;
  getOpenId: () => NavigationDropdownId | null;
  destroy: () => void;
}
