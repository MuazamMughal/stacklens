'use client';

import { useState } from 'react';
import { CheckSquare, Square, ChevronDown, MessageSquareCode } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { InterviewQuestion } from '@/types/curriculum';

export function InterviewPanel({
  checklist,
  questions,
}: {
  checklist: string[];
  questions: InterviewQuestion[];
}) {
  const [checked, setChecked] = useState<number[]>([]);
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleCheck = (idx: number) => {
    setChecked((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx],
    );
  };

  return (
    <div className="space-y-6">
      {/* Hands-On Verification Checklist */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-100">
            Hands-On 3–4 YoE Verification Checklist
          </h3>
          <span className="font-mono text-xs text-slate-400">
            {checked.length}/{checklist.length} verified
          </span>
        </div>
        <ul className="mt-3 space-y-2.5">
          {checklist.map((item, idx) => {
            const done = checked.includes(idx);
            return (
              <li key={item}>
                <button
                  type="button"
                  onClick={() => toggleCheck(idx)}
                  className={cn(
                    'flex w-full items-start gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm transition',
                    done
                      ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-100'
                      : 'border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700',
                  )}
                >
                  {done ? (
                    <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                  )}
                  <span>{item}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Interview Follow-Ups */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
          <MessageSquareCode className="h-4 w-4 text-violet-400" />
          Mid-to-Senior Interview Follow-Ups
        </div>
        {questions.map((q, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={q.question}
              className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950/80"
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition hover:bg-slate-900/70"
              >
                <span className="text-sm font-medium text-slate-100">{q.question}</span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 shrink-0 text-slate-400 transition-transform',
                    isOpen && 'rotate-180',
                  )}
                />
              </button>
              {isOpen && (
                <div className="space-y-3 border-t border-slate-800/80 bg-slate-900/40 px-4 py-3.5 text-sm">
                  <div className="rounded-lg border border-violet-500/25 bg-violet-500/10 px-3 py-2 text-xs text-violet-200">
                    <span className="font-mono font-semibold uppercase">
                      Signal Interviewers Look For:{' '}
                    </span>
                    {q.whatInterviewersLookFor}
                  </div>
                  <p className="leading-relaxed text-slate-300">{q.modelAnswer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
