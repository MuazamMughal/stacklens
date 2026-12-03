'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Cpu,
  Flame,
  GitCompare,
  ClipboardCheck,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import type { TopicDefinition } from '@/types/curriculum';
import { TRACK_MAP } from '@/data/tracks';
import { useProgress } from '@/hooks/useProgress';
import { EngineBadge, PriorityBadge, TrackBadge } from '@/components/ui/Badge';
import { EngineRenderer } from '@/components/engines/EngineRenderer';
import { GotchaPanel } from './GotchaPanel';
import { RosettaPanel } from './RosettaPanel';
import { InterviewPanel } from './InterviewPanel';

type StudioTab = 'visual' | 'gotcha' | 'bridge' | 'check';

export function ConceptStudio({
  topic,
  prevTopic,
  nextTopic,
  badCodeHtml,
  goodCodeHtml,
}: {
  topic: TopicDefinition;
  prevTopic: TopicDefinition | null;
  nextTopic: TopicDefinition | null;
  badCodeHtml?: string;
  goodCodeHtml?: string;
}) {
  const [activeTab, setActiveTab] = useState<StudioTab>('visual');
  const { isMastered, isBookmarked, toggleMastered, toggleBookmarked, hydrated } =
    useProgress();

  const track = TRACK_MAP[topic.track];
  const mastered = hydrated && isMastered(topic.slug);
  const bookmarked = hydrated && isBookmarked(topic.slug);

  const tabs: Array<{ id: StudioTab; label: string; icon: typeof Cpu }> = [
    { id: 'visual', label: '1. Visual Lab', icon: Cpu },
    { id: 'gotcha', label: '2. Prod Gotcha', icon: Flame },
    { id: 'bridge', label: '3. Stack Bridge', icon: GitCompare },
    { id: 'check', label: '4. Hands-On & Check', icon: ClipboardCheck },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
        <Link href="/tracks" className="hover:text-slate-200">
          Explorer
        </Link>
        <span>/</span>
        <Link href={`/tracks/${topic.track}`} className="hover:text-slate-200">
          {track.shortTitle}
        </Link>
        <span>/</span>
        <span className="truncate text-slate-200">{topic.section}</span>
      </div>

      {/* Topic Header */}
      <div className="mt-4 flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 lg:flex-row lg:items-start">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <TrackBadge trackId={topic.track} />
            <PriorityBadge priority={topic.priority} />
            <EngineBadge engine={topic.engine} />
            <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-400">
              <Clock className="h-3.5 w-3.5" />
              ~{topic.estimatedMinutes} min
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {topic.title}
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {topic.summary}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => toggleBookmarked(topic.slug)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition',
              bookmarked
                ? 'border-amber-500/50 bg-amber-500/15 text-amber-200'
                : 'border-slate-700 bg-slate-800/80 text-slate-300 hover:border-slate-600',
            )}
          >
            <Bookmark className="h-3.5 w-3.5" />
            {bookmarked ? 'Saved' : 'Bookmark'}
          </button>

          <button
            type="button"
            onClick={() => toggleMastered(topic.slug)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold transition',
              mastered
                ? 'border-emerald-500/60 bg-emerald-500/20 text-emerald-200'
                : 'border-sky-500/40 bg-sky-500/15 text-sky-200 hover:bg-sky-500/25',
            )}
          >
            <CheckCircle2 className="h-4 w-4" />
            {mastered ? 'Mastered ✓' : 'Mark as Mastered'}
          </button>
        </div>
      </div>

      {/* 4-Tab Bar */}
      <div className="mt-6 flex flex-wrap gap-2 border-b border-slate-800 pb-3">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition',
                active
                  ? 'border-sky-500/50 bg-sky-500/15 text-white'
                  : 'border-slate-800/80 bg-slate-900/50 text-slate-400 hover:border-slate-700 hover:text-slate-200',
              )}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Active Workspace */}
      <div className="mt-6">
        {activeTab === 'visual' && <EngineRenderer visual={topic.visual} />}
        {activeTab === 'gotcha' && (
          <GotchaPanel
            gotcha={topic.gotcha}
            badCodeHtml={badCodeHtml}
            goodCodeHtml={goodCodeHtml}
          />
        )}
        {activeTab === 'bridge' && <RosettaPanel bridge={topic.stackBridge} />}
        {activeTab === 'check' && (
          <InterviewPanel
            checklist={topic.handsOnChecklist}
            questions={topic.interviewQuestions}
          />
        )}
      </div>

      {/* Footer Prev / Next */}
      <div className="mt-10 flex flex-col justify-between gap-4 border-t border-slate-800 pt-6 sm:flex-row sm:items-center">
        {prevTopic ? (
          <Link
            href={`/tracks/${prevTopic.track}/${prevTopic.slug}`}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2.5 text-sm text-slate-300 transition hover:border-slate-700 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{prevTopic.title}</span>
          </Link>
        ) : (
          <Link
            href={`/tracks/${topic.track}`}
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-slate-200"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {track.shortTitle} Track
          </Link>
        )}

        {nextTopic && (
          <Link
            href={`/tracks/${nextTopic.track}/${nextTopic.slug}`}
            className="inline-flex items-center justify-end gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2.5 text-sm text-slate-300 transition hover:border-slate-700 hover:text-white"
          >
            <span>{nextTopic.title}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
