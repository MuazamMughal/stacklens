'use client';

import { useState } from 'react';
import { Check, Copy, FileCode2 } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { CodeSnippet } from '@/types/curriculum';

interface CodeBlockProps {
  snippet: CodeSnippet;
  highlightedHtml?: string;
  tone?: 'default' | 'danger' | 'success';
  className?: string;
}

export function CodeBlock({
  snippet,
  highlightedHtml,
  tone = 'default',
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border bg-slate-950/95 text-sm',
        tone === 'danger' && 'border-rose-500/35',
        tone === 'success' && 'border-emerald-500/35',
        tone === 'default' && 'border-slate-800',
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-slate-800/90 bg-slate-900/70 px-3.5 py-2">
        <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
          <FileCode2 className="h-3.5 w-3.5 text-slate-500" />
          <span>{snippet.filename ?? `snippet.${snippet.language}`}</span>
          <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] uppercase text-slate-400">
            {snippet.language}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-slate-800/70 px-2 py-1 font-mono text-[11px] text-slate-300 transition hover:border-slate-600 hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-400" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              Copy
            </>
          )}
        </button>
      </div>

      {highlightedHtml ? (
        <div
          className="shiki-container overflow-x-auto p-4 font-mono text-xs leading-relaxed [&>pre]:!bg-transparent [&>pre]:!p-0"
          dangerouslySetInnerHTML={{ __html: highlightedHtml }}
        />
      ) : (
        <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-200">
          <code>{snippet.code.trim()}</code>
        </pre>
      )}
    </div>
  );
}
