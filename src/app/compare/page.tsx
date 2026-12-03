import Link from 'next/link';
import { GitCompare, ArrowRight } from 'lucide-react';

const ROSETTA_ROWS = [
  {
    category: 'Background Queues',
    mern: 'BullMQ + Redis (Node Worker process)',
    laravelVue: 'Laravel Queues + Horizon + Redis',
    note: 'Both support exponential backoff, job batching, rate-limited workers, and Dead-Letter Queues.',
    link: '/tracks/system-design/rate-limiting-algorithms',
  },
  {
    category: 'ORM & Query Tuning',
    mern: 'Mongoose `.lean()` / `.populate()` / ESR Compound Indexes',
    laravelVue: 'Eloquent `with()` / `withCount()` / `preventLazyLoading()`',
    note: 'Preventing N+1 queries and avoiding heavy ORM/ODM hydration on large exports.',
    link: '/tracks/laravel-vue/laravel-n-plus-one-eager-loading',
  },
  {
    category: 'Auth & Tokens',
    mern: 'Auth.js / Passport + JWT Rotation / HTTP-only Cookies',
    laravelVue: 'Laravel Sanctum (SPA Cookie) / Passport (OAuth2 + PKCE)',
    note: 'Stateful CSRF-protected cookies for first-party SPAs; PKCE + JWTs for third-party/mobile clients.',
    link: '/tracks/shared/oauth2-oidc-pkce',
  },
  {
    category: 'Concurrency Model',
    mern: 'Single-threaded Event Loop + `worker_threads` / Cluster',
    laravelVue: 'PHP-FPM Worker Pool (isolated per request) or Octane (Swoole)',
    note: 'Node blocks all users on sync CPU work; PHP-FPM isolates requests per process until `max_children` saturates.',
    link: '/tracks/mern/node-nonblocking-event-loop-blocking',
  },
  {
    category: 'Docker Production Image',
    mern: 'Multi-stage `node:22-alpine` + `.next/standalone` or `dist/`',
    laravelVue: '3-stage Composer + Vite build -> `php:8.3-fpm-alpine`',
    note: 'Keep build compilers and devDependencies out of runtime images; run as non-root `USER`.',
    link: '/tracks/devops/docker-multistage-builds',
  },
];

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono text-xs text-sky-300">
          <GitCompare className="h-3.5 w-3.5" />
          Cross-Stack Architectural Translation
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          MERN ↔ Laravel + Vue.js Rosetta Stone
        </h1>
        <p className="max-w-2xl text-sm text-slate-400">
          Already know one stack at a 3–4 YoE level? Map the exact production equivalents across the other ecosystem.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-800 bg-slate-950 font-mono text-xs text-slate-400">
              <tr>
                <th className="px-5 py-3.5">Layer</th>
                <th className="px-5 py-3.5 text-emerald-300">MERN Stack</th>
                <th className="px-5 py-3.5 text-rose-300">Laravel + Vue.js</th>
                <th className="px-5 py-3.5">3–4 YoE Key Insight</th>
                <th className="px-5 py-3.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {ROSETTA_ROWS.map((row) => (
                <tr key={row.category} className="hover:bg-slate-900/70">
                  <td className="px-5 py-4 font-semibold text-white">{row.category}</td>
                  <td className="px-5 py-4 text-slate-200">{row.mern}</td>
                  <td className="px-5 py-4 text-slate-200">{row.laravelVue}</td>
                  <td className="px-5 py-4 text-xs leading-relaxed text-slate-400">
                    {row.note}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      href={row.link}
                      className="inline-flex items-center gap-1 font-mono text-xs text-sky-400 hover:text-sky-300"
                    >
                      Lab <ArrowRight className="h-3 w-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
