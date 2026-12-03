export type TrackId =
  | 'shared'
  | 'mern'
  | 'laravel-vue'
  | 'system-design'
  | 'devops';

export type PriorityLevel =
  | 'Core Must-Know'
  | 'Production Gotcha'
  | 'Senior Edge';

export type VisualEngineType =
  | 'FlowSimulator'
  | 'LifecycleStepper'
  | 'ComparisonMatrix'
  | 'ArchitectureMap'
  | 'QueryProfiler';

export interface CodeSnippet {
  language: 'ts' | 'js' | 'php' | 'sql' | 'yaml' | 'nginx' | 'bash' | 'json' | 'dockerfile';
  filename?: string;
  code: string;
}

export interface ProductionGotcha {
  title: string;
  symptom: string;
  rootCause: string;
  badCode: CodeSnippet;
  goodCode: CodeSnippet;
  takeaway: string;
}

export interface StackBridge {
  mern: {
    toolOrPattern: string;
    summary: string;
    snippet?: CodeSnippet;
  };
  laravelVue: {
    toolOrPattern: string;
    summary: string;
    snippet?: CodeSnippet;
  };
}

export interface InterviewQuestion {
  question: string;
  whatInterviewersLookFor: string;
  modelAnswer: string;
}

/* ---------- 5 Visual Engine Payloads ---------- */

export interface FlowSimulatorPayload {
  engine: 'FlowSimulator';
  modes: Array<{
    id: string;
    label: string;
    description: string;
    lanes: Array<{ id: string; label: string; color: 'sky' | 'emerald' | 'amber' | 'rose' | 'violet' | 'slate' }>;
    defaultRps: number;
    failureLabel?: string;
    metrics: {
      latencyMs: [number, number];
      errorRatePct: [number, number];
      throughputNote: string;
    };
    steps: Array<{
      fromLane: string;
      toLane: string;
      packetLabel: string;
      failsUnderStress?: boolean;
      annotation: string;
    }>;
  }>;
}

export interface LifecycleStepperPayload {
  engine: 'LifecycleStepper';
  actors: string[];
  steps: Array<{
    id: string;
    title: string;
    activeActor: string;
    description: string;
    codeHighlight?: CodeSnippet;
    stateSnapshot: Record<string, string | number | boolean>;
  }>;
}

export interface ComparisonMatrixPayload {
  engine: 'ComparisonMatrix';
  leftTitle: string;
  rightTitle: string;
  scenarios: Array<{
    id: string;
    label: string;
    winner: 'left' | 'right' | 'depends';
    verdict: string;
    criteria: Array<{
      dimension: string;
      leftValue: string;
      rightValue: string;
    }>;
    leftCode?: CodeSnippet;
    rightCode?: CodeSnippet;
  }>;
}

export interface ArchitectureMapPayload {
  engine: 'ArchitectureMap';
  nodes: Array<{
    id: string;
    label: string;
    role: string;
    x: number;
    y: number;
    scalingLimit: string;
    canFail?: boolean;
    failureImpact?: string;
  }>;
  edges: Array<{
    from: string;
    to: string;
    label: string;
    protocol?: string;
  }>;
  paths: Array<{
    id: string;
    label: string;
    nodeSequence: string[];
    explanation: string;
  }>;
}

export interface QueryProfilerPayload {
  engine: 'QueryProfiler';
  variants: Array<{
    id: string;
    label: string;
    status: 'slow' | 'optimized';
    code: CodeSnippet;
    metrics: Array<{ label: string; value: string; bad?: boolean }>;
    planRows: Array<{
      stage: string;
      detail: string;
      costNote: string;
      highlight?: 'danger' | 'success' | 'neutral';
    }>;
    explanation: string;
  }>;
}

export type VisualPayload =
  | FlowSimulatorPayload
  | LifecycleStepperPayload
  | ComparisonMatrixPayload
  | ArchitectureMapPayload
  | QueryProfilerPayload;

/* ---------- Track & Master Topic Definition ---------- */

export interface TrackMeta {
  id: TrackId;
  number: number;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  accent: 'sky' | 'emerald' | 'rose' | 'violet' | 'amber';
  targetTopicCount: number;
  sections: string[];
}

export interface TopicDefinition {
  id: number;
  slug: string;
  track: TrackId;
  section: string;
  title: string;
  summary: string;
  priority: PriorityLevel;
  engine: VisualEngineType;
  estimatedMinutes: number;
  visual: VisualPayload;
  gotcha: ProductionGotcha;
  stackBridge?: StackBridge;
  handsOnChecklist: string[];
  interviewQuestions: InterviewQuestion[];
  relatedSlugs: string[];
}
