# Samarth Patel — robotics portfolio v2

## Run locally
Use Node.js 20.9 or newer and pnpm. Run pnpm install, then pnpm dev and open http://localhost:3000.

## Checks
- pnpm lint
- pnpm typecheck
- pnpm build
- pnpm test:e2e

## Deploy
Import this repository and the v2 branch in Vercel. Use the default Next.js build and output settings. Set the project domain after Sam confirms it.

## Edit content
Verified facts and projects are stored in content/projects.ts and content/site-config.ts. Replace TODO_CV_PDF_URL only after the PDF is supplied. Do not invent missing contact links or project claims. The current profile photo provenance is documented in docs/asset-credits.md.

## Architecture
Scroll state and scene identifiers are in src/contracts.ts and src/motion/store.ts. Procedural scene primitives are in src/three. The 3D canvas is omitted in Quick View and when reduced motion is enabled.
