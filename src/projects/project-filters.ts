import type {
  PublicProjectCardViewModel,
  PublicProjectPortfolioCollection,
} from './public-view-models';
import type { ProjectDiscipline, ProjectIndustry, ProjectRecordType } from './types';

export interface ProjectFilterState {
  query: string;
  discipline: ProjectDiscipline | 'all';
  recordType: ProjectRecordType | 'all';
  industry: ProjectIndustry | 'all';
}

export interface ProjectFilterOption<T extends string> {
  id: T;
  label: string;
  count: number;
}

export interface AvailableProjectFilters {
  disciplines: readonly ProjectFilterOption<ProjectDiscipline>[];
  recordTypes: readonly ProjectFilterOption<ProjectRecordType>[];
  industries: readonly ProjectFilterOption<ProjectIndustry>[];
  showSearch: boolean;
  showDisciplineFilter: boolean;
  showRecordTypeFilter: boolean;
  showIndustryFilter: boolean;
  hasAnyControls: boolean;
}

export interface ProjectHubDisplayState {
  hasActiveFilters: boolean;
  showFeaturedSection: boolean;
  featuredItems: readonly PublicProjectCardViewModel[];
  gridItems: readonly PublicProjectCardViewModel[];
  matchedCount: number;
  totalCount: number;
  isFilteredEmpty: boolean;
}

export const DEFAULT_PROJECT_FILTER_STATE: Readonly<ProjectFilterState> = {
  query: '',
  discipline: 'all',
  recordType: 'all',
  industry: 'all',
};

const DISCIPLINE_PRIORITY_ORDER: Readonly<Record<ProjectDiscipline, number>> = {
  'instrumentation-control': 1,
  'engineering-outsourcing': 2,
  'industrial-automation': 3,
  'industrial-electrical': 4,
  'environmental-monitoring': 5,
  'commissioning-troubleshooting': 6,
  'equipment-supply': 7,
};

const RECORD_TYPE_ORDER: Readonly<Record<ProjectRecordType, number>> = {
  company_project: 1,
  engineering_deliverable: 2,
  commissioning_troubleshooting: 3,
  equipment_supply: 4,
  team_experience: 5,
};

/**
 * Normalizes text for Vietnamese/English search without constructing RegExp from user input.
 * Converts đ/Đ -> d, strips NFD combining accents, lowercases, and collapses whitespace.
 */
export function normalizeProjectSearchText(input: string): string {
  if (typeof input !== 'string' || input.length === 0) {
    return '';
  }
  return input
    .replace(/[\u0110\u0111]/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeTokenComparisonText(input: string): string {
  const base = normalizeProjectSearchText(input);
  if (!base) return '';
  return base.replace(/[/_\-,.;:()]+/g, ' ').replace(/\s+/g, ' ').trim();
}

export function tokenizeProjectSearchQuery(query: string): string[] {
  const normalized = normalizeProjectSearchText(query);
  if (!normalized) return [];
  return normalized.split(' ').filter((token) => token.length > 0);
}

/**
 * Concatenates strictly allowlisted public display fields from a card view model.
 * Never reads slug, id, ownerApproval, verificationStatus, or internal metadata.
 */
export function extractPublicSearchText(card: PublicProjectCardViewModel): string {
  const parts: string[] = [
    card.title,
    card.summary,
    card.primaryDisciplineLabel,
    card.recordTypeLabel,
    card.industryLabel,
    card.executionStatusLabel,
  ];

  if (card.location) parts.push(card.location);
  if (card.periodLabel) parts.push(card.periodLabel);
  if (card.clientDisplayLabel) parts.push(card.clientDisplayLabel);
  if (card.companyRoleLabels.length > 0) parts.push(card.companyRoleLabels.join(' '));
  if (card.technologies && card.technologies.length > 0) {
    parts.push(card.technologies.join(' '));
  }

  return parts.join(' ');
}

export function matchesProjectSearch(
  card: PublicProjectCardViewModel,
  query: string
): boolean {
  const tokens = tokenizeProjectSearchQuery(query);
  if (tokens.length === 0) {
    return true;
  }

  const rawText = extractPublicSearchText(card);
  const directNormalized = normalizeProjectSearchText(rawText);
  const punctuationNormalized = normalizeTokenComparisonText(rawText);

  return tokens.every((token) => {
    if (directNormalized.includes(token)) {
      return true;
    }
    const cleanToken = normalizeTokenComparisonText(token);
    if (cleanToken.length > 0 && punctuationNormalized.includes(cleanToken)) {
      return true;
    }
    return false;
  });
}

export function hasActiveProjectFilters(state: ProjectFilterState): boolean {
  return (
    tokenizeProjectSearchQuery(state.query).length > 0 ||
    state.discipline !== 'all' ||
    state.recordType !== 'all' ||
    state.industry !== 'all'
  );
}

export function filterProjectCards(
  items: readonly PublicProjectCardViewModel[],
  state: ProjectFilterState
): PublicProjectCardViewModel[] {
  return items.filter((item) => {
    if (state.discipline !== 'all' && item.primaryDiscipline !== state.discipline) {
      return false;
    }
    if (state.recordType !== 'all' && item.recordType !== state.recordType) {
      return false;
    }
    if (state.industry !== 'all' && item.industry !== state.industry) {
      return false;
    }
    return matchesProjectSearch(item, state.query);
  });
}

export function resolveProjectFilterOptions(
  collection: PublicProjectPortfolioCollection
): AvailableProjectFilters {
  const disciplines = [...collection.availableDisciplines]
    .filter((opt) => opt.count > 0 && opt.label.trim().length > 0)
    .sort(
      (a, b) =>
        (DISCIPLINE_PRIORITY_ORDER[a.id] ?? 99) - (DISCIPLINE_PRIORITY_ORDER[b.id] ?? 99)
    );

  const recordTypes = [...collection.availableRecordTypes]
    .filter((opt) => opt.count > 0 && opt.label.trim().length > 0)
    .sort((a, b) => (RECORD_TYPE_ORDER[a.id] ?? 99) - (RECORD_TYPE_ORDER[b.id] ?? 99));

  const industries = [...collection.availableIndustries]
    .filter((opt) => opt.count > 0 && opt.label.trim().length > 0)
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));

  const showSearch = collection.totalCount >= 2;
  const showDisciplineFilter = disciplines.length >= 2;
  const showRecordTypeFilter = recordTypes.length >= 2;
  const showIndustryFilter = industries.length >= 2 && collection.totalCount >= 3;

  return {
    disciplines,
    recordTypes,
    industries,
    showSearch,
    showDisciplineFilter,
    showRecordTypeFilter,
    showIndustryFilter,
    hasAnyControls:
      showSearch || showDisciplineFilter || showRecordTypeFilter || showIndustryFilter,
  };
}

export function computeProjectHubDisplayState(
  collection: PublicProjectPortfolioCollection,
  state: ProjectFilterState
): ProjectHubDisplayState {
  const active = hasActiveProjectFilters(state);
  const featuredItems = collection.featuredItems.slice(0, 3);

  if (active) {
    const filtered = filterProjectCards(collection.items, state);
    return {
      hasActiveFilters: true,
      showFeaturedSection: false,
      featuredItems: [],
      gridItems: filtered,
      matchedCount: filtered.length,
      totalCount: collection.totalCount,
      isFilteredEmpty: collection.totalCount > 0 && filtered.length === 0,
    };
  }

  const featuredIds = new Set(featuredItems.map((item) => item.id));
  const remainingItems = collection.items.filter((item) => !featuredIds.has(item.id));

  return {
    hasActiveFilters: false,
    showFeaturedSection: featuredItems.length > 0,
    featuredItems,
    gridItems: remainingItems,
    matchedCount: collection.totalCount,
    totalCount: collection.totalCount,
    isFilteredEmpty: false,
  };
}
