'use client';

import type { VisualPayload } from '@/types/curriculum';
import { FlowSimulator } from './FlowSimulator';
import { LifecycleStepper } from './LifecycleStepper';
import { ComparisonMatrix } from './ComparisonMatrix';
import { ArchitectureMap } from './ArchitectureMap';
import { QueryProfiler } from './QueryProfiler';

export function EngineRenderer({ visual }: { visual: VisualPayload }) {
  switch (visual.engine) {
    case 'FlowSimulator':
      return <FlowSimulator payload={visual} />;
    case 'LifecycleStepper':
      return <LifecycleStepper payload={visual} />;
    case 'ComparisonMatrix':
      return <ComparisonMatrix payload={visual} />;
    case 'ArchitectureMap':
      return <ArchitectureMap payload={visual} />;
    case 'QueryProfiler':
      return <QueryProfiler payload={visual} />;
  }
}
