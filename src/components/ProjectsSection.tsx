import React, { useCallback, useRef, useState } from 'react';
import '../projects.css';
import {
  ENGINEERING_CAPABILITIES,
  type EngineeringCapability,
} from '../projects/capabilities';
import { resolveSectionOutsourcingCtaLinks } from '../projects/capability-links';
import type { Lang } from '../services/types';
import { CapabilityDiagramModal } from './projects/CapabilityDiagramModal';
import { CapabilityGrid } from './projects/CapabilityGrid';

const SECTION_COPY: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    description: string;
    disclaimer: string;
    cta: {
      eyebrow: string;
      heading: string;
      description: string;
      primaryLabel: string;
      primaryAria: string;
      secondaryLabel: string;
      secondaryAria: string;
      regionAria: string;
    };
  }
> = {
  vi: {
    eyebrow: 'HỒ SƠ & GIẢI PHÁP KỸ THUẬT',
    heading: 'Năng lực triển khai & Hồ sơ kỹ thuật',
    description:
      'Từ thiết kế hồ sơ I&C đến tích hợp hệ thống và chạy thử tại hiện trường, Hải Lam E&C hỗ trợ chủ đầu tư, nhà thầu EPC và đơn vị vận hành theo phạm vi công việc của từng dự án.',
    disclaimer:
      'Sơ đồ và hồ sơ mang tính minh họa. Phạm vi bàn giao được xác định theo yêu cầu từng dự án.',
    cta: {
      eyebrow: 'ENGINEERING SUPPORT',
      heading: 'Bạn đang cần hỗ trợ hồ sơ kỹ thuật?',
      description:
        'Trao đổi với kỹ sư Hải Lam về phạm vi công việc, tài liệu đầu vào và yêu cầu bàn giao của dự án.',
      primaryLabel: 'Trao đổi với kỹ sư',
      primaryAria: 'Trao đổi với kỹ sư về hỗ trợ hồ sơ kỹ thuật và thuê ngoài kỹ thuật',
      secondaryLabel: 'Xem dịch vụ thuê ngoài kỹ thuật',
      secondaryAria: 'Xem trang dịch vụ thuê ngoài kỹ thuật của Hải Lam E&C',
      regionAria: 'Hỗ trợ hồ sơ kỹ thuật và tư vấn thuê ngoài kỹ thuật',
    },
  },
  en: {
    eyebrow: 'ENGINEERING & TECHNICAL DOCUMENTATION',
    heading: 'Engineering Capabilities & Deliverables',
    description:
      'From I&C engineering documentation to system integration and site commissioning, HAILAM E&C supports project owners, EPC contractors and plant operators according to project requirements.',
    disclaimer:
      'Illustrative diagrams and documents. Deliverables are defined according to individual project requirements.',
    cta: {
      eyebrow: 'ENGINEERING SUPPORT',
      heading: 'Need Support With Engineering Documentation?',
      description:
        'Discuss your project scope, available engineering inputs and required deliverables with HAILAM E&C.',
      primaryLabel: 'Talk to an Engineer',
      primaryAria: 'Talk to an engineer about engineering documentation and outsourcing support',
      secondaryLabel: 'Explore Engineering Outsourcing',
      secondaryAria: 'Explore HAILAM E&C Engineering Outsourcing service page',
      regionAria: 'Engineering documentation support and outsourcing enquiry',
    },
  },
};

export default function ProjectsSection({ lang }: { lang: Lang }) {
  const [activeCapability, setActiveCapability] = useState<EngineeringCapability | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const copy = SECTION_COPY[lang];
  const ctaLinks = resolveSectionOutsourcingCtaLinks(lang);

  const handleOpenDiagram = useCallback(
    (capability: EngineeringCapability, triggerEl: HTMLButtonElement) => {
      lastTriggerRef.current = triggerEl;
      setActiveCapability(capability);
    },
    []
  );

  const handleCloseDiagram = useCallback(() => {
    setActiveCapability(null);
    const trigger = lastTriggerRef.current;
    lastTriggerRef.current = null;
    if (trigger && trigger.isConnected) {
      if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
        window.requestAnimationFrame(() => trigger.focus());
      } else {
        trigger.focus();
      }
    }
  }, []);

  return (
    <div className="hl-cap-section">
      <div className="hl-cap-container">
        <header className="hl-cap-header">
          <p className="hl-cap-eyebrow">{copy.eyebrow}</p>
          <h2 className="hl-cap-heading">{copy.heading}</h2>
          <p className="hl-cap-lead">{copy.description}</p>
        </header>

        <CapabilityGrid
          capabilities={ENGINEERING_CAPABILITIES}
          lang={lang}
          onOpenDiagram={handleOpenDiagram}
        />

        <p className="hl-cap-disclaimer">{copy.disclaimer}</p>

        <aside className="hl-cap-cta" aria-label={copy.cta.regionAria}>
          <div className="hl-cap-cta-copy">
            <p className="hl-cap-cta-eyebrow">{copy.cta.eyebrow}</p>
            <h3 className="hl-cap-cta-heading">{copy.cta.heading}</h3>
            <p className="hl-cap-cta-desc">{copy.cta.description}</p>
          </div>

          <div className="hl-cap-cta-actions">
            <a
              href={ctaLinks.primaryRfqHref}
              className="hl-cap-cta-primary"
              aria-label={copy.cta.primaryAria}
            >
              {copy.cta.primaryLabel}
            </a>
            <a
              href={ctaLinks.secondaryServiceHref}
              className="hl-cap-cta-secondary"
              aria-label={copy.cta.secondaryAria}
            >
              <span>{copy.cta.secondaryLabel}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </aside>
      </div>

      {activeCapability && (
        <CapabilityDiagramModal
          capability={activeCapability}
          lang={lang}
          onClose={handleCloseDiagram}
        />
      )}
    </div>
  );
}
