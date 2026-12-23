import React from 'react';
import type { CapabilityDiagramType } from '../../projects/capabilities';
import type { Lang } from '../../services/types';
import { AutomationArchitectureDiagram } from './diagrams/AutomationArchitectureDiagram';
import { CommissioningChecklistDiagram } from './diagrams/CommissioningChecklistDiagram';
import { ControlPanelDiagram } from './diagrams/ControlPanelDiagram';
import type { DiagramDetailMode } from './diagrams/DiagramPrimitives';
import { EnvironmentalMonitoringDiagram } from './diagrams/EnvironmentalMonitoringDiagram';
import { InstrumentIndexDiagram } from './diagrams/InstrumentIndexDiagram';
import { InstrumentLoopDiagram } from './diagrams/InstrumentLoopDiagram';

export type { DiagramDetailMode };

export interface CapabilityDiagramProps {
  type: CapabilityDiagramType;
  lang: Lang;
  className?: string;
  /** Set true only when surrounding text already fully conveys the illustration. */
  decorative?: boolean;
  /**
   * Presentation density:
   * - `full` (default): detailed engineering drawing with secondary metadata.
   * - `compact`: simplified high-readability drawing tuned for 280–360px cards.
   */
  detail?: DiagramDetailMode;
}

/**
 * Exhaustive, type-safe wrapper rendering one of the six inline industrial
 * engineering SVG illustrations for Phase 12C Engineering Capabilities.
 *
 * Fully decoupled from `PROJECT_RECORDS`, legacy project data, validation
 * modules, Node.js APIs, and the knowledge article catalog.
 */
export function CapabilityDiagram({
  type,
  lang,
  className,
  decorative = false,
  detail = 'full',
}: CapabilityDiagramProps) {
  const props = { lang, className, decorative, detail };
  switch (type) {
    case 'instrument-index':
      return <InstrumentIndexDiagram {...props} />;
    case 'instrument-loop':
      return <InstrumentLoopDiagram {...props} />;
    case 'automation-architecture':
      return <AutomationArchitectureDiagram {...props} />;
    case 'control-panel':
      return <ControlPanelDiagram {...props} />;
    case 'environmental-monitoring':
      return <EnvironmentalMonitoringDiagram {...props} />;
    case 'commissioning-checklist':
      return <CommissioningChecklistDiagram {...props} />;
    default: {
      const exhaustiveCheck: never = type;
      throw new Error(`Unsupported capability diagram type: ${String(exhaustiveCheck)}`);
    }
  }
}

export default CapabilityDiagram;
