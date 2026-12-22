import type { BilingualText, KnowledgeArticle, KnowledgeCategoryId } from './types';

export type KnowledgeCollectionId =
  | 'instrumentation'
  | 'plc-scada'
  | 'engineering-docs'
  | 'control-valves'
  | 'flow-measurement'
  | 'level-measurement'
  | 'signal-loops'
  | 'engineering-practice'
  | 'energy-efficiency';

export interface KnowledgeCollection {
  id: KnowledgeCollectionId;
  label: BilingualText;
  count: number;
}

const COLLECTION_DEFS: ReadonlyArray<{ id: KnowledgeCollectionId; label: BilingualText }> = [
  { id: 'engineering-docs', label: { vi: 'Hồ sơ kỹ thuật', en: 'Engineering Docs' } },
  { id: 'control-valves', label: { vi: 'Van điều khiển', en: 'Control Valves' } },
  { id: 'flow-measurement', label: { vi: 'Đo lưu lượng', en: 'Flow Measurement' } },
  { id: 'level-measurement', label: { vi: 'Đo mức', en: 'Level Measurement' } },
  { id: 'signal-loops', label: { vi: 'Tín hiệu & 4–20 mA', en: '4–20 mA & Loops' } },
  { id: 'plc-scada', label: { vi: 'PLC & SCADA', en: 'PLC & SCADA' } },
  { id: 'instrumentation', label: { vi: 'Đo lường I&C', en: 'Instrumentation' } },
  { id: 'engineering-practice', label: { vi: 'Thực hành kỹ thuật', en: 'Engineering Practice' } },
  { id: 'energy-efficiency', label: { vi: 'Năng lượng', en: 'Energy Efficiency' } },
];

function fold(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase();
}

/**
 * Presentation-layer grouping derived from actual topic metadata.
 * Never modifies original CSV category identifiers.
 */
export function getArticleCollections(
  article: Pick<KnowledgeArticle, 'slug' | 'title' | 'category'>
): KnowledgeCollectionId[] {
  const hay = fold(`${article.slug.replace(/-/g, ' ')} ${article.title.vi} ${article.title.en}`);
  const result = new Set<KnowledgeCollectionId>();

  if (article.category === 'plc-scada') result.add('plc-scada');
  if (article.category === 'instrumentation') result.add('instrumentation');
  if (article.category === 'engineering-practice') result.add('engineering-practice');
  if (article.category === 'energy-efficiency') result.add('energy-efficiency');

  if (hay.includes('control valve') || hay.includes('van dieu khien')) {
    result.add('control-valves');
  }
  if (hay.includes('flowmeter') || hay.includes('vortex') || hay.includes('luu luong') || hay.includes('flow measurement')) {
    result.add('flow-measurement');
  }
  if (hay.includes('radar') || hay.includes('ultrasonic') || hay.includes('sieu am') || hay.includes('level') || hay.includes('do muc')) {
    result.add('level-measurement');
  }
  if (hay.includes('4-20') || hay.includes('4–20') || hay.includes('loop') || hay.includes('hart') || hay.includes('shield') || hay.includes('0-10') || hay.includes('0–10')) {
    result.add('signal-loops');
  }
  if (
    hay.includes('p&id') ||
    hay.includes('p-id') ||
    hay.includes('p id') ||
    hay.includes('datasheet') ||
    hay.includes('specification') ||
    hay.includes('instrument index') ||
    hay.includes('i/o list') ||
    hay.includes('cable schedule') ||
    hay.includes('cause') ||
    hay.includes('ho so thiet ke')
  ) {
    result.add('engineering-docs');
  }

  return Array.from(result);
}

/**
 * Returns ONLY non-empty customer-facing collections in stable curated order.
 */
export function getActiveCollections(
  articles: readonly Pick<KnowledgeArticle, 'slug' | 'title' | 'category'>[]
): KnowledgeCollection[] {
  const counts = new Map<KnowledgeCollectionId, number>();
  for (const art of articles) {
    for (const cid of getArticleCollections(art)) {
      counts.set(cid, (counts.get(cid) ?? 0) + 1);
    }
  }
  return COLLECTION_DEFS.filter((def) => (counts.get(def.id) ?? 0) > 0).map((def) => ({
    ...def,
    count: counts.get(def.id) ?? 0,
  }));
}

export function articleMatchesCollection(
  article: Pick<KnowledgeArticle, 'slug' | 'title' | 'category'>,
  collectionId: KnowledgeCollectionId | 'all'
): boolean {
  if (collectionId === 'all') return true;
  return getArticleCollections(article).includes(collectionId);
}

export function hasCollectionDiversity(
  articles: readonly Pick<KnowledgeArticle, 'slug' | 'title' | 'category'>[],
  activeCategoryCount: number
): boolean {
  const activeCols = getActiveCollections(articles);
  // Show secondary collection bar only when it adds meaningful curation beyond category pills
  return activeCols.length >= 3 && activeCols.length > activeCategoryCount;
}

export type CategoryFilterId = KnowledgeCategoryId | 'all';
