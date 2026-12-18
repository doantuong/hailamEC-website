/// <reference types="vite/client" />
import React, { Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { companyProfile } from './src/config/company';
import { initContactForm } from './src/utils/contactForm';
import { initAnalytics, trackEvent } from './src/utils/analytics';

const FloatingContact = lazy(() => import('./components/FloatingContact'));
const FAQSection = lazy(() => import('./src/components/FAQSection'));
const ProjectsSection = lazy(() => import('./src/components/ProjectsSection'));
const Calculators = lazy(() => import('./src/components/Calculators'));
const ConsentBanner = lazy(() => import('./src/components/ConsentBanner'));

// Helper to determine language from path
function getLang(): 'vi' | 'en' {
  if (window.location.pathname.startsWith('/en')) return 'en';
  return 'vi'; // Default to vietnamese for root / and /vi/
}

function scheduleIdle(task: () => void, timeoutMs = 400): void {
  const win = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  };
  if (typeof win.requestIdleCallback === 'function') {
    win.requestIdleCallback(task, { timeout: timeoutMs });
  } else {
    window.setTimeout(task, 120);
  }
}

function mountDeferredSection(
  el: HTMLElement,
  renderNode: () => React.ReactNode
): void {
  if (el.hasAttribute('data-mounted')) return;
  let mounted = false;
  const mount = () => {
    if (mounted || el.hasAttribute('data-mounted')) return;
    mounted = true;
    el.setAttribute('data-mounted', 'true');
    createRoot(el).render(
      <Suspense fallback={null}>{renderNode()}</Suspense>
    );
  };

  if (typeof IntersectionObserver !== 'undefined') {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          mount();
        }
      },
      { rootMargin: '600px 0px' }
    );
    observer.observe(el);
    // Ensure interactive readiness shortly after initial load even without scroll
    scheduleIdle(() => {
      observer.disconnect();
      mount();
    }, 1500);
  } else {
    scheduleIdle(mount, 250);
  }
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

  const lang = getLang();
  const rootEl = document.createElement('div');
  rootEl.id = CONTAINER_ID;
  document.body.appendChild(rootEl);

  scheduleIdle(() => {
    createRoot(rootEl).render(
      <Suspense fallback={null}>
        <FloatingContact lang={lang} />
      </Suspense>
    );
  }, 800);
}

function initConsentBanner() {
  const CONTAINER_ID = 'hailamec-consent-root';
  if (document.getElementById(CONTAINER_ID)) return;
  if (!document.body) return;

  const lang = getLang();
  const rootEl = document.createElement('div');
  rootEl.id = CONTAINER_ID;
  document.body.appendChild(rootEl);

  scheduleIdle(() => {
    createRoot(rootEl).render(
      <Suspense fallback={null}>
        <ConsentBanner lang={lang} />
      </Suspense>
    );
  }, 600);
}

function initReactComponents() {
  const lang = getLang();

  const calculatorsRoot = document.getElementById('react-calculators-root');
  if (calculatorsRoot && !calculatorsRoot.hasAttribute('data-mounted')) {
    calculatorsRoot.setAttribute('data-mounted', 'true');
    createRoot(calculatorsRoot).render(
      <Suspense fallback={null}>
        <Calculators lang={lang} />
      </Suspense>
    );
  }

  const projectsRoot = document.getElementById('react-projects-root');
  if (projectsRoot) {
    mountDeferredSection(projectsRoot, () => <ProjectsSection lang={lang} />);
  }

  const faqRoot = document.getElementById('react-faq-root');
  if (faqRoot) {
    mountDeferredSection(faqRoot, () => <FAQSection lang={lang} />);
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
  'service-epc',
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

// Language-specific public anchors and cross-language fallbacks
const LANGUAGE_SPECIFIC_ANCHORS: Record<SupportedLang, Readonly<Record<string, string>>> = {
  vi: {},
  en: {},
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

function normalizeSearchText(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function initTechnicalArticleSearch() {
  const technicalSection = document.getElementById('technical');
  if (!technicalSection) return;

  const searchInput =
    technicalSection.querySelector<HTMLInputElement>('#technical-search-input') ||
    technicalSection.querySelector<HTMLInputElement>('.technical-search-input');
  if (!searchInput || searchInput.hasAttribute('data-search-initialized')) return;
  searchInput.setAttribute('data-search-initialized', 'true');

  const lang = getLang();
  const articles = Array.from(technicalSection.querySelectorAll<HTMLElement>('article.blog-post'));
  const moreTopicsBox = technicalSection.querySelector<HTMLElement>('.technical-more-topics');
  const topicItems = moreTopicsBox
    ? Array.from(moreTopicsBox.querySelectorAll<HTMLElement>('li'))
    : [];
  const statusEl = document.getElementById('technical-search-status');
  const noResultsEl = document.getElementById('technical-no-results');

  const articleIndex = articles.map((el) => ({
    el,
    text: normalizeSearchText(el.textContent || ''),
  }));
  const topicIndex = topicItems.map((el) => ({
    el,
    text: normalizeSearchText(el.textContent || ''),
  }));

  let searchTrackTimer: number | undefined;
  let lastTrackedSearchKey = '';
  let lastTotalMatches = articles.length + topicItems.length;

  const emitSearchEvent = (normalizedQuery: string, totalMatches: number) => {
    if (normalizedQuery.length < 2) return;
    const dedupKey = `${normalizedQuery}:${totalMatches}`;
    if (dedupKey === lastTrackedSearchKey) return;
    lastTrackedSearchKey = dedupKey;
    trackEvent('technical_article_search', {
      page_language: lang,
      search_result_count: totalMatches,
    });
  };

  const applyFilter = () => {
    const normalizedQuery = normalizeSearchText(searchInput.value);

    if (!normalizedQuery) {
      if (searchTrackTimer !== undefined) {
        window.clearTimeout(searchTrackTimer);
        searchTrackTimer = undefined;
      }
      lastTrackedSearchKey = '';
      lastTotalMatches = articles.length + topicItems.length;
      articleIndex.forEach(({ el }) => {
        el.hidden = false;
      });
      topicIndex.forEach(({ el }) => {
        el.hidden = false;
      });
      if (moreTopicsBox) {
        moreTopicsBox.hidden = false;
      }
      if (noResultsEl) {
        noResultsEl.hidden = true;
      }
      if (statusEl) {
        statusEl.textContent = '';
        statusEl.classList.remove('is-empty');
        statusEl.hidden = true;
      }
      return;
    }

    const tokens = normalizedQuery.split(' ').filter(Boolean);
    const matchesAll = (haystack: string) =>
      tokens.every((token) => haystack.includes(token));

    let matchedArticles = 0;
    articleIndex.forEach(({ el, text }) => {
      const matched = matchesAll(text);
      el.hidden = !matched;
      if (matched) matchedArticles += 1;
    });

    let matchedTopics = 0;
    topicIndex.forEach(({ el, text }) => {
      const matched = matchesAll(text);
      el.hidden = !matched;
      if (matched) matchedTopics += 1;
    });

    if (moreTopicsBox) {
      moreTopicsBox.hidden = matchedTopics === 0;
    }

    const totalMatches = matchedArticles + matchedTopics;
    lastTotalMatches = totalMatches;

    if (noResultsEl) {
      noResultsEl.hidden = totalMatches > 0;
    }

    if (statusEl) {
      if (totalMatches === 0) {
        statusEl.textContent =
          lang === 'en'
            ? 'No matching technical articles found.'
            : 'Không tìm thấy bài viết phù hợp.';
        statusEl.classList.add('is-empty');
      } else {
        statusEl.textContent =
          lang === 'en'
            ? `${totalMatches} matching result${totalMatches === 1 ? '' : 's'} found.`
            : `Tìm thấy ${totalMatches} kết quả phù hợp.`;
        statusEl.classList.remove('is-empty');
      }
      statusEl.hidden = false;
    }

    if (searchTrackTimer !== undefined) {
      window.clearTimeout(searchTrackTimer);
    }
    if (normalizedQuery.length >= 2) {
      searchTrackTimer = window.setTimeout(() => {
        emitSearchEvent(normalizedQuery, totalMatches);
      }, 600);
    }
  };

  searchInput.addEventListener('input', applyFilter);
  searchInput.addEventListener('search', applyFilter);
  searchInput.addEventListener('keydown', (event: KeyboardEvent) => {
    if (event.key === 'Enter') {
      if (searchTrackTimer !== undefined) {
        window.clearTimeout(searchTrackTimer);
        searchTrackTimer = undefined;
      }
      emitSearchEvent(normalizeSearchText(searchInput.value), lastTotalMatches);
    } else if (event.key === 'Escape' && searchInput.value !== '') {
      searchInput.value = '';
      applyFilter();
    }
  });
}

function initializeAll() {
  initAnalytics();
  initConsentBanner();
  initMobileNavigation();
  initLanguageSwitcher();
  initContactForm(getLang());
  initCompanyProfileLinks();
  initTechnicalArticleSearch();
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


