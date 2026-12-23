import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { EngineeringCapability } from '../../projects/capabilities';
import type { Lang } from '../../services/types';
import { CapabilityDiagram } from './CapabilityDiagram';

export interface CapabilityDiagramModalProps {
  capability: EngineeringCapability;
  lang: Lang;
  onClose: () => void;
}

export const ZOOM_STEPS = [100, 150, 200, 250] as const;
export const MAX_DESKTOP_DIAGRAM_WIDTH = 980;
export const MIN_DIAGRAM_BASE_WIDTH = 160;

export function computeAvailableDiagramWidth(
  clientWidth: number,
  paddingLeft: number,
  paddingRight: number
): number {
  return Math.max(0, Math.floor(clientWidth - paddingLeft - paddingRight));
}

export function computeBaseDiagramWidth(
  availableWidth: number,
  maxDesktopWidth: number = MAX_DESKTOP_DIAGRAM_WIDTH
): number {
  if (!Number.isFinite(availableWidth) || availableWidth <= 0) {
    return MIN_DIAGRAM_BASE_WIDTH;
  }
  return Math.min(maxDesktopWidth, Math.max(MIN_DIAGRAM_BASE_WIDTH, Math.floor(availableWidth)));
}

export function computeDiagramZoomWidth(baseWidth: number, zoomPercent: number): number {
  const safeBase = Math.max(MIN_DIAGRAM_BASE_WIDTH, baseWidth);
  return Math.round((safeBase * zoomPercent) / 100);
}

export interface ZoomScrollParams {
  prevScrollLeft: number;
  prevScrollTop: number;
  viewportWidth: number;
  viewportHeight: number;
  prevZoomPercent: number;
  nextZoomPercent: number;
  nextScrollWidth: number;
  nextScrollHeight: number;
}

export function computeZoomScrollPosition({
  prevScrollLeft,
  prevScrollTop,
  viewportWidth,
  viewportHeight,
  prevZoomPercent,
  nextZoomPercent,
  nextScrollWidth,
  nextScrollHeight,
}: ZoomScrollParams): { scrollLeft: number; scrollTop: number } {
  if (nextZoomPercent <= 100 || prevZoomPercent <= 0) {
    return { scrollLeft: 0, scrollTop: 0 };
  }

  const ratio = nextZoomPercent / prevZoomPercent;
  const maxScrollLeft = Math.max(0, nextScrollWidth - viewportWidth);
  const maxScrollTop = Math.max(0, nextScrollHeight - viewportHeight);

  const rawLeft = (prevScrollLeft + viewportWidth / 2) * ratio - viewportWidth / 2;
  const rawTop = (prevScrollTop + viewportHeight / 2) * ratio - viewportHeight / 2;

  return {
    scrollLeft: Math.round(Math.min(maxScrollLeft, Math.max(0, rawLeft))),
    scrollTop: Math.round(Math.min(maxScrollTop, Math.max(0, rawTop))),
  };
}

interface PendingZoomAnchor {
  prevScrollLeft: number;
  prevScrollTop: number;
  prevZoomPercent: number;
  nextZoomPercent: number;
}

export function CapabilityDiagramModal({
  capability,
  lang,
  onClose,
}: CapabilityDiagramModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const pointerStartedOnBackdropRef = useRef(false);
  const pendingScrollAnchorRef = useRef<PendingZoomAnchor | null>(null);
  const lastViewportWidthRef = useRef<number>(
    typeof window !== 'undefined' ? window.innerWidth : 0
  );

  const [zoomIndex, setZoomIndex] = useState(0);
  const [fittedBaseWidth, setFittedBaseWidth] = useState<number | null>(null);

  const titleId = useId();
  const disclaimerId = useId();

  const zoomPercent = ZOOM_STEPS[zoomIndex];
  const refNumber = String(capability.order).padStart(2, '0');
  const title = capability.title[lang];

  const closeLabel = lang === 'vi' ? 'Đóng' : 'Close';
  const closeAriaLabel =
    lang === 'vi' ? 'Đóng cửa sổ xem sơ đồ chi tiết' : 'Close technical diagram viewer';
  const zoomOutAria = lang === 'vi' ? 'Thu nhỏ sơ đồ' : 'Zoom out diagram';
  const zoomInAria = lang === 'vi' ? 'Phóng to sơ đồ' : 'Zoom in diagram';
  const resetLabel = lang === 'vi' ? 'Đặt lại' : 'Reset';
  const resetAriaLabel =
    lang === 'vi' ? 'Đặt lại mức thu phóng về 100%' : 'Reset diagram zoom to 100%';
  const zoomHint =
    lang === 'vi'
      ? 'Dùng nút phóng to để xem chi tiết và cuộn trong khung sơ đồ.'
      : 'Use zoom controls to enlarge details and scroll within the viewer.';
  const disclaimer =
    lang === 'vi'
      ? 'Sơ đồ minh họa nguyên lý kỹ thuật. Không sử dụng trực tiếp làm bản vẽ thi công hoặc đấu nối.'
      : 'Conceptual engineering illustration. Not intended for direct construction or wiring use.';
  const kicker =
    lang === 'vi' ? `SƠ ĐỒ KỸ THUẬT · ${refNumber}` : `TECHNICAL DIAGRAM · ${refNumber}`;

  const measureFitWidth = useCallback(
    (forceUpdate: boolean) => {
      const bodyEl = bodyRef.current;
      if (!bodyEl || typeof window === 'undefined') return;

      const viewportWidth = window.innerWidth;
      const viewportChanged = viewportWidth !== lastViewportWidthRef.current;
      if (!forceUpdate && !viewportChanged && zoomIndex > 0) {
        return;
      }

      lastViewportWidthRef.current = viewportWidth;
      const styles = window.getComputedStyle(bodyEl);
      const padLeft = parseFloat(styles.paddingLeft) || 0;
      const padRight = parseFloat(styles.paddingRight) || 0;
      const availableWidth = computeAvailableDiagramWidth(bodyEl.clientWidth, padLeft, padRight);
      if (availableWidth > 0) {
        const nextBase = computeBaseDiagramWidth(availableWidth);
        setFittedBaseWidth((prev) => (prev === nextBase ? prev : nextBase));
      }
    },
    [zoomIndex]
  );

  // Reset zoom and internal scroll whenever a different capability diagram opens.
  useEffect(() => {
    pendingScrollAnchorRef.current = null;
    setZoomIndex(0);
    if (bodyRef.current) {
      bodyRef.current.scrollLeft = 0;
      bodyRef.current.scrollTop = 0;
    }
  }, [capability.id]);

  // Measure drawing viewport width on mount, layout changes, resize, and orientation change.
  useLayoutEffect(() => {
    measureFitWidth(true);
  }, [capability.id, measureFitWidth]);

  useEffect(() => {
    const bodyEl = bodyRef.current;
    if (!bodyEl) return;

    const handleResizeOrOrientation = () => {
      measureFitWidth(true);
    };

    window.addEventListener('resize', handleResizeOrOrientation, { passive: true });
    window.addEventListener('orientationchange', handleResizeOrOrientation, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        measureFitWidth(false);
      });
      resizeObserver.observe(bodyEl);
    }

    return () => {
      window.removeEventListener('resize', handleResizeOrOrientation);
      window.removeEventListener('orientationchange', handleResizeOrOrientation);
      resizeObserver?.disconnect();
    };
  }, [measureFitWidth]);

  // Maintain approximate viewing center when zooming, or restore origin at 100%.
  useLayoutEffect(() => {
    const bodyEl = bodyRef.current;
    const anchor = pendingScrollAnchorRef.current;
    pendingScrollAnchorRef.current = null;
    if (!bodyEl || !anchor) return;

    const applyScroll = () => {
      if (anchor.nextZoomPercent <= 100) {
        bodyEl.scrollLeft = 0;
        bodyEl.scrollTop = 0;
        return;
      }
      const nextPos = computeZoomScrollPosition({
        prevScrollLeft: anchor.prevScrollLeft,
        prevScrollTop: anchor.prevScrollTop,
        viewportWidth: bodyEl.clientWidth,
        viewportHeight: bodyEl.clientHeight,
        prevZoomPercent: anchor.prevZoomPercent,
        nextZoomPercent: anchor.nextZoomPercent,
        nextScrollWidth: bodyEl.scrollWidth,
        nextScrollHeight: bodyEl.scrollHeight,
      });
      bodyEl.scrollLeft = nextPos.scrollLeft;
      bodyEl.scrollTop = nextPos.scrollTop;
    };

    if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(applyScroll);
    } else {
      applyScroll();
    }
  }, [zoomPercent]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    document.documentElement.classList.add('hl-cap-dialog-open');
    document.body.classList.add('hl-cap-dialog-open');

    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else {
      dialog.setAttribute('open', '');
    }

    // Move focus immediately to a visible interactive control inside the dialog.
    closeBtnRef.current?.focus();

    const handleFallbackKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !dialog.open) {
        onClose();
      }
      if (event.key === 'Escape' && typeof dialog.showModal !== 'function') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleFallbackKeyDown);

    return () => {
      window.removeEventListener('keydown', handleFallbackKeyDown);
      if (dialog.open) {
        if (typeof dialog.close === 'function') {
          dialog.close();
        } else {
          dialog.removeAttribute('open');
        }
      }
      document.documentElement.classList.remove('hl-cap-dialog-open');
      document.body.classList.remove('hl-cap-dialog-open');
    };
  }, [onClose]);

  const applyZoomIndex = (nextIndex: number) => {
    const clampedIndex = Math.min(ZOOM_STEPS.length - 1, Math.max(0, nextIndex));
    if (clampedIndex === zoomIndex) return;

    const bodyEl = bodyRef.current;
    if (bodyEl) {
      pendingScrollAnchorRef.current = {
        prevScrollLeft: bodyEl.scrollLeft,
        prevScrollTop: bodyEl.scrollTop,
        prevZoomPercent: ZOOM_STEPS[zoomIndex],
        nextZoomPercent: ZOOM_STEPS[clampedIndex],
      };
    }
    setZoomIndex(clampedIndex);
  };

  const handleResetZoom = () => {
    pendingScrollAnchorRef.current = {
      prevScrollLeft: 0,
      prevScrollTop: 0,
      prevZoomPercent: ZOOM_STEPS[zoomIndex],
      nextZoomPercent: ZOOM_STEPS[0],
    };
    setZoomIndex(0);
    if (bodyRef.current) {
      bodyRef.current.scrollLeft = 0;
      bodyRef.current.scrollTop = 0;
    }
  };

  const handleCancel = (event: React.SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    onClose();
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDialogElement>) => {
    pointerStartedOnBackdropRef.current = event.target === dialogRef.current;
  };

  const handleClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    // Close only when pointer-down and click both land directly on the backdrop,
    // avoiding accidental dismissal when dragging/scrolling or clicking zoom controls.
    if (pointerStartedOnBackdropRef.current && event.target === dialogRef.current) {
      onClose();
    }
    pointerStartedOnBackdropRef.current = false;
  };

  const computedCanvasWidth =
    fittedBaseWidth !== null ? computeDiagramZoomWidth(fittedBaseWidth, zoomPercent) : null;

  const canvasStyle: React.CSSProperties | undefined =
    computedCanvasWidth !== null ? { width: `${computedCanvasWidth}px`, maxWidth: 'none' } : undefined;

  const bodyStyle: React.CSSProperties | undefined =
    fittedBaseWidth !== null
      ? ({ '--hl-cap-base-width': `${fittedBaseWidth}px` } as React.CSSProperties)
      : undefined;

  return (
    <dialog
      ref={dialogRef}
      className="hl-cap-dialog"
      aria-labelledby={titleId}
      aria-describedby={disclaimerId}
      onCancel={handleCancel}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
    >
      <div className="hl-cap-dialog-header">
        <div className="hl-cap-dialog-heading">
          <span className="hl-cap-dialog-kicker">{kicker}</span>
          <h3 id={titleId} className="hl-cap-dialog-title">
            {title}
          </h3>
        </div>
        <button
          ref={closeBtnRef}
          type="button"
          className="hl-cap-dialog-close"
          onClick={onClose}
          aria-label={closeAriaLabel}
        >
          <span aria-hidden="true">×</span>
          <span>{closeLabel}</span>
        </button>
      </div>

      <div className="hl-cap-dialog-toolbar">
        <div
          className="hl-cap-zoom-group"
          role="group"
          aria-label={lang === 'vi' ? 'Điều khiển phóng to' : 'Zoom controls'}
        >
          <button
            type="button"
            className="hl-cap-zoom-btn"
            onClick={() => applyZoomIndex(zoomIndex - 1)}
            disabled={zoomIndex === 0}
            aria-label={zoomOutAria}
          >
            −
          </button>
          <span className="hl-cap-zoom-value" aria-live="polite">
            {zoomPercent}%
          </span>
          <button
            type="button"
            className="hl-cap-zoom-btn"
            onClick={() => applyZoomIndex(zoomIndex + 1)}
            disabled={zoomIndex === ZOOM_STEPS.length - 1}
            aria-label={zoomInAria}
          >
            +
          </button>
          <button
            type="button"
            className="hl-cap-zoom-btn hl-cap-zoom-reset"
            onClick={handleResetZoom}
            disabled={zoomIndex === 0}
            aria-label={resetAriaLabel}
          >
            {resetLabel}
          </button>
        </div>
        <p className="hl-cap-zoom-hint">{zoomHint}</p>
      </div>

      <div ref={bodyRef} className="hl-cap-dialog-body" style={bodyStyle}>
        <div
          className={`hl-cap-dialog-canvas hl-cap-canvas-${zoomPercent}`}
          style={canvasStyle}
          data-zoom-percent={zoomPercent}
        >
          <CapabilityDiagram type={capability.diagramType} lang={lang} detail="full" />
        </div>
      </div>

      <div className="hl-cap-dialog-footer">
        <p id={disclaimerId} className="hl-cap-dialog-disclaimer">
          {disclaimer}
        </p>
      </div>
    </dialog>
  );
}
