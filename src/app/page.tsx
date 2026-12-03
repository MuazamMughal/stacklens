'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Cpu,
  GitCompare,
  Layers,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { TRACKS, TRACK_STYLES } from '@/data/tracks';
import { ALL_TOPICS, getTopicsByTrack } from '@/data/topics';
import { useProgress } from '@/hooks/useProgress';
import { cn } from '@/lib/cn';
import { EngineBadge, PriorityBadge, TrackBadge } from '@/components/ui/Badge';

export default function HomePage() {
  const { mastered, hydrated } = useProgress();

  const totalLive = ALL_TOPICS.length;
  const totalTarget = TRACKS.reduce((sum, t) => sum + t.targetTopicCount, 0);

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 lg:px-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 p-8 sm:p-12">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="relative max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono text-xs text-sky-300">
            <Sparkles className="h-3.5 w-3.5" />
            Built for 3–4 YoE MERN &amp; Laravel + Vue.js Engineers
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Master production internals{' '}
            <span className="bg-gradient-to-r from-sky-400 via-emerald-300 to-violet-400 bg-clip-text text-transparent">
              visually, not passively.
            </span>
          </h1>

          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
            Interactive request simulators, query profilers, lifecycle steppers, and
            side-by-side MERN ↔ Laravel+Vue mental models across{' '}
            <span className="font-mono text-slate-100">{totalTarget}</span> curated
            mid-to-senior concepts, System Design, and DevOps.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/tracks"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              Explore Topics ({totalLive} live / {totalTarget} planned)
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/compare"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:text-white"
            >
              <GitCompare className="h-4 w-4 text-emerald-400" />
              MERN ↔ Laravel+Vue Rosetta Stone
            </Link>
            <Link
              href="/readiness"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
            >
              <ShieldCheck className="h-4 w-4 text-violet-400" />
              Readiness Diagnostic
            </Link>
          </div>
        </div>
      </section>

      {/* 5 Tracks Grid */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              5 Core Engineering Tracks
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Skip beginner CRUD syntax—focus on concurrency, indexing, caching, scaling, and production debugging.
            </p>
          </div>
          <div className="font-mono text-xs text-slate-400">
            Overall Progress:{' '}
            <span className="text-emerald-400">
              {hydrated ? mastered.length : 0} / {totalLive}
            </span>{' '}
            live topics mastered
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TRACKS.map((track) => {
            const style = TRACK_STYLES[track.accent];
            const liveTopics = getTopicsByTrack(track.id);
            const masteredCount = hydrated
              ? liveTopics.filter((t) => mastered.includes(t.slug)).length
              : 0;
            const pct =
              liveTopics.length > 0
                ? Math.round((masteredCount / liveTopics.length) * 100)
                : 0;

            return (
              <Link
                key={track.id}
                href={`/tracks/${track.id}`}
                className={cn(
                  'group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 p-5 transition',
                  style.border,
                )}
              >
                <div
                  className={cn(
                    'pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b opacity-60',
                    style.glow,
                  )}
                />
                <div className="relative space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        'rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold',
                        style.badge,
                      )}
                    >
                      Track {track.number}
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      {liveTopics.length}/{track.targetTopicCount} live
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-sky-200">
                      {track.shortTitle}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-slate-400">
                      {track.tagline}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-300">
                    {track.description}
                  </p>
                </div>

                <div className="relative mt-5 space-y-2 border-t border-slate-800/80 pt-3.5">
                  <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                    <span>
                      {masteredCount}/{liveTopics.length} mastered
                    </span>
                    <span>{pct}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={cn('h-full rounded-full transition-all', style.progressBar)}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Flagship Interactive Labs */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-xl font-bold text-white sm:text-2xl">
              <Cpu className="h-5 w-5 text-sky-400" />
              Interactive Labs Ready Now
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Try one of the live interactive visual engines—one flagship topic per track.
            </p>
          </div>
          <Link
            href="/tracks"
            className="hidden items-center gap-1 text-sm font-medium text-sky-400 hover:text-sky-300 sm:inline-flex"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ALL_TOPICS.map((topic) => {
            const done = hydrated && mastered.includes(topic.slug);
            return (
              <Link
                key={topic.slug}
                href={`/tracks/${topic.track}/${topic.slug}`}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-slate-700 hover:bg-slate-900"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <TrackBadge trackId={topic.track} />
                    <PriorityBadge priority={topic.priority} />
                  </div>
                  <h3 className="text-base font-semibold text-white">{topic.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-400">{topic.summary}</p>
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
                      Launch Lab <ArrowRight className="h-3 w-3" />
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Architecture Highlight */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <div className="flex items-center gap-2 font-mono text-xs uppercase text-slate-400">
          <Layers className="h-4 w-4 text-sky-400" />5 Reusable Visual Engines
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { name: 'FlowSimulator', desc: 'Load spikes, queues, rate limits & blocking' },
            { name: 'LifecycleStepper', desc: 'Step-by-step execution & state inspector' },
            { name: 'QueryProfiler', desc: 'Before/after SQL plans, indexes & Docker layers' },
            { name: 'ComparisonMatrix', desc: 'Trade-off tables & side-by-side code diffs' },
            { name: 'ArchitectureMap', desc: 'Clickable topologies & node outage simulation' },
          ].map((eng) => (
            <div
              key={eng.name}
              className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5"
            >
              <div className="font-mono text-xs font-semibold text-sky-300">{eng.name}</div>
              <p className="mt-1 text-xs text-slate-400">{eng.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
