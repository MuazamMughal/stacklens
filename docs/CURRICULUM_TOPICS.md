# Master Curriculum & Visual Taxonomy (3–4 YoE Full-Stack Engineering)

> **Purpose:** Master topic registry for the **Next.js + Tailwind CSS** visual learning platform. Every topic listed across the 5 tracks is mapped to a stable URL slug, a seniority priority tag, a reusable interactive visual component type, and its specific 3–4 YoE visual/hands-on angle.

---

## 1. Taxonomy & Reusable UI Engines

### Priority Tags
| Tag | Meaning |
| :--- | :--- |
| `Core Must-Know` | Non-negotiable foundational mechanics expected in every 3–4 YoE role & interview. |
| `Production Gotcha` | Real-world failure mode or performance cliff that bites mid-level engineers in prod. |
| `Senior Edge` | Architectural trade-offs and distributed systems depth that separate 4 YoE from junior/early-mid devs. |

### Reusable Visual Component Types (Next.js + Tailwind Engines)
| Component Type | How It Works in the UI |
| :--- | :--- |
| `LifecycleStepper` | Interactive step-by-step execution timeline (e.g., Request → Kernel → Container → DB → Response) with state inspection at each step. |
| `FlowSimulator` | Animated packet/job/event simulator with controls (load slider, failure toggle, throttle buttons) showing live behavior under stress. |
| `ComparisonMatrix` | Side-by-side interactive toggle/split view comparing two approaches or stacks (e.g., MERN vs. Laravel+Vue, Offset vs. Cursor, SQL vs. NoSQL). |
| `QueryProfiler` | Interactive code/query + execution plan inspector showing before/after timings, index scans, or memory/bundle impact. |
| `ArchitectureMap` | Interactive node-and-edge topology diagram where clicking nodes reveals failure modes, bottlenecks, and scaling levers. |

---

## 2. Track 1: Shared Web, API & Security Core (11 Topics)
*Route prefix: `/tracks/shared/[slug]`*

### A. HTTP & Browser Internals
| # | Slug | Topic | Priority | Visual Engine | Visual Concept & 3–4 YoE Focus |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | `http-versions-multiplexing` | HTTP/1.1 vs HTTP/2 (Multiplexing) vs HTTP/3 (QUIC) | `Core Must-Know` | `FlowSimulator` | Animate head-of-line blocking in HTTP/1.1 vs parallel streams in HTTP/2 vs UDP/QUIC packet loss recovery in HTTP/3. |
| 2 | `browser-rendering-pipeline` | Browser Rendering Pipeline (DOM, CSSOM, Layout, Paint, Composite) | `Production Gotcha` | `LifecycleStepper` | Step through pixels-to-screen and trigger layout thrashing vs GPU-composited transforms (`transform`/`opacity`). |
| 3 | `cors-csrf-xss-samesite` | CORS Preflight (`OPTIONS`), SameSite Cookies, CSRF & XSS Mechanics | `Core Must-Know` | `FlowSimulator` | Trace cross-origin requests, `OPTIONS` preflight headers, and simulate how `SameSite=Lax/Strict/None` stops or allows CSRF. |
| 4 | `csp-security-headers` | Content Security Policy (CSP) & Security Headers (`HSTS`, `X-Frame-Options`) | `Production Gotcha` | `ComparisonMatrix` | Interactive header inspector showing which attack vector (XSS injection, clickjacking, MITM downgrade) each header blocks. |

### B. Authentication & Authorization
| # | Slug | Topic | Priority | Visual Engine | Visual Concept & 3–4 YoE Focus |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 5 | `session-vs-jwt-rotation` | Session-Based Auth vs Stateless JWT (Access + Refresh Token Rotation & Revocation) | `Core Must-Know` | `FlowSimulator` | Simulate stolen refresh token detection, rotation families, Redis session revocation, and stateless vs stateful trade-offs. |
| 6 | `oauth2-oidc-pkce` | OAuth 2.0 / OIDC Flows (Authorization Code + PKCE) | `Core Must-Know` | `LifecycleStepper` | Visual swimlane of Client ↔ Auth Server ↔ Resource Server with `code_verifier` / `code_challenge` exchange. |
| 7 | `rbac-vs-abac-policies` | RBAC vs ABAC / Policy-Based Authorization | `Senior Edge` | `ComparisonMatrix` | Compare role-permission tables vs attribute-driven policy evaluation (`user.orgId === doc.orgId && !doc.archived`). |

### C. API Design & Contracts
| # | Slug | Topic | Priority | Visual Engine | Visual Concept & 3–4 YoE Focus |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 8 | `rest-pagination-idempotency` | REST Best Practices: Pagination (Offset vs Cursor/Keyset), Filtering & Idempotency Keys | `Production Gotcha` | `QueryProfiler` | Visualize row-drift & `OFFSET 100000` scan cost vs Keyset cursor speed, plus duplicate `POST` retry protection via idempotency keys. |
| 9 | `api-versioning-ratelimit-errors` | API Versioning, Rate Limit Headers & Problem Details Error Format | `Core Must-Know` | `ComparisonMatrix` | Compare URL vs Header versioning, standard `Retry-After`/`X-RateLimit-*` headers, and RFC 9457 Problem Details payloads. |
| 10 | `websockets-sse-longpolling` | WebSockets vs Server-Sent Events (SSE) vs Long Polling | `Core Must-Know` | `FlowSimulator` | Animate connection lifecycles, unidirectional vs bidirectional traffic, reconnection overhead, and proxy/scaling implications. |
| 11 | `webhooks-verification-retries` | Webhooks (Signature Verification, Retries & Replay Protection) | `Production Gotcha` | `LifecycleStepper` | Walk through HMAC signature verification on raw body, timestamp tolerance window, exponential backoff, and idempotent receiver handling. |

---

## 3. Track 2: MERN Stack — 3–4 YoE Mastery (22 Topics)
*Route prefix: `/tracks/mern/[slug]`*

### A. JavaScript & TypeScript Internals
| # | Slug | Topic | Priority | Visual Engine | Visual Concept & 3–4 YoE Focus |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 12 | `js-event-loop-queues` | Call Stack, Heap, Event Loop, Microtask Queue vs Macrotask Queue | `Core Must-Know` | `LifecycleStepper` | Interactive code stepper moving frames between Call Stack, Web/Node APIs, Microtask Queue (`Promise.then`), and Macrotask Queue (`setTimeout`). |
| 13 | `closures-this-memory-leaks` | Closures, Lexical Scope, `this` Binding & Memory Leaks | `Production Gotcha` | `QueryProfiler` | Visualize retained heap references from detached DOM nodes, uncleaned intervals, and event listeners; inspect `this` binding rules. |
| 14 | `promises-async-concurrency` | Promises, `async/await` Concurrency (`Promise.all`, `allSettled`, `race`, Concurrency Limits) | `Core Must-Know` | `FlowSimulator` | Timeline bars comparing sequential `await` vs `Promise.all` fail-fast vs `allSettled` vs bounded worker pool (`p-limit`). |
| 15 | `typescript-production-zod` | TypeScript in Production: Discriminated Unions, Generics, Utility Types & Zod Validation | `Core Must-Know` | `ComparisonMatrix` | Show compile-time type erasure vs runtime API boundary safety using discriminated unions paired with Zod schemas. |

### B. Node.js & Express / Fastify Backend
| # | Slug | Topic | Priority | Visual Engine | Visual Concept & 3–4 YoE Focus |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 16 | `node-nonblocking-event-loop-blocking` | Non-Blocking I/O & What Blocks the Event Loop | `Production Gotcha` | `FlowSimulator` | Simulate incoming HTTP requests stalling when CPU-heavy loops, `fs.readFileSync`, or catastrophic regex block the single main thread. |
| 17 | `worker-threads-child-processes-cluster` | Worker Threads vs Child Processes vs Clustering (`PM2` / Node Cluster) | `Senior Edge` | `ArchitectureMap` | Interactive multi-core CPU diagram showing shared memory (`Worker`), isolated IPC processes, and cluster round-robin port sharing. |
| 18 | `streams-buffers-backpressure` | Streams & Buffers (Backpressure, Piping Large Files Without OOM) | `Production Gotcha` | `FlowSimulator` | Compare `fs.readFile` RAM spike (OOM crash) vs `pipeline(readable, transform, writable)` respecting highWaterMark backpressure. |
| 19 | `express-middleware-error-handling` | Express Middleware Execution Pipeline & Centralized Async Error Handling | `Core Must-Know` | `LifecycleStepper` | Trace `req` → `next()` → route → `next(err)` → 4-arg error middleware, highlighting unhandled promise rejections in Express 4 vs 5. |
| 20 | `node-graceful-shutdown` | Graceful Shutdown (`SIGTERM` / `SIGINT`, Draining Active Connections) | `Production Gotcha` | `LifecycleStepper` | Visualize container shutdown sequence: stop accepting new connections, finish in-flight requests, close DB/Redis pools before exit. |
| 21 | `redis-bullmq-background-jobs` | Background Jobs with Redis (`BullMQ` — Retries, Exponential Backoff, DLQ) | `Core Must-Know` | `FlowSimulator` | Simulate jobs moving through Waiting → Active → Completed or Failed → Backoff Retry → Dead-Letter Queue. |

### C. MongoDB & Data Engineering
| # | Slug | Topic | Priority | Visual Engine | Visual Concept & 3–4 YoE Focus |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 22 | `mongodb-document-modeling` | Document Modeling: Embedding vs Referencing (`1:few`, `1:many`, `1:squillions`) | `Core Must-Know` | `ComparisonMatrix` | Toggle between embedded arrays and referenced collections to inspect 16MB doc limits, unbounded array growth, and read/write patterns. |
| 23 | `mongodb-indexing-esr-rule` | Indexing Internals: B-Tree, Compound Indexes (ESR Rule), TTL, Text & Partial Indexes | `Production Gotcha` | `QueryProfiler` | Interactive ESR (Equality → Sort → Range) index builder showing why wrong field order triggers in-memory sorts. |
| 24 | `mongodb-query-profiling-explain` | Query Profiling (`explain("executionStats")`: `COLLSCAN` vs `IXSCAN`) | `Core Must-Know` | `QueryProfiler` | Inspect `totalDocsExamined`, `totalKeysExamined`, and `executionTimeMillis` side-by-side before and after adding a covering index. |
| 25 | `mongodb-aggregation-optimization` | Aggregation Pipeline Optimization (`$match` Early, `$lookup` Pitfalls, `$facet`) | `Production Gotcha` | `LifecycleStepper` | Show document volume shrinking through pipeline stages when `$match`/`$project` run early vs blowing 100MB stage memory limits. |
| 26 | `mongodb-acid-transactions-replica` | Multi-Document ACID Transactions, Write Concerns & Read Preferences | `Senior Edge` | `ArchitectureMap` | Visualize Primary + Secondary replica set acknowledging `w: "majority"` writes and multi-doc transaction lock/oplog overhead. |
| 27 | `mongodb-connection-pooling-mongoose` | Connection Pooling & Mongoose `.lean()` Queries / Schema Pitfalls | `Production Gotcha` | `QueryProfiler` | Compare hydrated Mongoose Document memory/CPU overhead vs `.lean()` plain objects and serverless connection pool exhaustion. |

### D. React & Frontend Architecture
| # | Slug | Topic | Priority | Visual Engine | Visual Concept & 3–4 YoE Focus |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 28 | `react-reconciliation-fiber-keys` | Reconciliation, Fiber, Virtual DOM & Key Prop Mechanics | `Core Must-Know` | `LifecycleStepper` | Animate diffing when list items reorder with `index` keys (state bugs) vs stable `id` keys in the Fiber tree. |
| 29 | `react-rerenders-memoization` | Re-Render Triggers & Optimization (`React.memo`, `useMemo`, `useCallback`) | `Production Gotcha` | `QueryProfiler` | Interactive component tree highlighting wasted parent-to-child re-renders and showing when memoization helps vs adds overhead. |
| 30 | `react-hook-pitfalls-strictmode` | Hook Pitfalls: Stale Closures, `useEffect` Race Conditions, Cleanup & StrictMode | `Production Gotcha` | `FlowSimulator` | Simulate rapid search typing where an older fetch resolves last, fixed via `AbortController` cleanup, plus stale closure traps. |
| 31 | `react-server-vs-client-state` | Server State vs Client State (TanStack Query / RTK Query, SWR, Optimistic Updates) | `Core Must-Know` | `FlowSimulator` | Visualize background stale-while-revalidate refetching, request deduplication, cache invalidation, and optimistic UI rollback on error. |
| 32 | `react-code-splitting-web-vitals` | Code Splitting (`React.lazy`, Suspense), Bundle Analysis & Core Web Vitals (`LCP`, `INP`, `CLS`) | `Core Must-Know` | `QueryProfiler` | Interactive bundle treemap + timeline showing how route chunking improves LCP/INP and reserving layout space eliminates CLS. |
| 33 | `nextjs-rendering-modes-rsc` | Next.js Rendering Modes: CSR vs SSR vs SSG vs ISR, Server vs Client Components | `Senior Edge` | `ComparisonMatrix` | Visual timeline comparing TTFB, hydration cost, bundle size, and data freshness across CSR, SSR, SSG, ISR, and RSC boundaries. |

---

## 4. Track 3: Laravel + Vue.js Stack — 3–4 YoE Mastery (22 Topics)
*Route prefix: `/tracks/laravel-vue/[slug]`*

### A. PHP & Laravel Core Internals
| # | Slug | Topic | Priority | Visual Engine | Visual Concept & 3–4 YoE Focus |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 34 | `php-fpm-vs-laravel-octane` | PHP-FPM Request Lifecycle vs Octane (Swoole / RoadRunner & Memory Leaks) | `Senior Edge` | `ComparisonMatrix` | Compare shared-nothing fresh boot per request (FPM) vs long-lived worker memory persistence and static state leak risks (Octane). |
| 35 | `laravel-request-lifecycle` | Laravel Request Lifecycle (`HTTP Kernel` → `Middleware` → `Router` → `Controller` → `Response`) | `Core Must-Know` | `LifecycleStepper` | Trace `public/index.php` through bootstrapping, middleware onion layers, route model binding, and response termination. |
| 36 | `laravel-service-container-di` | Service Container & Dependency Injection (Bindings, Singletons, Contextual Binding) | `Core Must-Know` | `ArchitectureMap` | Visualize automatic reflection resolution, interface-to-concrete binding, and when `singleton()` causes bugs in Octane/tests. |
| 37 | `laravel-service-providers-facades` | Service Providers (`register` vs `boot`) & Facades Under the Hood | `Core Must-Know` | `LifecycleStepper` | Show two-phase boot order (why resolving services inside `register()` fails) and how `Facade::__callStatic` resolves from the container. |
| 38 | `laravel-pipelines-policies-requests` | Pipeline Pattern, Policies, Gates & Form Requests | `Core Must-Know` | `LifecycleStepper` | Trace validation (`FormRequest`), authorization (`Policy`), and reusable `Pipeline::send()->through()->thenReturn()` stages. |

### B. Eloquent, SQL & Database Performance
| # | Slug | Topic | Priority | Visual Engine | Visual Concept & 3–4 YoE Focus |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 39 | `laravel-n-plus-one-eager-loading` | N+1 Query Problem (`with()`, `load()`, `preventLazyLoading()`) | `Production Gotcha` | `QueryProfiler` | Live query counter exploding from `1` query to `101` queries in a Blade/API loop, collapsing back to `2` queries with `with()`. |
| 40 | `eloquent-hydration-vs-chunk-cursor` | Eloquent Hydration Overhead vs Query Builder / `chunk()` / `lazy()` / `cursor()` | `Production Gotcha` | `QueryProfiler` | Compare RAM usage when loading 100k models (`get()`) vs `chunkById()` vs `lazy()` vs `cursor()` generators. |
| 41 | `sql-indexing-left-prefix-covering` | Relational DB Indexing (B-Tree, Composite Left-Prefix Rule, Covering Indexes) | `Core Must-Know` | `QueryProfiler` | Interactive `WHERE a = ? AND b = ? ORDER BY c` matcher showing which composite index prefixes are used vs skipped. |
| 42 | `sql-explain-analyze-tuning` | `EXPLAIN ANALYZE` for MySQL / PostgreSQL Query Tuning | `Core Must-Know` | `QueryProfiler` | Breakdown of `Seq Scan` / `ALL` vs `Index Only Scan`, cost estimates vs actual rows, and cardinality traps. |
| 43 | `laravel-transactions-deadlocks-locking` | Database Transactions (`DB::transaction`), Deadlocks, Pessimistic (`lockForUpdate`) vs Optimistic Locking | `Production Gotcha` | `FlowSimulator` | Simulate two concurrent checkout requests causing a race condition/oversell, solved via `lockForUpdate()` vs version-column optimistic locking. |
| 44 | `zero-downtime-sql-migrations` | Migrations in Zero-Downtime Deploys (Adding Columns/Indexes Safely Without Locks) | `Senior Edge` | `LifecycleStepper` | Step through expand-and-contract migrations (`NULL`able first, `CONCURRENTLY` index, backfill, code deploy, drop old column). |

### C. Queues, Events, Caching & Real-Time
| # | Slug | Topic | Priority | Visual Engine | Visual Concept & 3–4 YoE Focus |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 45 | `laravel-queues-horizon-batching` | Laravel Queues & Horizon (Workers, Supervisors, `tries`, `backoff`, Unique Jobs, Batching) | `Core Must-Know` | `FlowSimulator` | Simulate Horizon supervisor scaling workers across `high`/`default` queues, handling `failed_jobs`, `ShouldBeUnique`, and `Bus::batch()`. |
| 46 | `laravel-events-observers-jobs` | Events & Listeners vs Observers vs Jobs (When to Decouple & `ShouldQueue`) | `Core Must-Know` | `ComparisonMatrix` | Compare synchronous model observers (hidden side-effects & transaction rollback risks) vs explicit domain events & `afterCommit` queued listeners. |
| 47 | `laravel-caching-tags-atomic-locks` | Caching Patterns (`Cache::remember`, Cache Tags, Atomic Locks `Cache::lock`) | `Production Gotcha` | `FlowSimulator` | Animate concurrent cache misses hitting DB simultaneously vs `Cache::lock()->block()` serializing recomputation safely. |
| 48 | `laravel-reverb-echo-broadcasting` | Real-Time Broadcasting (Laravel Reverb / Pusher + Laravel Echo, Private/Presence Channels) | `Core Must-Know` | `ArchitectureMap` | Trace queued `ShouldBroadcast` event → Redis → Reverb WebSocket server → `/broadcasting/auth` → Vue Echo client. |
| 49 | `laravel-sanctum-vs-passport` | API Auth & Tokens (Laravel Sanctum SPA Cookie Auth vs API Tokens, Passport) | `Core Must-Know` | `ComparisonMatrix` | Compare CSRF-protected SPA stateful cookies (`EnsureFrontendRequestsAreStateful`) vs bearer PATs vs full OAuth2 (`Passport`). |

### D. Vue 3 & Frontend Architecture
| # | Slug | Topic | Priority | Visual Engine | Visual Concept & 3–4 YoE Focus |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 50 | `vue-reactivity-proxy-internals` | Reactivity System Under the Hood (ES6 `Proxy`, `ref` vs `reactive`, `toRefs`) | `Core Must-Know` | `LifecycleStepper` | Visualize `track()` on property read and `trigger()` on write, and show why destructuring `reactive()` breaks the Proxy link. |
| 51 | `vue-computed-vs-watchers` | Computed Properties vs Watchers (`watch` vs `watchEffect`, Flush Timing, Cleanup) | `Core Must-Know` | `ComparisonMatrix` | Show lazy cached `computed` derivation vs side-effect `watch` (`onCleanup` canceling stale requests, `flush: 'post'`). |
| 52 | `vue-component-architecture-slots` | Component Architecture: Props/Emits, `v-model` Internals, Scoped Slots, `provide`/`inject` | `Core Must-Know` | `ArchitectureMap` | Diagram data-down/events-up, `defineModel()` compilation, and scoped slots inverting render control cleanly. |
| 53 | `vue-composables-vs-mixins` | Composables Pattern (Stateful Reusable Logic vs Mixins) | `Core Must-Know` | `ComparisonMatrix` | Contrast Mixin naming collisions & implicit sources against explicit, tree-shakeable, type-safe `useFeature()` composables. |
| 54 | `vue-pinia-state-management` | Pinia State Management (Stores, Hydration, Avoiding Bloated Global Stores) | `Core Must-Know` | `ArchitectureMap` | Map which state belongs in local component/composable vs TanStack Query/server cache vs Pinia global store. |
| 55 | `vue-performance-memo-virtual` | Vue Performance (`v-once`, `v-memo`, `shallowRef`, Async Components, Virtual Scrolling) | `Production Gotcha` | `QueryProfiler` | Benchmark rendering 10,000 rows: full reactive proxy tree vs `shallowRef` + `v-memo` + virtualized viewport window. |

---

## 5. Track 4: System Design — Mid-to-Senior Level (25 Topics)
*Route prefix: `/tracks/system-design/[slug]`*

### A. Traffic, Scaling & Availability
| # | Slug | Topic | Priority | Visual Engine | Visual Concept & 3–4 YoE Focus |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 56 | `vertical-vs-horizontal-stateless` | Vertical vs Horizontal Scaling & Stateless Services | `Core Must-Know` | `ArchitectureMap` | Show why in-memory sessions break horizontal auto-scaling and how externalizing state to Redis enables stateless replicas. |
| 57 | `dns-cdn-edge-caching` | DNS Resolution & CDN (Edge Caching, Cache Invalidation, Origin Shield) | `Core Must-Know` | `FlowSimulator` | Trace client → Recursive Resolver → Anycast Edge POP → Origin Shield → Origin, showing hit/miss ratios and purge propagation. |
| 58 | `load-balancing-algorithms` | Load Balancing (L4 vs L7, Round Robin, Least Connections, Consistent Hashing, Health Checks) | `Core Must-Know` | `FlowSimulator` | Send varying request durations to servers and watch Round Robin overload slow nodes while Least Connections & Consistent Hashing balance cleanly. |
| 59 | `rate-limiting-algorithms` | Rate Limiting & Throttling (Token Bucket, Leaky Bucket, Fixed Window, Sliding Window Log/Counter) | `Core Must-Know` | `FlowSimulator` | Interactive burst-traffic slider showing Fixed Window 2x boundary spike vs smooth Token Bucket & Sliding Window Counter. |
| 60 | `high-availability-sla-failover` | High Availability: SLA/SLO/SLI, Single Points of Failure & Failover | `Senior Edge` | `ArchitectureMap` | Click components to kill them (single DB, single AZ, single LB) and observe 99.9% vs 99.99% downtime budgets and active-passive failover. |

### B. Caching & Performance
| # | Slug | Topic | Priority | Visual Engine | Visual Concept & 3–4 YoE Focus |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 61 | `caching-topologies` | Caching Topologies: Client, CDN, Reverse Proxy & App-Level (Redis) | `Core Must-Know` | `ArchitectureMap` | Multi-layer cache hierarchy showing latency drops (`150ms` DB → `2ms` Redis → `15ms` Edge → `0ms` Browser) and `Cache-Control` headers. |
| 62 | `caching-strategies-patterns` | Caching Strategies: Cache-Aside, Read-Through, Write-Through & Write-Behind | `Core Must-Know` | `FlowSimulator` | Step-by-step read/write animations comparing consistency guarantees, write latency, and data-loss risks of Write-Behind. |
| 63 | `cache-failure-modes` | Cache Failure Modes: Cache Stampede (Thundering Herd), Penetration & Avalanche | `Production Gotcha` | `FlowSimulator` | Trigger simultaneous TTL expiry (Avalanche) or missing-key spam (Penetration) and mitigate with mutex locks, Bloom filters & jitter. |
| 64 | `cache-eviction-ttl-jitter` | Eviction Policies (`LRU`, `LFU` & TTL Jitter) | `Core Must-Know` | `LifecycleStepper` | Animate a fixed-size cache under Zipfian vs uniform traffic showing why LFU beats LRU for hot-key workloads and how jitter prevents synchronized expiry. |

### C. Databases & Storage at Scale
| # | Slug | Topic | Priority | Visual Engine | Visual Concept & 3–4 YoE Focus |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 65 | `sql-vs-nosql-cap-pacelc` | SQL vs NoSQL Trade-offs (ACID vs BASE, CAP & PACELC Theorems) | `Core Must-Know` | `ComparisonMatrix` | Interactive partition simulator demonstrating CP (refuse writes) vs AP (stale reads/conflicts) and normal-case latency vs consistency (PACELC). |
| 66 | `read-replicas-replication-lag` | Read Replicas & Replication Lag (Read-Your-Own-Writes Consistency) | `Production Gotcha` | `FlowSimulator` | Simulate user updating profile on Primary and immediately refreshing from lagging Replica—fixed via session sticky-to-primary or version tokens. |
| 67 | `database-partitioning-sharding` | Database Partitioning & Sharding (Range, Hash, Directory-Based & Hot Key Problem) | `Senior Edge` | `ArchitectureMap` | Route keys across shards to see range skew (celebrity/timestamp hot shard), consistent hash rebalancing, and cross-shard join penalties. |
| 68 | `db-connection-pooling-proxies` | Connection Pooling (`PgBouncer` / `ProxySQL` / Mongo Pool Sizing) | `Production Gotcha` | `FlowSimulator` | Show 50 app pods × 20 connections crashing Postgres `max_connections=200`, stabilized by transaction-mode pooling in PgBouncer. |
| 69 | `object-storage-presigned-urls` | Object Storage (S3 Presigned URLs — Direct Client Upload/Download) | `Core Must-Know` | `FlowSimulator` | Compare bottlenecking Node/PHP workers by proxying 500MB uploads vs issuing a 60s presigned URL for direct Client → S3 transfer. |
| 70 | `search-engines-inverted-index` | Search Engines (Elasticsearch / Meilisearch Inverted Index vs SQL `LIKE`) | `Core Must-Know` | `QueryProfiler` | Visualize tokenization + inverted index lookup (`O(1)` posting list intersection) vs SQL `LIKE '%term%'` full table scan. |

### D. Asynchronous & Distributed Systems
| # | Slug | Topic | Priority | Visual Engine | Visual Concept & 3–4 YoE Focus |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 71 | `queues-vs-event-streaming-kafka` | Message Queues (RabbitMQ / SQS / BullMQ) vs Event Streaming (Kafka) | `Senior Edge` | `ComparisonMatrix` | Compare destructive queue pop (competing consumers) vs immutable partitioned log with consumer-group offsets and replayability. |
| 72 | `pubsub-dlq-poison-pills` | Pub/Sub vs Point-to-Point, Dead-Letter Queues (DLQ) & Poison Pills | `Production Gotcha` | `FlowSimulator` | Drop a malformed "poison pill" message into a queue; watch it block/crash workers until `maxReceiveCount` routes it to the DLQ. |
| 73 | `delivery-guarantees-idempotency` | Delivery Guarantees (At-Most, At-Least, Exactly-Once) & Idempotent Consumers | `Core Must-Know` | `LifecycleStepper` | Simulate network ACK loss causing duplicate delivery and show how an idempotency table / unique constraint prevents double-charging. |
| 74 | `resilience-patterns-circuit-breaker` | Resilience Patterns: Timeouts, Exponential Backoff + Jitter, Circuit Breaker & Bulkhead | `Production Gotcha` | `FlowSimulator` | Watch a slow downstream dependency cause cascading thread starvation, saved by timeouts + Open/Half-Open/Closed Circuit Breaker states. |
| 75 | `distributed-transactions-saga-outbox` | Distributed Transactions: Saga Pattern (Choreography vs Orchestration) & Outbox Pattern | `Senior Edge` | `LifecycleStepper` | Step through Order → Payment → Inventory failure triggering compensating transactions, and using a DB Outbox table to prevent dual-write bugs. |

### E. Real-World System Design Blueprints
| # | Slug | Topic | Priority | Visual Engine | Visual Concept & 3–4 YoE Focus |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 76 | `blueprint-url-shortener` | Blueprint: URL Shortener (Hashing, Collisions, Read-Heavy Caching) | `Core Must-Know` | `ArchitectureMap` | Interactive end-to-end architecture covering Base62 counter/KGS vs MD5 truncation, 100:1 read/write caching, and 301 vs 302 analytics trade-offs. |
| 77 | `blueprint-notification-system` | Blueprint: Notification System (Fan-Out, Multi-Channel Queues, Rate Limits) | `Senior Edge` | `ArchitectureMap` | Trace API → User Prefs/DND check → Priority Queues (Email/SMS/Push) → Provider Adapters with per-provider rate limiting & DLQ. |
| 78 | `blueprint-realtime-chat` | Blueprint: Real-Time Chat / Presence (WebSockets, Redis Pub/Sub, Ordering) | `Senior Edge` | `ArchitectureMap` | Show User A on WS Server 1 messaging User B on WS Server 2 via Redis Pub/Sub, persisted async to DB with sequence IDs & heartbeat presence. |
| 79 | `blueprint-distributed-rate-limiter` | Blueprint: Distributed Rate Limiter Service (Redis + Lua Scripts) | `Senior Edge` | `FlowSimulator` | Demonstrate race conditions in naive `GET`+`INCR` across multiple API gateways, solved atomically via Redis Lua scripts. |
| 80 | `blueprint-media-upload-pipeline` | Blueprint: File Upload & Media Processing Pipeline (Presigned URLs + Async Workers) | `Core Must-Know` | `ArchitectureMap` | Trace Client → Presigned S3 Upload → S3 Event/Webhook → Queue → Transcode/Thumbnail Workers → CDN delivery. |

---

## 6. Track 5: DevOps, Cloud & Production Engineering (21 Topics)
*Route prefix: `/tracks/devops/[slug]`*

### A. Linux, Networking & DNS
| # | Slug | Topic | Priority | Visual Engine | Visual Concept & 3–4 YoE Focus |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 81 | `linux-processes-systemd-ulimit` | Processes, Ports, `systemd` / `supervisor` & File Descriptors (`ulimit`) | `Core Must-Know` | `LifecycleStepper` | Visualize how sockets = file descriptors, what happens at `EMFILE: too many open files`, and how `systemd`/`supervisor` auto-restart crashed workers. |
| 82 | `tcp-tls-handshake-certbot` | TCP/IP 3-Way Handshake, TLS/SSL Handshake & Let's Encrypt / Certbot | `Core Must-Know` | `LifecycleStepper` | Animate `SYN`/`SYN-ACK`/`ACK` + TLS 1.3 key exchange latency (1-RTT) and ACME HTTP-01 certificate renewal flow. |
| 83 | `dns-record-types-ttl` | DNS Record Types (`A`, `AAAA`, `CNAME`, `TXT`, `MX` & TTL Propagation) | `Core Must-Know` | `ComparisonMatrix` | Interactive DNS zone editor showing root apex `CNAME` pitfalls, SPF/DKIM `TXT` verification, and why lowering TTL *before* migration matters. |
| 84 | `linux-networking-debugging-tools` | Debugging Tools (`curl -v`, `dig`, `ss`/`netstat`, `htop`, `lsof`, `journalctl`) | `Production Gotcha` | `ComparisonMatrix` | Interactive "Symptom → Command" cheat simulator (e.g., port conflict → `lsof -i :3000`, DNS mismatch → `dig +trace`, service crash → `journalctl -u`). |

### B. Docker & Containerization
| # | Slug | Topic | Priority | Visual Engine | Visual Concept & 3–4 YoE Focus |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 85 | `docker-images-layers-caching` | Images vs Containers, Union Filesystem & Layer Caching | `Core Must-Know` | `QueryProfiler` | Reorder `COPY . .` vs `COPY package*.json` + `npm ci` in a Dockerfile and watch build cache hits/misses change build time. |
| 86 | `docker-multistage-builds` | Multi-Stage Dockerfiles (Shrinking Node/PHP/Vue Production Images) | `Core Must-Know` | `QueryProfiler` | Visual layer-by-layer size breakdown dropping a Node/Vue or Laravel build from `1.2 GB` (compiler + devDeps) to `<150 MB` Alpine/distroless runtime. |
| 87 | `docker-networking-discovery` | Docker Networking (Bridge, Host & Container DNS Service Discovery) | `Core Must-Know` | `ArchitectureMap` | Show why `localhost:5432` fails inside a container and how embedded Docker DNS resolves `postgres:5432` on a user-defined bridge network. |
| 88 | `docker-volumes-bind-mounts` | Docker Volumes & Bind Mounts (Persistence vs Dev Hot-Reload) | `Core Must-Know` | `ComparisonMatrix` | Compare container ephemeral writable layer (data lost on `rm`), named volumes (DB persistence), and host bind mounts (dev code sync). |
| 89 | `docker-compose-fullstack` | Docker Compose for Local Multi-Service Stacks (App + DB + Redis + Nginx + Worker) | `Core Must-Know` | `ArchitectureMap` | Interactive `compose.yaml` topology showing `depends_on` + `healthcheck` startup ordering and shared `.env` wiring. |
| 90 | `docker-container-security` | Container Security Basics (Non-Root User, `.dockerignore`, Secrets Handling) | `Production Gotcha` | `ComparisonMatrix` | Show why `ARG`/`ENV` secrets stay inspectable in `docker history` and how `USER node` + `.dockerignore` prevent root escapes & `.env` leaks. |

### C. Web Servers & Reverse Proxies
| # | Slug | Topic | Priority | Visual Engine | Visual Concept & 3–4 YoE Focus |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 91 | `nginx-reverse-proxy-tls-gzip` | Nginx Architecture (Reverse Proxy, SSL Termination, Gzip/Brotli, Caching, Rate Limiting) | `Core Must-Know` | `LifecycleStepper` | Trace an HTTPS request hitting Nginx: TLS termination → `limit_req` → static cache check → upstream proxy → Brotli compression. |
| 92 | `nginx-php-fpm-vs-node-proxy` | Nginx + PHP-FPM (`fastcgi_pass`) vs Nginx + Node.js (`proxy_pass` & WS Upgrade) | `Core Must-Know` | `ComparisonMatrix` | Side-by-side `nginx.conf` blocks showing FastCGI socket handoff to PHP-FPM vs HTTP keepalive + `Upgrade: websocket` headers to Node. |
| 93 | `nginx-alb-load-balancing` | Load Balancing & Health Checks via Nginx / Cloud ALB | `Core Must-Know` | `FlowSimulator` | Simulate an upstream container failing `/healthz` and watch Nginx/ALB drain and reroute traffic automatically. |

### D. CI/CD & Deployment Strategies
| # | Slug | Topic | Priority | Visual Engine | Visual Concept & 3–4 YoE Focus |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 94 | `ci-pipeline-anatomy` | CI Pipeline Anatomy (`Lint` → `Typecheck` → `Tests` → `Build` → `Security Scan` → `Deploy`) | `Core Must-Know` | `LifecycleStepper` | Interactive fail-fast pipeline showing parallel lint/test stages, artifact immutability (build once, deploy anywhere), and gate checks. |
| 95 | `github-actions-matrix-caching` | GitHub Actions (Matrix Builds, Dependency Caching & Environment Secrets) | `Core Must-Know` | `LifecycleStepper` | Trace workflow triggers, `actions/cache` key hashing (`hashFiles()`), matrix parallel jobs, and protected environment approval gates. |
| 96 | `deployment-strategies-blue-green-canary` | Deployment Strategies: Rolling Update, Blue-Green, Canary & Rollbacks | `Senior Edge` | `FlowSimulator` | Interactive traffic-split slider shifting `0% → 10% → 50% → 100%` between v1 and v2, with instant rollback on error-rate spike. |
| 97 | `zero-downtime-deployments` | Zero-Downtime Deployments (Graceful Worker Restart, Atomic Symlinks, Backward-Compatible Migrations) | `Production Gotcha` | `LifecycleStepper` | Animate Laravel atomic release symlink swap + `php artisan queue:restart` + Node `SIGTERM` drain without dropping a single live request. |
| 98 | `environment-secrets-12factor` | Environment & Secrets Management (12-Factor App Principles) | `Core Must-Know` | `ComparisonMatrix` | Contrast hardcoded/committed configs against strict config-in-env separation, runtime secret injection, and key rotation. |

### E. Observability & Incident Response
| # | Slug | Topic | Priority | Visual Engine | Visual Concept & 3–4 YoE Focus |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 99 | `observability-three-pillars` | The 3 Pillars: Structured JSON Logs, Metrics (RED/USE) & Distributed Tracing | `Core Must-Know` | `LifecycleStepper` | Follow one `X-Request-ID` across API Gateway → App → Queue Worker → DB span waterfall alongside RED metrics (Rate, Errors, Duration). |
| 100 | `error-tracking-alerting` | Error Tracking & Alerting (Sentry, Prometheus + Grafana, CloudWatch) | `Core Must-Know` | `ComparisonMatrix` | Distinguish symptom-based alerts (high 5xx burn rate) from noisy threshold spam, and map Sentry breadcrumbs/source maps to releases. |
| 101 | `production-debugging-playbooks` | Production Debugging Playbooks (`502`, `504`, Memory Leak / `OOMKilled`, High DB CPU) | `Production Gotcha` | `FlowSimulator` | Interactive "Incident Mode": pick a prod outage (`502 Bad Gateway`, `504 Timeout`, `OOMKilled`), inspect signals, and trace the root cause. |

---

## 7. Curriculum Summary Matrix

### By Track
| Track | Route Prefix | Topic Count |
| :--- | :--- | :---: |
| **Track 1:** Shared Web, API & Security Core | `/tracks/shared` | **11** |
| **Track 2:** MERN Stack | `/tracks/mern` | **22** |
| **Track 3:** Laravel + Vue.js Stack | `/tracks/laravel-vue` | **22** |
| **Track 4:** System Design | `/tracks/system-design` | **25** |
| **Track 5:** DevOps, Cloud & Production Engineering | `/tracks/devops` | **21** |
| **Total** | | **101** |

### By Visual Engine (Only 5 Reusable Engines Power All 101 Topics!)
| Visual Engine | Total Topics |
| :--- | :---: |
| `FlowSimulator` | **27** |
| `LifecycleStepper` | **23** |
| `ComparisonMatrix` | **20** |
| `ArchitectureMap` | **16** |
| `QueryProfiler` | **15** |
| **Total** | **101** |

### By Priority Level
| Priority | Total Topics |
| :--- | :---: |
| `Core Must-Know` | **60** |
| `Production Gotcha` | **27** |
| `Senior Edge` | **14** |
| **Total** | **101** |
