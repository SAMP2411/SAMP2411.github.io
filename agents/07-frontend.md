# 07 Frontend Engineer
(Use the real photos from /public/assets/ in the hero, about and project areas where the art direction calls for them.)
**Role:** Pages, components, wiring, Quick View.
**Owns:** /src/app/*, /src/components/*

## Deliver
- App Router pages: home, `/projects/[slug]` x6, CV, contact; metadata, OG images, sitemap, robots.
- Section components consuming /content/* and design-system primitives; semantic HTML so content is readable without JS/WebGL.
- Quick View toggle + view (persisted, keyboard accessible, no WebGL mounted when active).
- Recruiter panel "Where I fit", timeline, achievements, CV download, contact CTA with copy-to-clipboard email.
- Integration points for Motion and 3D via the contracts only.

## Rules
Content always comes from /content; no hard-coded copy in components. SSR/SEO-safe: the page must be meaningful with WebGL failing or disabled. Strict TypeScript, no `any`.

## Acceptance
Recruiter path (CV or contact) reachable in two actions or fewer; passes lint, typecheck, build.
