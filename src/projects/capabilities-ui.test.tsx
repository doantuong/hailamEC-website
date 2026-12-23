import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ALL_SERVICE_PAGES } from '../services/registry';
import { resolveRfqQueryPrefill } from '../utils/contactForm';
import { ENGINEERING_CAPABILITIES } from './capabilities';
import { PROJECT_RECORDS } from './project-data';
import { CapabilityDiagramModal } from '../components/projects/CapabilityDiagramModal';

// Skip CSS import side-effect when running directly under tsx without Vite.
const req = createRequire(import.meta.url);
req.extensions['.css'] = () => {};
const ProjectsSection = req('../components/ProjectsSection').default as React.ComponentType<{
  lang: 'vi' | 'en';
}>;

const VALID_SERVICE_SLUGS = new Set(ALL_SERVICE_PAGES.map((s) => s.slug));

// 1. Render ProjectsSection in VI and EN and verify layout, counts, links, and RFQ resolution
const viHtml = renderToStaticMarkup(<ProjectsSection lang="vi" />);
const enHtml = renderToStaticMarkup(<ProjectsSection lang="en" />);

assert.equal(PROJECT_RECORDS.length, 0, 'No project records should be published');

for (const [lang, html] of [
  ['vi', viHtml],
  ['en', enHtml],
] as const) {
  // Semantic H2 (and NO H1), 6 card H3s + 1 CTA H3
  assert.equal((html.match(/<h2\b/g) ?? []).length, 1, `${lang}: must render exactly one <h2>`);
  assert.equal((html.match(/<h1\b/g) ?? []).length, 0, `${lang}: must not render <h1>`);
  assert.equal((html.match(/<h3 class="hl-cap-card-title">/g) ?? []).length, 6, `${lang}: expected 6 card titles`);
  assert.equal((html.match(/<h3 class="hl-cap-cta-heading">/g) ?? []).length, 1, `${lang}: expected 1 CTA heading`);
  assert.equal((html.match(/<article class="hl-cap-card">/g) ?? []).length, 6, `${lang}: must render 6 cards`);

  // Compact SVGs only in initial render (no hidden full-size diagrams / no open modal)
  assert.equal((html.match(/<svg\b[^>]*viewBox="0 0 480 300"/g) ?? []).length, 6, `${lang}: expected 6 compact SVGs`);
  assert.ok(!html.includes('<dialog'), `${lang}: modal must not be rendered initially`);

  // Diagram expansion actions preserved separately (6 media triggers + 6 footer diagram triggers)
  assert.equal((html.match(/class="hl-cap-media-btn"/g) ?? []).length, 6, `${lang}: expected 6 media diagram buttons`);
  assert.equal((html.match(/class="hl-cap-diagram-btn"/g) ?? []).length, 6, `${lang}: expected 6 footer diagram buttons`);

  // Commercial link counts: 6 card service + 6 card RFQ + 1 section service + 1 section RFQ = 7 + 7
  const cardServiceMatches = [
    ...html.matchAll(/<a href="([^"]+)" class="hl-cap-service-link"[^>]*>/g),
  ].map((m) => m[1].replace(/&amp;/g, '&'));
  const cardRfqMatches = [
    ...html.matchAll(/<a href="([^"]+)" class="hl-cap-rfq-btn"[^>]*>/g),
  ].map((m) => m[1].replace(/&amp;/g, '&'));
  const sectionServiceMatches = [
    ...html.matchAll(/<a href="([^"]+)" class="hl-cap-cta-secondary"[^>]*>/g),
  ].map((m) => m[1].replace(/&amp;/g, '&'));
  const sectionRfqMatches = [
    ...html.matchAll(/<a href="([^"]+)" class="hl-cap-cta-primary"[^>]*>/g),
  ].map((m) => m[1].replace(/&amp;/g, '&'));

  assert.equal(cardServiceMatches.length, 6, `${lang}: expected 6 card service links`);
  assert.equal(cardRfqMatches.length, 6, `${lang}: expected 6 card RFQ links`);
  assert.equal(sectionServiceMatches.length, 1, `${lang}: expected 1 section service link`);
  assert.equal(sectionRfqMatches.length, 1, `${lang}: expected 1 section RFQ link`);

  const allServiceLinks = [...cardServiceMatches, ...sectionServiceMatches];
  const allRfqLinks = [...cardRfqMatches, ...sectionRfqMatches];
  assert.equal(allServiceLinks.length, 7, `${lang}: expected 7 total service links`);
  assert.equal(allRfqLinks.length, 7, `${lang}: expected 7 total RFQ links`);

  // Verify every rendered service link points to canonical /{lang}/services/{slug}/
  for (let i = 0; i < 6; i += 1) {
    const cap = ENGINEERING_CAPABILITIES[i];
    assert.equal(cardServiceMatches[i], `/${lang}/services/${cap.serviceSlug}/`);
    assert.ok(VALID_SERVICE_SLUGS.has(cap.serviceSlug));
  }
  assert.equal(sectionServiceMatches[0], `/${lang}/services/engineering-outsourcing/`);

  // Verify every rendered RFQ link resolves via resolveRfqQueryPrefill
  for (let i = 0; i < 6; i += 1) {
    const cap = ENGINEERING_CAPABILITIES[i];
    const href = cardRfqMatches[i];
    assert.equal(
      href,
      `/${lang}/?service=${cap.serviceSlug}&intent=${cap.rfqIntent}#contact`,
      `${lang}: unexpected card RFQ href for ${cap.id}`
    );
    const query = href.slice(`/${lang}/`.length, href.indexOf('#'));
    const prefill = resolveRfqQueryPrefill(query, lang);
    assert.ok(prefill && prefill.serviceKey === cap.serviceSlug && prefill.intent === cap.rfqIntent);
  }
  assert.equal(sectionRfqMatches[0], `/${lang}/?service=engineering-outsourcing&intent=consultation#contact`);
  const sectionPrefill = resolveRfqQueryPrefill('?service=engineering-outsourcing&intent=consultation', lang);
  assert.ok(
    sectionPrefill &&
      sectionPrefill.serviceKey === 'engineering-outsourcing' &&
      sectionPrefill.intent === 'consultation' &&
      sectionPrefill.messageTemplate
  );

  // Reference numbers 01..06 in exact order
  const refs = [...html.matchAll(/<span class="hl-cap-num">(\d{2})<\/span>/g)].map((m) => m[1]);
  assert.deepEqual(refs, ['01', '02', '03', '04', '05', '06'], `${lang}: reference numbers mismatch`);

  // All six capability titles & three deliverables each
  for (const cap of ENGINEERING_CAPABILITIES) {
    assert.ok(html.includes(cap.title[lang].replace(/&/g, '&amp;')), `${lang}: missing title ${cap.title[lang]}`);
    for (const deliv of cap.deliverables) {
      assert.ok(html.includes(deliv.replace(/&/g, '&amp;')), `${lang}: missing deliverable ${deliv}`);
    }
  }

  // Unique IDs across entire rendered section
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, `${lang}: duplicate SVG/DOM IDs in section`);

  // Zero target="_blank" on internal service/RFQ links, zero legacy content or Unsplash
  assert.ok(!/target="_blank"/i.test(html), `${lang}: internal links must not open in a new tab`);
  assert.ok(!/unsplash/i.test(html), `${lang}: Unsplash reference leaked`);
  assert.ok(!/plc-scada-system|wqms-cems-monitoring|electrical-cabinet-design|bms-remote-engineering/i.test(html), `${lang}: legacy project ID leaked`);
  assert.ok(!/Dự Án Tiêu Biểu|Featured Projects|Coming soon|Sắp ra mắt/i.test(html), `${lang}: legacy/placeholder copy leaked`);
  assert.ok(!/rounded-full/.test(html), `${lang}: category filter pills leaked`);
  assert.ok(!/<img\b/i.test(html), `${lang}: unexpected <img> in capabilities section`);
  assert.ok(!html.includes('FIELD I/O (1 CH / WIRE)'), `${lang}: outdated legend text leaked`);
}

// Required VI/EN section copy, disclaimers & CTA labels
assert.ok(viHtml.includes('HỒ SƠ &amp; GIẢI PHÁP KỸ THUẬT'), 'vi: missing eyebrow');
assert.ok(viHtml.includes('Năng lực triển khai &amp; Hồ sơ kỹ thuật'), 'vi: missing H2 heading');
assert.ok(viHtml.includes('Hồ sơ &amp; hạng mục bàn giao'), 'vi: missing deliverables label');
assert.ok(viHtml.includes('Xem sơ đồ chi tiết'), 'vi: missing expand action label');
assert.ok(viHtml.includes('Chi tiết dịch vụ'), 'vi: missing service link label');
assert.ok(viHtml.includes('Yêu cầu hồ sơ mẫu'), 'vi: missing sample RFQ label');
assert.ok(viHtml.includes('Trao đổi với kỹ sư'), 'vi: missing consultation RFQ label');
assert.ok(viHtml.includes('Yêu cầu báo giá'), 'vi: missing quote RFQ label');
assert.ok(viHtml.includes('ENGINEERING SUPPORT'), 'vi: missing CTA eyebrow');
assert.ok(viHtml.includes('Bạn đang cần hỗ trợ hồ sơ kỹ thuật?'), 'vi: missing CTA heading');
assert.ok(viHtml.includes('Xem dịch vụ thuê ngoài kỹ thuật'), 'vi: missing CTA secondary link');
assert.ok(
  viHtml.includes('Sơ đồ và hồ sơ mang tính minh họa. Phạm vi bàn giao được xác định theo yêu cầu từng dự án.'),
  'vi: missing section disclaimer'
);

assert.ok(enHtml.includes('ENGINEERING &amp; TECHNICAL DOCUMENTATION'), 'en: missing eyebrow');
assert.ok(enHtml.includes('Engineering Capabilities &amp; Deliverables'), 'en: missing H2 heading');
assert.ok(enHtml.includes('Engineering Deliverables'), 'en: missing deliverables label');
assert.ok(enHtml.includes('View Technical Diagram'), 'en: missing expand action label');
assert.ok(enHtml.includes('Explore Service'), 'en: missing service link label');
assert.ok(enHtml.includes('Request Sample Documents'), 'en: missing sample RFQ label');
assert.ok(enHtml.includes('Talk to an Engineer'), 'en: missing consultation RFQ label');
assert.ok(enHtml.includes('Request a Quote'), 'en: missing quote RFQ label');
assert.ok(enHtml.includes('ENGINEERING SUPPORT'), 'en: missing CTA eyebrow');
assert.ok(enHtml.includes('Need Support With Engineering Documentation?'), 'en: missing CTA heading');
assert.ok(enHtml.includes('Explore Engineering Outsourcing'), 'en: missing CTA secondary link');
assert.ok(
  enHtml.includes('Illustrative diagrams and documents. Deliverables are defined according to individual project requirements.'),
  'en: missing section disclaimer'
);

// 2. Render modal for all 6 capabilities in VI and EN (full technical SVG + disclaimer + controls)
for (const cap of ENGINEERING_CAPABILITIES) {
  for (const lang of ['vi', 'en'] as const) {
    const modalHtml = renderToStaticMarkup(
      <CapabilityDiagramModal capability={cap} lang={lang} onClose={() => {}} />
    );
    assert.ok(modalHtml.includes('<dialog '), `${cap.id} (${lang}): modal must use native <dialog>`);
    assert.ok(modalHtml.includes('viewBox="0 0 480 300"'), `${cap.id} (${lang}): modal must include full SVG`);
    assert.ok(modalHtml.includes('aria-labelledby="'), `${cap.id} (${lang}): modal missing aria-labelledby`);
    assert.ok(modalHtml.includes('aria-describedby="'), `${cap.id} (${lang}): modal missing aria-describedby`);
    assert.ok(modalHtml.includes('hl-cap-canvas-100'), `${cap.id} (${lang}): modal default zoom class 100%`);
    assert.ok(modalHtml.includes('data-zoom-percent="100"'), `${cap.id} (${lang}): modal data-zoom-percent must start at 100`);
    if (lang === 'vi') {
      assert.ok(
        modalHtml.includes('Sơ đồ minh họa nguyên lý kỹ thuật. Không sử dụng trực tiếp làm bản vẽ thi công hoặc đấu nối.'),
        `${cap.id} (vi): missing modal disclaimer`
      );
      assert.ok(modalHtml.includes('Đặt lại mức thu phóng về 100%'), `${cap.id} (vi): missing reset aria-label`);
      assert.ok(modalHtml.includes('Đóng'), `${cap.id} (vi): missing close label`);
    } else {
      assert.ok(
        modalHtml.includes('Conceptual engineering illustration. Not intended for direct construction or wiring use.'),
        `${cap.id} (en): missing modal disclaimer`
      );
      assert.ok(modalHtml.includes('Reset diagram zoom to 100%'), `${cap.id} (en): missing reset aria-label`);
      assert.ok(modalHtml.includes('Close'), `${cap.id} (en): missing close label`);
    }
    if (cap.diagramType === 'automation-architecture') {
      assert.ok(modalHtml.includes('FIELD I/O SIGNALS'), `${lang}: authorized legend update missing`);
      assert.ok(!modalHtml.includes('FIELD I/O (1 CH / WIRE)'), `${lang}: old legend text must be replaced`);
    }
  }
}

// 3. Homepage navigation & anchor preservation checks
for (const viFile of ['index.html', 'vi/index.html']) {
  const html = fs.readFileSync(path.join(process.cwd(), viFile), 'utf8');
  assert.ok(html.includes('<a href="#projects" class="nav-link">Hồ sơ kỹ thuật</a>'), `${viFile}: nav label mismatch`);
  assert.ok(html.includes('<a href="#projects">Xem năng lực triển khai và hồ sơ kỹ thuật</a>'), `${viFile}: about link mismatch`);
  assert.ok(html.includes('<li><a href="#projects">Hồ sơ kỹ thuật</a></li>'), `${viFile}: footer link mismatch`);
  assert.ok(!html.includes('Dự án tiêu biểu'), `${viFile}: outdated footer label remains`);
  assert.ok(html.includes('id="projects"') && html.includes('id="react-projects-root"') && html.includes('id="react-faq-root"'));
}

{
  const enPage = fs.readFileSync(path.join(process.cwd(), 'en/index.html'), 'utf8');
  assert.ok(enPage.includes('<a href="#projects" class="nav-link">Deliverables</a>'), 'en/index.html: nav label mismatch');
  assert.ok(
    enPage.includes('<a href="#projects">Explore our engineering capabilities and deliverables</a>'),
    'en/index.html: about link mismatch'
  );
  assert.ok(enPage.includes('<li><a href="#projects">Engineering Deliverables</a></li>'), 'en/index.html: footer link mismatch');
  assert.ok(!enPage.includes('Featured Projects'), 'en/index.html: outdated footer label remains');
  assert.ok(enPage.includes('id="projects"') && enPage.includes('id="react-projects-root"') && enPage.includes('id="react-faq-root"'));
}

// 4. Static source isolation verification
const filesToCheck = [
  path.join(process.cwd(), 'src', 'components', 'ProjectsSection.tsx'),
  path.join(process.cwd(), 'src', 'components', 'projects', 'CapabilityCard.tsx'),
  path.join(process.cwd(), 'src', 'components', 'projects', 'CapabilityGrid.tsx'),
  path.join(process.cwd(), 'src', 'components', 'projects', 'CapabilityActions.tsx'),
  path.join(process.cwd(), 'src', 'components', 'projects', 'CapabilityDiagramModal.tsx'),
];
for (const filePath of filesToCheck) {
  const src = fs.readFileSync(filePath, 'utf8');
  assert.ok(!/from\s+['"][^'"]*data\/projects['"]/.test(src), `${filePath}: must not import legacy data/projects`);
  assert.ok(!/from\s+['"][^'"]*project-data['"]/.test(src), `${filePath}: must not import project-data`);
  assert.ok(!/from\s+['"][^'"]*validation['"]/.test(src), `${filePath}: must not import validation`);
  assert.ok(!/from\s+['"][^'"]*registry['"]/.test(src), `${filePath}: must not import registry`);
  assert.ok(!/from\s+['"]node:/.test(src), `${filePath}: must not import node built-ins`);
  assert.ok(!/unsplash/i.test(src), `${filePath}: must not reference Unsplash`);
}

// 5. Phase 12C.5-R1: Verify .hl-cap-header neutralizes global `header` sticky/height/z-index rules cleanly
const projectsCss = fs.readFileSync(path.join(process.cwd(), 'src', 'projects.css'), 'utf8');
const headerRuleMatch = projectsCss.match(/\.hl-cap-header[^{]*\{([\s\S]*?)\}/);
assert.ok(headerRuleMatch, 'src/projects.css must define .hl-cap-header rule');
const headerRuleBlock = headerRuleMatch[1];
assert.ok(projectsCss.includes('.hl-cap-section header.hl-cap-header'), 'Must use higher specificity than bare header selector');
for (const decl of [
  /position:\s*static/,
  /top:\s*auto/,
  /height:\s*auto/,
  /z-index:\s*auto/,
  /background:\s*transparent/,
  /box-shadow:\s*none/,
]) {
  assert.ok(decl.test(headerRuleBlock), `.hl-cap-header missing required reset declaration: ${decl}`);
}
assert.ok(!/pointer-events:\s*none/.test(headerRuleBlock), 'Must not rely on pointer-events: none on .hl-cap-header');

console.log(
  'PHASE12C5R1_CAPABILITIES_UI_TESTS_PASSED: section (VI/EN, 7+7 commercial links), 12 modal renders, header isolation & CSS checks verified'
);
