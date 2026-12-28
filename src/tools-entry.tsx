/// <reference types="vite/client" />
import React, { Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import Calculators from './components/Calculators';
import type { CalculatorSlug } from './engineering/formulas';
import { initSiteHeader } from './navigation/site-header-controller';
import { initAnalytics } from './utils/analytics';

const ConsentBanner = lazy(() => import('./components/ConsentBanner'));
const FloatingContact = lazy(() => import('../components/FloatingContact'));

function getLang(): 'vi' | 'en' {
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

function initConsentBanner(lang: 'vi' | 'en') {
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

function initFloatingContact(lang: 'vi' | 'en') {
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

function bootToolsPage() {
  initAnalytics();
  const lang = getLang();
  const siteHeader = initSiteHeader({
    lang,
    baseUrl: '/',
    allowProjectRoutes: false,
  });

  const calculatorsRoot = document.getElementById('react-calculators-root');
  if (calculatorsRoot && !calculatorsRoot.hasAttribute('data-mounted')) {
    calculatorsRoot.setAttribute('data-mounted', 'true');
    const rawTool = (calculatorsRoot.getAttribute('data-tool') || undefined) as
      | CalculatorSlug
      | undefined;
    const isDedicated = calculatorsRoot.getAttribute('data-dedicated') === 'true';
    const hasStaticChrome = calculatorsRoot.getAttribute('data-static-chrome') === 'true';
    createRoot(calculatorsRoot).render(
      <Calculators
        lang={lang}
        initialTool={rawTool}
        isDedicatedToolPage={isDedicated}
        renderPageChrome={!hasStaticChrome}
        onActiveToolChange={() => siteHeader?.syncLanguageLinks()}
      />
    );
  }

  initConsentBanner(lang);
  initFloatingContact(lang);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootToolsPage, { once: true });
} else {
  bootToolsPage();
}
