'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ALL_TOPICS } from '@/data/topics';
import { TrackBadge, PriorityBadge } from '@/components/ui/Badge';
import { useProgress } from '@/hooks/useProgress';

export function CommandSearch({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const { isMastered } = useProgress();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_TOPICS.slice(0, 8);
    return ALL_TOPICS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.section.toLowerCase().includes(q) ||
        t.slug.toLowerCase().includes(q) ||
        t.engine.toLowerCase().includes(q),
    ).slice(0, 10);
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/80 px-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics, engines, gotchas (e.g. N+1, Event Loop, Docker, PKCE)..."
            className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              No matching topics found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((topic) => (
                <li key={topic.slug}>
                  <button
                    type="button"
                    onClick={() => {
                      router.push(`/tracks/${topic.track}/${topic.slug}`);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-800/80"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <TrackBadge trackId={topic.track} />
                        <PriorityBadge priority={topic.priority} />
                        {isMastered(topic.slug) && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400">
                            <CheckCircle2 className="h-3 w-3" />
                            Mastered
                          </span>
                        )}
                      </div>
                      <p className="mt-1 truncate text-sm font-medium text-slate-100">
                        {topic.title}
                      </p>
                      <p className="truncate text-xs text-slate-400">{topic.section}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-500" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-800 bg-slate-950/60 px-4 py-2 font-mono text-[11px] text-slate-500">
          <span>{ALL_TOPICS.length} interactive topics indexed</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
