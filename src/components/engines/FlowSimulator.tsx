'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, AlertTriangle, Activity, Zap, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { FlowSimulatorPayload } from '@/types/curriculum';

const LANE_COLORS: Record<string, string> = {
  sky: 'border-sky-500/40 bg-sky-500/10 text-sky-300',
  emerald: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
  amber: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
  rose: 'border-rose-500/40 bg-rose-500/10 text-rose-300',
  violet: 'border-violet-500/40 bg-violet-500/10 text-violet-300',
  slate: 'border-slate-700 bg-slate-800/70 text-slate-300',
};

export function FlowSimulator({ payload }: { payload: FlowSimulatorPayload }) {
  const [modeIndex, setModeIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [stressActive, setStressActive] = useState(false);

  const mode = payload.modes[modeIndex] ?? payload.modes[0];
  const [rps, setRps] = useState(mode.defaultRps);

  const selectMode = (idx: number) => {
    const nextMode = payload.modes[idx] ?? payload.modes[0];
    setModeIndex(idx);
    setStepIndex(0);
    setRps(nextMode.defaultRps);
    setStressActive(false);
  };

  useEffect(() => {
    if (!playing || mode.steps.length === 0) return;
    const intervalMs = Math.max(900, 2200 - Math.min(rps, 1000));
    const timer = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % mode.steps.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [playing, rps, mode.steps.length]);

  const currentStep = mode.steps[stepIndex] ?? mode.steps[0];
  const stressFactor = stressActive ? 1 : Math.max(0, (rps - mode.defaultRps) / 800);
  const currentLatency = Math.round(
    mode.metrics.latencyMs[0] +
      (mode.metrics.latencyMs[1] - mode.metrics.latencyMs[0]) * Math.min(1, stressFactor),
  );
  const currentError = (
    mode.metrics.errorRatePct[0] +
    (mode.metrics.errorRatePct[1] - mode.metrics.errorRatePct[0]) * Math.min(1, stressFactor)
  ).toFixed(1);

  const isFailingStep = Boolean(currentStep?.failsUnderStress && (stressActive || rps > mode.defaultRps * 1.8));

  return (
    <div className="space-y-5">
      {/* Mode Tabs & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-3">
        <div className="flex flex-wrap gap-2">
          {payload.modes.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => selectMode(idx)}
              className={cn(
                'rounded-lg border px-3 py-1.5 text-xs font-medium transition',
                idx === modeIndex
                  ? 'border-sky-500/50 bg-sky-500/15 text-sky-200'
                  : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:text-slate-200',
              )}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIndex((prev) => (prev + 1) % mode.steps.length);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs text-slate-200 hover:bg-slate-700"
          >
            Step
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setStepIndex(0);
              setStressActive(false);
              setRps(mode.defaultRps);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-xs text-slate-400 hover:text-slate-200"
            aria-label="Reset simulator"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Description & Stress Controls */}
      <div className="grid gap-4 rounded-xl border border-slate-800/90 bg-slate-950/70 p-4 lg:grid-cols-3">
        <p className="text-sm leading-relaxed text-slate-300 lg:col-span-2">{mode.description}</p>
        <div className="flex flex-col justify-center gap-3 border-t border-slate-800 pt-3 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono text-slate-400">Load: {rps} req/s</span>
            <button
              type="button"
              onClick={() => setStressActive((s) => !s)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition',
                stressActive
                  ? 'border-rose-500/60 bg-rose-500/20 text-rose-200'
                  : 'border-amber-500/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20',
              )}
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              {stressActive ? 'Stress Active' : mode.failureLabel ?? 'Inject Stress'}
            </button>
          </div>
          <input
            type="range"
            min={50}
            max={1000}
            step={50}
            value={rps}
            onChange={(e) => setRps(Number(e.target.value))}
            className="h-1.5 w-full cursor-pointer accent-sky-400"
          />
        </div>
      </div>

      {/* Live Telemetry Bar */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
          <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase text-slate-400">
            <Activity className="h-3.5 w-3.5 text-sky-400" />
            p95 Latency
          </div>
          <div
            className={cn(
              'mt-1 font-mono text-xl font-semibold',
              currentLatency > 200 ? 'text-rose-400' : 'text-emerald-400',
            )}
          >
            {currentLatency} ms
          </div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
          <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase text-slate-400">
            <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
            Error / Drop Rate
          </div>
          <div
            className={cn(
              'mt-1 font-mono text-xl font-semibold',
              Number(currentError) > 2 ? 'text-rose-400' : 'text-slate-100',
            )}
          >
            {currentError}%
          </div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
          <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase text-slate-400">
            <Zap className="h-3.5 w-3.5 text-violet-400" />
            System Behavior
          </div>
          <div className="mt-1 text-xs leading-snug text-slate-300">
            {mode.metrics.throughputNote}
          </div>
        </div>
      </div>

      {/* Animated Lanes Canvas */}
      <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
        <div className="grid gap-3 md:grid-cols-3">
          {mode.lanes.map((lane) => {
            const isSource = currentStep?.fromLane === lane.id;
            const isTarget = currentStep?.toLane === lane.id;
            return (
              <div
                key={lane.id}
                className={cn(
                  'relative flex min-h-28 flex-col justify-between rounded-xl border p-3.5 transition-all',
                  LANE_COLORS[lane.color] ?? LANE_COLORS.slate,
                  (isSource || isTarget) && 'ring-2 ring-sky-400/50',
                  isTarget && isFailingStep && 'ring-rose-500/70',
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold">{lane.label}</span>
                  {isSource && (
                    <span className="rounded bg-slate-950/60 px-1.5 py-0.5 font-mono text-[10px]">
                      EMIT
                    </span>
                  )}
                  {isTarget && (
                    <span
                      className={cn(
                        'rounded px-1.5 py-0.5 font-mono text-[10px]',
                        isFailingStep
                          ? 'bg-rose-500/30 text-rose-100'
                          : 'bg-slate-950/60 text-slate-200',
                      )}
                    >
                      {isFailingStep ? 'BLOCKED / 429' : 'RECEIVE'}
                    </span>
                  )}
                </div>

                <AnimatePresence mode="wait">
                  {isTarget && currentStep && (
                    <motion.div
                      key={`${mode.id}-${stepIndex}`}
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className={cn(
                        'mt-3 rounded-lg border px-2.5 py-2 font-mono text-xs shadow-sm',
                        isFailingStep
                          ? 'border-rose-400/60 bg-rose-950/90 text-rose-200'
                          : 'border-slate-700 bg-slate-900/95 text-slate-100',
                      )}
                    >
                      {currentStep.packetLabel}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Step Sequence Bar */}
        <div className="mt-4 space-y-2 border-t border-slate-800/80 pt-4">
          <div className="flex flex-wrap gap-1.5">
            {mode.steps.map((s, idx) => (
              <button
                key={`${s.packetLabel}-${idx}`}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStepIndex(idx);
                }}
                className={cn(
                  'rounded-md border px-2.5 py-1 font-mono text-[11px] transition',
                  idx === stepIndex
                    ? 'border-sky-500/60 bg-sky-500/15 text-sky-200'
                    : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200',
                )}
              >
                {idx + 1}. {s.packetLabel}
              </button>
            ))}
          </div>
          {currentStep && (
            <p className="rounded-lg bg-slate-900/70 px-3 py-2 text-sm text-slate-200">
              <span className="mr-2 font-mono text-xs text-sky-400">
                STEP {stepIndex + 1}/{mode.steps.length}:
              </span>
              {currentStep.annotation}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
