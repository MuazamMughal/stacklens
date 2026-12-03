'use client';

import { useState } from 'react';
import { Server, AlertOctagon, Route } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { ArchitectureMapPayload } from '@/types/curriculum';

export function ArchitectureMap({ payload }: { payload: ArchitectureMapPayload }) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(payload.nodes[0]?.id ?? '');
  const [activePathId, setActivePathId] = useState<string>(payload.paths[0]?.id ?? '');
  const [failedNodes, setFailedNodes] = useState<string[]>([]);

  const selectedNode =
    payload.nodes.find((n) => n.id === selectedNodeId) ?? payload.nodes[0];
  const activePath =
    payload.paths.find((p) => p.id === activePathId) ?? payload.paths[0];

  const toggleNodeFailure = (id: string) => {
    setFailedNodes((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const pathHitsFailedNode = activePath?.nodeSequence.some((id) =>
    failedNodes.includes(id),
  );

  return (
    <div className="space-y-5">
      {/* Path Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
            <Route className="h-3.5 w-3.5 text-sky-400" />
            Flow Path:
          </span>
          {payload.paths.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActivePathId(p.id)}
              className={cn(
                'rounded-lg border px-3 py-1.5 text-xs font-medium transition',
                p.id === activePath?.id
                  ? 'border-sky-500/50 bg-sky-500/15 text-sky-200'
                  : 'border-slate-800 bg-slate-950/70 text-slate-400 hover:text-slate-200',
              )}
            >
              {p.label}
            </button>
          ))}
        </div>

        {failedNodes.length > 0 && (
          <button
            type="button"
            onClick={() => setFailedNodes([])}
            className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-300"
          >
            Restore All Nodes
          </button>
        )}
      </div>

      {/* Topology Canvas + Inspector */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="relative min-h-[340px] overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-4 lg:col-span-2">
          {/* Subtle grid backdrop */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgb(148 163 184 / 0.35) 1px, transparent 0)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* SVG Edges */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {payload.edges.map((edge, idx) => {
              const from = payload.nodes.find((n) => n.id === edge.from);
              const to = payload.nodes.find((n) => n.id === edge.to);
              if (!from || !to) return null;

              const inPath =
                activePath &&
                activePath.nodeSequence.includes(edge.from) &&
                activePath.nodeSequence.includes(edge.to);
              const broken =
                failedNodes.includes(edge.from) || failedNodes.includes(edge.to);

              return (
                <line
                  key={`${edge.from}-${edge.to}-${idx}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={broken ? '#f43f5e' : inPath ? '#38bdf8' : '#334155'}
                  strokeWidth={inPath ? '0.7' : '0.45'}
                  strokeDasharray={broken ? '1.5 1.5' : undefined}
                />
              );
            })}
          </svg>

          {/* Interactive Positioned Nodes */}
          {payload.nodes.map((node) => {
            const isSelected = selectedNode?.id === node.id;
            const isFailed = failedNodes.includes(node.id);
            const inActivePath = activePath?.nodeSequence.includes(node.id);

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedNodeId(node.id)}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className={cn(
                  'absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border px-3 py-2 text-left shadow-lg transition',
                  isFailed
                    ? 'border-rose-500 bg-rose-950/90 text-rose-100'
                    : isSelected
                      ? 'border-sky-400 bg-slate-900 text-white ring-2 ring-sky-400/40'
                      : inActivePath
                        ? 'border-sky-500/40 bg-slate-900/95 text-slate-100'
                        : 'border-slate-700 bg-slate-900/85 text-slate-300 hover:border-slate-500',
                )}
              >
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold whitespace-nowrap">
                  <Server
                    className={cn(
                      'h-3 w-3',
                      isFailed ? 'text-rose-400' : 'text-sky-400',
                    )}
                  />
                  {node.label}
                </div>
                {isFailed && (
                  <div className="mt-0.5 font-mono text-[9px] text-rose-300">
                    OFFLINE
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Node Inspector */}
        {selectedNode && (
          <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <div className="space-y-3">
              <div>
                <div className="font-mono text-[11px] uppercase text-sky-400">
                  Selected Component
                </div>
                <h4 className="mt-0.5 text-base font-semibold text-slate-100">
                  {selectedNode.label}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {selectedNode.role}
                </p>
              </div>

              <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3">
                <div className="font-mono text-[10px] uppercase text-slate-400">
                  Scaling Limit / Bottleneck
                </div>
                <p className="mt-1 text-xs text-amber-300">
                  {selectedNode.scalingLimit}
                </p>
              </div>

              {selectedNode.failureImpact && (
                <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3">
                  <div className="font-mono text-[10px] uppercase text-slate-400">
                    Failure Blast Radius
                  </div>
                  <p className="mt-1 text-xs text-slate-300">
                    {selectedNode.failureImpact}
                  </p>
                </div>
              )}
            </div>

            {selectedNode.canFail && (
              <button
                type="button"
                onClick={() => toggleNodeFailure(selectedNode.id)}
                className={cn(
                  'inline-flex w-full items-center justify-center gap-2 rounded-lg border px-3 py-2 font-mono text-xs font-medium transition',
                  failedNodes.includes(selectedNode.id)
                    ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200'
                    : 'border-rose-500/40 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25',
                )}
              >
                <AlertOctagon className="h-3.5 w-3.5" />
                {failedNodes.includes(selectedNode.id)
                  ? 'Recover This Node'
                  : 'Simulate Node Outage'}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Active Path Narrative */}
      {activePath && (
        <div
          className={cn(
            'rounded-xl border px-4 py-3 text-sm',
            pathHitsFailedNode
              ? 'border-rose-500/40 bg-rose-950/30 text-rose-200'
              : 'border-slate-800 bg-slate-900/60 text-slate-300',
          )}
        >
          <span className="mr-2 font-mono text-xs font-semibold text-sky-400">
            {activePath.nodeSequence.join(' → ')}:
          </span>
          {pathHitsFailedNode
            ? 'DEGRADED PATH — A node in this request path is offline. Inspect the failed node or switch to a redundant failover path.'
            : activePath.explanation}
        </div>
      )}
    </div>
  );
}
