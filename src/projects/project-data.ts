import type { ProjectRecord } from './types';

/**
 * Authoritative public-safe project portfolio dataset (Phase 12B).
 *
 * INITIAL STATE: Intentionally empty (0 records, 0 verified, 0 published).
 * - Do NOT migrate the four unverified legacy records from `src/data/projects.ts`
 *   (`plc-scada-system`, `wqms-cems-monitoring`, `electrical-cabinet-design`,
 *   `bms-remote-engineering`) without explicit owner verification and approval.
 * - Do NOT reuse `app/projects/case-study/page.tsx` (contains incorrect "LK" branding
 *   and unverified metrics).
 * - Do NOT store confidential contracts, invoices, NDAs, contact info, sensitive
 *   drawings, credentials, or internal evidence anywhere in this repository.
 *
 * Add future records only after owner completion of `docs/PHASE12_OWNER_INPUT.md`
 * and full sanitization for a potentially public repository.
 */
export const PROJECT_RECORDS: readonly ProjectRecord[] = [];
