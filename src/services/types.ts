import type { CalculatorSlug } from '../engineering/formulas';

export type Lang = 'vi' | 'en';

export type ServiceSlug =
  | 'engineering-outsourcing'
  | 'instrumentation-control'
  | 'industrial-automation'
  | 'industrial-electrical'
  | 'environmental-monitoring'
  | 'commissioning-troubleshooting';

export interface BilingualText {
  vi: string;
  en: string;
}

export interface BilingualList {
  vi: string[];
  en: string[];
}

export interface ServiceCapabilityItem {
  number: string;
  title: BilingualText;
  items: BilingualList;
}

export interface ServiceScopeGroup {
  title: BilingualText;
  subtitle?: BilingualText;
  items: BilingualList;
}

export interface ServiceTechnicalScope {
  heading: BilingualText;
  intro: BilingualText;
  layout?: 'grid' | 'split';
  groups: ServiceScopeGroup[];
  note?: BilingualText;
}

export interface ServiceDeliverableRow {
  deliverable: BilingualText;
  input: BilingualText;
  output: BilingualText;
  format: string;
}

export interface ServiceSampleRow {
  tagNo: string;
  instrumentType: string;
  service: string;
  signal: string;
  system: string;
}

export interface ServiceSampleMetric {
  label: BilingualText;
  value: string;
}

export interface ServiceWorkflowStep {
  number: string;
  title: BilingualText;
  description: BilingualText;
}

export interface ServiceEngagementOption {
  code: string;
  title: BilingualText;
  description: BilingualText;
  fit: BilingualText;
}

export interface ServiceStrengthItem {
  title: BilingualText;
  description: BilingualText;
}

export interface ServiceFaqItem {
  question: BilingualText;
  answer: BilingualText;
}

export interface ServiceCustomerInputs {
  heading: BilingualText;
  intro: BilingualText;
  items: BilingualList;
  note?: BilingualText;
}

export interface ServiceInsightBlock {
  eyebrow?: BilingualText;
  heading: BilingualText;
  intro: BilingualText;
  points: BilingualList;
  note?: BilingualText;
  ctaLabel?: BilingualText;
  ctaIntent?: 'quote' | 'sample' | 'consultation';
}

export interface ServiceChallenges {
  heading: BilingualText;
  intro: BilingualText;
  items: ServiceStrengthItem[];
}

export interface ServiceIndustries {
  heading: BilingualText;
  intro: BilingualText;
  items: BilingualList;
}

export interface ServicePageData {
  slug: ServiceSlug;
  routeBase: string; // e.g. 'services/engineering-outsourcing'
  enabled?: boolean; // Defaults to true when omitted; set false to keep incomplete services out of build
  shortLabel?: BilingualText;
  summary?: BilingualText;
  rfqOptionValue?: string;
  relatedServiceSlugs?: ServiceSlug[];
  seo: {
    title: BilingualText;
    description: BilingualText;
    serviceType: BilingualText;
  };
  breadcrumbLabel: BilingualText;
  hero: {
    eyebrow: BilingualText;
    h1: BilingualText;
    description: BilingualText;
    primaryCta: BilingualText;
    secondaryCta: BilingualText;
    diagramCaption: BilingualText;
    audienceNote: BilingualText;
  };
  capabilities: {
    heading: BilingualText;
    intro: BilingualText;
    items: ServiceCapabilityItem[];
  };
  technicalScope?: ServiceTechnicalScope;
  deliverables: {
    heading: BilingualText;
    intro: BilingualText;
    formatNote: BilingualText;
    columns: {
      deliverable: BilingualText;
      input: BilingualText;
      output: BilingualText;
      format: BilingualText;
    };
    rows: ServiceDeliverableRow[];
  };
  sample: {
    heading: BilingualText;
    intro: BilingualText;
    docTitle: BilingualText;
    disclaimer: BilingualText;
    ctaLabel: BilingualText;
    columns: string[];
    rows: ServiceSampleRow[];
    metrics?: ServiceSampleMetric[];
    explanationHeading?: BilingualText;
    explanationItems?: BilingualList;
    relationChain?: string[];
    relationNote?: BilingualText;
  };
  customerInputs?: ServiceCustomerInputs;
  review: {
    eyebrow: BilingualText;
    heading: BilingualText;
    description: BilingualText;
    checksHeading: BilingualText;
    checks: BilingualList;
    outputsHeading: BilingualText;
    outputs: BilingualList;
    scopeNote: BilingualText;
  };
  workflow: {
    heading: BilingualText;
    intro: BilingualText;
    steps: ServiceWorkflowStep[];
  };
  challenges?: ServiceChallenges;
  insight?: ServiceInsightBlock;
  industries?: ServiceIndustries;
  engagement: {
    heading: BilingualText;
    intro: BilingualText;
    disclaimer: BilingualText;
    options: ServiceEngagementOption[];
  };
  whyHailam: {
    heading: BilingualText;
    intro: BilingualText;
    items: ServiceStrengthItem[];
  };
  relatedKnowledge: {
    heading: BilingualText;
    intro: BilingualText;
    topics: BilingualList;
    /** Keywords/slug fragments used to dynamically match ONLY published standalone articles. */
    matchSlugs: string[];
    fallbackLabel: BilingualText;
    hubLinkLabel: BilingualText;
  };
  relatedTools: {
    heading: BilingualText;
    intro: BilingualText;
    toolSlugs: CalculatorSlug[];
  };
  faq: {
    heading: BilingualText;
    intro: BilingualText;
    items: ServiceFaqItem[];
  };
  finalCta: {
    heading: BilingualText;
    description: BilingualText;
    primaryCta: BilingualText;
    secondaryCta: BilingualText;
  };
}
