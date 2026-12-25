import { normalizeProjectSearchText, tokenizeProjectSearchQuery } from './project-filters';

export interface ProjectHubInteractionHandle {
  destroy: () => void;
}

interface ManagedProjectItem {
  el: HTMLElement;
  cardEl: HTMLElement | null;
  originalCardClass: string;
  homeParent: ParentNode;
  placeholder: Comment;
  isFeaturedSlot: boolean;
  sortIndex: number;
  discipline: string;
  recordType: string;
  industry: string;
  searchText: string;
  searchTextNormalized: string;
}

const ACTIVE_HANDLES = new WeakMap<HTMLElement, ProjectHubInteractionHandle>();
let fallbackCloneCounter = 0;

function normalizeForLooseMatch(text: string): string {
  const base = normalizeProjectSearchText(text);
  if (!base) return '';
  return base.replace(/[/_\-,.;:()]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function rewriteClonedSvgIds(svgEl: SVGElement | Element, prefix: string): void {
  const idMap = new Map<string, string>();
  const elementsWithId: Element[] = [];

  if (svgEl.hasAttribute('id')) {
    elementsWithId.push(svgEl);
  }
  svgEl.querySelectorAll('[id]').forEach((el) => {
    elementsWithId.push(el);
  });

  for (const el of elementsWithId) {
    const oldId = el.getAttribute('id');
    if (!oldId) continue;
    const newId = `${prefix}${oldId}`;
    idMap.set(oldId, newId);
    el.setAttribute('id', newId);
  }

  if (idMap.size === 0) return;

  const replaceUrlRefs = (value: string): string =>
    value.replace(/url\(#([^)\s]+)\)/g, (match, refId: string) => {
      const mapped = idMap.get(refId);
      return mapped ? `url(#${mapped})` : match;
    });

  const allNodes: Element[] = [svgEl, ...Array.from(svgEl.querySelectorAll('*'))];
  for (const node of allNodes) {
    for (const attr of Array.from(node.attributes)) {
      const name = attr.name;
      const val = attr.value;
      if (!val) continue;

      if (val.includes('url(#')) {
        node.setAttribute(name, replaceUrlRefs(val));
      } else if ((name === 'href' || name === 'xlink:href') && val.startsWith('#')) {
        const mapped = idMap.get(val.slice(1));
        if (mapped) node.setAttribute(name, `#${mapped}`);
      } else if (name === 'aria-labelledby' || name === 'aria-describedby') {
        const remapped = val
          .split(/\s+/)
          .map((token) => idMap.get(token) ?? token)
          .join(' ');
        node.setAttribute(name, remapped);
      }
    }
  }
}

function createFallbackDiagramNode(
  hubEl: HTMLElement,
  diagramType: string,
  captionText: string
): Node | null {
  const doc = hubEl.ownerDocument ?? document;

  // 1. Prefer shared inert <template data-hl-diagram-template="...">
  if (diagramType) {
    const templates = Array.from(
      hubEl.querySelectorAll<HTMLTemplateElement>('template[data-hl-diagram-template]')
    );
    const matchedTemplate = templates.find(
      (tpl) => tpl.getAttribute('data-hl-diagram-template') === diagramType
    );
    const tplSvg = matchedTemplate?.content?.querySelector('svg');
    if (tplSvg) {
      const imported =
        typeof doc.importNode === 'function'
          ? (doc.importNode(tplSvg, true) as Element)
          : (tplSvg.cloneNode(true) as Element);
      fallbackCloneCounter += 1;
      rewriteClonedSvgIds(imported, `hl-fb-${fallbackCloneCounter}-`);
      return imported;
    }

    // 2. Reuse any already-rendered live diagram SVG of the same type
    const existingMedias = Array.from(
      hubEl.querySelectorAll<HTMLElement>('.hl-project-media--diagram')
    );
    const matchingSource = existingMedias.find(
      (media) =>
        media.getAttribute('data-hl-diagram-type') === diagramType &&
        media.getAttribute('data-hl-fallback-applied') !== '1'
    );
    const liveSvg = matchingSource?.querySelector('svg');
    if (liveSvg) {
      const cloned = liveSvg.cloneNode(true) as Element;
      fallbackCloneCounter += 1;
      rewriteClonedSvgIds(cloned, `hl-fb-${fallbackCloneCounter}-`);
      return cloned;
    }
  }

  // 3. Minimal text-only fallback if no SVG source exists in DOM
  if (captionText) {
    const textNode = doc.createElement('span');
    textNode.className = 'hl-project-media-fallback-text';
    textNode.textContent = captionText;
    return textNode;
  }

  return null;
}

function attachImageFallbacks(hubEl: HTMLElement): () => void {
  const cleanups: Array<() => void> = [];
  const images = Array.from(
    hubEl.querySelectorAll<HTMLImageElement>('img[data-hl-project-img]')
  );

  for (const img of images) {
    const mediaEl = img.closest<HTMLElement>('.hl-project-media');
    if (!mediaEl) continue;

    const fallbackEl = mediaEl.querySelector<HTMLElement>('[data-hl-media-fallback]');
    const captionEl = mediaEl.querySelector<HTMLElement>('[data-hl-media-caption]');
    const diagramType =
      fallbackEl?.getAttribute('data-hl-diagram-type') ??
      mediaEl.getAttribute('data-hl-diagram-type') ??
      '';

    let detached = false;
    const detachListener = () => {
      if (!detached) {
        img.removeEventListener('error', onImageError);
        detached = true;
      }
    };

    const activateFallback = () => {
      if (mediaEl.getAttribute('data-hl-fallback-applied') === '1') {
        detachListener();
        return;
      }
      mediaEl.setAttribute('data-hl-fallback-applied', '1');
      mediaEl.setAttribute('data-hl-media-mode', 'diagram');
      mediaEl.classList.add('hl-project-media--diagram');

      detachListener();

      img.hidden = true;
      img.setAttribute('aria-hidden', 'true');

      if (fallbackEl) {
        if (!fallbackEl.querySelector('svg') && !fallbackEl.querySelector('.hl-project-media-fallback-text')) {
          const fallbackNode = createFallbackDiagramNode(
            hubEl,
            diagramType,
            captionEl?.textContent?.trim() ?? ''
          );
          if (fallbackNode) {
            fallbackEl.appendChild(fallbackNode);
          }
        }
        const ariaLabel = fallbackEl.getAttribute('data-fallback-aria-label');
        if (ariaLabel) {
          fallbackEl.setAttribute('role', 'img');
          fallbackEl.setAttribute('aria-label', ariaLabel);
        }
        fallbackEl.hidden = false;
        fallbackEl.setAttribute('aria-hidden', 'false');
      }

      if (captionEl) {
        captionEl.hidden = false;
      }
    };

    const onImageError = () => {
      activateFallback();
    };

    if (mediaEl.getAttribute('data-hl-fallback-applied') === '1') {
      continue;
    }

    if (img.complete) {
      if (img.naturalWidth === 0) {
        activateFallback();
      }
      // img.complete && img.naturalWidth > 0: successfully loaded image; keep visible.
    } else {
      // Pending image: do NOT trigger fallback prematurely; listen once for error.
      img.addEventListener('error', onImageError);
      cleanups.push(detachListener);
    }
  }

  return () => {
    for (const cleanup of cleanups) {
      cleanup();
    }
  };
}

function updateGridLayoutClass(gridEl: HTMLElement | null, count: number): void {
  if (!gridEl) return;
  gridEl.classList.remove('hl-project-grid--single', 'hl-project-grid--pair');
  if (count === 1) {
    gridEl.classList.add('hl-project-grid--single');
  } else if (count === 2) {
    gridEl.classList.add('hl-project-grid--pair');
  }
}

/**
 * Progressive enhancement controller for pre-rendered static ProjectHub HTML.
 * - Relocates a single DOM instance of each featured card between the Featured
 *   showcase and the unified results grid (zero duplicated cards).
 * - Toggles pre-rendered hidden Reset, Search-Clear, and Empty-Results elements.
 * - Activates Phase 12C SVG fallback diagrams safely for broken/missing static images.
 * - Idempotent initialization and deterministic cleanup via destroy().
 */
export function initProjectHubInteractions(
  root: Document | HTMLElement = document
): ProjectHubInteractionHandle | null {
  if (typeof window === 'undefined' || !root) {
    return null;
  }

  const hubEl =
    typeof HTMLElement !== 'undefined' &&
    root instanceof HTMLElement &&
    root.hasAttribute('data-hl-project-hub')
      ? root
      : root.querySelector<HTMLElement>('[data-hl-project-hub]');

  if (!hubEl) {
    return null;
  }

  const existingHandle = ACTIVE_HANDLES.get(hubEl);
  if (existingHandle) {
    return existingHandle;
  }

  const doc = hubEl.ownerDocument ?? document;
  hubEl.setAttribute('data-hl-enhanced', 'true');

  // Always attach static image fallback handling even when no filters are rendered.
  const cleanupImageListeners = attachImageFallbacks(hubEl);

  const lang = hubEl.getAttribute('data-lang') === 'en' ? 'en' : 'vi';
  const totalAttr = Number(hubEl.getAttribute('data-total-count') ?? '0');

  const searchInput = hubEl.querySelector<HTMLInputElement>('[data-hl-project-search]');
  const searchClearBtn = hubEl.querySelector<HTMLButtonElement>('[data-hl-project-search-clear]');
  const filterButtons = Array.from(
    hubEl.querySelectorAll<HTMLButtonElement>('[data-hl-filter-group][data-hl-filter-value]')
  );
  const resetButtons = Array.from(
    hubEl.querySelectorAll<HTMLButtonElement>('[data-hl-project-reset]')
  );
  const emptyResultsEl =
    hubEl.querySelector<HTMLElement>('[data-hl-project-empty]') ??
    hubEl.querySelector<HTMLElement>('.hl-project-empty-results');
  const toolbarResetButtons = resetButtons.filter(
    (btn) => !emptyResultsEl || !emptyResultsEl.contains(btn)
  );
  const statusEl = hubEl.querySelector<HTMLElement>('[data-hl-project-status]');
  const featuredSection = hubEl.querySelector<HTMLElement>('[data-hl-featured-section]');
  const gridEl = hubEl.querySelector<HTMLElement>('[data-hl-project-grid]');
  const catalogHeadingEl = hubEl.querySelector<HTMLElement>('[data-hl-catalog-heading]');
  const originalCatalogHeading =
    catalogHeadingEl?.getAttribute('data-heading-default') ??
    catalogHeadingEl?.textContent ??
    '';
  const filteredCatalogHeading =
    catalogHeadingEl?.getAttribute('data-heading-filtered') ??
    (lang === 'vi' ? 'Kết quả lọc hồ sơ' : 'Filtered Records');

  const rawItems = Array.from(hubEl.querySelectorAll<HTMLElement>('[data-hl-project-item]'));
  const items: ManagedProjectItem[] = rawItems
    .map((el, idx) => {
      const parent = el.parentNode;
      if (!parent) return null;
      const cardEl = el.querySelector<HTMLElement>('.hl-project-card');
      const rawSort = el.getAttribute('data-sort-index');
      const sortIndex = rawSort !== null && rawSort !== '' ? Number(rawSort) : idx;
      const searchText = el.getAttribute('data-search-text') ?? '';
      const isFeaturedSlot = Boolean(featuredSection && featuredSection.contains(el));
      return {
        el,
        cardEl,
        originalCardClass: cardEl?.className ?? '',
        homeParent: parent,
        placeholder: doc.createComment(`hl-project-home-${sortIndex}`),
        isFeaturedSlot,
        sortIndex: Number.isFinite(sortIndex) ? sortIndex : idx,
        discipline: el.getAttribute('data-discipline') ?? '',
        recordType: el.getAttribute('data-record-type') ?? '',
        industry: el.getAttribute('data-industry') ?? '',
        searchText: normalizeProjectSearchText(searchText),
        searchTextNormalized: normalizeForLooseMatch(searchText),
      };
    })
    .filter((entry): entry is ManagedProjectItem => entry !== null)
    .sort((a, b) => a.sortIndex - b.sortIndex);

  const defaultGridCount = items.filter((entry) => !entry.isFeaturedSlot).length;
  const totalCount = totalAttr > 0 ? totalAttr : items.length;

  const restoreDefaultLayout = () => {
    // 1. Move every featured card back into its exact original placeholder slot.
    for (const entry of items) {
      if (!entry.isFeaturedSlot) continue;
      if (entry.placeholder.parentNode) {
        entry.placeholder.parentNode.insertBefore(entry.el, entry.placeholder);
        entry.placeholder.parentNode.removeChild(entry.placeholder);
      }
      if (entry.cardEl) {
        entry.cardEl.className = entry.originalCardClass;
      }
      entry.el.hidden = false;
    }

    // 2. Restore all non-featured items in gridEl in deterministic sort order.
    if (gridEl) {
      for (const entry of items) {
        if (entry.isFeaturedSlot) continue;
        gridEl.appendChild(entry.el);
        entry.el.hidden = false;
      }
      updateGridLayoutClass(gridEl, defaultGridCount);
      gridEl.hidden = defaultGridCount === 0;
    }

    if (featuredSection) {
      featuredSection.hidden = false;
    }

    if (catalogHeadingEl) {
      catalogHeadingEl.textContent = originalCatalogHeading;
    }
  };

  const state = {
    query: searchInput?.value ?? '',
    discipline: 'all',
    recordType: 'all',
    industry: 'all',
  };

  const matchesItem = (entry: ManagedProjectItem, tokens: string[]): boolean => {
    if (state.discipline !== 'all' && entry.discipline !== state.discipline) {
      return false;
    }
    if (state.recordType !== 'all' && entry.recordType !== state.recordType) {
      return false;
    }
    if (state.industry !== 'all' && entry.industry !== state.industry) {
      return false;
    }
    if (tokens.length > 0) {
      return tokens.every((token) => {
        if (entry.searchText.includes(token)) {
          return true;
        }
        const loose = normalizeForLooseMatch(token);
        return loose.length > 0 && entry.searchTextNormalized.includes(loose);
      });
    }
    return true;
  };

  const applyState = () => {
    const tokens = tokenizeProjectSearchQuery(state.query);
    const hasQuery = state.query.trim().length > 0;
    const hasActive =
      tokens.length > 0 ||
      state.discipline !== 'all' ||
      state.recordType !== 'all' ||
      state.industry !== 'all';

    let visibleCount = totalCount;

    if (items.length > 0 && gridEl) {
      if (hasActive) {
        if (featuredSection) {
          featuredSection.hidden = true;
        }

        visibleCount = 0;
        for (const entry of items) {
          const matched = matchesItem(entry, tokens);

          if (entry.isFeaturedSlot) {
            if (matched) {
              if (!entry.placeholder.parentNode && entry.el.parentNode === entry.homeParent) {
                entry.homeParent.insertBefore(entry.placeholder, entry.el);
              }
              if (entry.cardEl) {
                entry.cardEl.classList.remove(
                  'hl-project-card--featured-lead',
                  'hl-project-card--compact'
                );
              }
              gridEl.appendChild(entry.el);
              entry.el.hidden = false;
              visibleCount += 1;
            } else {
              if (entry.placeholder.parentNode) {
                entry.placeholder.parentNode.insertBefore(entry.el, entry.placeholder);
                entry.placeholder.parentNode.removeChild(entry.placeholder);
              }
              if (entry.cardEl) {
                entry.cardEl.className = entry.originalCardClass;
              }
              entry.el.hidden = true;
            }
          } else {
            gridEl.appendChild(entry.el);
            entry.el.hidden = !matched;
            if (matched) {
              visibleCount += 1;
            }
          }
        }

        updateGridLayoutClass(gridEl, visibleCount);
        gridEl.hidden = visibleCount === 0;

        if (catalogHeadingEl) {
          catalogHeadingEl.textContent = filteredCatalogHeading;
        }
      } else {
        restoreDefaultLayout();
        visibleCount = totalCount;
      }
    }

    for (const btn of filterButtons) {
      const group = btn.getAttribute('data-hl-filter-group');
      const value = btn.getAttribute('data-hl-filter-value') ?? 'all';
      const activeVal =
        group === 'discipline'
          ? state.discipline
          : group === 'recordType'
            ? state.recordType
            : state.industry;
      btn.setAttribute('aria-pressed', activeVal === value ? 'true' : 'false');
    }

    for (const btn of toolbarResetButtons) {
      btn.hidden = !hasActive;
    }

    if (searchClearBtn) {
      searchClearBtn.hidden = !hasQuery;
    }

    if (emptyResultsEl) {
      emptyResultsEl.hidden = !(hasActive && visibleCount === 0);
    }

    if (statusEl) {
      const shown = hasActive ? visibleCount : totalCount;
      statusEl.textContent =
        lang === 'vi'
          ? `Hiển thị ${shown} / ${totalCount} hồ sơ`
          : `Showing ${shown} of ${totalCount} records`;
    }
  };

  const handleSearchInput = () => {
    state.query = searchInput?.value ?? '';
    applyState();
  };

  const handleSearchClear = () => {
    state.query = '';
    if (searchInput) {
      searchInput.value = '';
      if (typeof searchInput.focus === 'function') {
        searchInput.focus();
      }
    }
    applyState();
  };

  const handleButtonClick = (event: Event) => {
    const btn = event.currentTarget as HTMLButtonElement;
    const group = btn.getAttribute('data-hl-filter-group');
    const value = btn.getAttribute('data-hl-filter-value') ?? 'all';
    if (group === 'discipline') state.discipline = value;
    if (group === 'recordType') state.recordType = value;
    if (group === 'industry') state.industry = value;
    applyState();
  };

  const handleReset = () => {
    state.query = '';
    state.discipline = 'all';
    state.recordType = 'all';
    state.industry = 'all';
    if (searchInput) {
      searchInput.value = '';
    }
    applyState();
    if (searchInput && typeof searchInput.focus === 'function') {
      searchInput.focus();
    }
  };

  if (searchInput) {
    searchInput.addEventListener('input', handleSearchInput);
  }
  if (searchClearBtn) {
    searchClearBtn.addEventListener('click', handleSearchClear);
  }
  for (const btn of filterButtons) {
    btn.addEventListener('click', handleButtonClick);
  }
  for (const btn of resetButtons) {
    btn.addEventListener('click', handleReset);
  }

  // Synchronize initial state (e.g., if pre-filled searchInput or SSR query exists).
  applyState();

  const handle: ProjectHubInteractionHandle = {
    destroy: () => {
      if (searchInput) searchInput.removeEventListener('input', handleSearchInput);
      if (searchClearBtn) searchClearBtn.removeEventListener('click', handleSearchClear);
      for (const btn of filterButtons) {
        btn.removeEventListener('click', handleButtonClick);
      }
      for (const btn of resetButtons) {
        btn.removeEventListener('click', handleReset);
      }
      cleanupImageListeners();
      restoreDefaultLayout();
      hubEl.removeAttribute('data-hl-enhanced');
      ACTIVE_HANDLES.delete(hubEl);
    },
  };

  ACTIVE_HANDLES.set(hubEl, handle);
  return handle;
}
