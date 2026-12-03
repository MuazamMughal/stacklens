# Development Phases & Execution Plan

> **References:** [PROJECT_DOCUMENTATION.md](./PROJECT_DOCUMENTATION.md) | [CURRICULUM_TOPICS.md](./CURRICULUM_TOPICS.md)

This plan breaks the entire build—from empty Next.js repo to all **101 interactive topics**, the **Rosetta Stone comparator**, and the **3–4 YoE Readiness Diagnostic**—into **6 structured phases** with exact files, topic batches, and verification gates.

---

## Phase Overview

| Phase | Focus | New Topics Shipped | Cumulative Topics | Target Window |
| :--- | :--- | :---: | :---: | :--- |
| **Phase 0** | Foundation, Schema, App Shell & Explorer | 0 (seed demo) | 0 | Days 1–2 |
| **Phase 1** | 5 Visual Engines + Flagship MVP Launch | **15** | **15** | Weeks 1–2 |
| **Phase 2** | Track 1 (Shared Core) + Track 4 (System Design) | **31** | **46** | Weeks 3–4 |
| **Phase 3** | Track 5 (DevOps) + Track 2 (MERN Stack) | **37** | **83** | Weeks 5–6 |
| **Phase 4** | Track 3 (Laravel+Vue) + `/compare` + `/readiness` | **18** | **101** | Weeks 7–8 |
| **Phase 5** | SEO, OG Cards, Perf Audit & Companion Labs | — | **101** | Week 9+ |

---

## Phase 0 — Foundation, Schema & App Shell (Days 1–2)

**Goal:** Establish a rock-solid Next.js + Tailwind CSS foundation with strict TypeScript contracts and zero-backend routing before building interactive visuals.

### Deliverables
1. **Project Initialization**
   - Scaffold Next.js (App Router, TypeScript, Tailwind CSS) and install `framer-motion`, `lucide-react`, `shiki`, `clsx`, `tailwind-merge`.
   - Configure `next.config.ts` and root typography (`Inter` + `JetBrains Mono`) in `src/app/layout.tsx`.
2. **Core Types & Track Metadata**
   - `src/types/curriculum.ts` — Complete `TopicDefinition` and `VisualPayload` discriminated union.
   - `src/data/tracks.ts` — Metadata, accent colors, descriptions, and module groupings for all 5 tracks.
   - `src/data/topics/index.ts` — Registry aggregator (`getAllTopics`, `getTopicsByTrack`, `getTopicBySlug`, `getAdjacentTopics`).
3. **Client State & Utilities**
   - `src/hooks/useProgress.ts` — `localStorage`-backed mastered slugs, bookmarks, and JSON export/import state.
   - `src/lib/highlight.ts` — Build-time Shiki highlighter helper.
   - `src/lib/cn.ts` — Class merge helper.
4. **Navigation & Core Pages**
   - `src/components/layout/Navbar.tsx` + `src/components/layout/CommandSearch.tsx` (`Cmd+K` instant modal).
   - `src/app/page.tsx` — Landing Command Center with Track Cards & overall progress bar.
   - `src/app/tracks/page.tsx` — Filterable Master Explorer (Track, Priority, Visual Engine, Status).
   - `src/app/tracks/[track]/page.tsx` — Ordered Track Roadmap view.

### Verification Gate
- `npm run build` and `tsc --noEmit` pass with zero errors.
- `Cmd+K` modal opens, filters, and closes cleanly with keyboard navigation.
- Track progress persists across browser refreshes via `localStorage`.

---

## Phase 1 — The 5 Visual Engines + Flagship 15-Topic MVP (Weeks 1–2)

**Goal:** Build all 5 reusable visual engines once, prove them against 15 high-impact topics (3 per engine), and deploy the live MVP to Vercel for early user validation.

### Sprint 1A: Concept Studio & Visual Engines
1. **Concept Studio Workspace**
   - `src/app/tracks/[track]/[slug]/page.tsx` with `generateStaticParams()` for full SSG.
   - `src/components/studio/ConceptStudio.tsx` — 4-tab layout (`Visual Lab`, `Prod Gotcha`, `Stack Bridge`, `Hands-On & Check`) + Mastery toggle + Prev/Next links.
   - `src/components/studio/GotchaPanel.tsx` — Symptom/Root Cause card + Bad vs Good Shiki diff.
   - `src/components/studio/RosettaPanel.tsx` — MERN vs Laravel+Vue comparison card.
   - `src/components/studio/InterviewPanel.tsx` — Interactive checklist + expandable Q&A accordion.
2. **The 5 Reusable Visual Engines (`src/components/engines/`)**
   - `EngineRenderer.tsx` — Type-safe switcher routing `TopicDefinition.visual` to the matching engine.
   - `FlowSimulator.tsx` — Lane animator, RPS/stress slider, failure injection toggle, live latency/error telemetry.
   - `LifecycleStepper.tsx` — Actor swimlanes, Play/Pause/Step controls, synchronized `stateSnapshot` inspector.
   - `ComparisonMatrix.tsx` — Scenario selector, split criteria table, side-by-side highlighted code.
   - `ArchitectureMap.tsx` — Interactive node-and-edge topology canvas, click-to-inspect node drawer, `Kill Node` failover toggle, Read/Write path highlighter.
   - `QueryProfiler.tsx` — Slow vs Optimized variant switcher, telemetry badges, highlighted execution plan table.

### Sprint 1B: Flagship 15 MVP Topics
| Track | Slugs Authored in Phase 1 | Engine Coverage |
| :--- | :--- | :--- |
| **Shared** (1) | `oauth2-oidc-pkce` | `LifecycleStepper` |
| **MERN** (3) | `node-nonblocking-event-loop-blocking`, `mongodb-indexing-esr-rule`, `nextjs-rendering-modes-rsc` | `FlowSimulator`, `QueryProfiler`, `ComparisonMatrix` |
| **Laravel+Vue** (4) | `laravel-request-lifecycle`, `laravel-n-plus-one-eager-loading`, `laravel-sanctum-vs-passport`, `laravel-reverb-echo-broadcasting` | `LifecycleStepper`, `QueryProfiler`, `ComparisonMatrix`, `ArchitectureMap` |
| **System Design** (4) | `rate-limiting-algorithms`, `cache-failure-modes`, `queues-vs-event-streaming-kafka`, `blueprint-realtime-chat` | `FlowSimulator` (×2), `ComparisonMatrix`, `ArchitectureMap` |
| **DevOps** (3) | `zero-downtime-deployments`, `docker-multistage-builds`, `docker-compose-fullstack` | `LifecycleStepper`, `QueryProfiler`, `ArchitectureMap` |

### Milestone Gate (MVP Launch)
- All 5 visual engines render cleanly on desktop and mobile viewports (no horizontal overflow).
- All 15 MVP pages statically pre-render (`next build`) and pass Lighthouse Accessibility/Best Practices ≥ 95.
- Deploy MVP to Vercel/Cloudflare Pages and share for initial feedback.

---

## Phase 2 — Track 1 (Shared Core) & Track 4 (System Design) (Weeks 3–4)

**Goal:** Reach **46 total topics** by completing the entire Shared Web/Security track and the entire System Design track.

### Batch 2A: Complete Track 1 (`src/data/topics/shared.ts` — +10 topics, 11/11 complete)
- **HTTP & Browser:** `http-versions-multiplexing`, `browser-rendering-pipeline`, `cors-csrf-xss-samesite`, `csp-security-headers`
- **Auth & AuthZ:** `session-vs-jwt-rotation`, `rbac-vs-abac-policies`
- **API Contracts:** `rest-pagination-idempotency`, `api-versioning-ratelimit-errors`, `websockets-sse-longpolling`, `webhooks-verification-retries`

### Batch 2B: System Design Core (`src/data/topics/system-design.ts` — +11 topics)
- **Traffic & Scaling:** `vertical-vs-horizontal-stateless`, `dns-cdn-edge-caching`, `load-balancing-algorithms`, `high-availability-sla-failover`
- **Caching:** `caching-topologies`, `caching-strategies-patterns`, `cache-eviction-ttl-jitter`
- **Storage at Scale:** `sql-vs-nosql-cap-pacelc`, `read-replicas-replication-lag`, `database-partitioning-sharding`, `db-connection-pooling-proxies`

### Batch 2C: Distributed Systems & Blueprints (`src/data/topics/system-design.ts` — +10 topics, 25/25 complete)
- **Storage & Search:** `object-storage-presigned-urls`, `search-engines-inverted-index`
- **Async & Resilience:** `pubsub-dlq-poison-pills`, `delivery-guarantees-idempotency`, `resilience-patterns-circuit-breaker`, `distributed-transactions-saga-outbox`
- **Blueprints:** `blueprint-url-shortener`, `blueprint-notification-system`, `blueprint-distributed-rate-limiter`, `blueprint-media-upload-pipeline`

### Verification Gate
- Every Track 1 and Track 4 topic passes strict TypeScript validation and Content Quality Checklist.
- Cross-links (`relatedSlugs`) verified with zero broken slug references.

---

## Phase 3 — Track 5 (DevOps) & Track 2 (MERN Stack) (Weeks 5–6)

**Goal:** Reach **83 total topics** by completing all DevOps & Production Engineering topics and the full MERN Stack track.

### Batch 3A: Complete Track 5 (`src/data/topics/devops.ts` — +18 topics, 21/21 complete)
- **Linux & Networking:** `linux-processes-systemd-ulimit`, `tcp-tls-handshake-certbot`, `dns-record-types-ttl`, `linux-networking-debugging-tools`
- **Docker:** `docker-images-layers-caching`, `docker-networking-discovery`, `docker-volumes-bind-mounts`, `docker-container-security`
- **Nginx & Proxies:** `nginx-reverse-proxy-tls-gzip`, `nginx-php-fpm-vs-node-proxy`, `nginx-alb-load-balancing`
- **CI/CD:** `ci-pipeline-anatomy`, `github-actions-matrix-caching`, `deployment-strategies-blue-green-canary`, `environment-secrets-12factor`
- **Observability:** `observability-three-pillars`, `error-tracking-alerting`, `production-debugging-playbooks`

### Batch 3B: Complete Track 2 (`src/data/topics/mern.ts` — +19 topics, 22/22 complete)
- **JS/TS Internals:** `js-event-loop-queues`, `closures-this-memory-leaks`, `promises-async-concurrency`, `typescript-production-zod`
- **Node & Express:** `worker-threads-child-processes-cluster`, `streams-buffers-backpressure`, `express-middleware-error-handling`, `node-graceful-shutdown`, `redis-bullmq-background-jobs`
- **MongoDB:** `mongodb-document-modeling`, `mongodb-query-profiling-explain`, `mongodb-aggregation-optimization`, `mongodb-acid-transactions-replica`, `mongodb-connection-pooling-mongoose`
- **React & Next.js:** `react-reconciliation-fiber-keys`, `react-rerenders-memoization`, `react-hook-pitfalls-strictmode`, `react-server-vs-client-state`, `react-code-splitting-web-vitals`

### Verification Gate
- Test `/tracks` search & filters across all 83 live topics for instant filtering (< 50ms).
- Verify all MERN `stackBridge` panels link accurately to Laravel+Vue equivalents.

---

## Phase 4 — Track 3 (Laravel + Vue.js), Rosetta Stone & Diagnostic (Weeks 7–8)

**Goal:** Hit **101/101 topics** and ship the two flagship cross-cutting features: **MERN ↔ Laravel+Vue Rosetta Stone (`/compare`)** and **3–4 YoE Readiness Diagnostic (`/readiness`)**.

### Batch 4A: Complete Track 3 (`src/data/topics/laravel-vue.ts` — +18 topics, 22/22 complete)
- **PHP & Laravel Core:** `php-fpm-vs-laravel-octane`, `laravel-service-container-di`, `laravel-service-providers-facades`, `laravel-pipelines-policies-requests`
- **Eloquent & SQL:** `eloquent-hydration-vs-chunk-cursor`, `sql-indexing-left-prefix-covering`, `sql-explain-analyze-tuning`, `laravel-transactions-deadlocks-locking`, `zero-downtime-sql-migrations`
- **Queues, Events & Caching:** `laravel-queues-horizon-batching`, `laravel-events-observers-jobs`, `laravel-caching-tags-atomic-locks`
- **Vue 3 Architecture:** `vue-reactivity-proxy-internals`, `vue-computed-vs-watchers`, `vue-component-architecture-slots`, `vue-composables-vs-mixins`, `vue-pinia-state-management`, `vue-performance-memo-virtual`

### Batch 4B: Cross-Stack Features
1. **Rosetta Stone Page (`/compare`)**
   - `src/data/rosetta.ts` + `src/app/compare/page.tsx`.
   - Category filter (`Auth`, `Queues`, `ORM & Queries`, `Caching`, `Real-Time`, `Frontend State`, `Lifecycle`) showing side-by-side architecture + deep links to topic studios.
2. **3–4 YoE Readiness Diagnostic (`/readiness`)**
   - `src/data/diagnostics.ts` + `src/app/readiness/page.tsx`.
   - Stack selector (`MERN`, `Laravel + Vue`, `Full-Stack + System Design + DevOps`).
   - 15–20 scenario-based questions per track, computing a readiness breakdown by category and generating a **personalized study queue** of weak-spot topic slugs.

### Verification Gate
- Automated integrity script checks:
  - Total topic count === `101`
  - Zero duplicate IDs or slugs
  - Every `relatedSlugs` entry resolves to a valid topic
  - Every diagnostic question links to valid topic slugs
- Full `next build` produces all 101 static concept pages + `/compare` + `/readiness`.

---

## Phase 5 — SEO, Polish, Companion Labs & Post-Launch (Week 9+)

**Goal:** Maximize discoverability, shareability, and real hands-on depth without adding unnecessary infrastructure.

### Deliverables
1. **SEO & Social Sharing**
   - `src/app/sitemap.ts` & `src/app/robots.ts` indexing all 101 topic URLs.
   - Dynamic OpenGraph images (`opengraph-image.tsx` using `@vercel/og`) showing Topic Title, Track Badge, and Priority Tag when shared on LinkedIn/X.
2. **Performance & Accessibility Audit**
   - Verify Core Web Vitals (`LCP < 1.5s`, `CLS = 0`, `INP < 100ms`).
   - Full keyboard navigation across `LifecycleStepper`, `FlowSimulator`, tabs, and `Cmd+K`.
3. **Companion GitHub Lab Repo (`stacklens-labs` — Optional Expansion)**
   - Runnable `docker-compose` mini-labs for topics best practiced locally (N+1 Laravel reproduction, BullMQ DLQ demo, Redis Cache Stampede benchmark, Nginx reverse proxy + SSL setup).
4. **v2 Cloud Sync (Only if User Demand Warrants)**
   - Add optional GitHub OAuth + Supabase sync on top of `useProgress.ts` while keeping anonymous `localStorage` mode as default.
