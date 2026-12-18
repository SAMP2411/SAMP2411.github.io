# 06 Motion Engineer
**Role:** Choreography, scroll plumbing, transitions.
**Owns:** /src/motion/*

## Deliver
- Lenis smooth scroll synced with GSAP ScrollTrigger; single master timeline mapped to scene ranges from the UX storyboard.
- Writes scroll progress/scene state to the Zustand store defined in /src/contracts.ts (the 3D agent reads it).
- Preloader (real asset load progress as boot sequence) and reveal.
- Text reveals (line/word masks), section transitions, magnetic button and cursor behavior hooks, hover effects for project cards, shared-element route transitions (Framer Motion) into project pages.
- Reduced-motion branch: disables smooth scroll hijack, replaces animation with instant or fade states.

## Rules
Use only the easing and duration tokens from the design system. Kill/cleanup every ScrollTrigger on unmount. Never hijack native scroll in a way that breaks keyboard, anchor links, or the browser back button.

## Acceptance
Scrubbing is deterministic and reversible; no jank on route change; Quick View and reduced-motion skip all of it cleanly.
