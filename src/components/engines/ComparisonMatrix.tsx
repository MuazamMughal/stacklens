'use client';

import { useState } from 'react';
import { Scale, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/cn';
import { CodeBlock } from '@/components/ui/CodeBlock';
import type { ComparisonMatrixPayload } from '@/types/curriculum';

export function ComparisonMatrix({ payload }: { payload: ComparisonMatrixPayload }) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const scenario = payload.scenarios[scenarioIdx] ?? payload.scenarios[0];

  return (
    <div className="space-y-5">
      {/* Scenario Selector */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 p-3">
        <span className="mr-1 font-mono text-xs text-slate-400">Scenario:</span>
        {payload.scenarios.map((sc, idx) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => setScenarioIdx(idx)}
            className={cn(
              'rounded-lg border px-3 py-1.5 text-xs font-medium transition',
              idx === scenarioIdx
                ? 'border-violet-500/50 bg-violet-500/15 text-violet-200'
                : 'border-slate-800 bg-slate-950/70 text-slate-400 hover:text-slate-200',
            )}
          >
            {sc.label}
          </button>
        ))}
      </div>

      {/* Verdict Banner */}
      {scenario && (
        <>
          <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <Scale className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" />
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Architectural Verdict
                </div>
                <p className="mt-1 text-sm text-slate-200">{scenario.verdict}</p>
              </div>
            </div>
            <div className="shrink-0">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {scenario.winner === 'left'
                  ? payload.leftTitle
                  : scenario.winner === 'right'
                    ? payload.rightTitle
                    : 'Trade-off Dependent'}
              </span>
            </div>
          </div>

          {/* Criteria Table */}
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950/70">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 bg-slate-900/80 font-mono text-xs text-slate-400">
                <tr>
                  <th className="px-4 py-3">Dimension</th>
                  <th className="px-4 py-3 text-sky-300">{payload.leftTitle}</th>
                  <th className="px-4 py-3 text-rose-300">{payload.rightTitle}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {scenario.criteria.map((row) => (
                  <tr key={row.dimension} className="hover:bg-slate-900/40">
                    <td className="px-4 py-3 font-medium text-slate-200">{row.dimension}</td>
                    <td className="px-4 py-3 text-slate-300">{row.leftValue}</td>
                    <td className="px-4 py-3 text-slate-300">{row.rightValue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Optional Side-by-Side Code */}
          {(scenario.leftCode || scenario.rightCode) && (
            <div className="grid gap-4 lg:grid-cols-2">
              {scenario.leftCode && <CodeBlock snippet={scenario.leftCode} />}
              {scenario.rightCode && <CodeBlock snippet={scenario.rightCode} />}
            </div>
          )}
        </>
      )}
    </div>
  );
}
