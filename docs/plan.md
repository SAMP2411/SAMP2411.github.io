# Build plan

## Phase 0 — Plan
- P0.1 Creative Director role pass — docs/art-direction.md — complete. Acceptance: concrete tokens, scene notes, anti-cliché rules.
- P0.2 UX/IA role pass — docs/ux.md — complete. Acceptance: scene ranges, recruiter path, Quick View, responsive and focus rules.
- P0.3 Brand/Copy role pass — content/site-config.ts and docs/open-todos.md — initial verified configuration complete. Full page copy follows in Phase 1. Acceptance: claims trace only to docs/client-facts.md.
- P0.4 Asset and contact inventory — public/assets and docs/asset-credits.md — profile photo preserved from main; verified links recorded. Acceptance: provenance and missing items documented.
- P0.5 Orchestrator plan — this document — complete. Acceptance: dependencies and gates documented.

## Phase 1 — Foundations
- P1.1 scaffold Next App Router, TypeScript, Tailwind, lint, formatting and Playwright. Owner role pass: Frontend + QA. Depends on P0.
- P1.2 design tokens and primitives in src/design-system. Owner: Design System. Depends on P0.1.
- P1.3 content data, all case study copy, metadata and config. Owner: Brand/Copy. Depends on P0.3.
- P1.4 shared scene/store contracts in src/contracts.ts. Owner: Orchestrator. Depends on P0.2.
- Gate: install, lint, typecheck, build; content traceability.

## Phase 2 — Build
- P2.1 procedural humanoid, AMR, manipulator, OTA visual in src/three. Owner: Robotics.
- P2.2 Lenis/GSAP scroll mapping, preloader and micro-interactions in src/motion. Owner: Motion.
- P2.3 App Router pages, Quick View, recruiter panel and project routes in src/app and src/components. Owner: Frontend.
- Dependencies: P1.1–P1.4. Shared state must follow src/contracts.ts.
- Gate: full content works with WebGL and motion disabled.

## Phase 3 — Integration
- P3.1 integrate scenes and route data, resolve requests in docs/requests.md. Owner: Orchestrator.
- P3.2 reviewer pass for visual direction and functional behavior. Owners: Creative Director, UX, Copy role passes.
- Gate: no ownership conflicts; run lint, typecheck and production build.

## Phase 4 — Hardening
- P4.1 performance and accessibility audit, veto power. Owner: Performance/A11y.
- P4.2 Playwright responsive, navigation, CV and console checks. Owner: QA.
- P4.3 recruiter and senior designer red-team review; fix major/blocker findings. Owner: Red Team + Orchestrator.
- Gate: document measured Lighthouse, LCP, runtime budget and known device limitations. Do not claim a metric without evidence.

## Dependencies
P0 → P1.1/P1.2/P1.3/P1.4 → P2.1/P2.2/P2.3 → P3 → P4. Content and navigation remain readable if any animation or WebGL fails.

## Constraints and open items
Use only approved facts in docs/client-facts.md. Email, LinkedIn and GitHub URLs are verified from existing repository materials. CV PDF, preferred portrait confirmation, exact availability date, domain and analytics remain TODOs. The checked-in profile image is retained with provenance, pending confirmation before launch.
