# UX and scroll storyboard

## Sitemap
- / single scroll story with scene sections and recruiter panel
- /projects/[slug] six case studies
- /cv rendered resume and download action
- /contact email and social links
- /not-found recovery links

## Scroll storyboard
Ranges use normalized story progress and are implementation targets, not a requirement to pin every section.
- 0–12% Boot/hero. Boot resolves when critical assets finish. Keep identity, role, skills, availability, CV and contact in first viewport. Pointer motion only on desktop.
- 12–23% About. Humanoid settles; biography and accessible skills graph reveal. No content gated on the graph.
- 23–38% AMR. Path and map build together. Captions connect navigation work to TurtleBot3, Telepresence and UGV cases.
- 38–52% Manipulator. Arm follows pick, transfer and place phases. Include the <1 mm IK claim only beside UR10 context.
- 52–65% Edge OS. Active slot swaps A to B, verifies and demonstrates rollback. Show 97% build-time reduction and 17 MB RAM footprint beside the project details.
- 65–82% Project cards. Six evidence-led cards enter in sequence and link to stable project routes.
- 82–100% Recruiter panel/footer. Role fit, NRW, education timing, achievements, CV, email and social links.

## Recruiter path
CV and email CTAs appear in global navigation and hero. Navigation supports direct anchors. CV or contact is reachable in one activation from any scroll position.

## Quick View
Top-right button labeled Quick View. It switches to a concise recruiter summary, removes the WebGL canvas and smooth-scroll effects, and preserves links and case studies. Persist in session storage. Toggle is keyboard reachable and announces state.

## Responsive
- 360–767px: native scroll, no cursor effects, simplified scene geometry, lower point count, controls remain visible, project cards become full-width stacked cards.
- 768–1199px: intermediate quality tier, two-column projects where available, no hover-only meaning.
- 1200–2560px: full scene quality and 12-column content grid.
- Respect reduced motion by disabling scrub animation and showing representative static robot poses.

## Focus and transitions
DOM order follows reading order. Skip link first. Navigation anchors use native scrolling. Route transitions are short fades only, never delay interaction. Focus is restored to page heading after route change. Every project card link has a visible focus ring.
