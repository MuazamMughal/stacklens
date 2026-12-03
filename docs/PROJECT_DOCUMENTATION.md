# Project Documentation — StackLens (3–4 YoE Visual Engineering Platform)

> **Companion Document:** [CURRICULUM_TOPICS.md](./CURRICULUM_TOPICS.md) (Master list of all 101 topics, slugs, priorities, and visual engine mappings)

---

## 1. Product Overview

### 1.1 Vision
Build a fast, zero-friction **interactive visual engineering platform** in **Next.js + Tailwind CSS** that helps **MERN** and **Laravel + Vue.js** engineers bridge the **3–4 years of experience (mid-to-senior)** gap—covering stack internals, System Design, and DevOps through **interactive simulations, production failure scenarios, and side-by-side stack comparisons** instead of static walls of text.

### 1.2 Target Audience
1. **Mid-level engineers (2–4 YoE)** preparing for senior-leaning technical interviews or production ownership.
2. **Cross-stack developers** moving between **MERN** and **Laravel + Vue.js** who already understand syntax and want architectural equivalents.
3. **Self-taught / bootcamp grads** who know CRUD and want to visually understand event loops, database indexes, queues, caching failure modes, Docker multi-stage builds, and CI/CD.

### 1.3 Core Differentiators
- **5 Reusable Interactive Visual Engines** powering all **101 topics** (no static diagram dumps).
- **3–4 YoE Production Lens:** Every topic includes *how it breaks in production* and *how to fix it*.
- **MERN ↔ Laravel+Vue Rosetta Stone:** Direct architectural mapping between Node/Express/MongoDB/React and PHP/Laravel/SQL/Vue.
- **Instant Hosting & Zero Backend Overhead:** Fully statically generated (SSG) in Next.js—deploys in seconds to Vercel, Cloudflare Pages, or Netlify with `localStorage` progress tracking.

### 1.4 Non-Goals for v1
- No user accounts, auth server, or paid database backend in v1.
- No live browser-hosted Docker/Kubernetes execution containers (simulated interactively in the browser instead).
- No bespoke one-off animation component per topic until the 5 reusable data-driven engines are complete.

---

## 2. Tech Stack & Hosting Strategy

| Layer | Choice | Why |
| :--- | :--- | :--- |
| **Framework** | **Next.js (App Router)** + **TypeScript** | `generateStaticParams()` pre-renders all 101 topic pages at build time for instant load times and SEO. |
| **Styling** | **Tailwind CSS v4** + `clsx` + `tailwind-merge` | Rapid dark-first workbench UI, consistent spacing/tokens, zero runtime CSS overhead. |
| **Motion & Visuals** | **Framer Motion** + **Custom Interactive SVG/HTML** | Smooth step-by-step packet/worker animations without heavy canvas lock-in. |
| **Architecture Graphs** | **`@xyflow/react`** (or lightweight SVG node graph) | Interactive pan/zoom/clickable node topologies for `ArchitectureMap` topics. |
| **Code Highlighting** | **Shiki** (build-time) | Zero-JS client syntax highlighting for JS/TS, PHP, SQL, Nginx, YAML, and Dockerfiles. |
| **Icons & Search** | **`lucide-react`** + client-side fuzzy filter (`Cmd+K`) | Crisp technical icons and instant search across all 101 topics. |
| **Persistence (v1)** | Browser `localStorage` + JSON Export/Import | Tracks mastered topics, bookmarks, and diagnostic scores with zero login friction. |
| **Hosting** | **Vercel** (recommended) or **Cloudflare Pages** | Free tier, automatic preview deployments per PR, global edge CDN. Supports `output: 'export'` if static-only hosting is desired. |

---

## 3. Information Architecture & Routes

| Route | Page | Purpose |
| :--- | :--- | :--- |
| `/` | **Home / Command Center** | Hero value prop, Track selector cards (MERN, Laravel+Vue, Shared, System Design, DevOps), progress summary, and quick entry into flagship interactive demos. |
| `/tracks` | **Master Explorer** | Filterable & searchable catalog of all **101 topics** by Track, Priority (`Core Must-Know`, `Production Gotcha`, `Senior Edge`), Visual Engine, and Mastery status. |
| `/tracks/[track]` | **Track Roadmap View** | Ordered sub-modules (A, B, C...) for a single track (`shared`, `mern`, `laravel-vue`, `system-design`, `devops`) with track completion meter. |
| `/tracks/[track]/[slug]` | **Interactive Concept Studio** | The core learning workspace for each topic (Interactive Visual Lab + Production Gotcha + Rosetta Stone + Hands-On & Interview Check). |
| `/compare` | **MERN ↔ Laravel+Vue Rosetta Stone** | Side-by-side architectural translation matrix (Queues, Auth, ORM/DB, Reactivity/Rendering, Caching, Deployment). |
| `/readiness` | **3–4 YoE Readiness Diagnostic** | Interactive scenario-based self-assessment (pick your stack, answer 15–20 production debugging/design questions, get weak-spot links back to specific topics). |

---

## 4. Core Page UX: Interactive Concept Studio (`/tracks/[track]/[slug]`)

Every topic page uses a consistent **two-zone engineering workbench layout**:

```text
+-----------------------------------------------------------------------+
| Top Bar: [Track Badge] > [Section] > [Topic]   [Cmd+K Search] [Done✓] |
+-----------------------------------------------------------------------+
| Topic Title + 1-line Seniority Summary                                |
| Badges: [Priority: Production Gotcha] [Engine: FlowSimulator] [~8min] |
+-----------------------------------------------------------------------+
| Tabs: [1. Visual Lab] [2. Prod Gotcha] [3. Stack Bridge] [4. Check]   |
+-----------------------------------------------------------------------+
|                                                                       |
|  ACTIVE TAB WORKSPACE                                                 |
|  - Tab 1 (Visual Lab): Interactive simulator/stepper/profiler/map     |
|    with live controls (Play/Step/Reset, Load Slider, Break Toggle)    |
|    + synchronized live explanation panel.                             |
|                                                                       |
|  - Tab 2 (Prod Gotcha): "How this breaks at 3–4 YoE"                  |
|    Symptom -> Root Cause -> Bad vs. Good Code Diff (Shiki)            |
|                                                                       |
|  - Tab 3 (Stack Bridge / Rosetta Stone):                              |
|    How MERN implements it vs. How Laravel + Vue implements it         |
|                                                                       |
|  - Tab 4 (Hands-On & Interview Check):                                |
|    - 3-point hands-on verification checklist ("Have you actually...")  |
|    - 2–3 mid/senior interview follow-up questions (click to reveal)   |
+-----------------------------------------------------------------------+
| Footer: [← Previous Topic]                        [Next Topic →]      |
+-----------------------------------------------------------------------+
```

---

## 5. The 5 Reusable Visual Engine Specifications

To ship **101 topics** sustainably, **every topic renders one of 5 data-driven React components** inside `src/components/engines/`:

| Engine | Count | Primary Interaction | Controls |
| :--- | :---: | :--- | :--- |
| **`FlowSimulator`** | **27** | Animated packets/jobs/requests moving across lanes or queues under configurable load/failure conditions. | `Traffic/Load Slider`, `Inject Failure` toggle, `Strategy Selector` (e.g., Token Bucket vs Sliding Window), live metrics bar (latency, drops, queue depth). |
| **`LifecycleStepper`** | **23** | Deterministic step-by-step execution timeline across call stacks, HTTP lifecycles, pipelines, or handshakes. | `Play / Pause`, `Step Forward / Back`, `Jump to Step`, live State Inspector drawer showing variables/headers/memory at the current step. |
| **`ComparisonMatrix`** | **20** | Interactive split-screen / mode-switcher comparing approaches, headers, rendering modes, or stacks. | `Mode Tabs / Toggle`, `Scenario Filter` (e.g., "High Read" vs "High Write"), highlighted trade-off badges & code snippets side-by-side. |
| **`ArchitectureMap`** | **16** | Clickable multi-node system diagram showing data flow paths, bottlenecks, and failure blast radius. | `Click Node` to inspect role & scaling limit, `Kill Node` toggle to simulate outage/failover, `Flow Path` selector (Read Path vs Write Path). |
| **`QueryProfiler`** | **15** | Code/query/Dockerfile editor view paired with live execution telemetry (`EXPLAIN` plan, query count, RAM, layer size). | `Before (Unoptimized)` vs `After (Optimized)` toggle, highlighted bottleneck rows (e.g., `COLLSCAN`, `N+1`, `1.2GB` layer), interactive parameter tweaks. |

---

## 6. Project Folder Structure

```text
stacklens/
├── public/
│   └── og/                          # Static fallback OG assets
├── src/
│   ├── app/
│   │   ├── layout.tsx               # Root layout, fonts (Inter + JetBrains Mono), Cmd+K modal
│   │   ├── page.tsx                 # Landing & Track Selector
│   │   ├── sitemap.ts               # Auto-generated sitemap for all 101 routes
│   │   ├── tracks/
│   │   │   ├── page.tsx             # Master 101-topic Explorer with filters
│   │   │   └── [track]/
│   │   │       ├── page.tsx         # Track Roadmap page
│   │   │       └── [slug]/
│   │   │           └── page.tsx     # Interactive Concept Studio (SSG)
│   │   ├── compare/
│   │   │   └── page.tsx             # MERN <-> Laravel+Vue Rosetta Stone
│   │   └── readiness/
│   │       └── page.tsx             # 3-4 YoE Readiness Diagnostic Quiz
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── CommandSearch.tsx    # Cmd+K instant topic search
│   │   │   └── TrackBadge.tsx
│   │   ├── studio/
│   │   │   ├── ConceptStudio.tsx    # 4-tab container + progress toggle
│   │   │   ├── GotchaPanel.tsx      # Bad vs Good code diff + incident card
│   │   │   ├── RosettaPanel.tsx     # MERN vs Laravel+Vue bridge
│   │   │   └── InterviewPanel.tsx   # Hands-on checklist + accordion Q&A
│   │   ├── engines/
│   │   │   ├── EngineRenderer.tsx   # Switch router for the 5 visual engines
│   │   │   ├── FlowSimulator.tsx
│   │   │   ├── LifecycleStepper.tsx
│   │   │   ├── ComparisonMatrix.tsx
│   │   │   ├── ArchitectureMap.tsx
│   │   │   └── QueryProfiler.tsx
│   │   └── ui/                      # Reusable Tailwind primitives (Badge, Tabs, CodeBlock)
│   ├── data/
│   │   ├── tracks.ts                # Metadata for the 5 tracks
│   │   ├── rosetta.ts               # Architectural mapping table for /compare
│   │   ├── diagnostics.ts           # Scenario quiz bank for /readiness
│   │   └── topics/
│   │       ├── index.ts             # Combined registry + lookup helpers
│   │       ├── shared.ts            # 11 topics
│   │       ├── mern.ts              # 22 topics
│   │       ├── laravel-vue.ts       # 22 topics
│   │       ├── system-design.ts     # 25 topics
│   │       └── devops.ts            # 21 topics
│   ├── hooks/
│   │   └── useProgress.ts           # localStorage mastery, bookmarks & quiz state
│   ├── lib/
│   │   ├── highlight.ts             # Build-time Shiki code highlighter helper
│   │   └── cn.ts                    # Tailwind class merge helper
│   └── types/
│       └── curriculum.ts            # Strict TypeScript schema for tracks & engines
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 7. TypeScript Data Schema (`src/types/curriculum.ts`)

Using a **strict discriminated union** for `VisualPayload` ensures TypeScript catches any missing step, node, or metric across all 101 topics at build time:

```ts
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
  language: 'ts' | 'js' | 'php' | 'sql' | 'yaml' | 'nginx' | 'bash' | 'json';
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
    lanes: Array<{ id: string; label: string; color: string }>;
    defaultRps: number;
    failureLabel?: string;
    metrics: {
      latencyMs: [number, number]; // [normal, underFailure]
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
  actors: string[]; // e.g. ['Client', 'Nginx', 'PHP-FPM / Laravel', 'PostgreSQL']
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
    x: number; // percentage 0-100 on responsive canvas
    y: number; // percentage 0-100 on responsive canvas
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
    label: string; // e.g., "Before: N+1 Lazy Loading" | "After: Eager with()"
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

/* ---------- Master Topic Definition ---------- */

export interface TopicDefinition {
  id: number;
  slug: string;
  track: TrackId;
  section: string;
  title: string;
  summary: string; // 1-2 line 3-4 YoE mental model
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
```

---

## 8. Design System & Tailwind Conventions

- **Theme:** Dark-first engineering IDE palette (`bg-slate-950` canvas, `bg-slate-900/80` cards, `border-slate-800` hairline borders, `text-slate-100` primary, `text-slate-400` secondary). Optional light mode toggle via Tailwind `dark:` class.
- **Typography:** `Inter` (UI & explanations) + `JetBrains Mono` (slugs, headers, SQL plans, telemetry metrics).
- **Track Accent Palette:**
  - `shared`: **Sky** (`sky-400` / `sky-500/10`)
  - `mern`: **Emerald** (`emerald-400` / `emerald-500/10`)
  - `laravel-vue`: **Rose** (`rose-400` / `rose-500/10`)
  - `system-design`: **Violet** (`violet-400` / `violet-500/10`)
  - `devops`: **Amber** (`amber-400` / `amber-500/10`)
- **Priority Badges:**
  - `Core Must-Know`: Blue/Cyan outline
  - `Production Gotcha`: Amber/Orange warning pulse
  - `Senior Edge`: Purple/Fuchsia badge

---

## 9. Phased Delivery Roadmap

### Phase 0 — App Shell & Registry (Days 1–2)
- Initialize Next.js (App Router, TypeScript, Tailwind CSS) project.
- Implement `curriculum.ts` types, `tracks.ts`, `useProgress.ts` (`localStorage`), `CommandSearch.tsx` (`Cmd+K`), and `/tracks` filterable explorer.
- Set up build-time Shiki highlighting and Vercel deployment pipeline.

### Phase 1 — Build the 5 Engines + Flagship 15-Topic MVP (Weeks 1–2)
Build and polish all 5 visual engines using **3 high-impact topics per engine (15 total)**:
1. **FlowSimulator (3):** `js-event-loop-queues` / `node-nonblocking-event-loop-blocking`, `rate-limiting-algorithms`, `cache-failure-modes`.
2. **LifecycleStepper (3):** `laravel-request-lifecycle`, `oauth2-oidc-pkce`, `zero-downtime-deployments`.
3. **QueryProfiler (3):** `laravel-n-plus-one-eager-loading`, `mongodb-indexing-esr-rule`, `docker-multistage-builds`.
4. **ComparisonMatrix (3):** `nextjs-rendering-modes-rsc`, `laravel-sanctum-vs-passport`, `queues-vs-event-streaming-kafka`.
5. **ArchitectureMap (3):** `blueprint-realtime-chat`, `docker-compose-fullstack`, `laravel-reverb-echo-broadcasting`.
- **Ship & Share MVP** publicly to validate UX and gather feedback.

### Phase 2 — Complete Core, System Design & DevOps (Weeks 3–4)
- Author remaining topics for **Track 1 (11 total)**, **Track 4 (25 total)**, and **Track 5 (21 total)**.
- Launch `/readiness` diagnostic quiz for System Design & DevOps scenarios.

### Phase 3 — Complete MERN & Laravel+Vue + Rosetta Stone (Weeks 5–6)
- Author remaining topics for **Track 2 (22 total)** and **Track 3 (22 total)**.
- Launch `/compare` (full MERN ↔ Laravel+Vue architectural translation matrix).

### Phase 4 — Post-Launch Polish (Optional)
- Dynamic OpenGraph share cards (`@vercel/og`) per topic.
- Downloadable companion GitHub starter lab repo (`docker-compose` playgrounds for N+1, BullMQ, Redis Cache Stampede, Nginx).
- Optional lightweight Supabase/GitHub OAuth sync *only* if users request cross-device progress.

---

## 10. Content Quality Checklist (Per Topic)
Before marking any of the 101 topics "Done", verify:
- [ ] **No beginner fluff:** Assumes the reader already knows basic syntax and CRUD.
- [ ] **Interactive visual actually changes state:** Controls visibly alter packets, query plans, steps, or failure states.
- [ ] **Real production code:** Gotcha snippets compile mentally and reflect real Mongoose/Express/React/Laravel/Vue/Nginx/Docker configs.
- [ ] **Actionable hands-on check:** Checklist items are verifiable things an engineer can run/inspect (`EXPLAIN`, `docker history`, Chrome DevTools Performance tab, `preventLazyLoading()`).
