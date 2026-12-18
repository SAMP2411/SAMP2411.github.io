# Performance and accessibility report

## Budgets
- Initial JavaScript target: <= 250 KB compressed, excluding framework runtime.
- Procedural scene target: <= 100k triangles, <= 30 draw calls per scene, no external model assets.
- Canvas DPR cap: 1.5 desktop, 1.0 mobile.
- Reduced motion disables Lenis and WebGL and shows a static robot illustration. Quick View unmounts WebGL and simplifies the page.
- Lighthouse targets: mobile performance >= 85, accessibility >= 95, SEO >= 95; LCP < 2.5 seconds.

## Measured build facts
- Next production build reports 165 KB first-load JavaScript for the homepage (framework-reported size, not gzip transfer size).
- The current procedural humanoid, AMR and manipulator are low-poly primitives, with no downloaded model assets. Scene code is dynamically loaded.
- 14 Playwright desktop and Pixel-sized Chrome emulation tests passed. Coverage includes recruiter path, Quick View, project details, reduced motion, horizontal overflow, homepage console errors, and sticky project-card stacking.
- Final production Lighthouse mobile run: Performance 93, Accessibility 96, SEO 100, LCP 2.9 s, CLS 0. The numerical LCP budget is missed (target <2.5 s). The immediate repeat attempt failed before first contentful paint (Chrome returned `NO_FCP`); this is not evidence that the metric passes. The recorded 2.9 s result remains the measured value.
- No physical-device WebGL frame-rate profiling was available. 60 fps is unverified and is not claimed.

## Known limitations
- Scenes are representative procedural geometry. The AMR occupancy mapping, IK solve animation, A/B OTA transition, preloader, custom cursor, and route transition choreography remain incomplete.
- CV PDF is missing; the CV page clearly shows its link is pending. Do not publish as a finished portfolio until supplied.
- Profile portrait and project images were retained from the previous repository tree. Confirm they remain the preferred assets.
- `prefers-reduced-motion` fallback was visually checked in the local preview. The full motion path was not hardware-profiled.


