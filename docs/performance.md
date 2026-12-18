# Performance and accessibility report

## Budgets
- Initial JavaScript target: <= 250 KB compressed, excluding framework runtime.
- Procedural scene target: <= 100k triangles, <= 30 draw calls per scene, no external model assets.
- Canvas DPR cap: 1.5 desktop, 1.0 mobile.
- Reduced motion disables WebGL and shows a static robot illustration. Quick View unmounts WebGL and simplifies the page.
- Lighthouse targets: mobile performance >= 85, accessibility >= 95, SEO >= 95; LCP < 2.5 seconds.

## Measured build facts
- Next production build reports 174 KB first-load JavaScript for the homepage (framework-reported size, not gzip transfer size).
- The humanoid scene is restored from v1 and its scroll-linked See / Interpret / Act animation is dynamically loaded on the first scroll. Until then, the static illustration keeps the first viewport available for reading. The AMR and manipulator remain lightweight procedural scenes.
- The v1 catalog and its four-feature scroll stack are restored; the complete catalog contains 13 projects.
- 14 Playwright desktop and Pixel-sized Chrome emulation tests passed after restarting the dev server. Coverage includes recruiter path, Quick View, project details, reduced motion, horizontal overflow, homepage console errors, and sticky project-card stacking.
- The last saved Lighthouse mobile run predates scroll-triggered scene loading: Performance 79, Accessibility 100, SEO 100, LCP 4.0 s, FCP 4.0 s, CLS 0. It misses the performance and LCP budgets. No Lighthouse run has been recorded against the latest scroll-triggered version, so its effect is unmeasured.
- No physical-device WebGL frame-rate profiling was available. 60 fps is unverified and is not claimed.

## Known limitations
- The restored humanoid is a hand-built procedural Three.js scene, not an imported robot asset. The AMR occupancy mapping, IK solve animation, A/B OTA transition, preloader, custom cursor, and route transition choreography remain incomplete.
- CV PDF is missing; the CV page clearly shows its link is pending. Do not publish as a finished portfolio until supplied.
- Profile portrait and project images were retained from the previous repository tree. Confirm they remain the preferred assets.
- `prefers-reduced-motion` fallback was checked by browser tests. The full motion path was not hardware-profiled.


