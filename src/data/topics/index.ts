import type { TopicDefinition, TrackId } from '@/types/curriculum';
import { SHARED_TOPICS } from './shared';
import { MERN_TOPICS } from './mern';
import { LARAVEL_VUE_TOPICS } from './laravel-vue';
import { SYSTEM_DESIGN_TOPICS } from './system-design';
import { DEVOPS_TOPICS } from './devops';

export const ALL_TOPICS: TopicDefinition[] = [
  ...SHARED_TOPICS,
  ...MERN_TOPICS,
  ...LARAVEL_VUE_TOPICS,
  ...SYSTEM_DESIGN_TOPICS,
  ...DEVOPS_TOPICS,
];

export function getAllTopics(): TopicDefinition[] {
  return ALL_TOPICS;
}

export function getTopicsByTrack(track: TrackId): TopicDefinition[] {
  return ALL_TOPICS.filter((t) => t.track === track);
}

export function getTopicBySlug(track: string, slug: string): TopicDefinition | undefined {
  return ALL_TOPICS.find((t) => t.track === track && t.slug === slug);
}

export function getTopicByAnySlug(slug: string): TopicDefinition | undefined {
  return ALL_TOPICS.find((t) => t.slug === slug);
}

export function getAdjacentTopics(track: TrackId, slug: string) {
  const list = getTopicsByTrack(track);
  const idx = list.findIndex((t) => t.slug === slug);
  return {
    prev: idx > 0 ? list[idx - 1] : null,
    next: idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null,
  };
}
