import type { TopicDefinition } from '@/types/curriculum';

export const MERN_TOPICS: TopicDefinition[] = [
  {
    id: 16,
    slug: 'node-nonblocking-event-loop-blocking',
    track: 'mern',
    section: 'B. Node.js & Express / Fastify Backend',
    title: 'Non-Blocking I/O & What Blocks the Event Loop',
    summary:
      'Why Node.js scales thousands of concurrent I/O sockets on a single thread—and how one synchronous CPU task freezes every connected user.',
    priority: 'Production Gotcha',
    engine: 'FlowSimulator',
    estimatedMinutes: 8,
    visual: {
      engine: 'FlowSimulator',
      modes: [
        {
          id: 'non-blocking',
          label: 'Non-Blocking Async I/O',
          description:
            'DB and HTTP calls offload to OS kernel/libuv while the Event Loop stays free to accept new incoming requests.',
          lanes: [
            { id: 'clients', label: 'Incoming Requests', color: 'sky' },
            { id: 'eventloop', label: 'Main Thread (Event Loop)', color: 'emerald' },
            { id: 'libuv', label: 'OS / libuv Async I/O', color: 'violet' },
          ],
          defaultRps: 250,
          failureLabel: 'Simulate 10x Traffic Spike',
          metrics: {
            latencyMs: [18, 42],
            errorRatePct: [0, 0.2],
            throughputNote: 'Event Loop lag < 3ms — fast endpoints respond immediately.',
          },
          steps: [
            {
              fromLane: 'clients',
              toLane: 'eventloop',
              packetLabel: 'GET /api/orders',
              annotation: 'Request enters main thread (<1ms JS execution).',
            },
            {
              fromLane: 'eventloop',
              toLane: 'libuv',
              packetLabel: 'await db.find()',
              annotation: 'I/O handed to OS epoll/kqueue; main thread is immediately freed.',
            },
            {
              fromLane: 'clients',
              toLane: 'eventloop',
              packetLabel: 'GET /healthz',
              annotation: 'Other users are served with zero waiting while DB query runs.',
            },
            {
              fromLane: 'libuv',
              toLane: 'eventloop',
              packetLabel: 'Callback queued -> 200 OK',
              annotation: 'DB resolves; response serialized and flushed.',
            },
          ],
        },
        {
          id: 'blocked',
          label: 'Blocked Event Loop (CPU / Sync)',
          description:
            'A single synchronous JSON.parse(50MB), bcryptSync, or ReDoS regex holds the single thread for 800ms+, stalling /healthz and every other user.',
          lanes: [
            { id: 'clients', label: 'Incoming Requests', color: 'sky' },
            { id: 'eventloop', label: 'Blocked Main Thread', color: 'rose' },
            { id: 'libuv', label: 'Starved Callbacks', color: 'amber' },
          ],
          defaultRps: 250,
          failureLabel: 'Trigger Sync CPU Report / ReDoS',
          metrics: {
            latencyMs: [850, 4200],
            errorRatePct: [4.5, 38],
            throughputNote: 'Event Loop lag > 1,200ms — k8s /healthz probes fail & pod restarts!',
          },
          steps: [
            {
              fromLane: 'clients',
              toLane: 'eventloop',
              packetLabel: 'POST /export-csv (sync)',
              failsUnderStress: true,
              annotation: 'Main thread locks inside a synchronous 500k-row loop.',
            },
            {
              fromLane: 'clients',
              toLane: 'eventloop',
              packetLabel: 'GET /healthz (TIMED OUT)',
              failsUnderStress: true,
              annotation: 'Load balancer health check waits in queue and marks pod unhealthy.',
            },
            {
              fromLane: 'libuv',
              toLane: 'eventloop',
              packetLabel: 'Finished DB callbacks STUCK',
              failsUnderStress: true,
              annotation: 'Even completed DB responses cannot run until JS stack clears.',
            },
          ],
        },
      ],
    },
    gotcha: {
      title: 'Running `fs.readFileSync`, `crypto.pbkdf2Sync`, or massive `JSON.stringify` inside an Express route',
      symptom:
        'A single user generating a PDF/CSV or sending an evil regex causes unrelated `/login` and `/healthz` requests to time out (`504 Gateway Timeout`) across the whole Node process.',
      rootCause:
        'Node.js runs all JavaScript on a single main thread. Synchronous CPU work prevents the Event Loop from ticking to the Poll/Check phases.',
      badCode: {
        language: 'ts',
        filename: 'routes/export.ts',
        code: `app.post('/api/hash-verify', (req, res) => {
  // BAD: Blocks the single Node.js event loop for ~120ms per request
  const hash = crypto.pbkdf2Sync(req.body.token, salt, 200000, 64, 'sha512');
  res.json({ ok: hash.toString('hex') === expected });
});`,
      },
      goodCode: {
        language: 'ts',
        filename: 'routes/export.ts',
        code: `import { promisify } from 'node:util';
const pbkdf2Async = promisify(crypto.pbkdf2);

app.post('/api/hash-verify', async (req, res) => {
  // GOOD: Offloads to libuv threadpool (or Worker Thread for heavy custom JS CPU)
  const hash = await pbkdf2Async(req.body.token, salt, 200000, 64, 'sha512');
  res.json({ ok: hash.toString('hex') === expected });
});`,
      },
      takeaway:
        'Keep the main thread under ~10ms per tick. Offload async crypto/fs to libuv, and heavy pure-JS computation (PDF, image, AST) to Worker Threads or BullMQ workers.',
    },
    stackBridge: {
      mern: {
        toolOrPattern: 'Single-Threaded Event Loop + Worker Threads / BullMQ',
        summary:
          'One CPU-bound request stalls *all* concurrent users in that Node process unless offloaded to `worker_threads` or a Redis queue.',
      },
      laravelVue: {
        toolOrPattern: 'PHP-FPM Worker Pool (Process-per-Request) + Horizon Queues',
        summary:
          'A slow PHP-FPM request only ties up 1 worker process (`pm.max_children`) instead of blocking other requests—though exhausting `max_children` still causes 502/504s, so heavy jobs go to Laravel Queues.',
      },
    },
    handsOnChecklist: [
      'Measure Event Loop lag in Node using `perf_hooks.monitorEventLoopDelay()` and log p99 delay.',
      'Audit codebase for `*Sync` calls (`readFileSync`, `execSync`, `bcrypt.hashSync`) outside app startup.',
      'Load-test `/healthz` with `autocannon` while hitting a heavy endpoint to observe tail-latency spikes.',
    ],
    interviewQuestions: [
      {
        question: 'Does `async/await` make CPU-heavy JavaScript non-blocking?',
        whatInterviewersLookFor:
          'Understanding that `async/await` only schedules continuations on the Microtask queue—it does NOT move synchronous JS loops off the main thread.',
        modelAnswer:
          'No. Wrapping a synchronous `for` loop of 100 million iterations in an `async` function still runs synchronously on the main thread until it hits an `await` backed by true async I/O or a worker thread.',
      },
      {
        question: 'When should you use Worker Threads vs Node Cluster / PM2?',
        whatInterviewersLookFor:
          'CPU-bound task isolation within a request vs scaling HTTP throughput across CPU cores.',
        modelAnswer:
          'Use Node Cluster / multiple container replicas to utilize multiple CPU cores for handling more concurrent HTTP requests. Use `worker_threads` (or an external job queue like BullMQ) when a specific CPU-intensive task (video/image/CSV/crypto) would otherwise stall the event loop of the process handling it.',
      },
    ],
    relatedSlugs: ['js-event-loop-queues', 'worker-threads-child-processes-cluster'],
  },
];
