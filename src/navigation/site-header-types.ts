import type {
  MobileDrawerAccordionId,
  MobileDrawerContactItem,
  MobileDrawerController,
  NavigationController,
  NavigationDropdownId,
  NavigationIconId,
  NavigationLanguage,
  NavigationServiceSlug,
  NavigationToolSlug,
} from './navigation-types';
import type { LanguageSwitcherController } from './language-switcher';

export type SiteHeaderPageKind =
  | 'home'
  | 'service'
  | 'knowledge-hub'
  | 'knowledge-detail'
  | 'tools-hub'
  | 'calculator'
  | 'project-hub'
  | 'project-detail'
  | 'engineering-samples';

export type SiteHeaderActiveNav =
  | 'about'
  | 'services'
  | 'projects'
  | 'knowledge'
  | 'tools'
  | null;

export interface SiteHeaderContactInfo {
  readonly email: string;
  readonly phoneDisplay: string;
  readonly phoneHref: string;
  readonly tiktokUrl: string;
  readonly facebookUrl: string;
  readonly workingHours: Readonly<Record<NavigationLanguage, string>>;
}

export interface SiteHeaderRenderOptions {
  readonly lang: NavigationLanguage;
  readonly pageKind: SiteHeaderPageKind;
  readonly pathname: string;
  readonly search?: string;
  readonly hash?: string;
  readonly baseUrl?: string;
  readonly alternateHref?: string | null;
  readonly alternateOrigins?: readonly string[];
  readonly currentServiceSlug?: NavigationServiceSlug | null;
  readonly currentToolSlug?: NavigationToolSlug | null;
  readonly currentArticleSlug?: string | null;
  readonly currentProjectSlug?: string | null;
  readonly rfqHref?: string | null;
  /**
   * Opt-in flag to emit `/vi/projects/` or `/en/projects/` navigation links.
   * Must remain `false` on production while `PROJECT_RECORDS` is empty.
   */
  readonly showPortfolioLink?: boolean;
  readonly previewMode?: boolean;
  readonly contactInfo?: Partial<SiteHeaderContactInfo>;
  readonly includeTopBar?: boolean;
  readonly includeLegacyFallbackNav?: boolean;
  readonly includeMobileDrawerDialog?: boolean;
}

export interface SiteHeaderResolvedLink {
  readonly id: string;
  readonly label: string;
  readonly description?: string;
  readonly href: string;
  readonly icon?: NavigationIconId;
  readonly code?: string;
  readonly isCurrent: boolean;
  readonly serviceSlug?: NavigationServiceSlug;
  readonly external?: boolean;
}

export interface SiteHeaderResolvedServiceGroup {
  readonly id: 'instrumentation-monitoring' | 'electrical-automation' | 'engineering-services';
  readonly title: string;
  readonly items: readonly SiteHeaderResolvedLink[];
}

export interface SiteHeaderResolvedDropdown {
  readonly id: NavigationDropdownId;
  readonly panelId: string;
  readonly label: string;
  readonly layout: 'compact' | 'mega-3col' | 'knowledge' | 'tools';
  readonly isActive: boolean;
  readonly items?: readonly SiteHeaderResolvedLink[];
  readonly groups?: readonly SiteHeaderResolvedServiceGroup[];
  readonly footerLinks?: readonly SiteHeaderResolvedLink[];
}

export type SiteHeaderResolvedPrimaryItem =
  | {
      readonly id: string;
      readonly kind: 'dropdown';
      readonly dropdown: SiteHeaderResolvedDropdown;
    }
  | {
      readonly id: string;
      readonly kind: 'link';
      readonly label: string;
      readonly href: string;
      readonly isActive: boolean;
      readonly isCurrent: boolean;
    };

export interface SiteHeaderLanguageLink {
  readonly lang: NavigationLanguage;
  readonly id: 'lang-vi' | 'lang-en';
  readonly code: 'VI' | 'EN';
  readonly href: string;
  readonly ariaLabel: string;
  readonly isActive: boolean;
  readonly dataAlternateHref?: string;
}

export interface SiteHeaderDrawerAccordion {
  readonly id: MobileDrawerAccordionId;
  readonly panelId: string;
  readonly label: string;
  readonly icon: NavigationIconId;
  readonly isActive: boolean;
  readonly items: readonly SiteHeaderResolvedLink[];
  readonly footerLink?: SiteHeaderResolvedLink;
}

export interface SiteHeaderViewModel {
  readonly lang: NavigationLanguage;
  readonly pageKind: SiteHeaderPageKind;
  readonly isHomePage: boolean;
  readonly baseUrl: string;
  readonly previewMode: boolean;
  readonly showPortfolioLink: boolean;
  readonly activeNav: SiteHeaderActiveNav;
  readonly homeHref: string;
  readonly logoSrc: string;
  readonly logoAlt: string;
  readonly navAriaLabel: string;
  readonly mobileNavAriaLabel: string;
  readonly drawerAriaLabel: string;
  readonly openMenuLabel: string;
  readonly closeMenuLabel: string;
  readonly contactHeading: string;
  readonly contact: SiteHeaderContactInfo;
  readonly drawerContacts: readonly MobileDrawerContactItem[];
  readonly primaryItems: readonly SiteHeaderResolvedPrimaryItem[];
  readonly languageLinks: readonly [SiteHeaderLanguageLink, SiteHeaderLanguageLink];
  readonly cta: {
    readonly href: string;
    readonly desktopLabel: string;
    readonly mobileLabel: string;
  };
  readonly legacyNavItems: readonly SiteHeaderResolvedLink[];
  readonly drawer: {
    readonly homeLink: SiteHeaderResolvedLink;
    readonly capabilitiesLink: SiteHeaderResolvedLink;
    readonly contactLink: SiteHeaderResolvedLink;
    readonly accordions: readonly SiteHeaderDrawerAccordion[];
  };
}

export interface SiteHeaderControllerOptions {
  readonly headerEl?: HTMLElement | null;
  readonly toggleBtn?: HTMLButtonElement | null;
  readonly lang?: NavigationLanguage;
  readonly baseUrl?: string;
  readonly allowProjectRoutes?: boolean;
  readonly alternateOrigins?: readonly string[];
}

export interface SiteHeaderController {
  readonly desktop: NavigationController | null;
  readonly drawer: MobileDrawerController | null;
  readonly languageSwitcher: LanguageSwitcherController | null;
  readonly syncLanguageLinks: () => void;
  readonly destroy: () => void;
}
