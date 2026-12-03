import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { TRACKS, TRACK_MAP, TRACK_STYLES } from '@/data/tracks';
import { getTopicsByTrack } from '@/data/topics';
import type { TrackId } from '@/types/curriculum';
import { EngineBadge, PriorityBadge } from '@/components/ui/Badge';
import { cn } from '@/lib/cn';

export function generateStaticParams() {
  return TRACKS.map((t) => ({ track: t.id }));
}

export default async function TrackRoadmapPage({
  params,
}: {
  params: Promise<{ track: string }>;
}) {
  const { track: trackParam } = await params;
  const track = TRACK_MAP[trackParam as TrackId];
  if (!track) notFound();

  const style = TRACK_STYLES[track.accent];
  const topics = getTopicsByTrack(track.id);

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/tracks"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 hover:text-slate-200"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All Tracks
      </Link>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span
            className={cn(
              'rounded-md border px-2.5 py-0.5 font-mono text-xs font-semibold',
              style.badge,
            )}
          >
            Track {track.number}
          </span>
          <span className="font-mono text-xs text-slate-400">
            {topics.length} live interactive labs / {track.targetTopicCount} planned in curriculum
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">{track.title}</h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">
          {track.description}
        </p>
      </div>

      <div className="space-y-6">
        {track.sections.map((section) => {
          const sectionTopics = topics.filter((t) => t.section === section);
          return (
            <div
              key={section}
              className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h2 className="text-base font-semibold text-slate-100">{section}</h2>
                <span className="font-mono text-xs text-slate-500">
                  {sectionTopics.length} live
                </span>
              </div>

              {sectionTopics.length === 0 ? (
                <p className="pt-3 font-mono text-xs text-slate-500">
                  Scheduled in upcoming content batch (see curriculum master plan).
                </p>
              ) : (
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {sectionTopics.map((topic) => (
                    <Link
                      key={topic.slug}
                      href={`/tracks/${topic.track}/${topic.slug}`}
                      className="group flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-950/80 p-4 transition hover:border-slate-700"
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <PriorityBadge priority={topic.priority} />
                          <EngineBadge engine={topic.engine} />
                        </div>
                        <h3 className="text-sm font-semibold text-slate-100 group-hover:text-sky-300">
                          {topic.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-slate-400">
                          {topic.summary}
                        </p>
                      </div>
                      <div className="mt-3 flex items-center justify-between pt-2 font-mono text-[11px] text-slate-400">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" /> ~{topic.estimatedMinutes}m
                        </span>
                        <span className="inline-flex items-center gap-1 text-sky-400">
                          Launch <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
