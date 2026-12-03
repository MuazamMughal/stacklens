import type { TrackId, TrackMeta } from '@/types/curriculum';

export const TRACKS: TrackMeta[] = [
  {
    id: 'shared',
    number: 1,
    title: 'Shared Web, API & Security Core',
    shortTitle: 'Shared Core',
    tagline: 'HTTP, Auth, API Contracts & Browser Mechanics',
    description:
      'Framework-agnostic web fundamentals that every 3–4 YoE MERN and Laravel+Vue engineer must master.',
    accent: 'sky',
    targetTopicCount: 11,
    sections: [
      'HTTP & Browser Internals',
      'Authentication & Authorization',
      'API Design & Contracts',
    ],
  },
  {
    id: 'mern',
    number: 2,
    title: 'MERN Stack (3–4 YoE Mastery)',
    shortTitle: 'MERN Stack',
    tagline: 'JS/TS Internals, Node Event Loop, MongoDB & React',
    description:
      'Deep internals, non-blocking I/O, B-tree indexing, Fiber reconciliation, and Next.js rendering boundaries.',
    accent: 'emerald',
    targetTopicCount: 22,
    sections: [
      'A. JavaScript & TypeScript Internals',
      'B. Node.js & Express / Fastify Backend',
      'C. MongoDB & Data Engineering',
      'D. React & Frontend Architecture',
    ],
  },
  {
    id: 'laravel-vue',
    number: 3,
    title: 'Laravel + Vue.js Stack (3–4 YoE Mastery)',
    shortTitle: 'Laravel + Vue',
    tagline: 'Container, Eloquent Tuning, Horizon Queues & Vue 3 Reactivity',
    description:
      'PHP-FPM vs Octane, eliminating N+1 queries, atomic cache locks, zero-downtime migrations, and Vue 3 Proxy reactivity.',
    accent: 'rose',
    targetTopicCount: 22,
    sections: [
      'A. PHP & Laravel Core Internals',
      'B. Eloquent, SQL & Database Performance',
      'C. Queues, Events, Caching & Real-Time',
      'D. Vue 3 & Frontend Architecture',
    ],
  },
  {
    id: 'system-design',
    number: 4,
    title: 'System Design (Mid-to-Senior Level)',
    shortTitle: 'System Design',
    tagline: 'Scaling, Caching Failure Modes, Sharding, Queues & Blueprints',
    description:
      'Rate limiting, cache stampedes, read replicas, Kafka vs RabbitMQ, Saga/Outbox patterns, and real-world architectures.',
    accent: 'violet',
    targetTopicCount: 25,
    sections: [
      'A. Traffic, Scaling & Availability',
      'B. Caching & Performance',
      'C. Databases & Storage at Scale',
      'D. Asynchronous & Distributed Systems',
      'E. Real-World System Design Blueprints',
    ],
  },
  {
    id: 'devops',
    number: 5,
    title: 'DevOps, Cloud & Production Engineering',
    shortTitle: 'DevOps & Prod',
    tagline: 'Linux, Docker Multi-Stage, Nginx, CI/CD & Incident Playbooks',
    description:
      'Shrinking container images, reverse proxy tuning, zero-downtime releases, observability, and debugging 502/504/OOMs.',
    accent: 'amber',
    targetTopicCount: 21,
    sections: [
      'A. Linux, Networking & DNS',
      'B. Docker & Containerization',
      'C. Web Servers & Reverse Proxies',
      'D. CI/CD & Deployment Strategies',
      'E. Observability & Incident Response',
    ],
  },
];

export const TRACK_MAP: Record<TrackId, TrackMeta> = TRACKS.reduce(
  (acc, track) => {
    acc[track.id] = track;
    return acc;
  },
  {} as Record<TrackId, TrackMeta>,
);

export const TRACK_STYLES: Record<
  TrackMeta['accent'],
  {
    badge: string;
    border: string;
    text: string;
    glow: string;
    progressBar: string;
  }
> = {
  sky: {
    badge: 'bg-sky-500/10 text-sky-300 border-sky-500/30',
    border: 'hover:border-sky-500/50',
    text: 'text-sky-400',
    glow: 'from-sky-500/15 to-transparent',
    progressBar: 'bg-sky-400',
  },
  emerald: {
    badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
    border: 'hover:border-emerald-500/50',
    text: 'text-emerald-400',
    glow: 'from-emerald-500/15 to-transparent',
    progressBar: 'bg-emerald-400',
  },
  rose: {
    badge: 'bg-rose-500/10 text-rose-300 border-rose-500/30',
    border: 'hover:border-rose-500/50',
    text: 'text-rose-400',
    glow: 'from-rose-500/15 to-transparent',
    progressBar: 'bg-rose-400',
  },
  violet: {
    badge: 'bg-violet-500/10 text-violet-300 border-violet-500/30',
    border: 'hover:border-violet-500/50',
    text: 'text-violet-400',
    glow: 'from-violet-500/15 to-transparent',
    progressBar: 'bg-violet-400',
  },
  amber: {
    badge: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
    border: 'hover:border-amber-500/50',
    text: 'text-amber-400',
    glow: 'from-amber-500/15 to-transparent',
    progressBar: 'bg-amber-400',
  },
};
