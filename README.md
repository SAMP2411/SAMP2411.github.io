# Samarth Patel — portfolio

The app is a React + TypeScript + TanStack Start project built with Vite. Its source is kept alongside the generated static site in this repository.

## Run locally

Requirements: Node.js 24+ and npm 11+.

```sh
npm install
npm run dev
```

`npm install` needs a connection the first time (or a populated npm cache); runtime fonts and displayed image assets are checked into `public/assets/`. Existing project case studies are in `public/project/` and are served from this site.

## Publish

GitHub Pages serves the repository root on `main`. After changing the app, run `npm run build`, then copy the contents of `.output/public/` into the repository root and commit both the source and generated files. The build workflow checks that the static output can be generated.

## Verify

```sh
npm run test -- --maxWorkers=2
npx tsc --noEmit
npm run build
npm run lint
```

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the application boundaries and offline constraints, and [`PROJECT_PLAN.md`](PROJECT_PLAN.md) for the milestone tracker and evidence. The visual WebGL scene has a static local illustration fallback and honors reduced motion.
