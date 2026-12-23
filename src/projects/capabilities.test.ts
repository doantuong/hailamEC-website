import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ALL_SERVICE_PAGES } from '../services/registry';
import { ALLOWED_RFQ_SERVICE_MAP, type RfqIntent } from '../utils/contactForm';
import {
  ENGINEERING_CAPABILITIES,
  type CapabilityDiagramType,
} from './capabilities';

const VALID_SERVICE_SLUGS = new Set(ALL_SERVICE_PAGES.map((s) => s.slug));
const VALID_RFQ_INTENTS = new Set<RfqIntent>(['quote', 'sample', 'consultation']);
const EXPECTED_DIAGRAM_TYPES: readonly CapabilityDiagramType[] = [
  'instrument-index',
  'instrument-loop',
  'automation-architecture',
  'control-panel',
  'environmental-monitoring',
  'commissioning-checklist',
];

const EXPECTED_MAPPING: ReadonlyArray<{
  order: number;
  serviceSlug: string;
  rfqIntent: RfqIntent;
  diagramType: CapabilityDiagramType;
}> = [
  { order: 1, serviceSlug: 'engineering-outsourcing', rfqIntent: 'sample', diagramType: 'instrument-index' },
  { order: 2, serviceSlug: 'instrumentation-control', rfqIntent: 'consultation', diagramType: 'instrument-loop' },
  { order: 3, serviceSlug: 'industrial-automation', rfqIntent: 'quote', diagramType: 'automation-architecture' },
  { order: 4, serviceSlug: 'industrial-electrical', rfqIntent: 'quote', diagramType: 'control-panel' },
  { order: 5, serviceSlug: 'environmental-monitoring', rfqIntent: 'consultation', diagramType: 'environmental-monitoring' },
  { order: 6, serviceSlug: 'commissioning-troubleshooting', rfqIntent: 'consultation', diagramType: 'commissioning-checklist' },
];

// 1. Exactly six records
assert.equal(ENGINEERING_CAPABILITIES.length, 6, 'Expected exactly 6 engineering capability records');

// 2. Unique identifiers
const ids = ENGINEERING_CAPABILITIES.map((c) => c.id);
assert.equal(new Set(ids).size, 6, 'All capability IDs must be unique');
for (const id of ids) {
  assert.match(id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `Capability id "${id}" must be kebab-case ASCII`);
}

// 3. Correct sequential order (1..6)
assert.deepEqual(
  ENGINEERING_CAPABILITIES.map((c) => c.order),
  [1, 2, 3, 4, 5, 6],
  'Capabilities must be ordered 1 through 6'
);

// 4. Complete VI and EN content
for (const cap of ENGINEERING_CAPABILITIES) {
  assert.ok(cap.title.vi.trim().length > 0, `${cap.id}: missing VI title`);
  assert.ok(cap.title.en.trim().length > 0, `${cap.id}: missing EN title`);
  assert.ok(cap.description.vi.trim().length > 0, `${cap.id}: missing VI description`);
  assert.ok(cap.description.en.trim().length > 0, `${cap.id}: missing EN description`);
}

// 5. Exactly three distinct non-empty deliverables per record
for (const cap of ENGINEERING_CAPABILITIES) {
  assert.equal(cap.deliverables.length, 3, `${cap.id}: expected exactly 3 deliverables`);
  const trimmed = cap.deliverables.map((d) => d.trim());
  assert.ok(trimmed.every((d) => d.length > 0), `${cap.id}: deliverables must be non-empty`);
  assert.equal(new Set(trimmed).size, 3, `${cap.id}: deliverables must be distinct`);
}

// 6. Valid service slugs & RFQ allowlist compatibility
for (const cap of ENGINEERING_CAPABILITIES) {
  assert.ok(VALID_SERVICE_SLUGS.has(cap.serviceSlug), `${cap.id}: invalid serviceSlug "${cap.serviceSlug}"`);
  assert.ok(
    Object.prototype.hasOwnProperty.call(ALLOWED_RFQ_SERVICE_MAP, cap.serviceSlug),
    `${cap.id}: serviceSlug "${cap.serviceSlug}" missing from ALLOWED_RFQ_SERVICE_MAP`
  );
}
assert.equal(
  new Set(ENGINEERING_CAPABILITIES.map((c) => c.serviceSlug)).size,
  6,
  'Each of the 6 capabilities should map to one of the 6 distinct services'
);

// 7. Valid RFQ intents
for (const cap of ENGINEERING_CAPABILITIES) {
  assert.ok(VALID_RFQ_INTENTS.has(cap.rfqIntent), `${cap.id}: invalid rfqIntent "${cap.rfqIntent}"`);
}

// 8. Six distinct diagram types matching exact mapping
const diagramTypes = ENGINEERING_CAPABILITIES.map((c) => c.diagramType);
assert.equal(new Set(diagramTypes).size, 6, 'All 6 diagram types must be distinct');
assert.deepEqual(diagramTypes, EXPECTED_DIAGRAM_TYPES, 'Diagram types must match specification order');

assert.deepEqual(
  ENGINEERING_CAPABILITIES.map(({ order, serviceSlug, rfqIntent, diagramType }) => ({
    order,
    serviceSlug,
    rfqIntent,
    diagramType,
  })),
  EXPECTED_MAPPING,
  'Service, RFQ intent, and diagram mappings must match Phase 12C.1 specification'
);

// 9. No dependency on legacy projects, PROJECT_RECORDS, knowledge articles, or external URLs
const sourcePath = path.join(process.cwd(), 'src', 'projects', 'capabilities.ts');
const sourceText = fs.readFileSync(sourcePath, 'utf8');
assert.ok(!/from\s+['"]\.\.\/data\/projects['"]/.test(sourceText), 'Must not import legacy src/data/projects.ts');
assert.ok(!/from\s+['"]\.\/project-data['"]/.test(sourceText), 'Must not import PROJECT_RECORDS');
assert.ok(!/from\s+['"]\.\.\/knowledge\//.test(sourceText), 'Must not import knowledge article catalog');
assert.ok(!/from\s+['"]\.\/validation['"]/.test(sourceText), 'Must not import validation module');
assert.ok(!/from\s+['"]node:/.test(sourceText), 'Must remain browser-safe with no Node.js imports');
assert.ok(!/https?:\/\/|unsplash/i.test(sourceText), 'Must not reference external URLs or Unsplash');

console.log('PHASE12C1_CAPABILITIES_TESTS_PASSED: 9/9 checks verified');
