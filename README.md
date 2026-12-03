# StackLens — 3–4 YoE Visual Engineering Platform

An interactive **Next.js + Tailwind CSS** visual learning platform for **MERN** and **Laravel + Vue.js** engineers targeting **3–4 years of experience (mid-to-senior)** mastery across stack internals, **System Design**, and **DevOps**.

Instead of static text summaries, every concept is powered by reusable interactive visual engines, real production incident gotchas, MERN ↔ Laravel+Vue architectural translations, and hands-on verification checklists.

---

## Project Documentation

All planning, curriculum, and architecture specs live inside `docs/`:

- **[Project Documentation & Architecture](./docs/PROJECT_DOCUMENTATION.md)** — Product specs, Next.js App Router routes, TypeScript schema, 5 visual engine designs, and hosting strategy.
- **[Master Curriculum (101 Topics)](./docs/CURRICULUM_TOPICS.md)** — Complete 5-track topic registry with slugs, priority tags, reusable visual engine mappings, and 3–4 YoE focus areas.
- **[Development Phases Plan](./docs/DEVELOPMENT_PHASES.md)** — 6-phase rollout plan from Phase 0 shell to all 101 topics, Rosetta Stone, and Readiness Diagnostic.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, SSG via `generateStaticParams`) + TypeScript
- **Styling:** Tailwind CSS v4 + `clsx` + `tailwind-merge`
- **Visuals & Code:** Framer Motion + Lucide React + Shiki (build-time syntax highlighting)
- **Persistence (v1):** Browser `localStorage` via `useProgress` (no database or auth required)
- **Hosting:** Zero-config deploy to Vercel, Cloudflare Pages, or Netlify

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

- `npm run dev` — Start local development server
- `npm run build` — Production build + static page generation
- `npm run lint` — Run ESLint checks
- `npx tsc --noEmit` — Run TypeScript typechecking

---

## Current App Routes

- `/` — Command Center & 5-Track Overview
- `/tracks` — Filterable Master Curriculum Explorer (`Cmd+K` search available globally)
- `/tracks/[track]` — Track Roadmap (`shared`, `mern`, `laravel-vue`, `system-design`, `devops`)
- `/tracks/[track]/[slug]` — 4-Tab Interactive Concept Studio (`Visual Lab`, `Prod Gotcha`, `Stack Bridge`, `Hands-On & Check`)
- `/compare` — MERN ↔ Laravel + Vue.js Rosetta Stone
- `/readiness` — 3–4 YoE Production Readiness Diagnostic
