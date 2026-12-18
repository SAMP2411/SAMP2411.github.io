# Art direction

## Direction
Robotics as precision machinery, presented with motorsport pacing. Use strong scale changes and immersive scene continuity while keeping the site original in layout, imagery, language, and code. No grids, glitch effects, fake telemetry, or decorative HUDs.

## Tokens
- Canvas: #07080A. Raised surface: #111419. Text: #F2F1EC. Muted text: #9B9EA4. Hairline: #FFFFFF24.
- Signature accent: electric cyan #8CEBFF. Warm status signal: amber #F3B36B, limited to state labels and measurement highlights.
- Display: Space Grotesk, OFL, 400–700. Technical labels: IBM Plex Mono, OFL, 400–600. Use local font files when present; otherwise system fallbacks until licensed font files are placed.
- Fluid display scale: clamp(2.5rem, 9vw, 9rem). Section heading clamp(2.25rem, 5vw, 5rem). Body 1–1.125rem, line height 1.55. Technical labels .7rem, uppercase, .12em tracking.
- Content width 76rem; wide viewport 12-column grid; mobile 4-column grid. Spacing base .5rem. Section padding clamp(4rem, 11vw, 10rem).
- Motion easing cubic-bezier(.22,1,.36,1). Short 180ms, standard 420ms, scene 900ms. Scroll maps continuously and reversibly. Static information is always visible.
- Materials are matte charcoal metal, restrained cyan edge light, soft neutral key light and a warm practical signal. No bloom by default.
- Hairlines define section edges. Grain opacity below .035 and never over body copy.

## Scene notes
1. Boot and hero. A restrained typographic boot state reflects real asset readiness. The humanoid silhouette resolves in place. Name and role remain readable over a quiet shadow field.
2. About. Humanoid settles into a calm idle. Skill nodes use labels and lines, with keyboard-accessible equivalents.
3. AMR. A small mobile robot follows one clear path. Mapping points accumulate in clusters, with a single lidar sweep and a visible planned route.
4. Manipulator. Six linked joints move a part along a short pick-and-place path. Show IK as a measured target and joint solution, not fake code.
5. Edge OS. Two labeled system partitions exchange active state. A clear rollback state supports the OTA story and the two verified metrics.
6. Projects. Evidence images and case-study panels use layered depth and shared visual anchors. Avoid distortion that harms reading.
7. Fit and farewell. Text-led role fit and contact panel, with the robot receding quietly.

## Interaction
Keep cursor changes subtle and context-specific. Magnetic response is capped at 4px and only for pointer devices. Focus and touch have equivalent states. Sound remains off and no audio controls are needed.

## Do / don't
Do use measured spacing, legible labels, light on physical forms, and motion tied to scroll.
Don't use matrix rain, random glitch type, neon grids, stock cyberpunk art, glow spam, fake dashboards, or copied layouts.

## Sign-off
Accept when every screen uses one accent, type hierarchy is consistent, content contrast meets WCAG AA, and the storyboard reads without animation.
