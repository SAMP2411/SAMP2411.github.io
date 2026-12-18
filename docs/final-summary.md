# Final summary

## Delivered
- **Creative Director role pass:** dark industrial direction, restrained cyan/amber palette, motion notes and anti-cliché guidance in `docs/art-direction.md`.
- **UX/IA role pass:** section storyboard and recruiter-first information path in `docs/ux.md`.
- **Brand/Copy role pass:** fact-bound site configuration and six project summaries/case studies; no invented metrics.
- **Design System role pass:** shared colors, spacing and motion tokens in `src/design-system/tokens.css`.
- **Robotics role pass:** procedural humanoid, AMR and manipulator scenes under `src/three/`.
- **Motion role pass:** GSAP/ScrollTrigger, Lenis and shared scroll state in `src/motion/`.
- **Frontend role pass:** responsive App Router pages, Quick View, project case studies, CV and contact routes.
- **Performance/A11y role pass:** reduced-motion and mobile fallbacks, documented audits and outstanding performance constraints.
- **QA role pass:** build, lint, typecheck, and 14 desktop/mobile Playwright checks.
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
See `docs/open-todos.md`. The CV PDF, preferred portrait, availability date, domain/analytics preference and project evidence/source links need confirmation. The LCP budget and 60 fps gate remain unverified or missed; the full scroll choreography is incomplete.

## Verification
`pnpm lint`, `pnpm typecheck`, `pnpm build`, and 14 Playwright tests passed. Latest recorded Lighthouse mobile scores: 93 Performance, 96 Accessibility, 100 SEO; LCP 2.9 s (fails the <2.5 s budget), CLS 0. See `docs/performance.md` and `reports/` for the audit output.

