import type { TopicDefinition } from '@/types/curriculum';

export const SYSTEM_DESIGN_TOPICS: TopicDefinition[] = [
  {
    id: 59,
    slug: 'rate-limiting-algorithms',
    track: 'system-design',
    section: 'A. Traffic, Scaling & Availability',
    title: 'Rate Limiting & Throttling (Token Bucket, Leaky Bucket, Fixed & Sliding Window)',
    summary:
      'Protecting downstream databases from bursts and abuse without triggering the Fixed Window 2x boundary spike or race conditions across distributed nodes.',
    priority: 'Core Must-Know',
    engine: 'FlowSimulator',
    estimatedMinutes: 9,
    visual: {
      engine: 'FlowSimulator',
      modes: [
        {
          id: 'token-bucket',
          label: 'Token Bucket (Burst-Friendly)',
          description:
            'Bucket holds up to N tokens refilling at steady rate R. Allows legitimate short bursts while enforcing average sustained rate.',
          lanes: [
            { id: 'client', label: 'API Client', color: 'sky' },
            { id: 'limiter', label: 'Redis Token Bucket', color: 'emerald' },
            { id: 'origin', label: 'Backend API', color: 'violet' },
          ],
          defaultRps: 100,
          failureLabel: 'Send 2× Burst Spike',
          metrics: {
            latencyMs: [4, 6],
            errorRatePct: [0, 12],
            throughputNote: 'Absorbs short bursts up to bucket capacity, then returns HTTP 429 + Retry-After.',
          },
          steps: [
            {
              fromLane: 'client',
              toLane: 'limiter',
              packetLabel: 'Burst of 10 reqs (tokens=10)',
              annotation: 'Redis Lua script atomically checks and decrements tokens.',
            },
            {
              fromLane: 'limiter',
              toLane: 'origin',
              packetLabel: 'Allowed (200 OK)',
              annotation: 'Tokens available -> forwarded with X-RateLimit-Remaining.',
            },
            {
              fromLane: 'client',
              toLane: 'limiter',
              packetLabel: '11th req before refill',
              failsUnderStress: true,
              annotation: 'Bucket empty -> rejected in 1ms with HTTP 429 Too Many Requests.',
            },
          ],
        },
        {
          id: 'fixed-window',
          label: 'Fixed Window (Boundary Spike Bug)',
          description:
            'Resets counter at :00 every minute. An attacker sending 100 reqs at 00:59 and 100 reqs at 01:01 slips 200 reqs through in 2 seconds!',
          lanes: [
            { id: 'client', label: 'API Client', color: 'sky' },
            { id: 'limiter', label: 'Fixed Counter (:00 reset)', color: 'amber' },
            { id: 'origin', label: 'Overloaded API', color: 'rose' },
          ],
          defaultRps: 100,
          failureLabel: 'Exploit Window Boundary (:59 -> :01)',
          metrics: {
            latencyMs: [8, 480],
            errorRatePct: [0, 22],
            throughputNote: 'Allows 2× limit across window boundaries—Sliding Window Counter fixes this.',
          },
          steps: [
            {
              fromLane: 'client',
              toLane: 'limiter',
              packetLabel: '100 reqs at 12:00:59',
              annotation: 'Window 1 counter hits 100/100 (allowed).',
            },
            {
              fromLane: 'client',
              toLane: 'limiter',
              packetLabel: '100 reqs at 12:01:00',
              failsUnderStress: true,
              annotation: 'Counter resets to 0! Another 100 reqs pass immediately.',
            },
            {
              fromLane: 'limiter',
              toLane: 'origin',
              packetLabel: '200 reqs in 2s!',
              failsUnderStress: true,
              annotation: 'Downstream DB receives double the intended peak rate.',
            },
          ],
        },
      ],
    },
    gotcha: {
      title: 'Non-atomic `GET` then `INCR` in Redis across multiple API servers',
      symptom:
        'Rate limit says 10 req/min, yet concurrent bursts slip 18–25 requests through before blocking.',
      rootCause:
        'Two Node/PHP servers read `count = 9` at the exact same millisecond, both allow the request, and both write `count = 10` (Classic TOCTOU race condition).',
      badCode: {
        language: 'ts',
        filename: 'rateLimit.ts',
        code: `// BAD: Race condition between GET and INCR across replicas
const current = Number(await redis.get(key) ?? 0);
if (current >= LIMIT) return res.status(429).end();
await redis.incr(key);`,
      },
      goodCode: {
        language: 'ts',
        filename: 'rateLimit.ts',
        code: `// GOOD: Atomic INCR + conditional EXPIRE via Redis Lua script
const count = await redis.eval(\`
  local current = redis.call("INCR", KEYS[1])
  if current == 1 then redis.call("PEXPIRE", KEYS[1], ARGV[1]) end
  return current
\`, 1, key, windowMs);
if (Number(count) > LIMIT) return res.status(429).set('Retry-After', '60').end();`,
      },
      takeaway:
        'Distributed rate limiters must use atomic Redis Lua scripts (or Redis `MULTI`) and return standard `429` + `Retry-After` + `X-RateLimit-*` headers.',
    },
    stackBridge: {
      mern: {
        toolOrPattern: 'rate-limiter-flexible + ioredis Lua scripts',
        summary:
          'Use `rate-limiter-flexible` backed by Redis (never in-memory `express-rate-limit` alone when running >1 Node container).',
      },
      laravelVue: {
        toolOrPattern: 'Laravel `RateLimiter::for()` + `Redis::throttle()` / `Limit::perMinute()`',
        summary:
          'Configure `CACHE_STORE=redis` so `ThrottleRequests` middleware shares atomic Redis counters across all PHP-FPM/Octane nodes.',
      },
    },
    handsOnChecklist: [
      'Verify your rate limiter uses Redis (not process memory) so limits hold across 2+ app containers.',
      'Return `HTTP 429`, `Retry-After`, and `X-RateLimit-Remaining` headers on blocked responses.',
      'Decide fail-open vs fail-closed policy if Redis becomes temporarily unreachable.',
    ],
    interviewQuestions: [
      {
        question: 'Compare Token Bucket vs Sliding Window Counter—when would you pick each?',
        whatInterviewersLookFor:
          'Understanding burst tolerance vs strict window smoothness and Redis memory footprint.',
        modelAnswer:
          'Token Bucket is great when users occasionally burst (e.g., loading a dashboard that fires 8 parallel API calls) while enforcing an average rate. Sliding Window Counter uses just two tiny integer keys (`prev_window` + `curr_window` weighted overlap) to eliminate Fixed Window 2x boundary spikes with minimal Redis memory.',
      },
    ],
    relatedSlugs: ['blueprint-distributed-rate-limiter', 'api-versioning-ratelimit-errors'],
  },
];
