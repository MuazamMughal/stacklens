'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, CheckCircle2, XCircle, ArrowRight, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/cn';

interface DiagnosticQuestion {
  id: string;
  scenario: string;
  options: string[];
  correctIdx: number;
  explanation: string;
  recommendedTopic: { title: string; href: string };
}

const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'q1',
    scenario:
      'Your Express API suddenly times out on `/healthz` whenever one user hits `/api/reports/export` (which synchronously loops over 300,000 rows to build CSV). Why?',
    options: [
      'MongoDB locks the entire database during reads',
      'The synchronous JS loop blocks Node’s single main Event Loop thread',
      'Express routes run sequentially on a single HTTP socket',
    ],
    correctIdx: 1,
    explanation:
      'Synchronous CPU work on Node’s main thread stops the Event Loop from ticking, stalling every other incoming request including `/healthz`.',
    recommendedTopic: {
      title: 'Non-Blocking I/O & What Blocks the Event Loop',
      href: '/tracks/mern/node-nonblocking-event-loop-blocking',
    },
  },
  {
    id: 'q2',
    scenario:
      'A Laravel endpoint returns 50 orders in 12ms locally, but takes 1.6 seconds in staging with 150 SQL queries logged. What is the fastest structural fix?',
    options: [
      'Increase `pm.max_children` in PHP-FPM',
      'Add `with(["customer:id,name"])` + `withCount("items")` and enable `Model::preventLazyLoading()`',
      'Switch from MySQL to MongoDB',
    ],
    correctIdx: 1,
    explanation:
      'Classic N+1 lazy loading inside an API Resource loop. Eager loading batches foreign keys into `WHERE IN` and `preventLazyLoading()` catches regressions in dev.',
    recommendedTopic: {
      title: 'N+1 Query Problem (with(), load(), preventLazyLoading())',
      href: '/tracks/laravel-vue/laravel-n-plus-one-eager-loading',
    },
  },
  {
    id: 'q3',
    scenario:
      'Your Fixed Window rate limiter (`100 req/min`) lets 200 requests hit the origin in 2 seconds around `12:00:59 -> 12:01:01`. Which upgrade fixes both boundary spikes and distributed race conditions?',
    options: [
      'Sliding Window Counter / Token Bucket executed via atomic Redis Lua script',
      'Storing request counts in Node/PHP process memory',
      'Using `GET` followed by `INCR` in Redis',
    ],
    correctIdx: 0,
    explanation:
      'Fixed windows double-allow across minute boundaries, and separate GET+INCR suffers TOCTOU races across multiple containers.',
    recommendedTopic: {
      title: 'Rate Limiting & Throttling Algorithms',
      href: '/tracks/system-design/rate-limiting-algorithms',
    },
  },
  {
    id: 'q4',
    scenario:
      'Your Dockerized Node/Laravel app image is 1.35 GB and contains `.env` and `git` history inside `docker history`. What two fixes solve this?',
    options: [
      'Use `npm run build` inside `CMD` and run as `root`',
      'Multi-stage Dockerfile (`builder` -> slim runtime `USER`) + `.dockerignore`',
      'Switch from `COPY` to `ADD`',
    ],
    correctIdx: 1,
    explanation:
      'Multi-stage builds discard compilers/devDependencies, and `.dockerignore` prevents `.env`, `.git`, and host `node_modules` from entering build layers.',
    recommendedTopic: {
      title: 'Multi-Stage Dockerfiles',
      href: '/tracks/devops/docker-multistage-builds',
    },
  },
];

export default function ReadinessPage() {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = DIAGNOSTIC_QUESTIONS.filter(
    (q) => answers[q.id] === q.correctIdx,
  ).length;

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-xs text-violet-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            3–4 YoE Production Diagnostic
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Seniority Readiness Check
          </h1>
          <p className="text-sm text-slate-400">
            Test your production debugging instincts. Missed questions link straight to the matching interactive visual lab.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2 font-mono text-xs text-slate-200">
            Score:{' '}
            <span className="font-semibold text-emerald-400">
              {correctCount}/{DIAGNOSTIC_QUESTIONS.length}
            </span>{' '}
            ({answeredCount} answered)
          </div>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-slate-400 hover:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="space-y-5">
        {DIAGNOSTIC_QUESTIONS.map((q, qIdx) => {
          const picked = answers[q.id];
          const hasPicked = picked !== undefined;
          const isCorrect = picked === q.correctIdx;

          return (
            <div
              key={q.id}
              className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
            >
              <div className="font-mono text-xs text-slate-400">
                Scenario {qIdx + 1} of {DIAGNOSTIC_QUESTIONS.length}
              </div>
              <h2 className="text-base font-semibold leading-relaxed text-white">
                {q.scenario}
              </h2>

              <div className="space-y-2">
                {q.options.map((opt, idx) => {
                  const selected = picked === idx;
                  const rightOption = idx === q.correctIdx;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                      className={cn(
                        'flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition',
                        !hasPicked &&
                          'border-slate-800 bg-slate-950/80 text-slate-200 hover:border-slate-700',
                        hasPicked &&
                          rightOption &&
                          'border-emerald-500/50 bg-emerald-500/15 text-emerald-100',
                        hasPicked &&
                          selected &&
                          !rightOption &&
                          'border-rose-500/50 bg-rose-500/15 text-rose-100',
                        hasPicked &&
                          !selected &&
                          !rightOption &&
                          'border-slate-800/60 bg-slate-950/40 text-slate-500',
                      )}
                    >
                      <span>{opt}</span>
                      {hasPicked && rightOption && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      )}
                      {hasPicked && selected && !rightOption && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasPicked && (
                <div
                  className={cn(
                    'flex flex-col justify-between gap-3 rounded-xl border p-4 sm:flex-row sm:items-center',
                    isCorrect
                      ? 'border-emerald-500/30 bg-emerald-950/20 text-emerald-100'
                      : 'border-amber-500/30 bg-amber-950/20 text-amber-100',
                  )}
                >
                  <p className="text-xs leading-relaxed">{q.explanation}</p>
                  <Link
                    href={q.recommendedTopic.href}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs text-sky-300 hover:text-sky-200"
                  >
                    Open Lab <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
