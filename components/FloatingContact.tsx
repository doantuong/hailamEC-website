'use client';

import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import {
  initFloatingContactVisibility,
  type FloatingContactVisibilityController,
  type FloatingContactVisibilityDecision,
} from '../src/navigation/floating-contact-visibility';

const LIST_TOGGLE_GAP_PX = 16;
const HEADER_CLEARANCE_PX = 8;

export default function FloatingContact({ lang = 'vi' }: { lang?: 'vi' | 'en' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [hiddenForHero, setHiddenForHero] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const isOpenRef = useRef(isOpen);
  const hasFocusInsideRef = useRef(false);
  const visibilityCtrlRef = useRef<FloatingContactVisibilityController | null>(null);

  isOpenRef.current = isOpen;

  useEffect(() => {
    const toggleEl = toggleButtonRef.current;
    if (!toggleEl) return;

    const handleVisibilityChange = (decision: FloatingContactVisibilityDecision) => {
      setHiddenForHero(decision.hiddenForHeroCollision);
    };

    const ctrl = initFloatingContactVisibility(toggleEl, {
      isMenuOpen: () => isOpenRef.current,
      hasFocusInside: () => hasFocusInsideRef.current,
      onVisibilityChange: handleVisibilityChange,
    });
    visibilityCtrlRef.current = ctrl;

    return () => {
      ctrl?.destroy();
      visibilityCtrlRef.current = null;
    };
  }, []);

  useEffect(() => {
    visibilityCtrlRef.current?.recompute();
  }, [isOpen]);

  const toggleHidden = hiddenForHero && !isOpen;

  useEffect(() => {
    const toggleEl = toggleButtonRef.current;
    if (!toggleEl) return;
    if (toggleHidden) {
      toggleEl.setAttribute('inert', '');
    } else {
      toggleEl.removeAttribute('inert');
    }
  }, [toggleHidden]);

  useLayoutEffect(() => {
    const listEl = listRef.current;
    if (!isOpen) {
      if (listEl) {
        listEl.style.removeProperty('max-height');
      }
      return;
    }

    const updateAvailableHeight = () => {
      const toggleEl = toggleButtonRef.current;
      const currentListEl = listRef.current;
      if (!toggleEl || !currentListEl) return;

      const headerEl = document.querySelector<HTMLElement>('header.site-header');
      const headerBottom = headerEl ? headerEl.getBoundingClientRect().bottom : 0;
      const toggleTop = toggleEl.getBoundingClientRect().top;
      const availableHeight = Math.max(
        0,
        Math.floor(toggleTop - Math.max(0, headerBottom) - LIST_TOGGLE_GAP_PX - HEADER_CLEARANCE_PX)
      );

      currentListEl.style.maxHeight = `${availableHeight}px`;
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    updateAvailableHeight();

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', updateAvailableHeight, { passive: true });
    window.addEventListener('scroll', updateAvailableHeight, { passive: true });
    window.addEventListener('orientationchange', updateAvailableHeight, { passive: true });

    const vv = window.visualViewport;
    if (vv) {
      vv.addEventListener('resize', updateAvailableHeight, { passive: true });
      vv.addEventListener('scroll', updateAvailableHeight, { passive: true });
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', updateAvailableHeight);
      window.removeEventListener('scroll', updateAvailableHeight);
      window.removeEventListener('orientationchange', updateAvailableHeight);
      if (vv) {
        vv.removeEventListener('resize', updateAvailableHeight);
        vv.removeEventListener('scroll', updateAvailableHeight);
      }
    };
  }, [isOpen]);

  const handleWrapperFocus = () => {
    hasFocusInsideRef.current = true;
    visibilityCtrlRef.current?.recompute();
  };

  const handleWrapperBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    const nextTarget = event.relatedTarget as Node | null;
    if (!wrapperRef.current || !nextTarget || !wrapperRef.current.contains(nextTarget)) {
      hasFocusInsideRef.current = false;
      visibilityCtrlRef.current?.recompute();
    }
  };

  const linkTabIndex = isOpen ? undefined : -1;

  return (
    <div
      ref={wrapperRef}
      onFocus={handleWrapperFocus}
      onBlur={handleWrapperBlur}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[900] flex flex-col items-end max-w-[calc(100vw-2rem)] pointer-events-none"
    >
      <div
        ref={listRef}
        id="floating-contact-menu"
        aria-hidden={!isOpen}
        className={`flex flex-col items-end gap-3 mb-4 max-w-full overflow-y-auto overflow-x-hidden overscroll-contain p-1 transition-[opacity,transform] duration-300 origin-bottom-right ${
          isOpen
            ? 'scale-100 opacity-100 visible pointer-events-auto'
            : 'scale-75 opacity-0 invisible pointer-events-none'
        }`}
      >
        {/* WHATSAPP */}
        <a
          href="https://wa.me/84364518980"
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={linkTabIndex}
          className="flex items-center gap-3 px-4 h-12 shrink-0 bg-[#25d366] text-white rounded-full shadow-lg hover:bg-opacity-90 transition-[opacity,transform] hover:scale-105"
        >
          <span className="font-semibold text-sm whitespace-nowrap">WhatsApp</span>
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 shrink-0" aria-hidden="true"><path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 001.333 4.993L2 22l5.233-1.371a9.936 9.936 0 004.777 1.216h.004c5.505 0 9.99-4.478 9.99-9.984 0-2.668-1.037-5.176-2.922-7.062A9.93 9.93 0 0012.012 2zm5.727 14.126c-.313.883-1.528 1.614-2.1 1.666-.525.047-1.21.077-3.18-.742-2.52-1.047-4.13-3.608-4.256-3.777-.127-.168-.946-1.258-.946-2.397 0-1.139.593-1.699.805-1.926.212-.227.466-.284.621-.284.155 0 .311.001.446.007.145.006.339-.055.53.4.197.471.672 1.637.73 1.753.059.117.099.252.021.407-.077.156-.156.252-.255.368-.1.117-.209.26-.3.355-.1.1-.205.21-.088.408.117.198.522.859 1.121 1.392.773.688 1.411.898 1.612.997.2.1.321.084.442-.055.122-.14.522-.607.662-.813.14-.205.28-.172.471-.101.191.071 1.211.571 1.416.674.205.103.342.152.392.238.05.087.05 1.002-.263 1.885z"/></svg>
        </a>

        {/* ZALO */}
        <a
          href="https://zalo.me/84364518980"
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={linkTabIndex}
          className="flex items-center gap-3 px-4 h-12 shrink-0 bg-[#0068ff] text-white rounded-full shadow-lg hover:bg-opacity-90 transition-[opacity,transform] hover:scale-105"
        >
          <span className="font-semibold text-sm whitespace-nowrap">Zalo</span>
          <svg viewBox="0 0 48 48" fill="none" className="w-7 h-7 -mr-0.5 shrink-0" aria-hidden="true"><path d="M24 9C14.06 9 6 16.03 6 24.7c0 4.75 2.37 8.98 6.13 11.83-1.04 3.03-3.21 6.36-3.21 6.36-.2.27.04.59.34.52 1.45-.33 5.42-1.74 8.78-3.4 1.88.46 3.88.72 5.96.72 9.94 0 18-7.03 18-15.73C42 16.03 33.94 9 24 9z" fill="white"/><text x="24" y="29.5" fill="#0068ff" fontSize="13" fontWeight="900" fontFamily="Arial" textAnchor="middle">Zalo</text></svg>
        </a>

        {/* MESSENGER */}
        <a
          href="https://m.me/hailamengineering"
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={linkTabIndex}
          className="flex items-center gap-3 px-4 h-12 shrink-0 bg-[#0084ff] text-white rounded-full shadow-lg hover:bg-opacity-90 transition-[opacity,transform] hover:scale-105"
        >
          <span className="font-semibold text-sm whitespace-nowrap">Messenger</span>
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 shrink-0" aria-hidden="true"><path d="M12 2C6.36 2 2 6.14 2 11.24c0 2.91 1.42 5.51 3.65 7.18.19.14.31.36.31.6l.02 2.21c.01.44.47.74.87.55l2.45-1.18c.2-.1.43-.11.64-.04.65.2 1.34.31 2.06.31 5.64 0 10-4.14 10-9.24S17.64 2 12 2zm1.09 12.31l-2.6-2.77-5.07 2.77 5.57-5.92 2.68 2.77 4.99-2.77-5.57 5.92z"/></svg>
        </a>

        {/* EMAIL */}
        <a
          href="mailto:info@hailamec.com"
          tabIndex={linkTabIndex}
          className="flex items-center gap-3 px-4 h-12 shrink-0 bg-[#e63946] text-white rounded-full shadow-lg hover:bg-opacity-90 transition-[opacity,transform] hover:scale-105"
        >
          <span className="font-semibold text-sm whitespace-nowrap">Email</span>
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 shrink-0" aria-hidden="true"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
        </a>

        {/* CALL */}
        <a
          href="tel:+84364518980"
          tabIndex={linkTabIndex}
          className="flex items-center gap-3 px-4 h-12 shrink-0 bg-[#34a853] text-white rounded-full shadow-lg hover:bg-opacity-90 transition-[opacity,transform] hover:scale-105"
        >
          <span className="font-semibold text-sm whitespace-nowrap">{lang === 'en' ? 'Call Hotline' : 'Gọi điện'}</span>
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 shrink-0" aria-hidden="true"><path d="M6.62 10.79a15.15 15.15 0 006.59 6.59l2.2-2.2c.28-.28.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
        </a>
      </div>

      <button
        ref={toggleButtonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="floating-contact-menu"
        aria-label="Toggle Contact Menu"
        aria-hidden={toggleHidden ? true : undefined}
        tabIndex={toggleHidden ? -1 : undefined}
        data-hl-fc-hidden={toggleHidden ? 'true' : undefined}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 shrink-0 bg-blue-600 text-white rounded-full shadow-xl hover:bg-blue-700 hover:scale-105 transition-[background-color,transform,opacity,visibility] duration-200 motion-reduce:transition-none relative focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
          toggleHidden
            ? 'opacity-0 invisible pointer-events-none'
            : 'opacity-100 visible pointer-events-auto'
        }`}
      >
        <span className="sr-only">Toggle Contact Menu</span>
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )}
      </button>
    </div>
  );
}
