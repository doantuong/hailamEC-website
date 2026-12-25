import assert from 'node:assert/strict';
import {
  DEFAULT_PROJECT_FILTER_STATE,
  computeProjectHubDisplayState,
  extractPublicSearchText,
  filterProjectCards,
  hasActiveProjectFilters,
  matchesProjectSearch,
  normalizeProjectSearchText,
  resolveProjectFilterOptions,
  tokenizeProjectSearchQuery,
} from './project-filters';
import {
  buildProjectPortfolioCollection,
  toPublicProjectCardViewModel,
} from './public-view-models';
import type { MediaFileInspection, ProjectRecord } from './types';

let passed = 0;
function testCase(name: string, fn: () => void): void {
  fn();
  passed += 1;
  void name;
}

const okSvgInspector = (): MediaFileInspection => ({
  exists: true,
  format: 'svg',
  corrupted: false,
  byteLength: 1024,
});

function makeSyntheticRecord(overrides: Partial<ProjectRecord> = {}): ProjectRecord {
  return {
    id: 'TEST-FLT-001',
    slug: 'synthetic-filter-project-alpha',
    title: {
      vi: 'Hệ thống PLC/SCADA trạm bơm khu công nghiệp Alpha',
      en: 'Synthetic Alpha Industrial Pump Station PLC/SCADA',
    },
    summary: {
      vi: 'Thiết kế tủ điều khiển, lập trình SCADA và chạy thử vòng đo 4-20mA.',
      en: 'Control panel engineering, SCADA programming, and 4-20mA loop commissioning.',
    },
    recordType: 'company_project',
    industry: 'water_wastewater',
    primaryDiscipline: 'industrial-automation',
    companyRoles: ['engineering_design', 'system_integration'],
    executionStatus: 'completed',
    publicationStatus: 'published',
    verificationStatus: 'evidence_reviewed',
    confidentialityLevel: 'anonymized',
    ownerApproval: {
      approved: true,
      approvedDate: '2026-03-01',
      scopeNote: 'INTERNAL-ONLY-SCOPE-SECRET-991',
    },
    approvedLocation: {
      vi: 'Khu công nghiệp Bình Dương',
      en: 'Binh Duong Industrial Park',
    },
    approvedPeriod: { year: 2025, endYear: 2026 },
    clientDisclosure: {
      allowClientName: false,
      anonymizedDescriptor: {
        vi: 'Nhà máy xử lý nước thải khu công nghiệp',
        en: 'Industrial wastewater treatment facility',
      },
    },
    scopeOfWork: {
      vi: 'Thiết kế tủ điện và tích hợp PLC/SCADA.',
      en: 'Panel engineering and PLC/SCADA integration.',
    },
    equipmentAndTechnologies: ['Siemens S7-1500', 'Modbus TCP/IP', '4-20mA HART'],
    primaryService: 'industrial-automation',
    rfqIntent: 'quote',
    media: [],
    featured: true,
    sortOrder: 10,
    seoTitle: { vi: 'Alpha VI | HAILAM E&C', en: 'Alpha EN | HAILAM E&C' },
    seoDescription: { vi: 'Mô tả Alpha VI.', en: 'Alpha EN description.' },
    ...overrides,
  };
}

const SYNTHETIC_SET: ProjectRecord[] = [
  makeSyntheticRecord(),
  makeSyntheticRecord({
    id: 'TEST-FLT-002',
    slug: 'synthetic-ic-loop-engineering-beta',
    title: {
      vi: 'Hồ sơ kỹ thuật đo lường điều khiển I&C Nhà máy Beta',
      en: 'Synthetic Beta I&C Engineering Deliverable Package',
    },
    summary: {
      vi: 'Lập Instrument Index, Datasheet và Loop Diagram cho 120 vòng đo áp suất & lưu lượng.',
      en: 'Instrument Index, Datasheets, and Loop Diagrams for 120 pressure and flow loops.',
    },
    recordType: 'engineering_deliverable',
    industry: 'oil_gas_petrochemical',
    primaryDiscipline: 'instrumentation-control',
    companyRoles: ['engineering_subcontractor'],
    executionStatus: 'delivered',
    approvedLocation: { vi: 'Bà Rịa - Vũng Tàu', en: 'Ba Ria - Vung Tau' },
    equipmentAndTechnologies: ['SPI / INtools', 'IEC 62424', 'Rosemount HART'],
    primaryService: 'instrumentation-control',
    rfqIntent: 'sample',
    featured: true,
    sortOrder: 20,
  }),
  makeSyntheticRecord({
    id: 'TEST-FLT-003',
    slug: 'synthetic-cems-equipment-supply-gamma',
    title: {
      vi: 'Cung cấp thiết bị phân tích khí thải CEMS & đầu dò lưu lượng Gamma',
      en: 'Synthetic Gamma CEMS Analyzer & Flowmeter Equipment Supply',
    },
    summary: {
      vi: 'Cung cấp bộ phân tích khí SO2/NOx, thiết bị hiệu chuẩn và phụ kiện lắp đặt.',
      en: 'Supply of SO2/NOx gas analyzers, calibration units, and mounting accessories.',
    },
    recordType: 'equipment_supply',
    industry: 'environmental_monitoring',
    primaryDiscipline: 'equipment-supply',
    companyRoles: ['equipment_supply'],
    executionStatus: 'delivered',
    approvedLocation: { vi: 'Đồng Nai', en: 'Dong Nai' },
    equipmentAndTechnologies: ['CEMS Gas Analyzer', '4-20mA', 'Modbus RTU'],
    primaryService: 'environmental-monitoring',
    rfqIntent: 'quote',
    featured: false,
    sortOrder: 30,
  }),
  makeSyntheticRecord({
    id: 'TEST-FLT-004',
    slug: 'synthetic-mcc-commissioning-delta',
    title: {
      vi: 'Chạy thử tủ điện phân phối MCC và xử lý nhiễu tín hiệu nhà máy Delta',
      en: 'Synthetic Delta MCC Commissioning & Signal Loop Troubleshooting',
    },
    summary: {
      vi: 'Kiểm tra cách điện, thử tải MCC và xử lý sự cố sụt áp tín hiệu analog.',
      en: 'Insulation testing, MCC load verification, and analog signal troubleshooting.',
    },
    recordType: 'commissioning_troubleshooting',
    industry: 'manufacturing',
    primaryDiscipline: 'commissioning-troubleshooting',
    companyRoles: ['testing_commissioning', 'troubleshooting'],
    executionStatus: 'completed',
    approvedLocation: { vi: 'Long An', en: 'Long An' },
    equipmentAndTechnologies: ['Fluke Loop Calibrator', 'LV MCC Switchgear'],
    primaryService: 'commissioning-troubleshooting',
    rfqIntent: 'consultation',
    featured: true,
    sortOrder: 40,
  }),
  makeSyntheticRecord({
    id: 'TEST-FLT-005',
    slug: 'synthetic-prior-power-team-epsilon',
    title: {
      vi: 'Kinh nghiệm thiết kế hệ thống phân phối điện trung thế trước đây',
      en: 'Prior MV Electrical Distribution Engineering Reference',
    },
    summary: {
      vi: 'Kinh nghiệm trước đây của kỹ sư trưởng trong thiết kế bảo vệ rơ-le và tủ phân phối.',
      en: 'Prior individual engineering experience in relay protection and switchgear design.',
    },
    recordType: 'team_experience',
    industry: 'power_energy',
    primaryDiscipline: 'industrial-electrical',
    companyRoles: ['previous_team_experience'],
    executionStatus: 'engineering_reference',
    equipmentAndTechnologies: ['ETAP', 'IEC 60909'],
    primaryService: 'industrial-electrical',
    rfqIntent: 'consultation',
    featured: true,
    sortOrder: 50,
  }),
];

const COL_VI = buildProjectPortfolioCollection('vi', SYNTHETIC_SET, {
  inspectMediaFile: okSvgInspector,
});
const COL_EN = buildProjectPortfolioCollection('en', SYNTHETIC_SET, {
  inspectMediaFile: okSvgInspector,
});

// 1. Normalization with Vietnamese accents and đ/Đ
testCase('1. normalizeProjectSearchText normalizes đ/Đ and NFD diacritics', () => {
  assert.equal(normalizeProjectSearchText('  Đo Lường & Điều Khiển  '), 'do luong & dieu khien');
  assert.equal(normalizeProjectSearchText('ĐỒNG NAI — Trạm Bơm'), 'dong nai — tram bom');
  assert.deepEqual(tokenizeProjectSearchQuery('  PLC   S7-1500  '), ['plc', 's7-1500']);
});

// 2. Vietnamese accent-insensitive search
testCase('2. matchesProjectSearch handles Vietnamese queries without accents', () => {
  const cards = COL_VI.items;
  const gamma = cards.find((c) => c.id === 'TEST-FLT-003')!;
  const delta = cards.find((c) => c.id === 'TEST-FLT-004')!;

  assert.equal(matchesProjectSearch(gamma, 'dong nai'), true);
  assert.equal(matchesProjectSearch(gamma, 'phan tich khi thai'), true);
  assert.equal(matchesProjectSearch(delta, 'xu ly nhieu tin hieu'), true);
});

// 3. Multi-term AND matching across public fields
testCase('3. Multi-term search combines tokens across title, technologies, and location', () => {
  const alpha = COL_EN.items.find((c) => c.id === 'TEST-FLT-001')!;
  assert.equal(matchesProjectSearch(alpha, 'binh duong s7-1500 modbus'), true);
  assert.equal(matchesProjectSearch(alpha, 'binh duong rosemount'), false);
});

// 4. Delimiter flexibility (/ and -)
testCase('4. Search handles slashes and hyphens naturally without requiring exact punctuation', () => {
  const alpha = COL_EN.items.find((c) => c.id === 'TEST-FLT-001')!;
  assert.equal(matchesProjectSearch(alpha, 'plc scada'), true);
  assert.equal(matchesProjectSearch(alpha, '4 20ma hart'), true);
});

// 5. Special regex characters do not crash search
testCase('5. Special regex metacharacters never throw and match safely', () => {
  const beta = COL_EN.items.find((c) => c.id === 'TEST-FLT-002')!;
  assert.doesNotThrow(() => {
    assert.equal(matchesProjectSearch(beta, '[invalid(regex?*+'), false);
    assert.equal(matchesProjectSearch(beta, '$%^&*?()'), false);
    assert.equal(matchesProjectSearch(beta, '(i&c)'), true);
    assert.equal(matchesProjectSearch(beta, 'spi / intools'), true);
  });
});

// 6. Never searches hidden/internal non-public fields
testCase('6. Search ignores internal IDs, slugs, and non-public approval notes', () => {
  const syntheticCard = toPublicProjectCardViewModel(SYNTHETIC_SET[0], 'en', {
    inspectMediaFile: okSvgInspector,
    allRecords: SYNTHETIC_SET,
  });
  const text = extractPublicSearchText(syntheticCard);
  assert.ok(!text.includes('TEST-FLT-001'));
  assert.ok(!text.includes('INTERNAL-ONLY-SCOPE-SECRET-991'));
  assert.equal(matchesProjectSearch(syntheticCard, 'INTERNAL-ONLY-SCOPE-SECRET-991'), false);
  assert.equal(matchesProjectSearch(syntheticCard, 'TEST-FLT-001'), false);
});

// 7. Discipline filter works independently
testCase('7. Filtering by discipline returns exact matches', () => {
  const results = filterProjectCards(COL_EN.items, {
    ...DEFAULT_PROJECT_FILTER_STATE,
    discipline: 'instrumentation-control',
  });
  assert.deepEqual(
    results.map((r) => r.id),
    ['TEST-FLT-002']
  );
});

// 8. Record type filter separates team_experience accurately
testCase('8. Filtering by recordType isolates team_experience vs company_project', () => {
  const teamResults = filterProjectCards(COL_VI.items, {
    ...DEFAULT_PROJECT_FILTER_STATE,
    recordType: 'team_experience',
  });
  assert.deepEqual(
    teamResults.map((r) => r.id),
    ['TEST-FLT-005']
  );
  assert.equal(teamResults[0].isTeamExperience, true);
});

// 9. Equipment supply classification works independently
testCase('9. Filtering by equipment-supply discipline and recordType works accurately', () => {
  const eqResults = filterProjectCards(COL_EN.items, {
    ...DEFAULT_PROJECT_FILTER_STATE,
    discipline: 'equipment-supply',
    recordType: 'equipment_supply',
  });
  assert.deepEqual(
    eqResults.map((r) => r.id),
    ['TEST-FLT-003']
  );
  assert.equal(eqResults[0].isEquipmentSupply, true);
});

// 10. Industry filter works independently
testCase('10. Filtering by industry returns matching facility sector records', () => {
  const indResults = filterProjectCards(COL_EN.items, {
    ...DEFAULT_PROJECT_FILTER_STATE,
    industry: 'manufacturing',
  });
  assert.deepEqual(
    indResults.map((r) => r.id),
    ['TEST-FLT-004']
  );
});

// 11. Combined query + discipline + recordType + industry narrowing
testCase('11. Combined filter state applies strict logical AND across all criteria', () => {
  const combined = filterProjectCards(COL_VI.items, {
    query: 'loop 120',
    discipline: 'instrumentation-control',
    recordType: 'engineering_deliverable',
    industry: 'oil_gas_petrochemical',
  });
  assert.deepEqual(
    combined.map((r) => r.id),
    ['TEST-FLT-002']
  );

  const mismatch = filterProjectCards(COL_VI.items, {
    query: 'loop 120',
    discipline: 'industrial-automation',
    recordType: 'all',
    industry: 'all',
  });
  assert.equal(mismatch.length, 0);
});

// 12. Dynamic filter options hide noise on 0/1 item datasets & prioritize I&C
testCase('12. Filter options hide single-option noise and prioritize instrumentation-control', () => {
  const emptyCol = buildProjectPortfolioCollection('en', []);
  const emptyFilters = resolveProjectFilterOptions(emptyCol);
  assert.equal(emptyFilters.hasAnyControls, false);

  const singleCol = buildProjectPortfolioCollection('en', [SYNTHETIC_SET[0]]);
  const singleFilters = resolveProjectFilterOptions(singleCol);
  assert.equal(singleFilters.showSearch, false);
  assert.equal(singleFilters.showDisciplineFilter, false);
  assert.equal(singleFilters.hasAnyControls, false);

  const multiFilters = resolveProjectFilterOptions(COL_EN);
  assert.equal(multiFilters.hasAnyControls, true);
  assert.equal(multiFilters.showSearch, true);
  assert.equal(multiFilters.showDisciplineFilter, true);
  assert.equal(multiFilters.showRecordTypeFilter, true);
  assert.equal(multiFilters.showIndustryFilter, true);
  assert.equal(multiFilters.disciplines[0].id, 'instrumentation-control');
});

// 13. Display state separates featured (max 3) from default grid cleanly
testCase('13. Inactive display state caps Featured at 3 and deduplicates catalog grid', () => {
  const display = computeProjectHubDisplayState(COL_EN, DEFAULT_PROJECT_FILTER_STATE);
  assert.equal(display.hasActiveFilters, false);
  assert.equal(display.showFeaturedSection, true);
  assert.equal(display.featuredItems.length, 3);
  assert.deepEqual(
    display.featuredItems.map((i) => i.id),
    ['TEST-FLT-001', 'TEST-FLT-002', 'TEST-FLT-004']
  );
  // Featured IDs (001, 002, 004) must NOT repeat in gridItems; remaining (003, 005) appear once
  assert.deepEqual(
    display.gridItems.map((i) => i.id),
    ['TEST-FLT-003', 'TEST-FLT-005']
  );
  assert.equal(display.matchedCount, 5);
  assert.equal(display.totalCount, 5);
});

// 14. Active filters switch cleanly to unified grid including featured records + empty state check
testCase('14. Active filters search across all records in unified grid & detect empty results', () => {
  assert.equal(hasActiveProjectFilters(DEFAULT_PROJECT_FILTER_STATE), false);

  const filteredState = computeProjectHubDisplayState(COL_EN, {
    ...DEFAULT_PROJECT_FILTER_STATE,
    query: 'SCADA',
  });
  assert.equal(filteredState.hasActiveFilters, true);
  assert.equal(filteredState.showFeaturedSection, false);
  assert.equal(filteredState.featuredItems.length, 0);
  assert.deepEqual(
    filteredState.gridItems.map((i) => i.id),
    ['TEST-FLT-001']
  );
  assert.equal(filteredState.isFilteredEmpty, false);

  const emptyState = computeProjectHubDisplayState(COL_EN, {
    ...DEFAULT_PROJECT_FILTER_STATE,
    query: 'nonexistent-quantum-sensor-xyz',
  });
  assert.equal(emptyState.hasActiveFilters, true);
  assert.equal(emptyState.gridItems.length, 0);
  assert.equal(emptyState.matchedCount, 0);
  assert.equal(emptyState.isFilteredEmpty, true);
});

console.log(`PHASE12D2_PROJECT_FILTERS_TESTS_PASSED: ${passed}/14 suites verified`);
