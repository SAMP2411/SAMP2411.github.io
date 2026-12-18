# Samarth Patel — local portfolio

This is a local Git repository containing an isolated copy of the portfolio app. It has no GitHub remote and does not publish to Lovable or the live site. The app is a React + TypeScript + TanStack Start project built with Vite.

## Run locally

Requirements: Node.js 24+ and npm 11+.

```sh
npm install
npm run dev
```

`npm install` needs a connection the first time (or a populated npm cache); runtime fonts and displayed image assets are checked into `public/assets/`. The page may still link outward to case studies, source repositories, résumé and email when those links are selected.

## Verify

```sh
npm run test -- --maxWorkers=2
npx tsc --noEmit
npm run build
npm run lint
```

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the application boundaries and offline constraints, and [`PROJECT_PLAN.md`](PROJECT_PLAN.md) for the milestone tracker and evidence. The visual WebGL scene has a static local illustration fallback and honors reduced motion.
