import {
  HERO_AUTOPLAY_INTERVAL_MS,
  HERO_LANG_SWITCH_STORAGE_KEY,
  HERO_LANG_SWITCH_TTL_MS,
  HERO_SLIDES,
  type HeroLang,
} from './hero-types';

export interface HeroSliderHandle {
  goTo: (index: number, options?: { userInitiated?: boolean }) => void;
  next: (options?: { userInitiated?: boolean }) => void;
  prev: (options?: { userInitiated?: boolean }) => void;
  pause: (manual?: boolean) => void;
  play: (manual?: boolean) => void;
  getCurrentIndex: () => number;
  isPaused: () => boolean;
  isManuallyPaused: () => boolean;
  destroy: () => void;
}

export interface HeroSliderOptions {
  intervalMs?: number;
  respectReducedMotion?: boolean;
  storage?: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'> | null;
}

const ACTIVE_INSTANCES = new WeakMap<HTMLElement, HeroSliderHandle>();

const ICON_PAUSE_SVG =
  '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3.5" y="2.5" width="3" height="11" rx="0.5"/><rect x="9.5" y="2.5" width="3" height="11" rx="0.5"/></svg>';
const ICON_PLAY_SVG =
  '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.8a.6.6 0 0 1 .9-.52l8.4 5.2a.6.6 0 0 1 0 1.04l-8.4 5.2A.6.6 0 0 1 4 13.2V2.8Z"/></svg>';

function safeGetStorage(explicit?: HeroSliderOptions['storage']): HeroSliderOptions['storage'] {
  if (explicit !== undefined) return explicit;
  try {
    return typeof window !== 'undefined' ? window.sessionStorage : null;
  } catch {
    return null;
  }
}

export function consumeLanguageSwitchSlideIndex(
  slideCount: number,
  storage?: HeroSliderOptions['storage'],
  nowMs: number = Date.now()
): number | null {
  const store = safeGetStorage(storage);
  if (!store) return null;
  try {
    const raw = store.getItem(HERO_LANG_SWITCH_STORAGE_KEY);
    if (!raw) return null;
    store.removeItem(HERO_LANG_SWITCH_STORAGE_KEY);
    const parsed = JSON.parse(raw) as { slideIndex?: unknown; expiresAt?: unknown };
    if (
      typeof parsed?.slideIndex !== 'number' ||
      !Number.isInteger(parsed.slideIndex) ||
      typeof parsed.expiresAt !== 'number'
    ) {
      return null;
    }
    if (nowMs > parsed.expiresAt) return null;
    if (parsed.slideIndex < 0 || parsed.slideIndex >= slideCount) return null;
    return parsed.slideIndex;
  } catch {
    try {
      store.removeItem(HERO_LANG_SWITCH_STORAGE_KEY);
    } catch {
      // Ignore storage cleanup errors.
    }
    return null;
  }
}

export function persistLanguageSwitchSlideIndex(
  slideIndex: number,
  storage?: HeroSliderOptions['storage'],
  nowMs: number = Date.now()
): void {
  const store = safeGetStorage(storage);
  if (!store) return;
  try {
    store.setItem(
      HERO_LANG_SWITCH_STORAGE_KEY,
      JSON.stringify({ slideIndex, expiresAt: nowMs + HERO_LANG_SWITCH_TTL_MS })
    );
  } catch {
    // Ignore storage quota/privacy mode errors.
  }
}

function getHeroLang(root: HTMLElement): HeroLang {
  const attr = root.getAttribute('data-hero-lang');
  if (attr === 'en') return 'en';
  if (attr === 'vi') return 'vi';
  return document.documentElement.lang.toLowerCase().startsWith('en') ? 'en' : 'vi';
}

function padTwo(num: number): string {
  return String(num).padStart(2, '0');
}

function loadSlideImage(slideEl: HTMLElement): Promise<void> {
  const mediaEl = slideEl.querySelector<HTMLElement>('.hl-hero-media');
  const sourceEl = slideEl.querySelector<HTMLSourceElement>('source[data-srcset]');
  const imgEl = slideEl.querySelector<HTMLImageElement>('img.hl-hero-img');
  if (!imgEl) return Promise.resolve();

  const alreadyLoaded = imgEl.getAttribute('data-hero-loaded') === 'true';
  if (alreadyLoaded) return Promise.resolve();

  const onError = () => {
    mediaEl?.classList.add('is-image-error');
  };

  if (sourceEl) {
    const mobileSrc = sourceEl.getAttribute('data-srcset');
    if (mobileSrc && !sourceEl.getAttribute('srcset')) {
      sourceEl.setAttribute('srcset', mobileSrc);
    }
  }

  const desktopSrc = imgEl.getAttribute('data-src');
  if (desktopSrc && !imgEl.getAttribute('src')) {
    imgEl.setAttribute('src', desktopSrc);
  }

  imgEl.setAttribute('data-hero-loaded', 'true');
  imgEl.addEventListener('error', onError, { once: true });

  if (imgEl.complete && imgEl.naturalWidth > 0) {
    return Promise.resolve();
  }

  return new Promise<void>((resolve) => {
    let settled = false;
    let fallbackTimerId: number | null = null;
    const finish = () => {
      if (settled) return;
      settled = true;
      if (fallbackTimerId !== null && typeof window !== 'undefined') {
        window.clearTimeout(fallbackTimerId);
        fallbackTimerId = null;
      }
      resolve();
    };

    const tryDecode = () => {
      if (typeof imgEl.decode === 'function') {
        imgEl.decode().then(finish, finish);
      } else {
        finish();
      }
    };

    if (imgEl.complete) {
      if (imgEl.naturalWidth === 0) onError();
      finish();
      return;
    }

    imgEl.addEventListener('load', tryDecode, { once: true });
    imgEl.addEventListener(
      'error',
      () => {
        onError();
        finish();
      },
      { once: true }
    );

    if (typeof window !== 'undefined') {
      fallbackTimerId = window.setTimeout(finish, 3000);
    }
  });
}

function setSlideInteractiveState(slideEl: HTMLElement, active: boolean): void {
  slideEl.classList.toggle('is-active', active);
  slideEl.setAttribute('aria-hidden', active ? 'false' : 'true');
  if (active) {
    slideEl.removeAttribute('inert');
  } else {
    slideEl.setAttribute('inert', '');
  }

  slideEl.querySelectorAll<HTMLElement>('a, button').forEach((focusable) => {
    if (active) {
      focusable.removeAttribute('tabindex');
    } else {
      focusable.setAttribute('tabindex', '-1');
    }
  });
}

export function initHeroSlider(
  root: HTMLElement | null = document.getElementById('hero'),
  options: HeroSliderOptions = {}
): HeroSliderHandle | null {
  if (!root || !root.classList.contains('hl-hero')) return null;

  const existing = ACTIVE_INSTANCES.get(root);
  if (existing) {
    return existing;
  }

  const slides = Array.from(root.querySelectorAll<HTMLElement>('.hl-hero-slide'));
  if (slides.length === 0) return null;

  const total = slides.length;
  const lang = getHeroLang(root);
  const intervalMs = options.intervalMs ?? HERO_AUTOPLAY_INTERVAL_MS;
  const storage = safeGetStorage(options.storage);

  const counterCurrent = root.querySelector<HTMLElement>('[data-hl-hero-current]');
  const prevBtn = root.querySelector<HTMLButtonElement>('[data-hl-hero-prev]');
  const nextBtn = root.querySelector<HTMLButtonElement>('[data-hl-hero-next]');
  const toggleBtn = root.querySelector<HTMLButtonElement>('[data-hl-hero-toggle]');
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-hl-hero-tab]'));

  const initialRestored = consumeLanguageSwitchSlideIndex(total, storage);
  let currentIndex = initialRestored ?? 0;
  // Autoplay is enabled by default on fresh visits; motion effects are controlled independently via CSS.
  let manuallyPaused = false;
  const hoveredControls = new Set<EventTarget>();
  let focusInside = false;
  let tabHidden = typeof document !== 'undefined' && document.hidden;
  let inViewport = true;
  let destroyed = false;

  let elapsedMs = 0;
  let tickStartMs = 0;
  let autoplayTimer: number | null = null;
  let transitionToken = 0;
  let preloadTimer: number | null = null;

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

  const isHeroActuallyInViewport = (): boolean | null => {
    if (typeof window === 'undefined' || typeof root.getBoundingClientRect !== 'function') {
      return null;
    }
    const rect = root.getBoundingClientRect();
    const viewportHeight =
      window.innerHeight ||
      (typeof document !== 'undefined' ? document.documentElement?.clientHeight : 0) ||
      0;
    if (rect.height <= 0 || viewportHeight <= 0) return null;
    return rect.bottom > 0 && rect.top < viewportHeight;
  };

  const pruneStaleInteractionState = () => {
    for (const target of Array.from(hoveredControls)) {
      const el = target as HTMLElement | null;
      if (!el) {
        hoveredControls.delete(target);
        continue;
      }
      if ('isConnected' in el && el.isConnected === false) {
        hoveredControls.delete(target);
        continue;
      }
      if (typeof root.contains === 'function' && !root.contains(el)) {
        hoveredControls.delete(target);
        continue;
      }
      if (typeof el.closest === 'function') {
        const slide = el.closest('.hl-hero-slide');
        if (slide && (slide.getAttribute('aria-hidden') === 'true' || slide.hasAttribute('inert'))) {
          hoveredControls.delete(target);
          continue;
        }
      }
      if (typeof el.matches === 'function') {
        try {
          if (!el.matches(':hover')) {
            hoveredControls.delete(target);
          }
        } catch {
          // Ignore unsupported selector errors in minimal DOM environments.
        }
      }
    }

    if (focusInside && typeof document !== 'undefined') {
      const active = document.activeElement as HTMLElement | null;
      if (active) {
        if (typeof root.contains === 'function' && !root.contains(active)) {
          focusInside = false;
        } else if (typeof active.matches === 'function') {
          try {
            if (!active.matches(':focus-visible')) {
              focusInside = false;
            }
          } catch {
            // Preserve focus pause if :focus-visible is unavailable.
          }
        }
      }
    }

    if (typeof document !== 'undefined') {
      tabHidden = Boolean(document.hidden);
    }
  };

  const isEffectivelyPaused = () =>
    manuallyPaused || hoveredControls.size > 0 || focusInside || tabHidden || !inViewport;

  const updateToggleButton = () => {
    if (!toggleBtn) return;
    const pauseLabel = lang === 'en' ? 'Pause slideshow' : 'Tạm dừng chuyển slide';
    const playLabel = lang === 'en' ? 'Play slideshow' : 'Tiếp tục chuyển slide';
    toggleBtn.setAttribute('aria-pressed', manuallyPaused ? 'true' : 'false');
    toggleBtn.setAttribute('aria-label', manuallyPaused ? playLabel : pauseLabel);
    toggleBtn.innerHTML = manuallyPaused ? ICON_PLAY_SVG : ICON_PAUSE_SVG;
  };

  const updateNavUi = () => {
    if (counterCurrent) {
      counterCurrent.textContent = padTwo(currentIndex + 1);
    }
    tabs.forEach((tab, idx) => {
      const active = idx === currentIndex;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.setAttribute('aria-current', active ? 'true' : 'false');
    });
    root.classList.toggle('is-paused', isEffectivelyPaused());
    updateToggleButton();
  };

  const clearTimers = () => {
    if (autoplayTimer !== null) {
      window.clearTimeout(autoplayTimer);
      autoplayTimer = null;
    }
  };

  const scheduleAutoplay = () => {
    clearTimers();
    pruneStaleInteractionState();
    updateNavUi();
    if (destroyed || isEffectivelyPaused() || total <= 1) {
      return;
    }
    const remaining = Math.max(50, intervalMs - elapsedMs);
    tickStartMs = Date.now();
    autoplayTimer = window.setTimeout(() => {
      autoplayTimer = null;
      elapsedMs = 0;
      pruneStaleInteractionState();
      if (!destroyed && !isEffectivelyPaused()) {
        goTo(currentIndex + 1, { userInitiated: false });
      } else {
        updateNavUi();
      }
    }, remaining);
  };

  const pauseInternal = (manual = false) => {
    if (manual) {
      manuallyPaused = true;
    }
    if (autoplayTimer !== null) {
      elapsedMs = Math.min(intervalMs, elapsedMs + Math.max(0, Date.now() - tickStartMs));
    }
    clearTimers();
    updateNavUi();
  };

  const playInternal = (manual = false) => {
    if (manual) {
      manuallyPaused = false;
      // Explicit Play overrides lingering hover/focus state on Hero controls
      // and starts a clean full interval so the slide advances deterministically.
      hoveredControls.clear();
      focusInside = false;
      elapsedMs = 0;
      if (typeof document !== 'undefined') {
        tabHidden = Boolean(document.hidden);
      }
      if (!inViewport && isHeroActuallyInViewport() === true) {
        inViewport = true;
      }
    }
    scheduleAutoplay();
  };

  const preloadNeighbor = (activeIdx: number) => {
    const nextIdx = (activeIdx + 1) % total;
    void loadSlideImage(slides[nextIdx]);
  };

  const applySlideState = (nextIdx: number, userInitiated: boolean) => {
    if (destroyed) return;
    if (userInitiated) {
      root.classList.add('hl-hero-animated');
    } else {
      root.classList.add('hl-hero-animated');
    }
    slides.forEach((el, idx) => {
      setSlideInteractiveState(el, idx === nextIdx);
    });
    currentIndex = nextIdx;
    elapsedMs = 0;
    updateNavUi();
    preloadNeighbor(currentIndex);
    scheduleAutoplay();
  };

  const goTo = (rawIndex: number, opts?: { userInitiated?: boolean }) => {
    if (destroyed || total === 0) return;
    const normalized = ((rawIndex % total) + total) % total;
    if (normalized === currentIndex) {
      if (opts?.userInitiated) {
        elapsedMs = 0;
        scheduleAutoplay();
      }
      return;
    }

    const token = ++transitionToken;
    const targetSlide = slides[normalized];
    const readyPromise = loadSlideImage(targetSlide);

    // Avoid blank frames by ensuring the destination image is decoded before crossfade
    readyPromise.then(() => {
      if (destroyed || token !== transitionToken) return;
      applySlideState(normalized, Boolean(opts?.userInitiated));
    });
  };

  const next = (opts?: { userInitiated?: boolean }) => {
    goTo(currentIndex + 1, opts);
  };

  const prev = (opts?: { userInitiated?: boolean }) => {
    goTo(currentIndex - 1, opts);
  };

  // Mark Hero JS-ready and initialize slide visibility cleanly
  root.classList.add('hl-hero-ready');
  if (initialRestored !== null && initialRestored !== 0) {
    void loadSlideImage(slides[currentIndex]);
  }
  slides.forEach((el, idx) => {
    setSlideInteractiveState(el, idx === currentIndex);
    const img = el.querySelector<HTMLImageElement>('img.hl-hero-img');
    if (idx === 0 && img) {
      img.setAttribute('data-hero-loaded', 'true');
      img.addEventListener(
        'error',
        () => {
          el.querySelector('.hl-hero-media')?.classList.add('is-image-error');
        },
        { once: true }
      );
    }
  });

  // Wire controls
  if (prevBtn) {
    bind(prevBtn, 'click', () => prev({ userInitiated: true }));
  }
  if (nextBtn) {
    bind(nextBtn, 'click', () => next({ userInitiated: true }));
  }
  if (toggleBtn) {
    bind(toggleBtn, 'click', () => {
      if (manuallyPaused) {
        playInternal(true);
      } else {
        pauseInternal(true);
      }
    });
  }
  tabs.forEach((tab, idx) => {
    bind(tab, 'click', () => {
      const targetAttr = tab.getAttribute('data-hl-hero-tab');
      const parsed = targetAttr !== null ? Number.parseInt(targetAttr, 10) : idx;
      goTo(Number.isFinite(parsed) ? parsed : idx, { userInitiated: true });
    });
  });

  // Pause only while hovering interactive CTAs or controls (not background or normal content)
  const interactiveControls = Array.from(
    root.querySelectorAll<HTMLElement>(
      '.hl-hero-cta-primary, .hl-hero-cta-secondary, .hl-hero-ctrl-btn, .hl-hero-tab'
    )
  );
  interactiveControls.forEach((ctrl) => {
    bind(ctrl, 'pointerenter', (evt) => {
      const e = evt as PointerEvent;
      if (e.pointerType === 'mouse') {
        hoveredControls.add(ctrl);
        pauseInternal(false);
      }
    });
    bind(ctrl, 'pointerleave', (evt) => {
      const e = evt as PointerEvent;
      if (e.pointerType === 'mouse') {
        const removed = hoveredControls.delete(ctrl);
        if (removed && hoveredControls.size === 0) {
          scheduleAutoplay();
        }
      }
    });
    bind(ctrl, 'pointercancel', () => {
      const removed = hoveredControls.delete(ctrl);
      if (removed && hoveredControls.size === 0) {
        scheduleAutoplay();
      }
    });
  });

  // Keyboard focus pause + Left/Right arrow support inside Hero
  // Checks :focus-visible when available so mouse clicks on Play do not leave autoplay stuck.
  bind(root, 'focusin', (evt) => {
    const target = evt.target as HTMLElement | null;
    let shouldPauseForFocus = true;
    if (target && typeof target.matches === 'function') {
      try {
        shouldPauseForFocus = target.matches(':focus-visible');
      } catch {
        shouldPauseForFocus = true;
      }
    }
    if (shouldPauseForFocus) {
      focusInside = true;
      pauseInternal(false);
    }
  });
  bind(root, 'focusout', () => {
    window.setTimeout(() => {
      if (destroyed) return;
      const active = document.activeElement;
      if (!active || !root.contains(active)) {
        focusInside = false;
        scheduleAutoplay();
      } else if (focusInside) {
        pruneStaleInteractionState();
        if (!focusInside) {
          scheduleAutoplay();
        }
      }
    }, 0);
  });
  bind(root, 'keydown', (evt) => {
    const e = evt as KeyboardEvent;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      next({ userInitiated: true });
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev({ userInitiated: true });
    }
  });

  // Page visibility pause
  bind(document, 'visibilitychange', () => {
    tabHidden = document.hidden;
    if (tabHidden) {
      pauseInternal(false);
    } else {
      scheduleAutoplay();
    }
  });

  // Mobile horizontal swipe (does not interfere with vertical scroll)
  let touchStartX = 0;
  let touchStartY = 0;
  let trackingSwipe = false;

  bind(
    root,
    'touchstart',
    (evt) => {
      const e = evt as TouchEvent;
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      trackingSwipe = true;
    },
    { passive: true }
  );

  bind(
    root,
    'touchend',
    (evt) => {
      if (!trackingSwipe) return;
      trackingSwipe = false;
      const e = evt as TouchEvent;
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) {
          next({ userInitiated: true });
        } else {
          prev({ userInitiated: true });
        }
      }
    },
    { passive: true }
  );

  // Preserve current slide across intentional language switcher click (one-time, short-lived)
  ['lang-vi', 'lang-en'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      bind(el, 'click', () => {
        persistLanguageSwitchSlideIndex(currentIndex, storage);
      });
    }
  });

  // Viewport visibility pause via IntersectionObserver
  let observer: IntersectionObserver | null = null;
  if (typeof IntersectionObserver !== 'undefined') {
    observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const visible = entry.isIntersecting && entry.intersectionRatio > 0.1;
        if (visible !== inViewport) {
          inViewport = visible;
          if (!visible) {
            pauseInternal(false);
          } else {
            scheduleAutoplay();
          }
        }
      },
      { threshold: [0, 0.1, 0.25] }
    );
    observer.observe(root);
  }

  // Note: prefers-reduced-motion disables animations/transitions in hero-slider.css only;
  // it must NOT set manuallyPaused = true or stop the owner-approved 3000ms autoplay.

  // Progressively preload Slide 02 after idle (never eagerly downloads all 12 images)
  if (total > 1) {
    preloadTimer = window.setTimeout(() => {
      if (!destroyed) {
        preloadNeighbor(currentIndex);
      }
    }, 1200);
  }

  // Validate slide array length parity note
  void HERO_SLIDES;

  scheduleAutoplay();

  const handle: HeroSliderHandle = {
    goTo,
    next,
    prev,
    pause: (manual = true) => pauseInternal(manual),
    play: (manual = true) => playInternal(manual),
    getCurrentIndex: () => currentIndex,
    isPaused: () => isEffectivelyPaused(),
    isManuallyPaused: () => manuallyPaused,
    destroy: () => {
      if (destroyed) return;
      destroyed = true;
      transitionToken += 1;
      clearTimers();
      if (preloadTimer !== null) {
        window.clearTimeout(preloadTimer);
        preloadTimer = null;
      }
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      listeners.forEach((off) => off());
      listeners.length = 0;
      hoveredControls.clear();
      ACTIVE_INSTANCES.delete(root);
    },
  };

  ACTIVE_INSTANCES.set(root, handle);
  return handle;
}
