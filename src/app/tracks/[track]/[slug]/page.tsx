import { notFound } from 'next/navigation';
import { ALL_TOPICS, getAdjacentTopics, getTopicBySlug } from '@/data/topics';
import { highlightCode } from '@/lib/highlight';
import { ConceptStudio } from '@/components/studio/ConceptStudio';

export function generateStaticParams() {
  return ALL_TOPICS.map((topic) => ({
    track: topic.track,
    slug: topic.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ track: string; slug: string }>;
}) {
  const { track, slug } = await params;
  const topic = getTopicBySlug(track, slug);
  if (!topic) return { title: 'Topic Not Found — StackLens' };

  return {
    title: `${topic.title} — StackLens`,
    description: topic.summary,
  };
}

export default async function TopicStudioPage({
  params,
}: {
  params: Promise<{ track: string; slug: string }>;
}) {
  const { track, slug } = await params;
  const topic = getTopicBySlug(track, slug);
  if (!topic) notFound();

  const { prev, next } = getAdjacentTopics(topic.track, topic.slug);

  const [badCodeHtml, goodCodeHtml] = await Promise.all([
    highlightCode(topic.gotcha.badCode.code, topic.gotcha.badCode.language),
    highlightCode(topic.gotcha.goodCode.code, topic.gotcha.goodCode.language),
  ]);

  return (
    <ConceptStudio
      topic={topic}
      prevTopic={prev}
      nextTopic={next}
      badCodeHtml={badCodeHtml}
      goodCodeHtml={goodCodeHtml}
    />
  );
}
