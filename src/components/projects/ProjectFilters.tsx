import React from 'react';
import { RotateCcw, Search, X } from 'lucide-react';
import type {
  AvailableProjectFilters,
  ProjectFilterState,
} from '../../projects/project-filters';
import type {
  ProjectDiscipline,
  ProjectIndustry,
  ProjectLang,
  ProjectRecordType,
} from '../../projects/types';

export interface ProjectFiltersProps {
  lang: ProjectLang;
  filters: ProjectFilterState;
  availableFilters: AvailableProjectFilters;
  matchedCount: number;
  totalCount: number;
  hasActiveFilters: boolean;
  onQueryChange: (query: string) => void;
  onDisciplineChange: (discipline: ProjectDiscipline | 'all') => void;
  onRecordTypeChange: (recordType: ProjectRecordType | 'all') => void;
  onIndustryChange: (industry: ProjectIndustry | 'all') => void;
  onReset: () => void;
}

const FILTER_COPY: Readonly<
  Record<
    ProjectLang,
    {
      sectionAria: string;
      searchLabel: string;
      searchPlaceholder: string;
      clearSearch: string;
      disciplineGroupLabel: string;
      recordTypeGroupLabel: string;
      industryGroupLabel: string;
      allLabel: string;
      clearFilters: string;
      resultCount: (shown: number, total: number) => string;
    }
  >
> = {
  vi: {
    sectionAria: 'Bộ lọc danh mục dự án',
    searchLabel: 'Tìm kiếm dự án và hồ sơ kỹ thuật',
    searchPlaceholder: 'Tìm dự án, thiết bị, công nghệ hoặc phạm vi công việc...',
    clearSearch: 'Xóa từ khóa tìm kiếm',
    disciplineGroupLabel: 'Chuyên ngành',
    recordTypeGroupLabel: 'Loại hồ sơ',
    industryGroupLabel: 'Ngành công nghiệp',
    allLabel: 'Tất cả',
    clearFilters: 'Xóa bộ lọc',
    resultCount: (shown, total) => `Hiển thị ${shown} / ${total} hồ sơ`,
  },
  en: {
    sectionAria: 'Filter project portfolio',
    searchLabel: 'Search projects and technical references',
    searchPlaceholder: 'Search projects, equipment, technologies or engineering scope...',
    clearSearch: 'Clear search query',
    disciplineGroupLabel: 'Discipline',
    recordTypeGroupLabel: 'Record Type',
    industryGroupLabel: 'Industry',
    allLabel: 'All',
    clearFilters: 'Clear filters',
    resultCount: (shown, total) => `Showing ${shown} of ${total} records`,
  },
};

export function ProjectFilters({
  lang,
  filters,
  availableFilters,
  matchedCount,
  totalCount,
  hasActiveFilters,
  onQueryChange,
  onDisciplineChange,
  onRecordTypeChange,
  onIndustryChange,
  onReset,
}: ProjectFiltersProps) {
  if (!availableFilters.hasAnyControls) {
    return null;
  }

  const copy = FILTER_COPY[lang];
  const searchInputId = `hl-project-search-${lang}`;
  const hasSecondaryGroups =
    availableFilters.showDisciplineFilter ||
    availableFilters.showRecordTypeFilter ||
    availableFilters.showIndustryFilter;

  return (
    <div
      className="hl-project-filters"
      role="region"
      aria-label={copy.sectionAria}
      data-hl-project-filters
    >
      <div className="hl-project-filters-top">
        {availableFilters.showSearch && (
          <div className="hl-project-search-wrap">
            <label htmlFor={searchInputId} className="hl-project-sr-only">
              {copy.searchLabel}
            </label>
            <Search className="hl-project-search-icon" aria-hidden="true" />
            <input
              id={searchInputId}
              type="search"
              className="hl-project-search-input"
              value={filters.query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder={copy.searchPlaceholder}
              autoComplete="off"
              data-hl-project-search
            />
            <button
              type="button"
              className="hl-project-search-clear"
              onClick={() => onQueryChange('')}
              aria-label={copy.clearSearch}
              hidden={filters.query.trim().length === 0}
              data-hl-project-search-clear
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        )}

        <div className="hl-project-filters-status">
          <p
            className="hl-project-result-count"
            role="status"
            aria-live="polite"
            data-hl-project-status
          >
            {copy.resultCount(matchedCount, totalCount)}
          </p>

          <button
            type="button"
            className="hl-project-reset-btn"
            onClick={onReset}
            hidden={!hasActiveFilters}
            data-hl-project-reset
          >
            <RotateCcw size={15} aria-hidden="true" />
            <span>{copy.clearFilters}</span>
          </button>
        </div>
      </div>

      {hasSecondaryGroups && (
        <div className="hl-project-filter-groups">
          {availableFilters.showDisciplineFilter && (
            <div className="hl-project-filter-group">
              <span className="hl-project-filter-label" id={`hl-filter-disc-${lang}`}>
                {copy.disciplineGroupLabel}
              </span>
              <div
                className="hl-project-filter-buttons"
                role="group"
                aria-labelledby={`hl-filter-disc-${lang}`}
              >
                <button
                  type="button"
                  className="hl-project-filter-btn"
                  aria-pressed={filters.discipline === 'all'}
                  onClick={() => onDisciplineChange('all')}
                  data-hl-filter-group="discipline"
                  data-hl-filter-value="all"
                >
                  <span>{copy.allLabel}</span>
                  <span className="hl-project-filter-count">{totalCount}</span>
                </button>
                {availableFilters.disciplines.map((opt) => {
                  const selected = filters.discipline === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className="hl-project-filter-btn"
                      aria-pressed={selected}
                      onClick={() => onDisciplineChange(opt.id)}
                      data-hl-filter-group="discipline"
                      data-hl-filter-value={opt.id}
                    >
                      <span>{opt.label}</span>
                      <span className="hl-project-filter-count">{opt.count}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {availableFilters.showRecordTypeFilter && (
            <div className="hl-project-filter-group">
              <span className="hl-project-filter-label" id={`hl-filter-type-${lang}`}>
                {copy.recordTypeGroupLabel}
              </span>
              <div
                className="hl-project-filter-buttons"
                role="group"
                aria-labelledby={`hl-filter-type-${lang}`}
              >
                <button
                  type="button"
                  className="hl-project-filter-btn"
                  aria-pressed={filters.recordType === 'all'}
                  onClick={() => onRecordTypeChange('all')}
                  data-hl-filter-group="recordType"
                  data-hl-filter-value="all"
                >
                  <span>{copy.allLabel}</span>
                  <span className="hl-project-filter-count">{totalCount}</span>
                </button>
                {availableFilters.recordTypes.map((opt) => {
                  const selected = filters.recordType === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className="hl-project-filter-btn"
                      aria-pressed={selected}
                      onClick={() => onRecordTypeChange(opt.id)}
                      data-hl-filter-group="recordType"
                      data-hl-filter-value={opt.id}
                    >
                      <span>{opt.label}</span>
                      <span className="hl-project-filter-count">{opt.count}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {availableFilters.showIndustryFilter && (
            <div className="hl-project-filter-group">
              <span className="hl-project-filter-label" id={`hl-filter-ind-${lang}`}>
                {copy.industryGroupLabel}
              </span>
              <div
                className="hl-project-filter-buttons"
                role="group"
                aria-labelledby={`hl-filter-ind-${lang}`}
              >
                <button
                  type="button"
                  className="hl-project-filter-btn"
                  aria-pressed={filters.industry === 'all'}
                  onClick={() => onIndustryChange('all')}
                  data-hl-filter-group="industry"
                  data-hl-filter-value="all"
                >
                  <span>{copy.allLabel}</span>
                  <span className="hl-project-filter-count">{totalCount}</span>
                </button>
                {availableFilters.industries.map((opt) => {
                  const selected = filters.industry === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className="hl-project-filter-btn"
                      aria-pressed={selected}
                      onClick={() => onIndustryChange(opt.id)}
                      data-hl-filter-group="industry"
                      data-hl-filter-value={opt.id}
                    >
                      <span>{opt.label}</span>
                      <span className="hl-project-filter-count">{opt.count}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default ProjectFilters;
