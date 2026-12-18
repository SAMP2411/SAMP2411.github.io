# Final summary

## Delivered
- **Creative Director role pass:** dark industrial direction, restrained cyan/amber palette, motion notes and anti-cliché guidance in `docs/art-direction.md`.
- **UX/IA role pass:** section storyboard and recruiter-first information path in `docs/ux.md`.
- **Brand/Copy role pass:** fact-bound site configuration and project content sourced from the existing 13-project v1 catalog; no invented metrics.
- **Design System role pass:** shared colors, spacing and motion tokens in `src/design-system/tokens.css`.
- **Robotics role pass:** restored the detailed v1 procedural humanoid and scroll-linked See / Interpret / Act animation, alongside the AMR and manipulator scenes under `src/three/`.
- **Motion role pass:** GSAP/ScrollTrigger, Lenis and shared scroll state in `src/motion/`.
- **Frontend role pass:** responsive App Router pages, Quick View, project case studies, CV and contact routes.
- **Performance/A11y role pass:** reduced-motion and mobile fallbacks, documented audits and outstanding performance constraints.
- **Recovery pass:** restored the v1 project catalog, feature imagery, section content and four-card sticky project stack in v2. The humanoid scene loads on first scroll, leaving the static hero visible during initial reading.
- **QA role pass:** build, lint, typecheck, and 14 desktop/mobile Playwright checks passed on the recovered version.
- **Red-Team role pass:** recruiter path review and outstanding major findings in `docs/red-team-report.md`.

## Run locally
Requires Node.js 22 and pnpm 11.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Production check: `pnpm build` then `pnpm start`. CI workflow lives at `.github/workflows/ci.yml`.

## Deploy
The project targets Vercel. Connect the repository and deploy branch `v2` as a preview. Do not treat it as launch-ready until the CV is supplied and the open red-team/performance gates are closed.

## Open TODOs
See `docs/open-todos.md`. The CV PDF, preferred portrait, availability date, domain/analytics preference and project evidence/source links need confirmation. The saved Lighthouse audit predates the latest loading change and measured LCP at 4.0 s; current performance and 60 fps remain unverified. Some non-humanoid scene choreography is incomplete.

## Verification
`pnpm lint`, `pnpm typecheck`, `pnpm build`, and 14 desktop/mobile Playwright tests passed. The last saved Lighthouse mobile run predates scroll-triggered scene loading: Performance 79, Accessibility 100, SEO 100; LCP 4.0 s (misses the <2.5 s budget), CLS 0. Re-audit the current code before making a performance claim. See `docs/performance.md` and `reports/` for the raw audit.

