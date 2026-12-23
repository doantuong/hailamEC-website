import React from 'react';
import type { EngineeringCapability } from '../../projects/capabilities';
import { resolveCapabilityLinks } from '../../projects/capability-links';
import type { Lang } from '../../services/types';

export interface CapabilityActionsProps {
  capability: EngineeringCapability;
  lang: Lang;
  onOpenDiagram: (capability: EngineeringCapability, triggerEl: HTMLButtonElement) => void;
}

export function CapabilityActions({
  capability,
  lang,
  onOpenDiagram,
}: CapabilityActionsProps) {
  const title = capability.title[lang];
  const expandLabel = lang === 'vi' ? 'Xem sơ đồ chi tiết' : 'View Technical Diagram';
  const expandAriaLabel =
    lang === 'vi'
      ? `Xem sơ đồ chi tiết: ${title}`
      : `View technical diagram: ${title}`;

  const links = resolveCapabilityLinks(capability, lang);

  return (
    <div className="hl-cap-footer">
      <div className="hl-cap-utility-row">
        <button
          type="button"
          className="hl-cap-diagram-btn"
          onClick={(e) => onOpenDiagram(capability, e.currentTarget)}
          aria-label={expandAriaLabel}
        >
          <svg
            className="hl-cap-expand-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <polyline points="15 3 21 3 21 9" />
            <polyline points="9 21 3 21 3 15" />
            <line x1="21" y1="3" x2="14" y2="10" />
            <line x1="3" y1="21" x2="10" y2="14" />
          </svg>
          <span>{expandLabel}</span>
        </button>

        <a
          href={links.serviceHref}
          className="hl-cap-service-link"
          aria-label={links.serviceAriaLabel}
        >
          <span>{links.serviceLabel}</span>
          <span className="hl-cap-link-arrow" aria-hidden="true">
            →
          </span>
        </a>
      </div>

      <a
        href={links.rfqHref}
        className="hl-cap-rfq-btn"
        aria-label={links.rfqAriaLabel}
      >
        <span>{links.rfqLabel}</span>
        <span className="hl-cap-link-arrow" aria-hidden="true">
          →
        </span>
      </a>
    </div>
  );
}
