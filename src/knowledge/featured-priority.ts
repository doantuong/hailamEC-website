/**
 * Production featured topic priority list (Phase 11G.1-B).
 * Contains only owner-approved published topic IDs, ordered with HLVID-014 first.
 * None of the 6 restricted ready_for_review topics appear here.
 *
 * The isolated editorial preview script (`scripts/build-editorial-preview.ts`)
 * may swap this module strictly for `dist-preview/` builds.
 */
export const FEATURED_VIDEO_TOPIC_IDS: readonly string[] = [
  'HLVID-014',
  'HLVID-009',
  'HLVID-012',
  'HLVID-005',
  'HLVID-006',
  'HLVID-008',
  'HLVID-011',
  'HLVID-032',
  'HLVID-033',
  'HLVID-034',
];
