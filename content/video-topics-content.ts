import { TOPIC_CONTENT_PART1, type TopicRichContent } from './video-topics-part1';
import { TOPIC_CONTENT_PART2 } from './video-topics-part2';

export type { TopicRichContent };

/**
 * Isolated bilingual editorial content for HAILAM E&C video catalog topics.
 * Kept strictly outside public/ and production src/ bundles so unapproved
 * ready_for_review entries never leak into production builds.
 */
export const TOPIC_CONTENT_MAP: Record<string, TopicRichContent> = {
  ...TOPIC_CONTENT_PART1,
  ...TOPIC_CONTENT_PART2,
};
