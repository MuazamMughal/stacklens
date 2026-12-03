'use client';

import { AlertOctagon, Lightbulb, Flame } from 'lucide-react';
import { CodeBlock } from '@/components/ui/CodeBlock';
import type { ProductionGotcha } from '@/types/curriculum';

export function GotchaPanel({
  gotcha,
  badCodeHtml,
  goodCodeHtml,
}: {
  gotcha: ProductionGotcha;
  badCodeHtml?: string;
  goodCodeHtml?: string;
}) {
  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-amber-500/35 bg-amber-950/15 p-5">
        <div className="flex items-start gap-3">
          <AlertOctagon className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-amber-300">
              3–4 YoE Production Incident Pattern
            </div>
            <h3 className="mt-1 text-lg font-semibold text-slate-100">{gotcha.title}</h3>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3.5">
            <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-rose-400">
              <Flame className="h-3.5 w-3.5" />
              Symptom in Production
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{gotcha.symptom}</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3.5">
            <div className="font-mono text-xs font-semibold text-sky-400">Root Cause</div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{gotcha.rootCause}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-2">
          <div className="font-mono text-xs font-semibold text-rose-400">
            ❌ Anti-Pattern (Breaks Under Load)
          </div>
          <CodeBlock
            snippet={gotcha.badCode}
            highlightedHtml={badCodeHtml}
            tone="danger"
          />
        </div>
        <div className="space-y-2">
          <div className="font-mono text-xs font-semibold text-emerald-400">
            ✓ Production-Safe Fix
          </div>
          <CodeBlock
            snippet={gotcha.goodCode}
            highlightedHtml={goodCodeHtml}
            tone="success"
          />
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-950/15 p-4">
        <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
        <div>
          <div className="font-mono text-xs font-semibold uppercase text-emerald-300">
            Key Takeaway
          </div>
          <p className="mt-1 text-sm text-slate-200">{gotcha.takeaway}</p>
        </div>
      </div>
    </div>
  );
}
