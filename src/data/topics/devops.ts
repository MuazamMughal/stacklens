import type { TopicDefinition } from '@/types/curriculum';

export const DEVOPS_TOPICS: TopicDefinition[] = [
  {
    id: 86,
    slug: 'docker-multistage-builds',
    track: 'devops',
    section: 'B. Docker & Containerization',
    title: 'Multi-Stage Dockerfiles (Shrinking Node/PHP/Vue Production Images)',
    summary:
      'Separating heavy build toolchains (compilers, npm devDependencies, Composer) from tiny runtime images to cut image size by 85%+ and eliminate attack surface.',
    priority: 'Core Must-Know',
    engine: 'QueryProfiler',
    estimatedMinutes: 7,
    visual: {
      engine: 'QueryProfiler',
      variants: [
        {
          id: 'single-stage',
          label: 'Before: Naive Single-Stage Dockerfile',
          status: 'slow',
          code: {
            language: 'dockerfile',
            filename: 'Dockerfile.bad',
            code: `FROM node:22          # ~1.1 GB full Debian + compilers
WORKDIR /app
COPY . .              # Busts cache on ANY source change!
RUN npm install       # Installs devDependencies + build tools
RUN npm run build
CMD ["node", "dist/server.js"]`,
          },
          metrics: [
            { label: 'Final Image Size', value: '1.38 GB', bad: true },
            { label: 'Deploy / Pull Time', value: '~48 sec', bad: true },
            { label: 'CVEs / Attack Tools', value: '140+ (gcc, curl, git)', bad: true },
          ],
          planRows: [
            {
              stage: 'Layer 1: node:22',
              detail: 'Full Debian OS + Python + GCC + Git',
              costNote: '1,100 MB',
              highlight: 'danger',
            },
            {
              stage: 'Layer 2: COPY . .',
              detail: 'Invalidates npm install cache on every code edit',
              costNote: '+280 MB devDeps',
              highlight: 'danger',
            },
          ],
          explanation:
            'Shipping TypeScript compilers, Jest, Vite, and Debian build tools in production bloats registry pushes, slows autoscaling cold starts, and widens CVE exposure.',
        },
        {
          id: 'multi-stage',
          label: 'After: Multi-Stage + Layer Caching',
          status: 'optimized',
          code: {
            language: 'dockerfile',
            filename: 'Dockerfile',
            code: `FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
USER node
COPY --from=builder --chown=node:node /app/dist ./dist
COPY --from=builder --chown=node:node /app/node_modules ./node_modules
CMD ["node", "dist/server.js"]`,
          },
          metrics: [
            { label: 'Final Image Size', value: '142 MB' },
            { label: 'Deploy / Pull Time', value: '~4 sec' },
            { label: 'Security Posture', value: 'Non-root (USER node)' },
          ],
          planRows: [
            {
              stage: 'Stage 1 (Discarded)',
              detail: 'Compiles TS/Vite bundle & prunes devDependencies',
              costNote: '0 MB in final image',
              highlight: 'neutral',
            },
            {
              stage: 'Stage 2: node:22-alpine',
              detail: 'Copies only dist/ + prod node_modules as non-root user',
              costNote: '142 MB total',
              highlight: 'success',
            },
          ],
          explanation:
            'Only compiled artifacts and production dependencies survive into the runner stage. Copying `package*.json` first preserves dependency cache across code edits.',
        },
      ],
    },
    gotcha: {
      title: 'Missing `.dockerignore` causing `node_modules` / `.env` / `.git` to leak into image layers',
      symptom:
        'Build context uploads 900MB on every `docker build`, local macOS native binaries overwrite Linux ones, or `.env` secrets get permanently baked into an image layer.',
      rootCause:
        'Without `.dockerignore`, `COPY . .` copies host `node_modules`, `.git`, and `.env` directly into the build context.',
      badCode: {
        language: 'bash',
        filename: '(no .dockerignore present)',
        code: `# Host .env and .git end up inside image layers!
docker history my-app:latest`,
      },
      goodCode: {
        language: 'bash',
        filename: '.dockerignore',
        code: `node_modules
vendor
.git
.env
.env.*
dist
coverage`,
      },
      takeaway:
        'Always pair multi-stage Dockerfiles with a strict `.dockerignore` and run as a non-root `USER`.',
    },
    stackBridge: {
      mern: {
        toolOrPattern: 'Next.js `output: "standalone"` / Node Alpine Multi-Stage',
        summary:
          'Copy `package*.json` first, build TS/Next.js in `builder`, and copy `.next/standalone` or `dist/` + pruned `node_modules` into `node:22-alpine`.',
      },
      laravelVue: {
        toolOrPattern: '3-Stage Build: Composer (`vendor`) + Node (`public/build`) -> `php-fpm-alpine`',
        summary:
          'Stage 1 runs `composer install --no-dev --optimize-autoloader`, Stage 2 runs `npm run build` (Vite/Vue), and Stage 3 (`php:8.3-fpm-alpine`) copies only `vendor/`, `public/build/`, and app source.',
      },
    },
    handsOnChecklist: [
      'Run `docker images` and `docker history <image>` to inspect exact layer sizes.',
      'Verify `.dockerignore` excludes `.git`, `.env*`, `node_modules`, and `vendor`.',
      'Confirm `docker run --rm <image> whoami` prints a non-root user (`node` or `www-data`).',
    ],
    interviewQuestions: [
      {
        question: 'Why does placing `COPY package*.json ./` before `COPY . .` speed up CI builds dramatically?',
        whatInterviewersLookFor:
          'Understanding Docker layer cache invalidation top-to-bottom.',
        modelAnswer:
          'Docker caches each instruction layer until an input changes. When any instruction invalidates, every subsequent layer must rebuild. Putting `package*.json` + `npm ci` before `COPY . .` ensures dependencies only reinstall when lockfiles change, not on every application code commit.',
      },
    ],
    relatedSlugs: ['docker-images-layers-caching', 'docker-container-security'],
  },
];
