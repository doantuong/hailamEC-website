import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PROJECT_RECORDS } from './project-data';
import { initProjectHubInteractions } from './project-hub-interactions';
import { buildProjectPortfolioCollection } from './public-view-models';
import type { MediaFileInspection, ProjectRecord } from './types';

const req = createRequire(import.meta.url);
req.extensions['.css'] = () => {};

const { ProjectHub } = req('../components/projects/ProjectHub') as {
  ProjectHub: React.ComponentType<{
    collection: ReturnType<typeof buildProjectPortfolioCollection>;
    initialFilterState?: Record<string, unknown>;
  }>;
};

/* -------------------------------------------------------------------------
 * Minimal spec-faithful DOM adapter to execute initProjectHubInteractions()
 * directly against the exact HTML produced by renderToStaticMarkup().
 * (Node.js container has no Chromium/Playwright binary; real browser QA is
 * explicitly reported as NOT TESTED.)
 * ------------------------------------------------------------------------- */
type Listener = (ev: { currentTarget: MockElement; target: MockElement; type: string }) => void;

class MockClassList {
  constructor(private el: MockElement) {}
  private set(): Set<string> {
    const raw = this.el.getAttribute('class') ?? '';
    return new Set(raw.split(/\s+/).filter(Boolean));
  }
  private write(s: Set<string>) {
    this.el.setAttribute('class', Array.from(s).join(' '));
  }
  contains(cls: string): boolean {
    return this.set().has(cls);
  }
  add(...names: string[]) {
    const s = this.set();
    for (const n of names) if (n) s.add(n);
    this.write(s);
  }
  remove(...names: string[]) {
    const s = this.set();
    for (const n of names) s.delete(n);
    this.write(s);
  }
}

class MockNode {
  parentNode: MockNode | null = null;
  childNodes: MockNode[] = [];
  ownerDocument: MockDocument | null = null;
  nodeType: number;

  constructor(nodeType: number, ownerDocument: MockDocument | null) {
    this.nodeType = nodeType;
    this.ownerDocument = ownerDocument;
  }

  appendChild<T extends MockNode>(child: T): T {
    if (child.parentNode) {
      child.parentNode.removeChild(child);
    }
    child.parentNode = this;
    child.ownerDocument = this.ownerDocument;
    this.childNodes.push(child);
    return child;
  }

  insertBefore<T extends MockNode>(newNode: T, refNode: MockNode | null): T {
    if (refNode === null) return this.appendChild(newNode);
    if (newNode.parentNode) {
      newNode.parentNode.removeChild(newNode);
    }
    const idx = this.childNodes.indexOf(refNode);
    if (idx === -1) return this.appendChild(newNode);
    newNode.parentNode = this;
    newNode.ownerDocument = this.ownerDocument;
    this.childNodes.splice(idx, 0, newNode);
    return newNode;
  }

  removeChild<T extends MockNode>(child: T): T {
    const idx = this.childNodes.indexOf(child);
    if (idx !== -1) {
      this.childNodes.splice(idx, 1);
      child.parentNode = null;
    }
    return child;
  }

  contains(other: MockNode | null): boolean {
    let cur: MockNode | null = other;
    while (cur) {
      if (cur === this) return true;
      cur = cur.parentNode;
    }
    return false;
  }

  cloneNode(deep = false): MockNode {
    void deep;
    return new MockNode(this.nodeType, this.ownerDocument);
  }
}

class MockComment extends MockNode {
  data: string;
  constructor(data: string, ownerDocument: MockDocument | null) {
    super(8, ownerDocument);
    this.data = data;
  }
  override cloneNode(): MockComment {
    return new MockComment(this.data, this.ownerDocument);
  }
}

class MockText extends MockNode {
  data: string;
  constructor(data: string, ownerDocument: MockDocument | null) {
    super(3, ownerDocument);
    this.data = data;
  }
  override cloneNode(): MockText {
    return new MockText(this.data, this.ownerDocument);
  }
}

function matchesSingleSelector(el: MockElement, raw: string): boolean {
  const sel = raw.trim();
  if (!sel) return false;
  if (sel === '*') return true;

  let rest = sel;
  const tagMatch = rest.match(/^[a-zA-Z0-9_-]+/);
  if (tagMatch) {
    if (el.tagName.toLowerCase() !== tagMatch[0].toLowerCase()) return false;
    rest = rest.slice(tagMatch[0].length);
  }

  const classMatches = rest.matchAll(/\.([a-zA-Z0-9_-]+)/g);
  for (const m of classMatches) {
    if (!el.classList.contains(m[1])) return false;
  }

  const attrMatches = rest.matchAll(/\[([a-zA-Z0-9_:-]+)(?:="([^"]*)")?\]/g);
  for (const m of attrMatches) {
    const attrName = m[1];
    const attrVal = m[2];
    if (!el.hasAttribute(attrName)) return false;
    if (attrVal !== undefined && el.getAttribute(attrName) !== attrVal) return false;
  }

  return true;
}

class MockElement extends MockNode {
  tagName: string;
  attrMap = new Map<string, string>();
  classList: MockClassList;
  listeners = new Map<string, Set<Listener>>();
  content?: MockDocumentFragment;
  value = '';
  complete = true;
  naturalWidth = 0;
  focused = false;

  constructor(tagName: string, ownerDocument: MockDocument | null) {
    super(1, ownerDocument);
    this.tagName = tagName.toLowerCase();
    this.classList = new MockClassList(this);
  }

  get attributes(): Array<{ name: string; value: string }> {
    return Array.from(this.attrMap.entries()).map(([name, value]) => ({ name, value }));
  }

  get className(): string {
    return this.getAttribute('class') ?? '';
  }
  set className(v: string) {
    this.setAttribute('class', v);
  }

  get hidden(): boolean {
    return this.attrMap.has('hidden');
  }
  set hidden(v: boolean) {
    if (v) this.attrMap.set('hidden', '');
    else this.attrMap.delete('hidden');
  }

  get textContent(): string {
    let out = '';
    for (const ch of this.childNodes) {
      if (ch instanceof MockText) out += ch.data;
      else if (ch instanceof MockElement) out += ch.textContent;
    }
    return out;
  }
  set textContent(v: string) {
    this.childNodes = [];
    if (v) {
      const t = new MockText(v, this.ownerDocument);
      t.parentNode = this;
      this.childNodes.push(t);
    }
  }

  getAttribute(name: string): string | null {
    return this.attrMap.has(name) ? this.attrMap.get(name)! : null;
  }
  setAttribute(name: string, val: string) {
    this.attrMap.set(name, String(val));
  }
  removeAttribute(name: string) {
    this.attrMap.delete(name);
  }
  hasAttribute(name: string): boolean {
    return this.attrMap.has(name);
  }

  addEventListener(type: string, fn: Listener) {
    if (!this.listeners.has(type)) this.listeners.set(type, new Set());
    this.listeners.get(type)!.add(fn);
  }
  removeEventListener(type: string, fn: Listener) {
    this.listeners.get(type)?.delete(fn);
  }
  listenerCount(type: string): number {
    return this.listeners.get(type)?.size ?? 0;
  }
  dispatchEvent(type: string) {
    const list = Array.from(this.listeners.get(type) ?? []);
    for (const fn of list) {
      fn({ type, target: this, currentTarget: this });
    }
  }
  click() {
    this.dispatchEvent('click');
  }
  focus() {
    this.focused = true;
  }

  closest(selector: string): MockElement | null {
    let cur: MockNode | null = this;
    while (cur) {
      if (cur instanceof MockElement && matchesSingleSelector(cur, selector)) return cur;
      cur = cur.parentNode;
    }
    return null;
  }

  querySelectorAll(selector: string): MockElement[] {
    const out: MockElement[] = [];
    const walk = (node: MockNode) => {
      for (const ch of node.childNodes) {
        if (ch instanceof MockElement) {
          if (matchesSingleSelector(ch, selector)) out.push(ch);
          walk(ch);
        }
      }
    };
    walk(this);
    return out;
  }

  querySelector(selector: string): MockElement | null {
    return this.querySelectorAll(selector)[0] ?? null;
  }

  override cloneNode(deep = false): MockElement {
    const copy = new MockElement(this.tagName, this.ownerDocument);
    for (const [k, v] of this.attrMap.entries()) copy.setAttribute(k, v);
    if (deep) {
      for (const ch of this.childNodes) {
        copy.appendChild(ch.cloneNode(true));
      }
    }
    return copy;
  }
}

class MockDocumentFragment extends MockNode {
  constructor(ownerDocument: MockDocument | null) {
    super(11, ownerDocument);
  }
  querySelector(selector: string): MockElement | null {
    const walk = (node: MockNode): MockElement | null => {
      for (const ch of node.childNodes) {
        if (ch instanceof MockElement) {
          if (matchesSingleSelector(ch, selector)) return ch;
          const nested = walk(ch);
          if (nested) return nested;
        }
      }
      return null;
    };
    return walk(this);
  }
}

class MockDocument {
  body: MockElement;
  constructor() {
    this.body = new MockElement('body', this);
  }
  createElement(tag: string): MockElement {
    return new MockElement(tag, this);
  }
  createComment(text: string): MockComment {
    return new MockComment(text, this);
  }
  importNode(node: MockNode, deep = false): MockNode {
    return node.cloneNode(deep);
  }
  querySelector(selector: string): MockElement | null {
    return this.body.querySelector(selector);
  }
  querySelectorAll(selector: string): MockElement[] {
    return this.body.querySelectorAll(selector);
  }
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'");
}

const VOID_TAGS = new Set(['img', 'input', 'br', 'hr', 'meta', 'link']);

function parseHtmlIntoDoc(html: string): MockDocument {
  const doc = new MockDocument();
  const stack: MockNode[] = [doc.body];
  const tokenRe = /<!--[\s\S]*?-->|<\/?[a-zA-Z0-9:_-]+(?:\s+[^<>]*?)?\s*\/?>|[^<]+/g;
  let match: RegExpExecArray | null;

  while ((match = tokenRe.exec(html)) !== null) {
    const token = match[0];
    if (token.startsWith('<!--')) continue;
    if (token.startsWith('</')) {
      const closeName = token.slice(2, -1).trim().toLowerCase();
      while (stack.length > 1) {
        const top = stack.pop()!;
        if (top instanceof MockElement && top.tagName === closeName) break;
        if (top instanceof MockDocumentFragment && closeName === 'template') break;
      }
      continue;
    }
    if (token.startsWith('<')) {
      const selfClosing = token.endsWith('/>');
      const inner = token.slice(1, selfClosing ? -2 : -1).trim();
      const spaceIdx = inner.search(/\s/);
      const tagName = (spaceIdx === -1 ? inner : inner.slice(0, spaceIdx)).toLowerCase();
      const attrStr = spaceIdx === -1 ? '' : inner.slice(spaceIdx);

      const el = new MockElement(tagName, doc);
      const attrRe = /([a-zA-Z0-9_:-]+)(?:="([^"]*)")?/g;
      let am: RegExpExecArray | null;
      while ((am = attrRe.exec(attrStr)) !== null) {
        el.setAttribute(am[1], decodeHtmlEntities(am[2] ?? ''));
      }
      if (tagName === 'input' && el.hasAttribute('value')) {
        el.value = el.getAttribute('value') ?? '';
      }
      stack[stack.length - 1].appendChild(el);

      if (tagName === 'template') {
        const frag = new MockDocumentFragment(doc);
        el.content = frag;
        if (!selfClosing) stack.push(frag);
      } else if (!selfClosing && !VOID_TAGS.has(tagName)) {
        stack.push(el);
      }
      continue;
    }
    const text = decodeHtmlEntities(token);
    if (text.length > 0) {
      stack[stack.length - 1].appendChild(new MockText(text, doc));
    }
  }
  return doc;
}

// Install minimal global window/document shim strictly for Node runtime tests
const prevWindow = (globalThis as unknown as { window?: unknown }).window;
const prevDocument = (globalThis as unknown as { document?: unknown }).document;
(globalThis as unknown as { window: object }).window = {};
(globalThis as unknown as { document: object }).document = new MockDocument();

const okSvgInspector = (): MediaFileInspection => ({
  exists: true,
  format: 'svg',
  corrupted: false,
  byteLength: 2048,
});

function createSyntheticRecord(index: number, overrides: Partial<ProjectRecord> = {}): ProjectRecord {
  const num = String(index).padStart(3, '0');
  return {
    id: `SYNTH-RT-${num}`,
    slug: `synthetic-rt-reference-${num}`,
    title: {
      vi: `Dự án tổng hợp ${num}`,
      en: `Synthetic Engineering Reference ${num}`,
    },
    summary: {
      vi: `Mô tả phạm vi số ${num}.`,
      en: `Summary scope #${num}.`,
    },
    recordType: 'company_project',
    industry: 'manufacturing',
    primaryDiscipline: 'instrumentation-control',
    companyRoles: ['engineering_design'],
    executionStatus: 'completed',
    publicationStatus: 'published',
    verificationStatus: 'evidence_reviewed',
    confidentialityLevel: 'anonymized',
    ownerApproval: { approved: true },
    approvedLocation: { vi: `KCN ${num}`, en: `Zone ${num}` },
    approvedPeriod: { year: 2025 },
    clientDisclosure: { allowClientName: false },
    scopeOfWork: { vi: 'Phạm vi kỹ thuật.', en: 'Engineering scope.' },
    equipmentAndTechnologies: ['HART 4-20mA', 'PLC S7-1500'],
    primaryService: 'instrumentation-control',
    rfqIntent: 'consultation',
    media: [],
    featured: false,
    sortOrder: index * 10,
    seoTitle: { vi: `Hồ sơ ${num}`, en: `Ref ${num}` },
    seoDescription: { vi: `Mô tả ${num}`, en: `Desc ${num}` },
    ...overrides,
  };
}

function buildSixRecordFixture(): ProjectRecord[] {
  return [
    createSyntheticRecord(1, {
      id: 'SYNTH-001',
      slug: 'alpha-ic',
      title: {
        vi: 'Gói hồ sơ I&C nhà máy hóa chất Alpha',
        en: 'Synthetic Alpha Chemical Plant I&C Deliverables Package',
      },
      recordType: 'engineering_deliverable',
      industry: 'oil_gas_petrochemical',
      primaryDiscipline: 'instrumentation-control',
      companyRoles: ['engineering_subcontractor'],
      featured: true,
      media: [
        {
          id: 'cov-1',
          src: '/projects/synthetic-001/missing-cover.svg',
          alt: {
            vi: 'Ảnh bìa dự án Alpha',
            en: 'Alpha project cover photo',
          },
          mediaType: 'project_photo',
          isCover: true,
          approvalStatus: 'approved',
          isIllustrative: false,
          width: 1200,
          height: 750,
        },
      ],
    }),
    createSyntheticRecord(2, {
      id: 'SYNTH-002',
      slug: 'beta-scada',
      title: {
        vi: 'Tích hợp PLC/SCADA trạm bơm nước thải Beta',
        en: 'Synthetic Beta Wastewater Pump Station PLC/SCADA',
      },
      recordType: 'company_project',
      industry: 'water_wastewater',
      primaryDiscipline: 'industrial-automation',
      featured: true,
    }),
    createSyntheticRecord(3, {
      id: 'SYNTH-003',
      slug: 'gamma-cems',
      title: {
        vi: 'Cung cấp thiết bị quan trắc khí thải CEMS Gamma',
        en: 'Synthetic Gamma CEMS Analyzer Supply',
      },
      recordType: 'equipment_supply',
      industry: 'environmental_monitoring',
      primaryDiscipline: 'equipment-supply',
      featured: true,
    }),
    createSyntheticRecord(4, {
      id: 'SYNTH-004',
      slug: 'delta-sat',
      title: {
        vi: 'Chạy thử SAT & xử lý sự cố Modbus Delta',
        en: 'Synthetic Delta SAT Commissioning & Troubleshooting',
      },
      recordType: 'commissioning_troubleshooting',
      industry: 'food_beverage',
      primaryDiscipline: 'commissioning-troubleshooting',
      featured: false,
    }),
    createSyntheticRecord(5, {
      id: 'SYNTH-005',
      slug: 'epsilon-cad',
      title: {
        vi: 'Thuê ngoài triển khai bản vẽ MCC Epsilon',
        en: 'Synthetic Epsilon MCC Layout Outsourcing',
      },
      recordType: 'engineering_deliverable',
      industry: 'manufacturing',
      primaryDiscipline: 'engineering-outsourcing',
      featured: false,
    }),
    createSyntheticRecord(6, {
      id: 'SYNTH-006',
      slug: 'zeta-team',
      title: {
        vi: 'Kinh nghiệm cá nhân trước đây bảo vệ rơ-le Zeta',
        en: 'Prior Experience Zeta Substation Relay Protection',
      },
      recordType: 'team_experience',
      industry: 'power_energy',
      primaryDiscipline: 'industrial-electrical',
      companyRoles: ['previous_team_experience'],
      featured: false,
    }),
  ];
}

function getVisibleCards(doc: MockDocument): MockElement[] {
  const featuredSection = doc.querySelector('[data-hl-featured-section]');
  return doc.querySelectorAll('[data-hl-project-item]').filter((el) => {
    if (el.hidden) return false;
    if (featuredSection && featuredSection.hidden && featuredSection.contains(el)) return false;
    const grid = el.closest('[data-hl-project-grid]');
    if (grid && grid.hidden) return false;
    return true;
  });
}

function getTitles(cards: MockElement[]): string[] {
  return cards.map((c) => c.querySelector('.hl-project-card-title')?.textContent ?? '');
}

let passed = 0;
function check(name: string, fn: () => void) {
  fn();
  passed += 1;
  void name;
}

try {
  const fixture = buildSixRecordFixture();

  // Scenarios 01-16 on VI and EN six-record static HTML hubs
  for (const lang of ['vi', 'en'] as const) {
    const col = buildProjectPortfolioCollection(lang, fixture, {
      inspectMediaFile: okSvgInspector,
    });
    const html = renderToStaticMarkup(<ProjectHub collection={col} />);
    const doc = parseHtmlIntoDoc(html);

    // Pre-mark image as loaded cleanly for filtering tests
    const img = doc.querySelector('img[data-hl-project-img]')!;
    img.complete = true;
    img.naturalWidth = 1200;

    const handle = initProjectHubInteractions(doc as unknown as Document);
    assert.ok(handle, `${lang}: controller should initialize`);

    const searchInput = doc.querySelector('[data-hl-project-search]')!;
    const featuredSection = doc.querySelector('[data-hl-featured-section]')!;
    const gridEl = doc.querySelector('[data-hl-project-grid]')!;
    const statusEl = doc.querySelector('[data-hl-project-status]')!;
    const emptyEl = doc.querySelector('[data-hl-project-empty]')!;
    const toolbarReset = doc
      .querySelectorAll('[data-hl-project-reset]')
      .find((b) => !emptyEl.contains(b))!;
    const emptyReset = emptyEl.querySelector('[data-hl-project-reset]')!;

    // 01 & 02: Initial 6 records visible, featured appear exactly once
    check(`${lang}: 01-02 initial 6 unique records visible`, () => {
      const visible = getVisibleCards(doc);
      assert.equal(visible.length, 6);
      assert.equal(new Set(getTitles(visible)).size, 6);
      assert.equal(featuredSection.hidden, false);
      assert.equal(gridEl.hidden, false);
      assert.equal(toolbarReset.hidden, true);
      assert.equal(emptyEl.hidden, true);
      const initialFeaturedOrder = getTitles(featuredSection.querySelectorAll('[data-hl-project-item]'));
      assert.equal(initialFeaturedOrder.length, 3);
    });

    // 03, 04, 05: Search "Alpha" (featured record!) returns 1 record in both VI and EN
    check(`${lang}: 03-05 search Alpha matches featured card`, () => {
      searchInput.value = 'Alpha';
      searchInput.dispatchEvent('input');

      const visible = getVisibleCards(doc);
      assert.equal(visible.length, 1);
      assert.ok(getTitles(visible)[0].includes('Alpha'));
      assert.equal(featuredSection.hidden, true);
      assert.equal(gridEl.hidden, false);
      assert.ok(gridEl.contains(visible[0]), 'Matching featured card relocated into unified grid');
      assert.equal(emptyEl.hidden, true);
      assert.equal(toolbarReset.hidden, false);
      assert.ok(
        statusEl.textContent.includes(lang === 'vi' ? 'Hiển thị 1 / 6' : 'Showing 1 of 6')
      );
    });

    // 06: Search matches non-featured project
    check(`${lang}: 06 search Delta matches non-featured project`, () => {
      searchInput.value = 'Delta';
      searchInput.dispatchEvent('input');
      const visible = getVisibleCards(doc);
      assert.equal(visible.length, 1);
      assert.ok(getTitles(visible)[0].includes('Delta'));
    });

    // 11, 12, 13: Unknown query shows empty-results message and visible reset buttons
    check(`${lang}: 11-13 unknown query displays empty UI & reset`, () => {
      searchInput.value = 'no-such-project-xyz-999';
      searchInput.dispatchEvent('input');
      assert.equal(getVisibleCards(doc).length, 0);
      assert.equal(gridEl.hidden, true);
      assert.equal(emptyEl.hidden, false);
      assert.equal(toolbarReset.hidden, false);
      assert.equal(emptyReset.hidden, false);
      assert.ok(
        statusEl.textContent.includes(lang === 'vi' ? 'Hiển thị 0 / 6' : 'Showing 0 of 6')
      );
      if (lang === 'vi') {
        assert.ok(emptyEl.textContent.includes('Không tìm thấy hồ sơ phù hợp.'));
        assert.ok(emptyEl.textContent.includes('Thử thay đổi từ khóa hoặc bộ lọc.'));
        assert.ok(emptyReset.textContent.includes('Xóa bộ lọc'));
      } else {
        assert.ok(emptyEl.textContent.includes('No matching references found.'));
        assert.ok(emptyEl.textContent.includes('Try another keyword or adjust your filters.'));
        assert.ok(emptyReset.textContent.includes('Clear filters'));
      }
    });

    // 14 & 15: Reset button restores all 6 records and exact featured order
    const expectedFeaturedTitles = getTitles(
      parseHtmlIntoDoc(html)
        .querySelector('[data-hl-featured-section]')!
        .querySelectorAll('[data-hl-project-item]')
    );
    check(`${lang}: 14-15 reset restores 6 records & featured order`, () => {
      emptyReset.click();
      assert.equal(searchInput.value, '');
      assert.equal(searchInput.focused, true);
      assert.equal(featuredSection.hidden, false);
      assert.equal(gridEl.hidden, false);
      assert.equal(emptyEl.hidden, true);
      assert.equal(toolbarReset.hidden, true);
      const visible = getVisibleCards(doc);
      assert.equal(visible.length, 6);
      assert.deepEqual(
        getTitles(featuredSection.querySelectorAll('[data-hl-project-item]')),
        expectedFeaturedTitles
      );
      assert.ok(
        statusEl.textContent.includes(lang === 'vi' ? 'Hiển thị 6 / 6' : 'Showing 6 of 6')
      );
    });

    // 07: Discipline filter includes featured record
    check(`${lang}: 07 discipline filter includes featured record`, () => {
      const btn = doc.querySelector(
        '[data-hl-filter-group="discipline"][data-hl-filter-value="industrial-automation"]'
      )!;
      btn.click();
      assert.equal(btn.getAttribute('aria-pressed'), 'true');
      const visible = getVisibleCards(doc);
      assert.equal(visible.length, 1);
      assert.ok(getTitles(visible)[0].includes('Beta'));
      toolbarReset.click();
    });

    // 08: Industry filter includes featured record
    check(`${lang}: 08 industry filter includes featured record`, () => {
      const btn = doc.querySelector(
        '[data-hl-filter-group="industry"][data-hl-filter-value="environmental_monitoring"]'
      )!;
      btn.click();
      assert.equal(btn.getAttribute('aria-pressed'), 'true');
      const visible = getVisibleCards(doc);
      assert.equal(visible.length, 1);
      assert.ok(getTitles(visible)[0].includes('Gamma'));
      toolbarReset.click();
    });

    // 09: Record type filter includes featured record
    check(`${lang}: 09 recordType filter includes featured record`, () => {
      const btn = doc.querySelector(
        '[data-hl-filter-group="recordType"][data-hl-filter-value="company_project"]'
      )!;
      btn.click();
      assert.equal(btn.getAttribute('aria-pressed'), 'true');
      const visible = getVisibleCards(doc);
      assert.equal(visible.length, 1);
      assert.ok(getTitles(visible)[0].includes('Beta'));
      toolbarReset.click();
    });

    // 10: Combined search + filter works across featured records
    check(`${lang}: 10 combined search + discipline filter works`, () => {
      searchInput.value = 'Alpha';
      searchInput.dispatchEvent('input');
      const discBtn = doc.querySelector(
        '[data-hl-filter-group="discipline"][data-hl-filter-value="instrumentation-control"]'
      )!;
      discBtn.click();
      assert.equal(getVisibleCards(doc).length, 1);

      const wrongDiscBtn = doc.querySelector(
        '[data-hl-filter-group="discipline"][data-hl-filter-value="industrial-automation"]'
      )!;
      wrongDiscBtn.click();
      assert.equal(getVisibleCards(doc).length, 0);
      assert.equal(emptyEl.hidden, false);
      toolbarReset.click();
    });

    // 16: Repeated search / reset cycles produce zero duplicates
    check(`${lang}: 16 repeated search/reset cycles keep exact 6 DOM items`, () => {
      for (const q of ['Alpha', 'Beta', 'Gamma', 'Delta', 'missing', 'Alpha']) {
        searchInput.value = q;
        searchInput.dispatchEvent('input');
        toolbarReset.click();
      }
      assert.equal(doc.querySelectorAll('[data-hl-project-item]').length, 6);
      assert.equal(getVisibleCards(doc).length, 6);
      assert.deepEqual(
        getTitles(featuredSection.querySelectorAll('[data-hl-project-item]')),
        expectedFeaturedTitles
      );
    });

    handle!.destroy();
  }

  // 17. All-featured collection remains searchable
  check('17. All-featured 3-record collection remains searchable via unified grid', () => {
    const allFeatured = buildProjectPortfolioCollection(
      'en',
      fixture.slice(0, 3),
      { inspectMediaFile: okSvgInspector }
    );
    const html = renderToStaticMarkup(<ProjectHub collection={allFeatured} />);
    const doc = parseHtmlIntoDoc(html);
    const img = doc.querySelector('img[data-hl-project-img]')!;
    img.complete = true;
    img.naturalWidth = 800;

    const handle = initProjectHubInteractions(doc as unknown as Document)!;
    const searchInput = doc.querySelector('[data-hl-project-search]')!;
    const gridEl = doc.querySelector('[data-hl-project-grid]')!;
    assert.equal(gridEl.hidden, true);
    assert.equal(getVisibleCards(doc).length, 3);

    searchInput.value = 'Gamma';
    searchInput.dispatchEvent('input');
    assert.equal(gridEl.hidden, false);
    assert.equal(getVisibleCards(doc).length, 1);
    assert.ok(getTitles(getVisibleCards(doc))[0].includes('Gamma'));

    doc.querySelector('[data-hl-project-reset]')!.click();
    assert.equal(gridEl.hidden, true);
    assert.equal(getVisibleCards(doc).length, 3);
    handle.destroy();
  });

  // 18. Single featured project remains searchable in data layer and initial filter state
  check('18. Single featured project remains searchable with zero duplicate nodes', () => {
    const single = buildProjectPortfolioCollection('en', [fixture[0]], {
      inspectMediaFile: okSvgInspector,
    });
    const matchedHtml = renderToStaticMarkup(
      <ProjectHub collection={single} initialFilterState={{ query: 'Alpha' }} />
    );
    assert.equal((matchedHtml.match(/<article\b/g) ?? []).length, 1);
    assert.ok(matchedHtml.includes('Alpha'));

    const missedHtml = renderToStaticMarkup(
      <ProjectHub collection={single} initialFilterState={{ query: 'Nonexistent' }} />
    );
    assert.equal((missedHtml.match(/<article\b/g) ?? []).length, 0);
    assert.ok(missedHtml.includes('No matching references found.'));
  });

  // 19. Missing image fails after init -> activates SVG fallback + disclosure caption
  check('19. Missing image error event activates shared SVG template fallback', () => {
    const col = buildProjectPortfolioCollection('vi', [fixture[0], fixture[1]], {
      inspectMediaFile: okSvgInspector,
    });
    const doc = parseHtmlIntoDoc(renderToStaticMarkup(<ProjectHub collection={col} />));
    const img = doc.querySelector('img[data-hl-project-img]')!;
    img.complete = false;
    img.naturalWidth = 0;

    const handle = initProjectHubInteractions(doc as unknown as Document)!;
    const media = img.closest('.hl-project-media')!;
    const fallback = media.querySelector('[data-hl-media-fallback]')!;
    const caption = media.querySelector('[data-hl-media-caption]')!;
    assert.equal(fallback.hidden, true);
    assert.equal(caption.hidden, true);

    img.dispatchEvent('error');
    assert.equal(media.getAttribute('data-hl-fallback-applied'), '1');
    assert.equal(media.getAttribute('data-hl-media-mode'), 'diagram');
    assert.equal(img.hidden, true);
    assert.equal(fallback.hidden, false);
    assert.equal(fallback.getAttribute('aria-hidden'), 'false');
    assert.ok(fallback.querySelector('svg'), 'Fallback should clone shared Phase 12C SVG');
    assert.equal(caption.hidden, false);
    assert.equal(caption.textContent, 'Sơ đồ minh họa kỹ thuật');
    handle.destroy();
  });

  // 20. Previously failed image (complete=true, naturalWidth=0) activates fallback immediately on init
  check('20. Previously failed image activates fallback immediately during init', () => {
    const col = buildProjectPortfolioCollection('en', [fixture[0], fixture[1]], {
      inspectMediaFile: okSvgInspector,
    });
    const doc = parseHtmlIntoDoc(renderToStaticMarkup(<ProjectHub collection={col} />));
    const img = doc.querySelector('img[data-hl-project-img]')!;
    img.complete = true;
    img.naturalWidth = 0;

    const handle = initProjectHubInteractions(doc as unknown as Document)!;
    const media = img.closest('.hl-project-media')!;
    const fallback = media.querySelector('[data-hl-media-fallback]')!;
    const caption = media.querySelector('[data-hl-media-caption]')!;

    assert.equal(media.getAttribute('data-hl-fallback-applied'), '1');
    assert.equal(img.hidden, true);
    assert.equal(fallback.hidden, false);
    assert.ok(fallback.querySelector('svg'));
    assert.equal(caption.hidden, false);
    assert.equal(caption.textContent, 'Illustrative Engineering Diagram');
    handle.destroy();
  });

  // 21. Pending image (complete=false) does NOT activate fallback prematurely
  check('21. Pending image keeps img visible and fallback hidden until error', () => {
    const col = buildProjectPortfolioCollection('en', [fixture[0], fixture[1]], {
      inspectMediaFile: okSvgInspector,
    });
    const doc = parseHtmlIntoDoc(renderToStaticMarkup(<ProjectHub collection={col} />));
    const img = doc.querySelector('img[data-hl-project-img]')!;
    img.complete = false;
    img.naturalWidth = 0;

    const handle = initProjectHubInteractions(doc as unknown as Document)!;
    const media = img.closest('.hl-project-media')!;
    const fallback = media.querySelector('[data-hl-media-fallback]')!;
    assert.equal(media.getAttribute('data-hl-fallback-applied'), null);
    assert.equal(img.hidden, false);
    assert.equal(fallback.hidden, true);
    handle.destroy();
  });

  // 22. Successful image (complete=true, naturalWidth>0) stays visible
  check('22. Successfully loaded image remains visible without fallback', () => {
    const col = buildProjectPortfolioCollection('en', [fixture[0], fixture[1]], {
      inspectMediaFile: okSvgInspector,
    });
    const doc = parseHtmlIntoDoc(renderToStaticMarkup(<ProjectHub collection={col} />));
    const img = doc.querySelector('img[data-hl-project-img]')!;
    img.complete = true;
    img.naturalWidth = 1200;

    const handle = initProjectHubInteractions(doc as unknown as Document)!;
    const media = img.closest('.hl-project-media')!;
    const fallback = media.querySelector('[data-hl-media-fallback]')!;
    assert.equal(media.getAttribute('data-hl-fallback-applied'), null);
    assert.equal(img.hidden, false);
    assert.equal(fallback.hidden, true);
    assert.equal(img.listenerCount('error'), 0);
    handle.destroy();
  });

  // 23 & 24. Fallback activates strictly once & zero infinite retry loop
  check('23-24. Repeated image error events trigger fallback once without retrying src', () => {
    const col = buildProjectPortfolioCollection('en', [fixture[0], fixture[1]], {
      inspectMediaFile: okSvgInspector,
    });
    const doc = parseHtmlIntoDoc(renderToStaticMarkup(<ProjectHub collection={col} />));
    const img = doc.querySelector('img[data-hl-project-img]')!;
    const origSrc = img.getAttribute('src');
    img.complete = false;
    img.naturalWidth = 0;

    const handle = initProjectHubInteractions(doc as unknown as Document)!;
    img.dispatchEvent('error');
    img.dispatchEvent('error');
    img.dispatchEvent('error');

    const media = img.closest('.hl-project-media')!;
    const fallback = media.querySelector('[data-hl-media-fallback]')!;
    assert.equal(fallback.querySelectorAll('svg').length, 1);
    assert.equal(img.getAttribute('src'), origSrc);
    assert.equal(img.listenerCount('error'), 0);
    handle.destroy();
  });

  // 25. Idempotent initialization & destroy() listener cleanup
  check('25. Double init returns same handle and destroy() detaches all listeners', () => {
    const col = buildProjectPortfolioCollection('en', fixture, {
      inspectMediaFile: okSvgInspector,
    });
    const doc = parseHtmlIntoDoc(renderToStaticMarkup(<ProjectHub collection={col} />));
    const img = doc.querySelector('img[data-hl-project-img]')!;
    img.complete = false;
    img.naturalWidth = 0;

    const h1 = initProjectHubInteractions(doc as unknown as Document)!;
    const h2 = initProjectHubInteractions(doc as unknown as Document)!;
    assert.strictEqual(h1, h2);

    const searchInput = doc.querySelector('[data-hl-project-search]')!;
    assert.equal(searchInput.listenerCount('input'), 1);
    assert.equal(img.listenerCount('error'), 1);

    h1.destroy();
    assert.equal(searchInput.listenerCount('input'), 0);
    assert.equal(img.listenerCount('error'), 0);

    // Re-init after destroy attaches exactly 1 fresh listener
    const h3 = initProjectHubInteractions(doc as unknown as Document)!;
    assert.equal(searchInput.listenerCount('input'), 1);
    h3.destroy();
  });

  // 26. Zero synthetic data in production PROJECT_RECORDS
  check('26. Production PROJECT_RECORDS remains completely empty', () => {
    assert.equal(PROJECT_RECORDS.length, 0);
  });

  console.log(`PHASE12D2R1_RUNTIME_TESTS_PASSED: ${passed} checks verified`);
} finally {
  if (prevWindow === undefined) {
    delete (globalThis as unknown as { window?: unknown }).window;
  } else {
    (globalThis as unknown as { window: unknown }).window = prevWindow;
  }
  if (prevDocument === undefined) {
    delete (globalThis as unknown as { document?: unknown }).document;
  } else {
    (globalThis as unknown as { document: unknown }).document = prevDocument;
  }
}
