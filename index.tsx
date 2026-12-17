/// <reference types="vite/client" />
import React from 'react';
import { createRoot } from 'react-dom/client';
import FloatingContact from './components/FloatingContact';
import FAQSection from './src/components/FAQSection';
import ProjectsSection from './src/components/ProjectsSection';
import Calculators from './src/components/Calculators';
import { companyProfile } from './src/config/company';
import { initContactForm } from './src/utils/contactForm';

// Helper to determine language from path
function getLang(): 'vi' | 'en' {
  if (window.location.pathname.startsWith('/en')) return 'en';
  return 'vi'; // Default to vietnamese for root / and /vi/
}

function initCompanyProfileLinks() {
  const profileIframe = document.getElementById('company-profile-iframe') as HTMLIFrameElement;
  if (profileIframe && profileIframe.src !== companyProfile.embedUrl) {
    profileIframe.src = companyProfile.embedUrl;
  }

  const profileLinks = document.querySelectorAll('.company-profile-link');
  profileLinks.forEach(link => {
    (link as HTMLAnchorElement).href = companyProfile.viewUrl;
  });
}

function initFloatingContact() {
  const CONTAINER_ID = 'hailamec-floating-contact-root';
  if (document.getElementById(CONTAINER_ID)) return;
  if (!document.body) return;

  const rootEl = document.createElement('div');
  rootEl.id = CONTAINER_ID;
  document.body.appendChild(rootEl);

  const root = createRoot(rootEl);
  root.render(<FloatingContact />);
}

function initReactComponents() {
  const lang = getLang();

  const projectsRoot = document.getElementById('react-projects-root');
  if (projectsRoot && !projectsRoot.hasAttribute('data-mounted')) {
    projectsRoot.setAttribute('data-mounted', 'true');
    createRoot(projectsRoot).render(<ProjectsSection lang={lang} />);
  }

  const faqRoot = document.getElementById('react-faq-root');
  if (faqRoot && !faqRoot.hasAttribute('data-mounted')) {
    faqRoot.setAttribute('data-mounted', 'true');
    createRoot(faqRoot).render(<FAQSection lang={lang} />);
  }
  
  const calculatorsRoot = document.getElementById('react-calculators-root');
  if (calculatorsRoot && !calculatorsRoot.hasAttribute('data-mounted')) {
    calculatorsRoot.setAttribute('data-mounted', 'true');
    // For tools page we default to english but can pass lang
    createRoot(calculatorsRoot).render(<Calculators lang={lang} />);
  }
}

function initMobileNavigation() {
  const toggleBtn = document.querySelector<HTMLButtonElement>('.mobile-menu-toggle');
  const nav = document.getElementById('primary-navigation');
  const header = document.querySelector<HTMLElement>('header.site-header');

  if (!toggleBtn || !nav || toggleBtn.hasAttribute('data-nav-initialized')) return;
  toggleBtn.setAttribute('data-nav-initialized', 'true');

  const lang = getLang();
  const openLabel = lang === 'en' ? 'Open navigation menu' : 'Mở menu điều hướng';
  const closeLabel = lang === 'en' ? 'Close navigation menu' : 'Đóng menu điều hướng';

  const updateMenuMaxHeight = () => {
    if (!header || !nav.classList.contains('is-open')) return;
    const headerBottom = header.getBoundingClientRect().bottom;
    const availableHeight = Math.max(160, Math.floor(window.innerHeight - headerBottom));
    nav.style.setProperty('--mobile-nav-max-height', `${availableHeight}px`);
  };

  const setMenuState = (open: boolean, restoreFocus = false) => {
    nav.classList.toggle('is-open', open);
    toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggleBtn.setAttribute('aria-label', open ? closeLabel : openLabel);
    if (open) {
      updateMenuMaxHeight();
    } else {
      nav.style.removeProperty('--mobile-nav-max-height');
      if (restoreFocus) {
        toggleBtn.focus();
      }
    }
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = nav.classList.contains('is-open');
    setMenuState(!isOpen);
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (nav.classList.contains('is-open')) {
        setMenuState(false);
      }
    });
  });

  document.addEventListener('click', (event) => {
    if (!nav.classList.contains('is-open')) return;
    const target = event.target as Node | null;
    if (header && target && !header.contains(target)) {
      setMenuState(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenuState(false, true);
    }
  });

  window.addEventListener('resize', updateMenuMaxHeight, { passive: true });
  window.addEventListener('orientationchange', updateMenuMaxHeight, { passive: true });
  window.addEventListener('scroll', updateMenuMaxHeight, { passive: true });

  const desktopMediaQuery = window.matchMedia('(min-width: 1200px)');
  const handleViewportChange = (e: MediaQueryListEvent | MediaQueryList) => {
    if (e.matches && nav.classList.contains('is-open')) {
      setMenuState(false);
    }
  };

  if (typeof desktopMediaQuery.addEventListener === 'function') {
    desktopMediaQuery.addEventListener('change', handleViewportChange);
  } else if (typeof desktopMediaQuery.addListener === 'function') {
    desktopMediaQuery.addListener(handleViewportChange);
  }
}

type SupportedLang = 'vi' | 'en';

const SHARED_PUBLIC_ANCHORS = new Set<string>([
  'hero',
  'about',
  'services',
  'service-instrumentation',
  'smart-dashboard',
  'why-us',
  'projects',
  'react-projects-root',
  'react-faq-root',
  'process',
  'cta',
  'technical',
  'technical-plc',
  'technical-electrical',
  'profile',
  'contact',
]);

// Language-specific public anchors and cross-language fallbacks (update in Phase 07 if EN EPC page/section is added)
const LANGUAGE_SPECIFIC_ANCHORS: Record<SupportedLang, Readonly<Record<string, string>>> = {
  vi: {
    'service-epc': 'service-epc',
  },
  en: {
    'service-epc': 'about',
  },
};

function getSafeLanguageBasePath(targetLang: SupportedLang): string {
  const rawBase = (import.meta.env.BASE_URL || '/').trim();
  const normalizedBase = rawBase.startsWith('/') ? rawBase : `/${rawBase}`;
  const basePrefix = normalizedBase.endsWith('/') ? normalizedBase : `${normalizedBase}/`;
  return `${basePrefix}${targetLang}/`;
}

function normalizeQueryString(rawSearch: string): string {
  if (!rawSearch || rawSearch === '?') return '';
  return rawSearch.startsWith('?') ? rawSearch : `?${rawSearch}`;
}

function resolveLanguageAnchor(rawHash: string, targetLang: SupportedLang): string {
  if (!rawHash || rawHash === '#') return '';
  const id = rawHash.startsWith('#') ? rawHash.slice(1) : rawHash;
  if (!id || id.includes('#')) return '';

  if (SHARED_PUBLIC_ANCHORS.has(id)) {
    return `#${id}`;
  }

  const mapping = LANGUAGE_SPECIFIC_ANCHORS[targetLang];
  if (!Object.hasOwn(mapping, id)) {
    return '';
  }

  const mapped = mapping[id];
  return typeof mapped === 'string' && mapped ? `#${mapped}` : '';
}

export function buildLanguageSwitchHref(
  _basePath: string,
  targetLang: SupportedLang,
  search: string,
  hash: string
): string {
  const safePath = getSafeLanguageBasePath(targetLang);
  const query = normalizeQueryString(search);
  const resolvedHash = resolveLanguageAnchor(hash, targetLang);
  return `${safePath}${query}${resolvedHash}`;
}

let languageSwitcherInitialized = false;

function initLanguageSwitcher() {
  if (languageSwitcherInitialized) return;

  const viEl = document.getElementById('lang-vi');
  const enEl = document.getElementById('lang-en');
  const viLink = viEl instanceof HTMLAnchorElement ? viEl : null;
  const enLink = enEl instanceof HTMLAnchorElement ? enEl : null;

  if (!viLink && !enLink) return;

  languageSwitcherInitialized = true;

  const viBasePath = viLink ? getSafeLanguageBasePath('vi') : null;
  const enBasePath = enLink ? getSafeLanguageBasePath('en') : null;

  const syncLanguageLinks = () => {
    const currentSearch = window.location.search;
    const currentHash = window.location.hash;

    if (viLink && viBasePath) {
      const nextViHref = buildLanguageSwitchHref(viBasePath, 'vi', currentSearch, currentHash);
      if (viLink.getAttribute('href') !== nextViHref) {
        viLink.setAttribute('href', nextViHref);
      }
    }

    if (enLink && enBasePath) {
      const nextEnHref = buildLanguageSwitchHref(enBasePath, 'en', currentSearch, currentHash);
      if (enLink.getAttribute('href') !== nextEnHref) {
        enLink.setAttribute('href', nextEnHref);
      }
    }
  };

  syncLanguageLinks();

  window.addEventListener('hashchange', syncLanguageLinks);
  window.addEventListener('popstate', syncLanguageLinks);
  window.addEventListener('pageshow', syncLanguageLinks);
}

function initializeAll() {
  initMobileNavigation();
  initLanguageSwitcher();
  initContactForm(getLang());
  initCompanyProfileLinks();
  initFloatingContact();
  initReactComponents();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeAll, { once: true });
} else {
  initializeAll();
}

if (!document.body) {
  const widgetObserver = new MutationObserver((_mutations, obs) => {
    if (document.body) {
      initializeAll();
      obs.disconnect();
    }
  });
  widgetObserver.observe(document.documentElement, { childList: true, subtree: true });
}


