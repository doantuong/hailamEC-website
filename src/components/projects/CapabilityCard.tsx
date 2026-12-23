import React from 'react';
import type { EngineeringCapability } from '../../projects/capabilities';
import type { Lang } from '../../services/types';
import { CapabilityActions } from './CapabilityActions';
import { CapabilityDiagram } from './CapabilityDiagram';

export interface CapabilityCardProps {
  capability: EngineeringCapability;
  lang: Lang;
  onOpenDiagram: (capability: EngineeringCapability, triggerEl: HTMLButtonElement) => void;
}

export function CapabilityCard({
  capability,
  lang,
  onOpenDiagram,
}: CapabilityCardProps) {
  const refNumber = String(capability.order).padStart(2, '0');
  const title = capability.title[lang];
  const description = capability.description[lang];
  const deliverablesLabel =
    lang === 'vi' ? 'Hồ sơ & hạng mục bàn giao' : 'Engineering Deliverables';
  const mediaAriaLabel =
    lang === 'vi'
      ? `Xem sơ đồ chi tiết: ${title}`
      : `View technical diagram: ${title}`;

  return (
    <article className="hl-cap-card">
      <button
        type="button"
        className="hl-cap-media-btn"
        aria-label={mediaAriaLabel}
        onClick={(e) => onOpenDiagram(capability, e.currentTarget)}
      >
        <CapabilityDiagram type={capability.diagramType} lang={lang} detail="compact" />
      </button>

      <div className="hl-cap-body">
        <div className="hl-cap-meta">
          <span className="hl-cap-num">{refNumber}</span>
          <span className="hl-cap-rule" aria-hidden="true" />
        </div>

        <h3 className="hl-cap-card-title">{title}</h3>
        <p className="hl-cap-card-desc">{description}</p>

        <div className="hl-cap-deliverables">
          <p className="hl-cap-deliverables-label">{deliverablesLabel}</p>
          <ul className="hl-cap-deliverables-list">
            {capability.deliverables.map((item) => (
              <li key={item} className="hl-cap-deliverable-item">
                <span className="hl-cap-marker" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <CapabilityActions
        capability={capability}
        lang={lang}
        onOpenDiagram={onOpenDiagram}
      />
    </article>
  );
}
