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

function initializeAll() {
  initMobileNavigation();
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


