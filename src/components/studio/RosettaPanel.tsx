'use client';

import { GitCompare } from 'lucide-react';
import { CodeBlock } from '@/components/ui/CodeBlock';
import type { StackBridge } from '@/types/curriculum';

export function RosettaPanel({ bridge }: { bridge?: StackBridge }) {
  if (!bridge) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-8 text-center text-sm text-slate-400">
        This concept applies uniformly at the infrastructure/protocol layer across both MERN and Laravel + Vue stacks.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-sm text-slate-300">
        <GitCompare className="h-4 w-4 text-sky-400" />
        <span>How the exact same architectural problem maps across both stacks:</span>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-emerald-500/30 bg-emerald-950/10 p-5">
          <div className="flex items-center justify-between">
            <span className="rounded-md border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-300">
              MERN Stack
            </span>
          </div>
          <h4 className="text-base font-semibold text-slate-100">
            {bridge.mern.toolOrPattern}
          </h4>
          <p className="text-sm leading-relaxed text-slate-300">{bridge.mern.summary}</p>
          {bridge.mern.snippet && <CodeBlock snippet={bridge.mern.snippet} />}
        </div>

        <div className="space-y-3 rounded-xl border border-rose-500/30 bg-rose-950/10 p-5">
          <div className="flex items-center justify-between">
            <span className="rounded-md border border-rose-500/40 bg-rose-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-rose-300">
              Laravel + Vue.js
            </span>
          </div>
          <h4 className="text-base font-semibold text-slate-100">
            {bridge.laravelVue.toolOrPattern}
          </h4>
          <p className="text-sm leading-relaxed text-slate-300">
            {bridge.laravelVue.summary}
          </p>
          {bridge.laravelVue.snippet && <CodeBlock snippet={bridge.laravelVue.snippet} />}
        </div>
      </div>
    </div>
  );
}
