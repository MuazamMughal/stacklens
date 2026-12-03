'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, Filter, CheckCircle2, ArrowRight, Bookmark } from 'lucide-react';
import { ALL_TOPICS } from '@/data/topics';
import { TRACKS } from '@/data/tracks';
import type { PriorityLevel, TrackId, VisualEngineType } from '@/types/curriculum';
import { EngineBadge, PriorityBadge, TrackBadge } from '@/components/ui/Badge';
import { useProgress } from '@/hooks/useProgress';
import { cn } from '@/lib/cn';

const PRIORITIES: PriorityLevel[] = ['Core Must-Know', 'Production Gotcha', 'Senior Edge'];
const ENGINES: VisualEngineType[] = [
  'FlowSimulator',
  'LifecycleStepper',
  'QueryProfiler',
  'ComparisonMatrix',
  'ArchitectureMap',
];

export default function TracksExplorerPage() {
  const [search, setSearch] = useState('');
  const [trackFilter, setTrackFilter] = useState<TrackId | 'all'>('all');
  const [priorityFilter, setPriorityFilter] = useState<PriorityLevel | 'all'>('all');
  const [engineFilter, setEngineFilter] = useState<VisualEngineType | 'all'>('all');
  const [onlySaved, setOnlySaved] = useState(false);

  const { isMastered, isBookmarked, hydrated } = useProgress();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_TOPICS.filter((t) => {
      if (trackFilter !== 'all' && t.track !== trackFilter) return false;
      if (priorityFilter !== 'all' && t.priority !== priorityFilter) return false;
      if (engineFilter !== 'all' && t.engine !== engineFilter) return false;
      if (onlySaved && hydrated && !isBookmarked(t.slug)) return false;
      if (q) {
        return (
          t.title.toLowerCase().includes(q) ||
          t.summary.toLowerCase().includes(q) ||
          t.section.toLowerCase().includes(q) ||
          t.slug.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [search, trackFilter, priorityFilter, engineFilter, onlySaved, hydrated, isBookmarked]);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Curriculum Explorer
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Browse and filter interactive 3–4 YoE engineering concepts across tracks, priorities, and visual engines.
        </p>
      </div>

      {/* Filters */}
      <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by title, keyword, or section..."
              className="w-full rounded-xl border border-slate-800 bg-slate-950 py-2 pl-9 pr-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500/60 focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setOnlySaved((s) => !s)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition',
              onlySaved
                ? 'border-amber-500/50 bg-amber-500/15 text-amber-200'
                : 'border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-700',
            )}
          >
            <Bookmark className="h-3.5 w-3.5" />
            Saved Only
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-1 font-mono text-slate-400">
            <Filter className="h-3.5 w-3.5" /> Track:
          </span>
          <button
            type="button"
            onClick={() => setTrackFilter('all')}
            className={cn(
              'rounded-lg border px-2.5 py-1 transition',
              trackFilter === 'all'
                ? 'border-sky-500/50 bg-sky-500/15 text-sky-200'
                : 'border-slate-800 bg-slate-950 text-slate-400',
            )}
          >
            All ({ALL_TOPICS.length})
          </button>
          {TRACKS.map((tr) => (
            <button
              key={tr.id}
              type="button"
              onClick={() => setTrackFilter(tr.id)}
              className={cn(
                'rounded-lg border px-2.5 py-1 transition',
                trackFilter === tr.id
                  ? 'border-sky-500/50 bg-sky-500/15 text-sky-200'
                  : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-slate-200',
              )}
            >
              {tr.shortTitle}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="font-mono text-slate-400">Priority:</span>
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as PriorityLevel | 'all')}
            className="rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-xs text-slate-200"
          >
            <option value="all">All Priorities</option>
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>

          <span className="font-mono text-slate-400">Visual Engine:</span>
          <select
            value={engineFilter}
            onChange={(e) => setEngineFilter(e.target.value as VisualEngineType | 'all')}
            className="rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-xs text-slate-200"
          >
            <option value="all">All Engines</option>
            {ENGINES.map((eng) => (
              <option key={eng} value={eng}>
                {eng}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-12 text-center text-sm text-slate-400">
          No topics match your current filters.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((topic) => {
            const done = hydrated && isMastered(topic.slug);
            return (
              <Link
                key={topic.slug}
                href={`/tracks/${topic.track}/${topic.slug}`}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-5 transition hover:border-slate-700 hover:bg-slate-900"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <TrackBadge trackId={topic.track} />
                    <PriorityBadge priority={topic.priority} />
                  </div>
                  <h2 className="text-base font-semibold text-white">{topic.title}</h2>
                  <p className="font-mono text-[11px] text-slate-500">{topic.section}</p>
                  <p className="text-xs leading-relaxed text-slate-300">{topic.summary}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3">
                  <EngineBadge engine={topic.engine} />
                  {done ? (
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Mastered
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-sky-400">
                      Open Lab <ArrowRight className="h-3 w-3" />
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
