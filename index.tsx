/// <reference types="vite/client" />
import React, { Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { companyProfile } from './src/config/company';
import { initContactForm } from './src/utils/contactForm';
import { initAnalytics, trackEvent } from './src/utils/analytics';
import { initHeroSlider } from './src/hero/hero-slider';
import { initDesktopNavigation } from './src/navigation/navigation-controller';
import { initMobileDrawer } from './src/navigation/mobile-drawer';
import { initLanguageSwitcher } from './src/navigation/language-switcher';
import { resolveLanguageSwitchHref } from './src/navigation/navigation-links';

const FloatingContact = lazy(() => import('./components/FloatingContact'));
const FAQSection = lazy(() => import('./src/components/FAQSection'));
const ProjectsSection = lazy(() => import('./src/components/ProjectsSection'));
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

  const projectsRoot = document.getElementById('react-projects-root');
  if (projectsRoot) {
    mountDeferredSection(projectsRoot, () => <ProjectsSection lang={lang} />);
  }

  const faqRoot = document.getElementById('react-faq-root');
  if (faqRoot) {
    mountDeferredSection(faqRoot, () => <FAQSection lang={lang} />);
  }
}


type SupportedLang = 'vi' | 'en';

export function buildLanguageSwitchHref(
  _basePath: string,
  targetLang: SupportedLang,
  search: string,
  hash: string
): string {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  return resolveLanguageSwitchHref({
    targetLang,
    pathname,
    search,
    hash,
    baseUrl: import.meta.env.BASE_URL || '/',
  });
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
  const languageSwitcher = initLanguageSwitcher({
    baseUrl: import.meta.env.BASE_URL || '/',
    allowProjectRoutes: false,
  });
  initMobileDrawer(document.querySelector<HTMLButtonElement>('.mobile-menu-toggle'), {
    baseUrl: import.meta.env.BASE_URL || '/',
    lang: getLang(),
    onAnchorNavigate: () => languageSwitcher?.sync(),
  });
  initDesktopNavigation();
  initHeroSlider();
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


