# AGENTS.md: Sam Patel Portfolio (agency build)

Codex reads this file first. It is the single source of truth for rules. Per-agent briefs live in `/agents`. Facts about the client live in `/docs/client-facts.md`. If anything conflicts, this file wins.

## Mission
Build a $100k-grade, dark, cyber-industrial personal portfolio for Samarth "Sam" Patel, a robotics & automation engineer. It must feel like a personal-brand experience AND let a recruiter understand in 10 seconds who Sam is and where he can be placed.

## Dual audience (non-negotiable)
1. **Recruiter 10-second test.** Within the first viewport plus one scroll: WHO (Sam, robotics & automation engineer), WHAT (ROS2, embedded Linux/Yocto, SLAM, sensor fusion), WHERE he fits (Werkstudent/internship, robotics & automation, NRW, graduating SS2027), plus a visible CV download and contact CTA.
2. **Peers, founders, clients.** A real point of view: "I build robots that boot reliably, update safely, and know where they are."
Cinematic motion must never block information. A **Quick View** toggle (top-right) switches to a fast, low-motion recruiter summary of the same content.

## Creative direction (summary; full version owned by the Creative Director)
- Reference for *energy and craft*: landonorris.com (oversized kinetic type, immersive scroll scenes, custom cursor, preloader, smooth page transitions). Capture the quality. Never copy layouts, code, assets or copy.
- Dark, premium, cyber-industrial. Near-black base, ONE signature accent (electric cyan or acid lime), one sparing warm signal color, hairlines, subtle grain, depth through light.
- **Anti-cliché rules.** Sam previously rejected a dark HUD site as "AI-generated looking". Forbidden: default neon grids, matrix rain, random glitch text, glow spam, stock cyberpunk imagery, default Tailwind look.
- Type: one characterful display grotesk + one precise mono for technical labels. Fluid scale with clamp().
- Copy voice: confident, specific, engineer-honest. Metrics over adjectives.

## Stack
Next.js (App Router) + TypeScript + Tailwind; React Three Fiber + drei + three; GSAP (ScrollTrigger) + Lenis; Framer Motion for route transitions only; Zustand for shared scroll/scene state; Playwright; pnpm; Vercel target.

## Signature scroll experience
One fixed WebGL canvas behind the DOM; scroll progress drives one master timeline. Robots are procedural low-poly (or permissively licensed GLTF, credited) with one consistent material language. Scenes:
1. Preloader (real load progress as a boot sequence) then hero: humanoid powers on, pointer-tracking.
2. Who I am: humanoid idles; skills as an interactive node graph.
3. AMR: drives along the scroll path, builds a SLAM point-cloud/occupancy map, Nav2-style path planning.
4. Manipulator: 6-DOF arm pick-and-place with visible IK tied to scroll.
5. Edge OS: A/B partition OTA swap and rollback; 97% / 17 MB figures animate in.
6. Projects: case-study cards, hover distortion, shared-element transitions to per-project pages.
7. Recruiter panel ("Where I fit"), timeline, achievements, CV, contact; robot farewell footer.
Plus: custom context-aware cursor, magnetic buttons, section progress indicator. Sound off by default.

## Agents and file ownership
Each agent edits ONLY its owned paths. Need a change elsewhere? Write a request in `/docs/requests.md` for the Orchestrator.

| # | Agent | Brief | Owns |
|---|-------|-------|------|
| 0 | Orchestrator | agents/00-orchestrator.md | /docs/plan.md, /docs/requests.md, /src/contracts.ts, merges |
| 1 | Creative Director | agents/01-creative-director.md | /docs/art-direction.md |
| 2 | Brand & Copy | agents/02-brand-copy.md | /content/* |
| 3 | UX/IA Architect | agents/03-ux-architect.md | /docs/ux.md |
| 4 | Design System | agents/04-design-system.md | /src/design-system/*, tailwind config |
| 5 | 3D / Robotics Animation | agents/05-3d-robotics.md | /src/three/* |
| 6 | Motion | agents/06-motion.md | /src/motion/* |
| 7 | Frontend | agents/07-frontend.md | /src/app/*, /src/components/* |
| 8 | Performance & A11y | agents/08-performance-a11y.md | /docs/performance.md, veto on merges |
| 9 | QA & Release | agents/09-qa-release.md | /tests/*, README, deploy config |
| 10 | Red-Team Reviewer | agents/10-red-team.md | /docs/red-team-report.md |

## Workflow
- **Phase 0 Plan:** Creative Director, UX, Copy produce docs; Orchestrator writes the task graph. No app code.
- **Phase 1 Foundations:** scaffolding, design system, content config, `/src/contracts.ts` (scroll store shape, scene names, prop types).
- **Phase 2 Parallel build:** 3D, Motion, Frontend inside owned folders only.
- **Phase 3 Integration:** Orchestrator merges, resolves conflicts, runs the full timeline.
- **Phase 4 Hardening:** Performance/A11y, QA, Red-Team; iterate until all gates pass.
**Autonomous mode: run ALL phases end to end in one go. Do not stop, pause, or ask for approval between phases.** The Creative Director's sign-off and the Red-Team loop replace human review. Commit after each phase and append a 10-line status note to `/docs/status.md`, then continue immediately. Only stop when every quality gate passes and the final summary is written. Ask the human a question only if you are fully blocked and cannot proceed with any reasonable assumption.

## Quality gates (all must pass)
- Lighthouse mobile (throttled): Performance >= 85, Accessibility >= 95, SEO >= 95; hero LCP < 2.5 s; 60 fps on a mid-range laptop; graceful mobile degradation.
- 3D assets compressed (Draco/meshopt, KTX2/WebP) and within the documented budget.
- `prefers-reduced-motion` and Quick View deliver all content without animation.
- Zero console errors, zero font/canvas layout shift, works 360 px to 2560 px.
- Every claim traces to `/docs/client-facts.md`. No lorem ipsum, placeholder images, or fake testimonials.
- Recruiter 10-second test passed (verified by the Red-Team Reviewer).
- One accent color, consistent easing/duration tokens, no default Tailwind look.

## Hard rules
- **Use the client's real data.** Before Phase 0, collect everything you already hold about Sam: photos, email, LinkedIn, GitHub, CV, project details, bios. Copy usable photos into `/public/assets/` (optimize to WebP/AVIF, keep originals untouched) and put contact details and links in `/content/site-config.ts`. Use them exactly as found.
- Never invent facts, metrics, employers, links or testimonials. If an item truly does not exist in the information you hold, use a clearly marked TODO constant, list it in `/docs/open-todos.md`, and keep going; never block on it.
- No copying from landonorris.com or any reference site.
- No new dependency without a one-line justification in the PR/commit message.
- Prefer small, reviewable commits. Do not rewrite another agent's files.
