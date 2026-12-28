/// <reference types="vite/client" />
import React, { Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { initSiteHeader } from './navigation/site-header-controller';
import type { Lang } from './services/types';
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

const SVG_URL_ATTRS = [
  'fill',
  'stroke',
  'marker-start',
  'marker-mid',
  'marker-end',
  'clip-path',
  'mask',
  'filter',
  'style',
] as const;

function cloneSvgWithUniqueIds(sourceSvg: SVGSVGElement, suffix: string): SVGSVGElement {
  const clone = sourceSvg.cloneNode(true) as SVGSVGElement;
  const idMap = new Map<string, string>();

  clone.querySelectorAll('[id]').forEach((el) => {
    const oldId = el.getAttribute('id');
    if (!oldId) return;
    const newId = `${oldId}${suffix}`;
    idMap.set(oldId, newId);
    el.setAttribute('id', newId);
  });

  if (idMap.size > 0) {
    const rewriteValue = (value: string): string => {
      let next = value;
      for (const [oldId, newId] of idMap.entries()) {
        next = next.split(`url(#${oldId})`).join(`url(#${newId})`);
        if (next === `#${oldId}`) {
          next = `#${newId}`;
        }
      }
      return next;
    };

    const allNodes: Element[] = [clone, ...Array.from(clone.querySelectorAll('*'))];
    for (const node of allNodes) {
      for (const attr of SVG_URL_ATTRS) {
        const val = node.getAttribute(attr);
        if (val && val.includes('url(#')) {
          node.setAttribute(attr, rewriteValue(val));
        }
      }
      const href = node.getAttribute('href');
      if (href && href.startsWith('#')) {
        node.setAttribute('href', rewriteValue(href));
      }
      const xlinkHref = node.getAttribute('xlink:href');
      if (xlinkHref && xlinkHref.startsWith('#')) {
        node.setAttribute('xlink:href', rewriteValue(xlinkHref));
      }
    }
  }

  return clone;
}

function initDiagramEnlargement(lang: Lang): void {
  const trigger = document.querySelector<HTMLButtonElement>('[data-diagram-zoom-trigger="true"]');
  const figure = trigger?.closest<HTMLElement>('[data-service-diagram-figure="true"]');
  const sourceSvg = figure?.querySelector<SVGSVGElement>('svg[role="img"]');
  if (!trigger || !figure || !sourceSvg) return;

  const DIALOG_ID = 'svc-diagram-dialog';
  const TITLE_ID = 'svc-diagram-dialog-title';
  if (document.getElementById(DIALOG_ID)) return;

  const captionText =
    figure.querySelector('figcaption')?.textContent?.trim() ||
    sourceSvg.getAttribute('aria-label') ||
    (lang === 'vi' ? 'Sơ đồ kỹ thuật' : 'Technical diagram');

  const dialog = document.createElement('dialog');
  dialog.id = DIALOG_ID;
  dialog.className = 'svc-diagram-dialog';
  dialog.setAttribute('aria-labelledby', TITLE_ID);
  dialog.setAttribute('aria-modal', 'true');

  const header = document.createElement('div');
  header.className = 'svc-diagram-dialog-header';

  const title = document.createElement('h2');
  title.id = TITLE_ID;
  title.className = 'svc-diagram-dialog-title';
  title.textContent = lang === 'vi' ? 'Sơ đồ kỹ thuật (phóng to)' : 'Technical diagram (enlarged)';

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'svc-diagram-dialog-close';
  closeBtn.setAttribute('aria-label', lang === 'vi' ? 'Đóng sơ đồ phóng to' : 'Close enlarged diagram');
  closeBtn.textContent = lang === 'vi' ? 'Đóng ×' : 'Close ×';

  header.append(title, closeBtn);

  const body = document.createElement('div');
  body.className = 'svc-diagram-dialog-body';

  const hint = document.createElement('p');
  hint.className = 'svc-diagram-dialog-hint';
  hint.textContent =
    lang === 'vi'
      ? 'Vuốt ngang để xem chi tiết nhãn kỹ thuật. Nhấn Escape hoặc Đóng để quay lại.'
      : 'Scroll horizontally to inspect technical labels. Press Escape or Close to return.';

  const canvas = document.createElement('div');
  canvas.className = 'svc-diagram-dialog-canvas';

  const caption = document.createElement('p');
  caption.className = 'mt-3 text-xs leading-relaxed text-slate-300';
  caption.textContent = captionText;

  body.append(hint, canvas, caption);
  dialog.append(header, body);
  document.body.appendChild(dialog);

  trigger.setAttribute('aria-controls', DIALOG_ID);

  const openDialog = () => {
    canvas.textContent = '';
    const enlargedSvg = cloneSvgWithUniqueIds(sourceSvg, '__zoom');
    canvas.appendChild(enlargedSvg);
    document.documentElement.classList.add('svc-dialog-open');
    trigger.setAttribute('aria-expanded', 'true');
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', 'open');
    }
    closeBtn.focus();
  };

  const cleanupOnClose = () => {
    canvas.textContent = '';
    document.documentElement.classList.remove('svc-dialog-open');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.focus();
  };

  trigger.addEventListener('click', openDialog);

  closeBtn.addEventListener('click', () => {
    if (typeof dialog.close === 'function' && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
      cleanupOnClose();
    }
  });

  dialog.addEventListener('close', cleanupOnClose);

  // Close when clicking the native backdrop outside the dialog box
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      if (typeof dialog.close === 'function' && dialog.open) {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
        cleanupOnClose();
      }
    }
  });
}

function bootServicePage() {
  initAnalytics();
  const lang = getLang();
  initSiteHeader({
    lang,
    baseUrl: '/',
    allowProjectRoutes: false,
  });
  initDiagramEnlargement(lang);
  initConsentBanner(lang);
  initFloatingContact(lang);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootServicePage, { once: true });
} else {
  bootServicePage();
}
