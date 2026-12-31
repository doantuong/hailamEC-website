/// <reference types="vite/client" />
import React, { Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { initSiteHeader } from './navigation/site-header-controller';
import type { SampleLanguage } from './engineering-samples/types';
import { initAnalytics } from './utils/analytics';

const ConsentBanner = lazy(() => import('./components/ConsentBanner'));
const FloatingContact = lazy(() => import('../components/FloatingContact'));

function getLang(): SampleLanguage {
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

function initConsentBanner(lang: SampleLanguage) {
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

function initFloatingContact(lang: SampleLanguage) {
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

function bootEngineeringSamplesPage() {
  initAnalytics();
  const lang = getLang();
  initSiteHeader({
    lang,
    baseUrl: '/',
    allowProjectRoutes: false,
  });
  initConsentBanner(lang);
  initFloatingContact(lang);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootEngineeringSamplesPage, { once: true });
} else {
  bootEngineeringSamplesPage();
}
