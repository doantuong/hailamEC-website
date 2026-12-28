import {
  NAVIGATION_ABOUT_ITEMS,
  NAVIGATION_CTA_LABELS,
  NAVIGATION_DESKTOP_BREAKPOINT_PX,
  NAVIGATION_KNOWLEDGE_ITEMS,
  NAVIGATION_MOBILE_LABELS,
  NAVIGATION_MOBILE_SERVICE_SLUGS,
  NAVIGATION_SERVICES_FLAT,
  NAVIGATION_TOOL_ITEMS,
} from './navigation-data';
import {
  buildHomeHref,
  buildToolHref,
  isInternalSafeHref,
  resolveNavigationHref,
} from './navigation-links';
import type {
  MobileDrawerAccordionId,
  MobileDrawerContactItem,
  MobileDrawerController,
  NavigationIconId,
  NavigationLanguage,
  NavigationServiceItem,
} from './navigation-types';

export const MOBILE_DRAWER_DIALOG_ID = 'hl-mobile-drawer';
export const MOBILE_DRAWER_OPEN_CLASS = 'hl-mobile-drawer-open';
export const MOBILE_DRAWER_TRANSITION_MS = 260;
export const MOBILE_DRAWER_ACCORDION_TRANSITION_MS = 200;

const ACCORDION_IDS: readonly MobileDrawerAccordionId[] = [
  'about',
  'services',
  'knowledge',
  'tools',
];

const ACTIVE_DRAWER_CONTROLLERS = new WeakMap<HTMLElement, MobileDrawerController>();

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isSafeExternalHref(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function isSafeContactHref(kind: MobileDrawerContactItem['kind'], raw: string): boolean {
  if (kind === 'phone') return /^tel:\+?[0-9()\s-]+$/.test(raw);
  if (kind === 'email') return /^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw);
  if (kind === 'tiktok' || kind === 'facebook') return isSafeExternalHref(raw);
  return false;
}

function prefersReducedMotion(): boolean {
  try {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
  } catch {
    return false;
  }
  return false;
}

function getLangFromWindow(): NavigationLanguage {
  if (typeof window !== 'undefined' && window.location.pathname.startsWith('/en')) {
    return 'en';
  }
  return 'vi';
}

export function getMobileDrawerServices(): readonly NavigationServiceItem[] {
  const bySlug = new Map(NAVIGATION_SERVICES_FLAT.map((item) => [item.slug, item]));
  return NAVIGATION_MOBILE_SERVICE_SLUGS.map((slug) => bySlug.get(slug)).filter(
    (item): item is NavigationServiceItem => item !== undefined
  );
}

export function renderDrawerIcon(icon: NavigationIconId, className = 'hl-md-icon', size = 20): string {
  const strokeAttrs = `class="${escapeHtml(className)}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;

  switch (icon) {
    case 'home':
      return `<svg ${strokeAttrs}><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9.5 21v-6h5v6"/></svg>`;
    case 'building':
      return `<svg ${strokeAttrs}><path d="M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16M14 9h5a1 1 0 0 1 1 1v11M2 21h20M8 8h2M8 12h2M8 16h2"/></svg>`;
    case 'shield-check':
      return `<svg ${strokeAttrs}><path d="M12 3l7 3v5c0 5-3.2 8.7-7 10-3.8-1.3-7-5-7-10V6l7-3Z"/><path d="m9 12 2 2 4-4"/></svg>`;
    case 'workflow':
      return `<svg ${strokeAttrs}><rect x="3" y="4" width="6" height="5" rx="1"/><rect x="15" y="4" width="6" height="5" rx="1"/><rect x="9" y="15" width="6" height="5" rx="1"/><path d="M9 6.5h6M6 9v3a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V9M12 13v2"/></svg>`;
    case 'file-text':
      return `<svg ${strokeAttrs}><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5Z"/><path d="M14 3v5h5M8 13h8M8 17h5"/></svg>`;
    case 'mail':
      return `<svg ${strokeAttrs}><rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="m3.5 6 8.5 6.5L20.5 6"/></svg>`;
    case 'layers':
      return `<svg ${strokeAttrs}><path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/></svg>`;
    case 'transmitter':
      return `<svg ${strokeAttrs}><circle cx="12" cy="8" r="4.5"/><path d="M10 8h4M12 12.5V17M7 17h10M4 20h16M5 17v3M19 17v3"/></svg>`;
    case 'plc-rack':
      return `<svg ${strokeAttrs}><rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M8 4v16M13 4v16M18 4v16"/><circle cx="5.5" cy="8" r="0.7" fill="currentColor" stroke="none"/><circle cx="10.5" cy="8" r="0.7" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8" r="0.7" fill="currentColor" stroke="none"/></svg>`;
    case 'switchgear':
      return `<svg ${strokeAttrs}><rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M12 3v18M7.5 8h2M7.5 11.5h2M14.5 8h2M15.5 13l-1.2 2.2h2.2l-1.2 2.3"/></svg>`;
    case 'monitoring':
      return `<svg ${strokeAttrs}><path d="M3 16c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2M3 20h18M7 13V6h3v7M14 13V4h3v9"/></svg>`;
    case 'drawing':
      return `<svg ${strokeAttrs}><rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 9h18M8 9v11M12 13h6M12 16.5h4"/></svg>`;
    case 'checklist':
      return `<svg ${strokeAttrs}><rect x="5" y="4" width="14" height="17" rx="1.5"/><path d="M9 4V3h6v1M8.5 10.5l1.5 1.5 2.5-2.5M14 11h2.5M8.5 15.5l1.5 1.5 2.5-2.5M14 16h2.5"/></svg>`;
    case 'briefcase':
      return `<svg ${strokeAttrs}><rect x="3" y="7" width="18" height="13" rx="1.5"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12h18"/></svg>`;
    case 'book-open':
      return `<svg ${strokeAttrs}><path d="M12 6.5C10.4 5.3 8.2 4.8 4 5v13c4.2-.2 6.4.3 8 1.5 1.6-1.2 3.8-1.7 8-1.5V5c-4.2-.2-6.4.3-8 1.5ZM12 6.5v13"/></svg>`;
    case 'video':
      return `<svg ${strokeAttrs}><rect x="3" y="5" width="13" height="14" rx="1.5"/><path d="m16 10 5-3v10l-5-3v-4Z"/></svg>`;
    case 'newspaper':
      return `<svg ${strokeAttrs}><rect x="3" y="4" width="14" height="16" rx="1"/><path d="M17 8h3a1 1 0 0 1 1 1v9a2 2 0 0 1-2 2h-2M6.5 8h7M6.5 12h7M6.5 16h4"/></svg>`;
    case 'wrench':
      return `<svg ${strokeAttrs}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"/></svg>`;
    case 'zap':
      return `<svg ${strokeAttrs}><path d="M13 2 4.5 13h6.5l-1 9L19.5 11H13V2Z"/></svg>`;
    case 'gauge':
      return `<svg ${strokeAttrs}><path d="M5.2 18.5A9 9 0 1 1 18.8 18.5"/><path d="m12 13 4-4M12 13h.01M8 18.5h8"/></svg>`;
    case 'sliders':
      return `<svg ${strokeAttrs}><path d="M4 7h10M18 7h2M4 17h4M12 17h8M4 12h16"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>`;
    case 'cpu':
      return `<svg ${strokeAttrs}><rect x="7" y="7" width="10" height="10" rx="1"/><path d="M9 4v3M15 4v3M9 17v3M15 17v3M4 9h3M4 15h3M17 9h3M17 15h3"/></svg>`;
    case 'activity':
      return `<svg ${strokeAttrs}><path d="M3 12h4l2.5-6 4 12 2.5-6H21"/></svg>`;
    case 'phone':
      return `<svg ${strokeAttrs}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
    case 'clock':
      return `<svg ${strokeAttrs}><circle cx="12" cy="12" r="9.5"/><polyline points="12 6.5 12 12 15.5 14"/></svg>`;
    case 'tiktok':
      return `<svg ${strokeAttrs}><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>`;
    case 'facebook':
      return `<svg ${strokeAttrs}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z"/></svg>`;
    case 'chevron-down':
      return `<svg class="${escapeHtml(className)}" width="${size}" height="${size}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>`;
    case 'arrow-right':
      return `<svg class="${escapeHtml(className)}" width="${size}" height="${size}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>`;
    case 'x':
      return `<svg class="${escapeHtml(className)}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
  }
}

export function extractTopBarContactInfo(doc: Document = document): readonly MobileDrawerContactItem[] {
  const topbar = doc.querySelector('.hl-topbar, .top-bar');
  if (!topbar) return [];

  const items: MobileDrawerContactItem[] = [];

  const phoneEl = topbar.querySelector<HTMLAnchorElement>('a[href^="tel:"]');
  if (phoneEl) {
    const href = phoneEl.getAttribute('href')?.trim() ?? '';
    const label = phoneEl.textContent?.replace(/\s+/g, ' ').trim() ?? '';
    if (label && isSafeContactHref('phone', href)) {
      items.push({ kind: 'phone', label, href });
    }
  }

  const emailEl = topbar.querySelector<HTMLAnchorElement>('a[href^="mailto:"]');
  if (emailEl) {
    const href = emailEl.getAttribute('href')?.trim() ?? '';
    const label =
      emailEl.querySelector('.hl-topbar-email-text')?.textContent?.trim() ||
      emailEl.getAttribute('aria-label')?.trim() ||
      emailEl.textContent?.replace(/\s+/g, ' ').trim() ||
      '';
    if (label && isSafeContactHref('email', href)) {
      items.push({ kind: 'email', label, href });
    }
  }

  const hoursEl = topbar.querySelector('.hl-topbar-hours');
  if (hoursEl) {
    const label = hoursEl.textContent?.replace(/\s+/g, ' ').trim() ?? '';
    if (label) {
      items.push({ kind: 'hours', label });
    }
  }

  const tiktokEl = topbar.querySelector<HTMLAnchorElement>('a[href*="tiktok.com"]');
  if (tiktokEl) {
    const href = tiktokEl.getAttribute('href')?.trim() ?? '';
    const label = tiktokEl.textContent?.replace(/\s+/g, ' ').trim() || 'TikTok';
    if (isSafeContactHref('tiktok', href)) {
      items.push({ kind: 'tiktok', label, href, external: true });
    }
  }

  const facebookEl = topbar.querySelector<HTMLAnchorElement>('a[href*="facebook.com"]');
  if (facebookEl) {
    const href = facebookEl.getAttribute('href')?.trim() ?? '';
    const label = facebookEl.textContent?.replace(/\s+/g, ' ').trim() || 'Facebook';
    if (isSafeContactHref('facebook', href)) {
      items.push({ kind: 'facebook', label, href, external: true });
    }
  }

  return items;
}

export function buildMobileDrawerInnerHtml(
  lang: NavigationLanguage,
  contactItems: readonly MobileDrawerContactItem[],
  baseUrl = '/'
): string {
  const labels = NAVIGATION_MOBILE_LABELS[lang];
  const homeHref = buildHomeHref(lang, baseUrl);
  const logoSrc = `${baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`}hailam-ec-logo.png`;
  const services = getMobileDrawerServices();

  const renderAccordionItem = (
    id: MobileDrawerAccordionId,
    label: string,
    icon: NavigationIconId,
    bodyHtml: string
  ): string => {
    const panelId = `hl-md-panel-${id}`;
    return `
      <li class="hl-md-item">
        <button type="button" class="hl-md-row hl-md-acc-trigger" data-hl-md-accordion="${id}" aria-expanded="false" aria-controls="${panelId}">
          <span class="hl-md-row-left">
            ${renderDrawerIcon(icon, 'hl-md-row-icon', 20)}
            <span class="hl-md-row-label">${escapeHtml(label)}</span>
          </span>
          ${renderDrawerIcon('chevron-down', 'hl-md-chevron', 16)}
        </button>
        <div id="${panelId}" class="hl-md-panel" hidden inert>
          <div class="hl-md-panel-inner">
            ${bodyHtml}
          </div>
        </div>
      </li>`;
  };

  const renderDirectLinkItem = (label: string, href: string, icon: NavigationIconId): string => `
      <li class="hl-md-item">
        <a href="${escapeHtml(href)}" class="hl-md-row hl-md-direct-link">
          <span class="hl-md-row-left">
            ${renderDrawerIcon(icon, 'hl-md-row-icon', 20)}
            <span class="hl-md-row-label">${escapeHtml(label)}</span>
          </span>
        </a>
      </li>`;

  const aboutBody = `
    <ul class="hl-md-sublist">
      ${NAVIGATION_ABOUT_ITEMS.filter((item) => isInternalSafeHref(item.href))
        .map(
          (item) => `
        <li>
          <a href="${escapeHtml(resolveNavigationHref(item.href, lang))}" class="hl-md-sublink">
            ${renderDrawerIcon(item.icon ?? 'file-text', 'hl-md-subicon', 18)}
            <span class="hl-md-sublabel">${escapeHtml(item.label[lang])}</span>
          </a>
        </li>`
        )
        .join('')}
    </ul>`;

  const servicesBody = `
    <ul class="hl-md-sublist hl-md-sublist--services">
      ${services
        .map((item) => {
          const href = resolveNavigationHref(item.href, lang);
          return `
        <li>
          <a href="${escapeHtml(href)}" class="hl-md-sublink hl-md-sublink--service" data-hl-md-service-slug="${escapeHtml(item.slug)}">
            ${renderDrawerIcon(item.icon, 'hl-md-subicon hl-md-subicon--service', 20)}
            <span class="hl-md-sublabel">${escapeHtml(item.label[lang])}</span>
            ${renderDrawerIcon('arrow-right', 'hl-md-subarrow', 14)}
          </a>
        </li>`;
        })
        .join('')}
    </ul>
    <div class="hl-md-subfooter">
      <a href="#services" class="hl-md-subfooter-link">
        <span>${escapeHtml(labels.exploreAllServices)}</span>
        ${renderDrawerIcon('arrow-right', 'hl-md-subfooter-arrow', 14)}
      </a>
    </div>`;

  const knowledgeBody = `
    <ul class="hl-md-sublist">
      ${NAVIGATION_KNOWLEDGE_ITEMS.map((item) => {
        const href = resolveNavigationHref(item.href, lang);
        return `
        <li>
          <a href="${escapeHtml(href)}" class="hl-md-sublink">
            ${renderDrawerIcon(item.icon ?? 'book-open', 'hl-md-subicon', 18)}
            <span class="hl-md-sublabel">${escapeHtml(item.label[lang])}</span>
          </a>
        </li>`;
      }).join('')}
    </ul>`;

  const toolsBody = `
    <ul class="hl-md-sublist">
      ${NAVIGATION_TOOL_ITEMS.map((item) => {
        const href = resolveNavigationHref(item.href, lang);
        const codeHtml = item.code
          ? `<span class="hl-md-tool-code">${escapeHtml(item.code)}.</span>`
          : '';
        return `
        <li>
          <a href="${escapeHtml(href)}" class="hl-md-sublink">
            ${renderDrawerIcon(item.icon ?? 'wrench', 'hl-md-subicon', 18)}
            <span class="hl-md-sublabel">${codeHtml}${escapeHtml(item.label[lang])}</span>
          </a>
        </li>`;
      }).join('')}
    </ul>
    <div class="hl-md-subfooter">
      <a href="${escapeHtml(buildToolHref(lang))}" class="hl-md-subfooter-link">
        <span>${escapeHtml(labels.allTools)}</span>
        ${renderDrawerIcon('arrow-right', 'hl-md-subfooter-arrow', 14)}
      </a>
    </div>`;

  const contactIconFor = (kind: MobileDrawerContactItem['kind']): NavigationIconId => {
    if (kind === 'phone') return 'phone';
    if (kind === 'email') return 'mail';
    if (kind === 'hours') return 'clock';
    if (kind === 'tiktok') return 'tiktok';
    return 'facebook';
  };

  const contactHtml =
    contactItems.length > 0
      ? `
      <div class="hl-md-contact">
        <p class="hl-md-contact-heading">${escapeHtml(labels.contactHeading)}</p>
        <ul class="hl-md-contact-list">
          ${contactItems
            .map((item) => {
              const iconSvg = renderDrawerIcon(contactIconFor(item.kind), 'hl-md-contact-icon', 16);
              if (item.href) {
                const relAttrs = item.external ? ' target="_blank" rel="noopener noreferrer"' : '';
                return `
            <li>
              <a href="${escapeHtml(item.href)}" class="hl-md-contact-item hl-md-contact-link"${relAttrs}>
                ${iconSvg}
                <span>${escapeHtml(item.label)}</span>
              </a>
            </li>`;
              }
              return `
            <li class="hl-md-contact-item">
              ${iconSvg}
              <span>${escapeHtml(item.label)}</span>
            </li>`;
            })
            .join('')}
        </ul>
      </div>`
      : '';

  return `
    <div class="hl-mobile-drawer__surface" role="document">
      <div class="hl-mobile-drawer__header">
        <a href="${escapeHtml(homeHref)}" class="hl-mobile-drawer__logo">
          <img src="${escapeHtml(logoSrc)}" width="924" height="596" decoding="async" alt="${escapeHtml(labels.logoAlt)}" />
        </a>
        <button type="button" class="hl-mobile-drawer__close" data-hl-md-close aria-label="${escapeHtml(labels.closeMenu)}">
          ${renderDrawerIcon('x', 'hl-md-close-icon', 24)}
        </button>
      </div>
      <nav class="hl-mobile-drawer__body" aria-label="${escapeHtml(labels.drawerAriaLabel)}">
        <ul class="hl-md-list">
          ${renderDirectLinkItem(labels.home, homeHref, 'home')}
          ${renderAccordionItem('about', labels.about, 'building', aboutBody)}
          ${renderAccordionItem('services', labels.services, 'layers', servicesBody)}
          ${renderDirectLinkItem(labels.capabilities, '#projects', 'briefcase')}
          ${renderAccordionItem('knowledge', labels.knowledge, 'book-open', knowledgeBody)}
          ${renderAccordionItem('tools', labels.tools, 'wrench', toolsBody)}
          ${renderDirectLinkItem(labels.contact, '#contact', 'mail')}
        </ul>
        ${contactHtml}
      </nav>
      <div class="hl-mobile-drawer__footer">
        <a href="#contact" class="hl-mobile-drawer__cta">
          <span>${escapeHtml(NAVIGATION_CTA_LABELS[lang])}</span>
          ${renderDrawerIcon('arrow-right', 'hl-md-cta-arrow', 16)}
        </a>
      </div>
    </div>`;
}

export interface InitMobileDrawerOptions {
  baseUrl?: string;
  lang?: NavigationLanguage;
  onAnchorNavigate?: (href: string) => void;
}

export function initMobileDrawer(
  toggleBtn: HTMLButtonElement | null = document.querySelector<HTMLButtonElement>('.mobile-menu-toggle'),
  options: InitMobileDrawerOptions = {}
): MobileDrawerController | null {
  if (!toggleBtn) return null;

  const existing = ACTIVE_DRAWER_CONTROLLERS.get(toggleBtn);
  if (existing) return existing;

  const lang: NavigationLanguage = options.lang ?? getLangFromWindow();
  const baseUrl = options.baseUrl ?? '/';
  const labels = NAVIGATION_MOBILE_LABELS[lang];

  let dialog = document.getElementById(MOBILE_DRAWER_DIALOG_ID) as HTMLDialogElement | null;
  let createdDialog = false;
  if (!dialog) {
    dialog = document.createElement('dialog') as HTMLDialogElement;
    dialog.id = MOBILE_DRAWER_DIALOG_ID;
    dialog.className = 'hl-mobile-drawer';
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-label', labels.drawerAriaLabel);
    dialog.setAttribute('data-hl-drawer-lang', lang);
    dialog.innerHTML = buildMobileDrawerInnerHtml(lang, extractTopBarContactInfo(document), baseUrl);
    document.body.appendChild(dialog);
    createdDialog = true;
  }

  // Upgrade hamburger ARIA to point to the drawer dialog (no duplicate controllers)
  const originalAriaControls = toggleBtn.getAttribute('aria-controls');
  toggleBtn.setAttribute('aria-controls', MOBILE_DRAWER_DIALOG_ID);
  toggleBtn.setAttribute('aria-expanded', 'false');
  toggleBtn.setAttribute('aria-label', labels.openMenu);
  toggleBtn.setAttribute('data-hl-drawer-initialized', 'true');

  // Hide legacy dropdown panel while enhanced drawer is active
  const legacyNav = document.getElementById('primary-navigation');
  if (legacyNav) {
    legacyNav.classList.remove('is-open');
    legacyNav.setAttribute('data-hl-legacy-nav-superseded', 'true');
  }

  const closeBtn = dialog.querySelector<HTMLButtonElement>('[data-hl-md-close]');
  const accordionTriggers = Array.from(
    dialog.querySelectorAll<HTMLButtonElement>('[data-hl-md-accordion]')
  );

  interface AccordionEntry {
    id: MobileDrawerAccordionId;
    trigger: HTMLButtonElement;
    panel: HTMLElement;
  }

  const accordions = new Map<MobileDrawerAccordionId, AccordionEntry>();
  accordionTriggers.forEach((trigger) => {
    const rawId = trigger.getAttribute('data-hl-md-accordion') as MobileDrawerAccordionId | null;
    if (!rawId || !ACCORDION_IDS.includes(rawId)) return;
    const panelId = trigger.getAttribute('aria-controls');
    const panel = panelId ? dialog!.querySelector<HTMLElement>(`#${panelId}`) ?? document.getElementById(panelId) : null;
    if (!panel) return;
    accordions.set(rawId, { id: rawId, trigger, panel });
  });

  let drawerOpen = false;
  let scrollLocked = false;
  let openAccordionId: MobileDrawerAccordionId | null = null;
  let savedScrollY = 0;
  let closeTimer: number | null = null;
  let openRafId: number | null = null;
  const accordionTimers = new Map<MobileDrawerAccordionId, number>();
  let destroyed = false;

  const savedBodyStyles: Record<string, string> = {};
  const LOCK_PROPS = ['position', 'top', 'left', 'right', 'width', 'overflow'] as const;

  const listeners: Array<() => void> = [];
  const bind = (
    target: EventTarget,
    type: string,
    handler: EventListenerOrEventListenerObject,
    opts?: AddEventListenerOptions
  ) => {
    target.addEventListener(type, handler, opts);
    listeners.push(() => target.removeEventListener(type, handler, opts));
  };

  const clearCloseTimer = () => {
    if (closeTimer !== null) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
  };

  const clearOpenRaf = () => {
    if (openRafId !== null && typeof window.cancelAnimationFrame === 'function') {
      window.cancelAnimationFrame(openRafId);
      openRafId = null;
    }
  };

  const clearAccordionTimer = (id: MobileDrawerAccordionId) => {
    const timer = accordionTimers.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      accordionTimers.delete(id);
    }
  };

  const clearAllTimers = () => {
    clearCloseTimer();
    clearOpenRaf();
    accordionTimers.forEach((timer) => window.clearTimeout(timer));
    accordionTimers.clear();
  };

  const lockBodyScroll = () => {
    if (scrollLocked) return;
    scrollLocked = true;
    savedScrollY = typeof window.scrollY === 'number' ? window.scrollY : 0;
    const bodyStyle = document.body.style;
    LOCK_PROPS.forEach((prop) => {
      savedBodyStyles[prop] = bodyStyle[prop];
    });
    bodyStyle.position = 'fixed';
    bodyStyle.top = `-${savedScrollY}px`;
    bodyStyle.left = '0';
    bodyStyle.right = '0';
    bodyStyle.width = '100%';
    bodyStyle.overflow = 'hidden';
    document.documentElement.classList.add(MOBILE_DRAWER_OPEN_CLASS);
  };

  const unlockBodyScroll = (restoreScrollPosition: boolean) => {
    if (!scrollLocked) return;
    scrollLocked = false;
    const bodyStyle = document.body.style;
    LOCK_PROPS.forEach((prop) => {
      bodyStyle[prop] = savedBodyStyles[prop] ?? '';
    });
    document.documentElement.classList.remove(MOBILE_DRAWER_OPEN_CLASS);

    if (restoreScrollPosition && typeof window.scrollTo === 'function') {
      try {
        window.scrollTo({ top: savedScrollY, behavior: 'instant' as ScrollBehavior });
      } catch {
        window.scrollTo(0, savedScrollY);
      }
    }
  };

  const setAccordionState = (
    entry: AccordionEntry,
    expanded: boolean,
    immediate = false
  ) => {
    clearAccordionTimer(entry.id);
    entry.trigger.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    entry.trigger.classList.toggle('is-open', expanded);

    if (expanded) {
      entry.panel.removeAttribute('hidden');
      entry.panel.removeAttribute('inert');
      if (immediate || prefersReducedMotion()) {
        entry.panel.classList.add('is-expanded');
      } else {
        entry.panel.classList.remove('is-expanded');
        if (typeof window.requestAnimationFrame === 'function') {
          window.requestAnimationFrame(() => {
            if (!destroyed && openAccordionId === entry.id) {
              entry.panel.classList.add('is-expanded');
            }
          });
        } else {
          window.setTimeout(() => {
            if (!destroyed && openAccordionId === entry.id) {
              entry.panel.classList.add('is-expanded');
            }
          }, 0);
        }
      }
    } else {
      entry.panel.classList.remove('is-expanded');
      if (immediate || prefersReducedMotion()) {
        entry.panel.setAttribute('hidden', '');
        entry.panel.setAttribute('inert', '');
      } else {
        const timer = window.setTimeout(() => {
          accordionTimers.delete(entry.id);
          if (!destroyed && openAccordionId !== entry.id) {
            entry.panel.setAttribute('hidden', '');
            entry.panel.setAttribute('inert', '');
          }
        }, MOBILE_DRAWER_ACCORDION_TRANSITION_MS);
        accordionTimers.set(entry.id, timer);
      }
    }
  };

  const closeAllAccordions = (immediate = false) => {
    accordions.forEach((entry) => setAccordionState(entry, false, immediate));
    openAccordionId = null;
  };

  const toggleAccordion = (id: MobileDrawerAccordionId) => {
    if (destroyed) return;
    const target = accordions.get(id);
    if (!target) return;

    if (openAccordionId === id) {
      openAccordionId = null;
      setAccordionState(target, false, false);
      return;
    }

    if (openAccordionId && openAccordionId !== id) {
      const prev = accordions.get(openAccordionId);
      if (prev) setAccordionState(prev, false, true);
    }

    openAccordionId = id;
    setAccordionState(target, true, false);
  };

  const finishCloseDialog = (restoreFocus: boolean, restoreScrollPosition: boolean) => {
    dialog!.classList.remove('is-open', 'is-closing');
    if (typeof dialog!.close === 'function') {
      try {
        if (dialog!.hasAttribute('open')) dialog!.close();
      } catch {
        dialog!.removeAttribute('open');
      }
    } else {
      dialog!.removeAttribute('open');
    }
    unlockBodyScroll(restoreScrollPosition);
    if (restoreFocus) {
      toggleBtn.focus();
    }
  };

  const close = (opts: { restoreFocus?: boolean; immediate?: boolean; skipScrollRestore?: boolean } = {}) => {
    if (destroyed || !drawerOpen) return;
    drawerOpen = false;
    clearOpenRaf();
    clearCloseTimer();

    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.setAttribute('aria-label', labels.openMenu);

    const shouldRestoreFocus = Boolean(opts.restoreFocus);
    const shouldRestoreScroll = !opts.skipScrollRestore;

    if (opts.immediate || prefersReducedMotion()) {
      finishCloseDialog(shouldRestoreFocus, shouldRestoreScroll);
      return;
    }

    dialog!.classList.remove('is-open');
    dialog!.classList.add('is-closing');
    closeTimer = window.setTimeout(() => {
      closeTimer = null;
      if (!destroyed && !drawerOpen) {
        finishCloseDialog(shouldRestoreFocus, shouldRestoreScroll);
      }
    }, MOBILE_DRAWER_TRANSITION_MS);
  };

  const open = () => {
    if (destroyed || drawerOpen) return;
    clearCloseTimer();
    clearOpenRaf();
    drawerOpen = true;

    lockBodyScroll();
    toggleBtn.setAttribute('aria-expanded', 'true');
    toggleBtn.setAttribute('aria-label', labels.closeMenu);

    dialog!.classList.remove('is-closing');
    if (typeof dialog!.showModal === 'function') {
      try {
        if (!dialog!.hasAttribute('open')) {
          dialog!.showModal();
        }
      } catch {
        dialog!.setAttribute('open', '');
      }
    } else {
      dialog!.setAttribute('open', '');
    }

    if (prefersReducedMotion()) {
      dialog!.classList.add('is-open');
    } else if (typeof window.requestAnimationFrame === 'function') {
      openRafId = window.requestAnimationFrame(() => {
        openRafId = null;
        if (!destroyed && drawerOpen) {
          dialog!.classList.add('is-open');
        }
      });
    } else {
      dialog!.classList.add('is-open');
    }

    if (closeBtn) {
      closeBtn.focus();
    }
  };

  const toggle = () => {
    if (drawerOpen) {
      close({ restoreFocus: true });
    } else {
      open();
    }
  };

  const navigateToAnchor = (href: string) => {
    const id = href.slice(1);
    const target = id ? document.getElementById(id) : null;
    close({ restoreFocus: false, immediate: true, skipScrollRestore: true });

    if (target) {
      try {
        if (window.location.hash !== href && typeof window.history?.pushState === 'function') {
          window.history.pushState(null, '', href);
        }
      } catch {
        // Ignore history restrictions
      }
      options.onAnchorNavigate?.(href);
      if (typeof target.scrollIntoView === 'function') {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    }
  };

  // Initialize all accordions closed & inert
  closeAllAccordions(true);

  // Toggle button click
  bind(toggleBtn, 'click', (evt) => {
    evt.preventDefault();
    toggle();
  });

  // Close button click
  if (closeBtn) {
    bind(closeBtn, 'click', (evt) => {
      evt.preventDefault();
      close({ restoreFocus: true });
    });
  }

  // Backdrop click (click outside surface directly on <dialog>)
  bind(dialog, 'click', (evt) => {
    if (!drawerOpen) return;
    if (evt.target === dialog) {
      close({ restoreFocus: false });
    }
  });

  // Native <dialog> Escape key emits 'cancel'
  bind(dialog, 'cancel', (evt) => {
    evt.preventDefault();
    if (drawerOpen) {
      close({ restoreFocus: true });
    }
  });

  // Accordion triggers
  accordions.forEach((entry) => {
    bind(entry.trigger, 'click', (evt) => {
      evt.preventDefault();
      toggleAccordion(entry.id);
    });
  });

  // Links inside drawer: close cleanly on click; handle in-page anchors without restoring old scrollY
  dialog.querySelectorAll<HTMLAnchorElement>('a').forEach((link) => {
    bind(link, 'click', (evt) => {
      const href = link.getAttribute('href') ?? '';
      if (href.startsWith('#') && href.length > 1) {
        evt.preventDefault();
        navigateToAnchor(href);
        return;
      }
      if (drawerOpen) {
        close({ restoreFocus: false, immediate: true, skipScrollRestore: true });
      }
    });
  });

  // Close cleanly when resizing from mobile to desktop (>= 1200px)
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    const mql = window.matchMedia(`(min-width: ${NAVIGATION_DESKTOP_BREAKPOINT_PX}px)`);
    const onViewportChange = (evt: MediaQueryListEvent) => {
      if (evt.matches && drawerOpen) {
        close({ restoreFocus: false, immediate: true });
      }
    };
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', onViewportChange);
      listeners.push(() => mql.removeEventListener('change', onViewportChange));
    }
  }

  const controller: MobileDrawerController = {
    open,
    close,
    toggle,
    isOpen: () => drawerOpen,
    getOpenAccordionId: () => openAccordionId,
    toggleAccordion,
    closeAllAccordions,
    destroy: () => {
      if (destroyed) return;
      if (drawerOpen) {
        drawerOpen = false;
        finishCloseDialog(false, true);
      }
      destroyed = true;
      clearAllTimers();
      closeAllAccordions(true);
      listeners.forEach((off) => off());
      listeners.length = 0;

      if (originalAriaControls !== null) {
        toggleBtn.setAttribute('aria-controls', originalAriaControls);
      }
      toggleBtn.removeAttribute('data-hl-drawer-initialized');
      toggleBtn.setAttribute('aria-expanded', 'false');
      if (legacyNav) {
        legacyNav.removeAttribute('data-hl-legacy-nav-superseded');
      }
      if (createdDialog && dialog?.parentNode) {
        dialog.parentNode.removeChild(dialog);
      }
      ACTIVE_DRAWER_CONTROLLERS.delete(toggleBtn);
    },
  };

  ACTIVE_DRAWER_CONTROLLERS.set(toggleBtn, controller);
  return controller;
}
