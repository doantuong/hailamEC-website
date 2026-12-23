import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  MAX_DESKTOP_DIAGRAM_WIDTH,
  MIN_DIAGRAM_BASE_WIDTH,
  ZOOM_STEPS,
  computeAvailableDiagramWidth,
  computeBaseDiagramWidth,
  computeDiagramZoomWidth,
  computeZoomScrollPosition,
} from '../components/projects/CapabilityDiagramModal';

// 1. Verify zoom step constants and desktop ceiling
assert.deepEqual([...ZOOM_STEPS], [100, 150, 200, 250]);
assert.equal(MAX_DESKTOP_DIAGRAM_WIDTH, 980);

// 2. Verify available drawing width excludes horizontal padding accurately
assert.equal(computeAvailableDiagramWidth(344, 12, 12), 320);
assert.equal(computeAvailableDiagramWidth(640, 20, 20), 600);
assert.equal(computeAvailableDiagramWidth(20, 12, 12), 0);

// 3. Verify consistent fit-to-view baseline & proportional scaling at 320px
const mobileBase = computeBaseDiagramWidth(320);
assert.equal(mobileBase, 320);
assert.equal(computeDiagramZoomWidth(mobileBase, 100), 320);
assert.equal(computeDiagramZoomWidth(mobileBase, 150), 480);
assert.equal(computeDiagramZoomWidth(mobileBase, 200), 640);
assert.equal(computeDiagramZoomWidth(mobileBase, 250), 800);

// 4. Verify consistent fit-to-view baseline & proportional scaling at 600px
const tabletBase = computeBaseDiagramWidth(600);
assert.equal(tabletBase, 600);
assert.equal(computeDiagramZoomWidth(tabletBase, 100), 600);
assert.equal(computeDiagramZoomWidth(tabletBase, 150), 900);
assert.equal(computeDiagramZoomWidth(tabletBase, 200), 1200);
assert.equal(computeDiagramZoomWidth(tabletBase, 250), 1500);

// 5. Verify desktop cap at 980px scales proportionally without runaway width
const desktopBase = computeBaseDiagramWidth(1360);
assert.equal(desktopBase, 980);
assert.equal(computeDiagramZoomWidth(desktopBase, 100), 980);
assert.equal(computeDiagramZoomWidth(desktopBase, 150), 1470);
assert.equal(computeDiagramZoomWidth(desktopBase, 200), 1960);
assert.equal(computeDiagramZoomWidth(desktopBase, 250), 2450);

// 6. Verify invalid/narrow widths clamp safely to MIN_DIAGRAM_BASE_WIDTH
assert.equal(computeBaseDiagramWidth(0), MIN_DIAGRAM_BASE_WIDTH);
assert.equal(computeBaseDiagramWidth(Number.NaN), MIN_DIAGRAM_BASE_WIDTH);

// 7. Verify scroll center preservation and reset-to-origin behavior
const zoomedInPos = computeZoomScrollPosition({
  prevScrollLeft: 0,
  prevScrollTop: 0,
  viewportWidth: 320,
  viewportHeight: 200,
  prevZoomPercent: 100,
  nextZoomPercent: 150,
  nextScrollWidth: 480,
  nextScrollHeight: 300,
});
assert.deepEqual(zoomedInPos, { scrollLeft: 80, scrollTop: 50 });

const centeredPanPos = computeZoomScrollPosition({
  prevScrollLeft: 80,
  prevScrollTop: 50,
  viewportWidth: 320,
  viewportHeight: 200,
  prevZoomPercent: 150,
  nextZoomPercent: 250,
  nextScrollWidth: 800,
  nextScrollHeight: 500,
});
assert.deepEqual(centeredPanPos, { scrollLeft: 240, scrollTop: 150 });

const resetPos = computeZoomScrollPosition({
  prevScrollLeft: 240,
  prevScrollTop: 150,
  viewportWidth: 320,
  viewportHeight: 200,
  prevZoomPercent: 250,
  nextZoomPercent: 100,
  nextScrollWidth: 320,
  nextScrollHeight: 200,
});
assert.deepEqual(resetPos, { scrollLeft: 0, scrollTop: 0 });

// 8. Verify CSS rules removed fixed mobile-breaking min-widths and keep dvw/dvh + floating widget protection
const projectsCss = fs.readFileSync(path.join(process.cwd(), 'src', 'projects.css'), 'utf8');
assert.ok(!/min-width:\s*(900|1200|1500)px/i.test(projectsCss), 'Fixed canvas min-widths must be removed');
assert.ok(projectsCss.includes('100dvw') && projectsCss.includes('92dvh'), 'Modern dvw/dvh viewport sizing required');
assert.ok(projectsCss.includes('100vw') && projectsCss.includes('92vh'), 'Standard vw/vh fallback sizing required');
assert.ok(projectsCss.includes('pinch-zoom'), 'Browser-native pinch-zoom must remain enabled');
assert.ok(
  projectsCss.includes('html.hl-cap-dialog-open #hailamec-floating-contact-root'),
  'Floating contact suppression rule missing when modal is open'
);
assert.ok(!/user-scalable\s*=\s*no/i.test(projectsCss), 'Never disable pinch zoom');

console.log(
  'PHASE12C5_ZOOM_TESTS_PASSED: 320px/600px/980px baselines, scroll center, CSS viewport rules verified'
);
