/// <reference types="vite/client" />
import React, { Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import EngineeringVideoPlayer from './components/EngineeringVideoPlayer';
import KnowledgeHub from './components/KnowledgeHub';
import { getVisibleArticles } from './knowledge/articles';
import { getCategoryById } from './knowledge/categories';
import type { Lang } from './knowledge/types';
import { initSiteHeader } from './navigation/site-header-controller';
import { initAnalytics } from './utils/analytics';

const ConsentBanner = lazy(() => import('./components/ConsentBanner'));
const FloatingContact = lazy(() => import('../components/FloatingContact'));

function getLang(): Lang {
  if (window.location.pathname.startsWith('/en')) return 'en';
  return 'vi';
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

function initConsentBanner(lang: Lang) {
  const CONTAINER_ID = 'hailam-consent-root';
  if (document.getElementById(CONTAINER_ID) || !document.body) return;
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

function initFloatingContact(lang: Lang) {
  const CONTAINER_ID = 'hailamec-floating-contact-root';
  if (document.getElementById(CONTAINER_ID) || !document.body) return;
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

function bootKnowledgePage() {
  initAnalytics();
  const lang = getLang();
  const siteHeader = initSiteHeader({
    lang,
    baseUrl: '/',
    allowProjectRoutes: false,
  });

  const hubRoot = document.getElementById('react-knowledge-root');
  if (hubRoot && !hubRoot.hasAttribute('data-mounted')) {
    hubRoot.setAttribute('data-mounted', 'true');
    createRoot(hubRoot).render(
      <KnowledgeHub
        lang={lang}
        onUrlChange={() => siteHeader?.syncLanguageLinks()}
      />
    );
  }

  const videoRoot = document.getElementById('react-video-player-root');
  if (videoRoot && !videoRoot.hasAttribute('data-mounted')) {
    const slug = videoRoot.getAttribute('data-slug');
    const article = slug
      ? getVisibleArticles().find((a) => a.slug === slug && a.video)
      : undefined;
    if (article?.video) {
      const cat = getCategoryById(article.category);
      videoRoot.setAttribute('data-mounted', 'true');
      createRoot(videoRoot).render(
        <EngineeringVideoPlayer
          video={article.video}
          lang={lang}
          coverArticle={{
            slug: article.slug,
            title: article.title[lang],
            category: article.category,
            categoryLabel: cat.label[lang],
          }}
        />
      );
    }
  }

  initConsentBanner(lang);
  initFloatingContact(lang);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootKnowledgePage, { once: true });
} else {
  bootKnowledgePage();
}
