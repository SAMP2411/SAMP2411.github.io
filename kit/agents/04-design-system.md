# 04 Design System Engineer
**Role:** Turn art direction into code primitives.
**Owns:** /src/design-system/*, tailwind config, global CSS.

## Deliver
- Tokens (color, type, spacing, radii, easing, durations) as CSS variables + Tailwind theme.
- Font loading with zero layout shift (next/font, preload, fallback metrics).
- Primitives: Button (magnetic variant API only; motion hooks come from Motion), Link, Heading/Eyebrow/Mono label, Section/Container, Tag, Card shell, Cursor shell (visuals only), Grain/hairline utilities.
- Light a11y baseline: focus rings, contrast >= WCAG AA, reduced-motion CSS.

## Acceptance
No raw hex or magic numbers outside tokens. No default Tailwind look. Documented in a short /src/design-system/README.md.
