import React from 'react';
import type { EngineeringCapability } from '../../projects/capabilities';
import type { Lang } from '../../services/types';
import { CapabilityCard } from './CapabilityCard';

export interface CapabilityGridProps {
  capabilities: readonly EngineeringCapability[];
  lang: Lang;
  onOpenDiagram: (capability: EngineeringCapability, triggerEl: HTMLButtonElement) => void;
}

export function CapabilityGrid({
  capabilities,
  lang,
  onOpenDiagram,
}: CapabilityGridProps) {
  return (
    <div className="hl-cap-grid">
      {capabilities.map((capability) => (
        <CapabilityCard
          key={capability.id}
          capability={capability}
          lang={lang}
          onOpenDiagram={onOpenDiagram}
        />
      ))}
    </div>
  );
}
