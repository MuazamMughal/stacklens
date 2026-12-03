import { cn } from '@/lib/cn';
import type { PriorityLevel, TrackId, VisualEngineType } from '@/types/curriculum';
import { TRACK_MAP, TRACK_STYLES } from '@/data/tracks';

const PRIORITY_STYLES: Record<PriorityLevel, string> = {
  'Core Must-Know': 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
  'Production Gotcha': 'bg-amber-500/10 text-amber-300 border-amber-500/35',
  'Senior Edge': 'bg-fuchsia-500/10 text-fuchsia-300 border-fuchsia-500/30',
};

export function PriorityBadge({
  priority,
  className,
}: {
  priority: PriorityLevel;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        PRIORITY_STYLES[priority],
        className,
      )}
    >
      <span
        className={cn(
          'h-1.5 w-1.5 rounded-full',
          priority === 'Core Must-Know' && 'bg-cyan-400',
          priority === 'Production Gotcha' && 'bg-amber-400',
          priority === 'Senior Edge' && 'bg-fuchsia-400',
        )}
      />
      {priority}
    </span>
  );
}

export function TrackBadge({
  trackId,
  className,
}: {
  trackId: TrackId;
  className?: string;
}) {
  const track = TRACK_MAP[trackId];
  const style = TRACK_STYLES[track.accent];
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium',
        style.badge,
        className,
      )}
    >
      {track.shortTitle}
    </span>
  );
}

export function EngineBadge({
  engine,
  className,
}: {
  engine: VisualEngineType;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border border-slate-700/80 bg-slate-800/70 px-2 py-0.5 font-mono text-[11px] text-slate-300',
        className,
      )}
    >
      {engine}
    </span>
  );
}
