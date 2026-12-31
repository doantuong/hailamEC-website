import {
  NAVIGATION_ABOUT_ITEMS,
  NAVIGATION_CTA_LABELS,
  NAVIGATION_DROPDOWNS,
  NAVIGATION_KNOWLEDGE_ITEMS,
  NAVIGATION_MOBILE_LABELS,
  NAVIGATION_MOBILE_SERVICE_SLUGS,
  NAVIGATION_PRIMARY_ITEMS,
  NAVIGATION_SERVICES_FLAT,
  NAVIGATION_SERVICE_GROUPS,
  NAVIGATION_TOOL_ITEMS,
} from './navigation-data';
import {
  NAVIGATION_ALLOWED_ORIGINS,
  NAVIGATION_DEFAULT_BASE_URL,
  isInternalSafeHref,
  normalizeBaseUrl,
  normalizeNavigationLang,
  normalizeSafeAlternateHref,
  resolveHomeHref,
  resolveKnowledgeHref,
  resolveLanguageSwitchHref,
  resolveNavigationRfqHref,
  resolveSectionHref,
  resolveServiceHref,
  resolveToolHref,
} from './navigation-links';
import type {
  MobileDrawerContactItem,
  NavigationLanguage,
  NavigationServiceItem,
} from './navigation-types';
import type {
  SiteHeaderActiveNav,
  SiteHeaderContactInfo,
  SiteHeaderDrawerAccordion,
  SiteHeaderLanguageLink,
  SiteHeaderPageKind,
  SiteHeaderRenderOptions,
  SiteHeaderResolvedDropdown,
  SiteHeaderResolvedLink,
  SiteHeaderResolvedPrimaryItem,
  SiteHeaderResolvedServiceGroup,
  SiteHeaderViewModel,
} from './site-header-types';

/**
 * Verified HAILAM E&C Top Bar contact metadata copied verbatim from
 * `index.html` and `en/index.html` (no invented or placeholder contact info).
 */
export const DEFAULT_SITE_HEADER_CONTACT_INFO: SiteHeaderContactInfo = {
  email: 'info@hailamec.com',
  phoneDisplay: '(+84) 364 518 980',
  phoneHref: 'tel:+84364518980',
  tiktokUrl: 'https://www.tiktok.com/@hailam.ec',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61580355839912',
  workingHours: {
    vi: 'Giờ làm việc: Thứ 2 - Thứ 7 (8:00 - 17:00)',
    en: 'Working Hours: Mon - Sat (8:00 - 17:00)',
  },
};

const CTA_MOBILE_LABELS: Readonly<Record<NavigationLanguage, string>> = {
  vi: 'Báo giá',
  en: 'Quote',
};

const PROJECTS_LINK_LABELS: Readonly<Record<NavigationLanguage, string>> = {
  vi: 'Dự án',
  en: 'Projects',
};

const NAV_ARIA_LABELS: Readonly<Record<NavigationLanguage, string>> = {
  vi: 'Điều hướng chính',
  en: 'Primary navigation',
};

const MOBILE_NAV_ARIA_LABELS: Readonly<Record<NavigationLanguage, string>> = {
  vi: 'Menu di động',
  en: 'Mobile navigation',
};

const LEGACY_LABELS: Readonly<
  Record<
    NavigationLanguage,
    {
      readonly about: string;
      readonly services: string;
      readonly capabilities: string;
      readonly projects: string;
      readonly profile: string;
      readonly knowledge: string;
      readonly tools: string;
      readonly toolsTitle: string;
      readonly contact: string;
    }
  >
> = {
  vi: {
    about: 'Về chúng tôi',
    services: 'Dịch vụ',
    capabilities: 'Hồ sơ kỹ thuật',
    projects: 'Dự án',
    profile: 'Hồ sơ năng lực',
    knowledge: 'Kiến thức kỹ thuật',
    tools: 'Công cụ tính toán',
    toolsTitle: 'Công cụ tính toán và tra cứu kỹ thuật',
    contact: 'Liên hệ',
  },
  en: {
    about: 'About Us',
    services: 'Services',
    capabilities: 'Deliverables',
    projects: 'Projects',
    profile: 'Company Profile',
    knowledge: 'Technical Knowledge',
    tools: 'Engineering Calculators',
    toolsTitle: 'Engineering Calculators & Reference Tools',
    contact: 'Contact Us',
  },
};

export function resolveSiteHeaderActiveNav(pageKind: SiteHeaderPageKind): SiteHeaderActiveNav {
  switch (pageKind) {
    case 'service':
      return 'services';
    case 'knowledge-hub':
    case 'knowledge-detail':
      return 'knowledge';
    case 'tools-hub':
    case 'calculator':
      return 'tools';
    case 'project-hub':
    case 'project-detail':
      return 'projects';
    case 'home':
    case 'engineering-samples':
    default:
      return null;
  }
}

function resolveKnowledgeSearchType(search?: string): string | null {
  if (!search || search === '?') return null;
  try {
    const params = new URLSearchParams(search);
    const val = params.get('type')?.trim() ?? '';
    return val === 'video' || val === 'article' ? val : null;
  } catch {
    return null;
  }
}

function resolveSectionLinkHref(
  templateOrId: string,
  lang: NavigationLanguage,
  baseUrl: string,
  isHomePage: boolean
): string {
  const raw = templateOrId.startsWith('#') ? templateOrId.slice(1) : templateOrId;
  return resolveSectionHref(lang, raw, { baseUrl, isHomePage });
}

function resolveToolSlugFromId(itemId: string): string | null {
  return itemId.startsWith('tool-') ? itemId.slice('tool-'.length) : null;
}

function buildContactInfo(overrides?: Partial<SiteHeaderContactInfo>): SiteHeaderContactInfo {
  if (!overrides) return DEFAULT_SITE_HEADER_CONTACT_INFO;
  return {
    email: overrides.email?.trim() || DEFAULT_SITE_HEADER_CONTACT_INFO.email,
    phoneDisplay: overrides.phoneDisplay?.trim() || DEFAULT_SITE_HEADER_CONTACT_INFO.phoneDisplay,
    phoneHref: overrides.phoneHref?.trim() || DEFAULT_SITE_HEADER_CONTACT_INFO.phoneHref,
    tiktokUrl: overrides.tiktokUrl?.trim() || DEFAULT_SITE_HEADER_CONTACT_INFO.tiktokUrl,
    facebookUrl: overrides.facebookUrl?.trim() || DEFAULT_SITE_HEADER_CONTACT_INFO.facebookUrl,
    workingHours: overrides.workingHours
      ? {
          vi: overrides.workingHours.vi || DEFAULT_SITE_HEADER_CONTACT_INFO.workingHours.vi,
          en: overrides.workingHours.en || DEFAULT_SITE_HEADER_CONTACT_INFO.workingHours.en,
        }
      : DEFAULT_SITE_HEADER_CONTACT_INFO.workingHours,
  };
}

function buildDrawerContacts(
  contact: SiteHeaderContactInfo,
  lang: NavigationLanguage
): readonly MobileDrawerContactItem[] {
  return [
    { kind: 'phone', label: contact.phoneDisplay, href: contact.phoneHref },
    { kind: 'email', label: contact.email, href: `mailto:${contact.email}` },
    { kind: 'hours', label: contact.workingHours[lang] },
    { kind: 'tiktok', label: 'TikTok', href: contact.tiktokUrl, external: true },
    { kind: 'facebook', label: 'Facebook', href: contact.facebookUrl, external: true },
  ];
}

function resolveCtaHref(
  options: SiteHeaderRenderOptions,
  lang: NavigationLanguage,
  baseUrl: string,
  isHomePage: boolean
): string {
  if (options.rfqHref && isInternalSafeHref(options.rfqHref)) {
    return options.rfqHref;
  }
  if (isHomePage) {
    return '#contact';
  }
  if (options.pageKind === 'service' && options.currentServiceSlug) {
    const serviceRfq = resolveNavigationRfqHref(lang, options.currentServiceSlug, 'quote', baseUrl);
    if (serviceRfq) return serviceRfq;
  }
  return resolveSectionHref(lang, 'contact', { baseUrl, isHomePage: false });
}

/**
 * Builds the pure, framework-agnostic view model for the shared HAILAM E&C Site Header.
 * Reuses `navigation-data.ts` and `navigation-links.ts` without importing video, article,
 * project, or Hero Slider runtime modules.
 */
export function buildSiteHeaderModel(options: SiteHeaderRenderOptions): SiteHeaderViewModel {
  const lang: NavigationLanguage = normalizeNavigationLang(options.lang) ?? 'vi';
  const baseUrl = normalizeBaseUrl(options.baseUrl ?? NAVIGATION_DEFAULT_BASE_URL);
  const isHomePage = options.pageKind === 'home';
  const previewMode = Boolean(options.previewMode);
  const showPortfolioLink = Boolean(options.showPortfolioLink);
  const activeNav = resolveSiteHeaderActiveNav(options.pageKind);
  const mobileLabels = NAVIGATION_MOBILE_LABELS[lang];
  const homeHref = resolveHomeHref(lang, baseUrl);
  const logoSrc = `${baseUrl}hailam-ec-logo.png`;
  const contact = buildContactInfo(options.contactInfo);
  const drawerContacts = buildDrawerContacts(contact, lang);
  const knowledgeSearchType =
    options.pageKind === 'knowledge-hub' ? resolveKnowledgeSearchType(options.search) : null;
  const alternateOrigins = options.alternateOrigins ?? NAVIGATION_ALLOWED_ORIGINS;

  const projectsHubHref = `${baseUrl}${lang}/projects/`;
  const contactHref = resolveSectionHref(lang, 'contact', { baseUrl, isHomePage });
  const servicesSectionHref = resolveSectionHref(lang, 'services', { baseUrl, isHomePage });
  const projectsSectionHref = resolveSectionHref(lang, 'projects', { baseUrl, isHomePage });
  const capabilitiesHref = showPortfolioLink ? projectsHubHref : projectsSectionHref;
  const capabilitiesLabel = showPortfolioLink
    ? PROJECTS_LINK_LABELS[lang]
    : mobileLabels.capabilities;

  // About items
  const aboutItems: SiteHeaderResolvedLink[] = NAVIGATION_ABOUT_ITEMS.map((item) => ({
    id: item.id,
    label: item.label[lang],
    href: resolveSectionLinkHref(item.href, lang, baseUrl, isHomePage),
    icon: item.icon,
    isCurrent: false,
  }));

  // Services 3-column mega menu (I&C first, strictly 6 enabled slugs, never equipment-supply)
  const serviceGroups: SiteHeaderResolvedServiceGroup[] = NAVIGATION_SERVICE_GROUPS.map((group) => ({
    id: group.id,
    title: group.title[lang],
    items: group.items.map((svc): SiteHeaderResolvedLink => {
      const href = resolveServiceHref(lang, svc.slug, baseUrl) ?? servicesSectionHref;
      return {
        id: svc.id,
        serviceSlug: svc.slug,
        label: svc.label[lang],
        description: svc.description[lang],
        href,
        icon: svc.icon,
        isCurrent: options.pageKind === 'service' && options.currentServiceSlug === svc.slug,
      };
    }),
  }));

  const servicesFooterLinks: SiteHeaderResolvedLink[] = (
    NAVIGATION_DROPDOWNS.services.footerLinks ?? []
  ).map((link) => ({
    id: link.id,
    label: link.label[lang],
    href: resolveSectionLinkHref(link.href, lang, baseUrl, isHomePage),
    isCurrent: false,
  }));

  // Knowledge items (Hub, Videos, Articles)
  const knowledgeItems: SiteHeaderResolvedLink[] = NAVIGATION_KNOWLEDGE_ITEMS.map((item) => {
    const typeFilter =
      item.id === 'knowledge-videos'
        ? 'video'
        : item.id === 'knowledge-articles'
        ? 'article'
        : undefined;
    const href = resolveKnowledgeHref(lang, { baseUrl, type: typeFilter });
    const isCurrent =
      options.pageKind === 'knowledge-hub' &&
      ((item.id === 'knowledge-hub' && !knowledgeSearchType) ||
        (item.id === 'knowledge-videos' && knowledgeSearchType === 'video') ||
        (item.id === 'knowledge-articles' && knowledgeSearchType === 'article'));
    return {
      id: item.id,
      label: item.label[lang],
      description: item.description?.[lang],
      href,
      icon: item.icon,
      isCurrent,
    };
  });

  // Engineering calculator tools (5 slugs + hub footer link)
  const toolItems: SiteHeaderResolvedLink[] = NAVIGATION_TOOL_ITEMS.map((item) => {
    const slug = resolveToolSlugFromId(item.id);
    const href = resolveToolHref(lang, slug, baseUrl);
    return {
      id: item.id,
      code: item.code,
      label: item.label[lang],
      href,
      icon: item.icon,
      isCurrent: Boolean(
        slug && options.pageKind === 'calculator' && options.currentToolSlug === slug
      ),
    };
  });

  const toolsHubHref = resolveToolHref(lang, null, baseUrl);
  const toolsFooterLinks: SiteHeaderResolvedLink[] = (
    NAVIGATION_DROPDOWNS.tools.footerLinks ?? []
  ).map((link) => ({
    id: link.id,
    label: link.label[lang],
    href: toolsHubHref,
    isCurrent: options.pageKind === 'tools-hub',
  }));

  // Desktop dropdowns dictionary
  const dropdownMap: Record<'about' | 'services' | 'knowledge' | 'tools', SiteHeaderResolvedDropdown> = {
    about: {
      id: 'about',
      panelId: NAVIGATION_DROPDOWNS.about.panelId,
      label: NAVIGATION_DROPDOWNS.about.triggerLabel[lang],
      layout: 'compact',
      isActive: activeNav === 'about',
      items: aboutItems,
    },
    services: {
      id: 'services',
      panelId: NAVIGATION_DROPDOWNS.services.panelId,
      label: NAVIGATION_DROPDOWNS.services.triggerLabel[lang],
      layout: 'mega-3col',
      isActive: activeNav === 'services',
      groups: serviceGroups,
      footerLinks: servicesFooterLinks,
    },
    knowledge: {
      id: 'knowledge',
      panelId: NAVIGATION_DROPDOWNS.knowledge.panelId,
      label: NAVIGATION_DROPDOWNS.knowledge.triggerLabel[lang],
      layout: 'knowledge',
      isActive: activeNav === 'knowledge',
      items: knowledgeItems,
    },
    tools: {
      id: 'tools',
      panelId: NAVIGATION_DROPDOWNS.tools.panelId,
      label: NAVIGATION_DROPDOWNS.tools.triggerLabel[lang],
      layout: 'tools',
      isActive: activeNav === 'tools',
      items: toolItems,
      footerLinks: toolsFooterLinks,
    },
  };

  // Ordered primary items matching homepage NAVIGATION_PRIMARY_ITEMS
  const primaryItems: SiteHeaderResolvedPrimaryItem[] = NAVIGATION_PRIMARY_ITEMS.map((item) => {
    if (item.kind === 'dropdown' && item.dropdownId) {
      return {
        id: item.id,
        kind: 'dropdown',
        dropdown: dropdownMap[item.dropdownId],
      };
    }
    return {
      id: item.id,
      kind: 'link',
      label: capabilitiesLabel,
      href: capabilitiesHref,
      isActive: activeNav === 'projects',
      isCurrent: Boolean(showPortfolioLink && options.pageKind === 'project-hub'),
    };
  });

  // Bilingual language switcher links (#lang-vi & #lang-en)
  const buildLangLink = (targetLang: NavigationLanguage): SiteHeaderLanguageLink => {
    const isTargetAlternate = targetLang !== lang;
    const safeAlt = isTargetAlternate
      ? normalizeSafeAlternateHref(options.alternateHref, alternateOrigins, baseUrl)
      : null;
    const resolverAlt = isTargetAlternate
      ? safeAlt
      : normalizeSafeAlternateHref(options.pathname, alternateOrigins, baseUrl);
    const href = resolveLanguageSwitchHref({
      targetLang,
      pathname: options.pathname,
      search: options.search,
      hash: options.hash,
      baseUrl,
      alternateHref: resolverAlt,
      alternateOrigins,
      allowProjectRoutes: showPortfolioLink,
    });
    return {
      lang: targetLang,
      id: targetLang === 'vi' ? 'lang-vi' : 'lang-en',
      code: targetLang === 'vi' ? 'VI' : 'EN',
      href,
      ariaLabel: targetLang === 'vi' ? 'VI — Tiếng Việt' : 'EN — English',
      isActive: targetLang === lang,
      ...(safeAlt ? { dataAlternateHref: safeAlt } : {}),
    };
  };

  const languageLinks: readonly [SiteHeaderLanguageLink, SiteHeaderLanguageLink] = [
    buildLangLink('vi'),
    buildLangLink('en'),
  ];

  // Primary RFQ CTA
  const ctaHref = resolveCtaHref(options, lang, baseUrl, isHomePage);

  // Mobile Drawer ordered services (reusing Phase 12I.4.2 ordering)
  const servicesBySlug = new Map<string, NavigationServiceItem>(
    NAVIGATION_SERVICES_FLAT.map((svc) => [svc.slug, svc])
  );
  const mobileServiceItems: SiteHeaderResolvedLink[] = NAVIGATION_MOBILE_SERVICE_SLUGS.map(
    (slug) => servicesBySlug.get(slug)
  )
    .filter((svc): svc is NavigationServiceItem => svc !== undefined)
    .map((svc) => ({
      id: `md-${svc.id}`,
      serviceSlug: svc.slug,
      label: svc.label[lang],
      href: resolveServiceHref(lang, svc.slug, baseUrl) ?? servicesSectionHref,
      icon: svc.icon,
      isCurrent: options.pageKind === 'service' && options.currentServiceSlug === svc.slug,
    }));

  const drawerAccordions: SiteHeaderDrawerAccordion[] = [
    {
      id: 'about',
      panelId: 'hl-md-panel-about',
      label: mobileLabels.about,
      icon: 'building',
      isActive: activeNav === 'about',
      items: aboutItems,
    },
    {
      id: 'services',
      panelId: 'hl-md-panel-services',
      label: mobileLabels.services,
      icon: 'layers',
      isActive: activeNav === 'services',
      items: mobileServiceItems,
      footerLink: {
        id: 'md-services-all',
        label: mobileLabels.exploreAllServices,
        href: servicesSectionHref,
        isCurrent: false,
      },
    },
    {
      id: 'knowledge',
      panelId: 'hl-md-panel-knowledge',
      label: mobileLabels.knowledge,
      icon: 'book-open',
      isActive: activeNav === 'knowledge',
      items: knowledgeItems,
    },
    {
      id: 'tools',
      panelId: 'hl-md-panel-tools',
      label: mobileLabels.tools,
      icon: 'wrench',
      isActive: activeNav === 'tools',
      items: toolItems,
      footerLink: {
        id: 'md-tools-all',
        label: mobileLabels.allTools,
        href: toolsHubHref,
        isCurrent: options.pageKind === 'tools-hub',
      },
    },
  ];

  // Legacy <noscript> fallback navigation links
  const legacyLabels = LEGACY_LABELS[lang];
  const legacyNavItems: SiteHeaderResolvedLink[] = [
    {
      id: 'legacy-about',
      label: legacyLabels.about,
      href: resolveSectionHref(lang, 'about', { baseUrl, isHomePage }),
      isCurrent: false,
    },
    {
      id: 'legacy-services',
      label: legacyLabels.services,
      href: servicesSectionHref,
      isCurrent: false,
    },
    {
      id: 'legacy-capabilities',
      label: showPortfolioLink ? legacyLabels.projects : legacyLabels.capabilities,
      href: capabilitiesHref,
      isCurrent: Boolean(showPortfolioLink && options.pageKind === 'project-hub'),
    },
    {
      id: 'legacy-profile',
      label: legacyLabels.profile,
      href: resolveSectionHref(lang, 'profile', { baseUrl, isHomePage }),
      isCurrent: false,
    },
    {
      id: 'legacy-knowledge',
      label: legacyLabels.knowledge,
      href: resolveKnowledgeHref(lang, { baseUrl }),
      isCurrent: options.pageKind === 'knowledge-hub' && !knowledgeSearchType,
    },
    {
      id: 'legacy-tools',
      label: legacyLabels.tools,
      description: legacyLabels.toolsTitle,
      href: toolsHubHref,
      isCurrent: options.pageKind === 'tools-hub',
    },
    {
      id: 'legacy-contact',
      label: legacyLabels.contact,
      href: contactHref,
      isCurrent: false,
    },
  ];

  return {
    lang,
    pageKind: options.pageKind,
    isHomePage,
    baseUrl,
    previewMode,
    showPortfolioLink,
    activeNav,
    homeHref,
    logoSrc,
    logoAlt: mobileLabels.logoAlt,
    navAriaLabel: NAV_ARIA_LABELS[lang],
    mobileNavAriaLabel: MOBILE_NAV_ARIA_LABELS[lang],
    drawerAriaLabel: mobileLabels.drawerAriaLabel,
    openMenuLabel: mobileLabels.openMenu,
    closeMenuLabel: mobileLabels.closeMenu,
    contactHeading: mobileLabels.contactHeading,
    contact,
    drawerContacts,
    primaryItems,
    languageLinks,
    cta: {
      href: ctaHref,
      desktopLabel: NAVIGATION_CTA_LABELS[lang],
      mobileLabel: CTA_MOBILE_LABELS[lang],
    },
    legacyNavItems,
    drawer: {
      homeLink: {
        id: 'md-home',
        label: mobileLabels.home,
        href: homeHref,
        icon: 'home',
        isCurrent: isHomePage,
      },
      capabilitiesLink: {
        id: 'md-capabilities',
        label: capabilitiesLabel,
        href: capabilitiesHref,
        icon: 'briefcase',
        isCurrent: Boolean(showPortfolioLink && options.pageKind === 'project-hub'),
      },
      contactLink: {
        id: 'md-contact',
        label: mobileLabels.contact,
        href: contactHref,
        icon: 'mail',
        isCurrent: false,
      },
      accordions: drawerAccordions,
    },
  };
}
