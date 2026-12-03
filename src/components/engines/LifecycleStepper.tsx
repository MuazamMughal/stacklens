'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, ChevronLeft, ChevronRight, RotateCcw, Braces } from 'lucide-react';
import { cn } from '@/lib/cn';
import { CodeBlock } from '@/components/ui/CodeBlock';
import type { LifecycleStepperPayload } from '@/types/curriculum';

export function LifecycleStepper({ payload }: { payload: LifecycleStepperPayload }) {
  const [stepIdx, setStepIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  const steps = payload.steps;
  const current = steps[stepIdx] ?? steps[0];

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= steps.length - 1) {
          setAutoPlay(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2200);
    return () => clearInterval(timer);
  }, [autoPlay, steps.length]);

  return (
    <div className="space-y-5">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-3">
        <div className="font-mono text-xs text-slate-300">
          Step <span className="font-semibold text-sky-400">{stepIdx + 1}</span> of {steps.length}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setAutoPlay(false);
              setStepIdx((p) => Math.max(0, p - 1));
            }}
            disabled={stepIdx === 0}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs text-slate-200 disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Prev
          </button>
          <button
            type="button"
            onClick={() => setAutoPlay((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/40 bg-sky-500/15 px-3 py-1.5 text-xs font-medium text-sky-200"
          >
            {autoPlay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {autoPlay ? 'Pause' : 'Auto-Step'}
          </button>
          <button
            type="button"
            onClick={() => {
              setAutoPlay(false);
              setStepIdx((p) => Math.min(steps.length - 1, p + 1));
            }}
            disabled={stepIdx === steps.length - 1}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs text-slate-200 disabled:opacity-40"
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setAutoPlay(false);
              setStepIdx(0);
            }}
            className="rounded-lg border border-slate-800 bg-slate-950 p-1.5 text-slate-400 hover:text-slate-200"
            aria-label="Reset stepper"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Actor Swimlanes */}
      <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
        {payload.actors.map((actor) => {
          const active = current?.activeActor === actor;
          return (
            <div
              key={actor}
              className={cn(
                'relative rounded-xl border px-3.5 py-3 transition-all',
                active
                  ? 'border-sky-400/60 bg-sky-500/15 text-sky-100 shadow-lg shadow-sky-500/5'
                  : 'border-slate-800 bg-slate-950/70 text-slate-400',
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold">{actor}</span>
                {active && (
                  <motion.span
                    layoutId="active-actor-dot"
                    className="h-2.5 w-2.5 rounded-full bg-sky-400"
                  />
                )}
              </div>
              <p className="mt-1 text-[11px] text-slate-500">
                {active ? 'Executing current stage' : 'Idle / waiting'}
              </p>
            </div>
          );
        })}
      </div>

      {/* Step Pills */}
      <div className="flex flex-wrap gap-1.5">
        {steps.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              setAutoPlay(false);
              setStepIdx(idx);
            }}
            className={cn(
              'rounded-lg border px-3 py-1.5 text-left text-xs font-medium transition',
              idx === stepIdx
                ? 'border-sky-500/50 bg-sky-500/15 text-sky-200'
                : idx < stepIdx
                  ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-300/90'
                  : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200',
            )}
          >
            {s.title}
          </button>
        ))}
      </div>

      {/* Active Step Detail + State Inspector */}
      {current && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-950/80 p-4 lg:col-span-2">
            <div>
              <div className="font-mono text-xs text-sky-400">{current.activeActor}</div>
              <h4 className="mt-1 text-base font-semibold text-slate-100">{current.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{current.description}</p>
            </div>
            {current.codeHighlight && <CodeBlock snippet={current.codeHighlight} />}
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5 font-mono text-xs font-semibold text-slate-200">
              <Braces className="h-3.5 w-3.5 text-amber-400" />
              State Snapshot
            </div>
            <dl className="mt-3 space-y-2.5">
              {Object.entries(current.stateSnapshot).map(([key, val]) => (
                <div
                  key={key}
                  className="rounded-lg border border-slate-800/80 bg-slate-950/80 px-3 py-2"
                >
                  <dt className="font-mono text-[11px] text-slate-400">{key}</dt>
                  <dd className="mt-0.5 break-all font-mono text-xs font-medium text-emerald-300">
                    {String(val)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}
