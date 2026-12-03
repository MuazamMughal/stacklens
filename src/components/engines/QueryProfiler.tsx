'use client';

import { useState } from 'react';
import { Gauge, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/cn';
import { CodeBlock } from '@/components/ui/CodeBlock';
import type { QueryProfilerPayload } from '@/types/curriculum';

export function QueryProfiler({ payload }: { payload: QueryProfilerPayload }) {
  const [variantIdx, setVariantIdx] = useState(0);
  const variant = payload.variants[variantIdx] ?? payload.variants[0];

  if (!variant) return null;

  return (
    <div className="space-y-5">
      {/* Variant Switcher */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 p-3">
        {payload.variants.map((v, idx) => (
          <button
            key={v.id}
            type="button"
            onClick={() => setVariantIdx(idx)}
            className={cn(
              'inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition',
              idx === variantIdx
                ? v.status === 'slow'
                  ? 'border-rose-500/50 bg-rose-500/15 text-rose-200'
                  : 'border-emerald-500/50 bg-emerald-500/15 text-emerald-200'
                : 'border-slate-800 bg-slate-950/70 text-slate-400 hover:text-slate-200',
            )}
          >
            {v.status === 'slow' ? (
              <AlertTriangle className="h-3.5 w-3.5 text-rose-400" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            )}
            {v.label}
          </button>
        ))}
      </div>

      {/* Telemetry Metrics Strip */}
      <div className="grid gap-3 sm:grid-cols-3">
        {variant.metrics.map((m) => (
          <div
            key={m.label}
            className={cn(
              'rounded-xl border p-3.5',
              m.bad
                ? 'border-rose-500/35 bg-rose-950/20'
                : 'border-emerald-500/30 bg-emerald-950/15',
            )}
          >
            <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase text-slate-400">
              <Gauge className="h-3.5 w-3.5" />
              {m.label}
            </div>
            <div
              className={cn(
                'mt-1 font-mono text-lg font-semibold',
                m.bad ? 'text-rose-300' : 'text-emerald-300',
              )}
            >
              {m.value}
            </div>
          </div>
        ))}
      </div>

      {/* Code + Execution Plan / Layer Breakdown */}
      <div className="grid gap-4 lg:grid-cols-2">
        <CodeBlock
          snippet={variant.code}
          tone={variant.status === 'slow' ? 'danger' : 'success'}
        />

        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
          <div className="border-b border-slate-800 bg-slate-900/70 px-4 py-2.5 font-mono text-xs font-semibold text-slate-300">
            Execution Plan / Cost Breakdown
          </div>
          <div className="divide-y divide-slate-800/80">
            {variant.planRows.map((row, idx) => (
              <div
                key={`${row.stage}-${idx}`}
                className={cn(
                  'px-4 py-3',
                  row.highlight === 'danger' && 'bg-rose-500/10',
                  row.highlight === 'success' && 'bg-emerald-500/10',
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-slate-100">
                    {row.stage}
                  </span>
                  <span
                    className={cn(
                      'rounded px-2 py-0.5 font-mono text-[11px]',
                      row.highlight === 'danger'
                        ? 'bg-rose-500/20 text-rose-300'
                        : row.highlight === 'success'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-slate-800 text-slate-300',
                    )}
                  >
                    {row.costNote}
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs text-slate-400">{row.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Explanation */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 text-sm leading-relaxed text-slate-200">
        {variant.explanation}
      </div>
    </div>
  );
}
