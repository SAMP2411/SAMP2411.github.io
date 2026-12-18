# Portfolio offline rebuild — plan and milestones

Owner: Samarth Patel  
Status date: 2026-12-17  
Scope: work from a local source snapshot, make the portfolio simpler to browse, and verify it locally/offline before considering any external repository or deployment.

## Goal and constraints

Create a reliable, locally runnable portfolio from the latest approved Lovable source snapshot. It should be easy to scan by scrolling, keep all 13 public projects discoverable, and retain deeper details as optional. Preserve accurate role/project boundaries, the conceptual-only humanoid animation label, reduced-motion and WebGL fallbacks, and keyboard accessibility. The Unitree G1 photograph was expressly removed and must remain absent.

This plan does not authorize changing the existing live site or publishing a GitHub repository. The repository currently exists only in this workspace. The immediate goal is local development and offline verification; deployment is outside scope until separately authorized.

## Milestones

| Milestone | Status (2026-12-17) | Evidence / exit criteria |
|---|---|---|
| **M0 — Snapshot and isolate** | **Complete** | Latest source snapshot (`92f2801b1bb93ec5fa92648bb332b74bdc07ee37`) is present under `code/portfolio-offline/`; local root commit `b2f8e95` records the import. The local repository has no GitHub remote. |
| **M1 — Document architecture and workflow** | **Complete** | `docs/ARCHITECTURE.md` records app layers, data/rendering boundaries, external dependencies and local validation commands; this plan records status and blockers. Documentation only; no application code changed in this milestone. |
| **M2 — Bootstrap the toolchain** | **Complete (npm bootstrap)** | On 2026-12-17, Node `v24.24.0` and npm `11.21.0` were used. `npm install --no-audit --no-fund` succeeded: 531 packages in 41 seconds, generating `package-lock.json`. Bun is not installed. Network was required for this initial dependency bootstrap; this does not prove offline runtime. |
| **M3 — Replace remote runtime resources** | **Complete for fonts and displayed media** | Removed the Lovable asset manifests and Google Fonts links. Added five project/scene assets under `public/assets/` plus the favicon, sourced from the user's public GitHub portfolio with illustration/CAD provenance labels; replaced typography with system font stacks. No Unitree product photo was added. A regression test asserts all displayed images and the favicon resolve locally. |
| **M4 — Run and test locally/offline** | **Partial; browser visual QA pending** | On 2026-12-17 after localization: tests pass (3 files / 8 tests), `npx tsc --noEmit` passes, and production build passes with the 564.77 kB scene-chunk warning. A local Vite smoke test returned `200` for `/` and all six checked-in media/icon files; SSR showed project content and no Google Fonts request. `rg` found no Lovable asset/Google Fonts references under `src/` or `public/`. `npm run lint` remains red with 88 Prettier errors and 6 warnings in imported code. Browser-level network-disabled verification, desktop/mobile layout, keyboard, reduced-motion, pause/replay, and WebGL fallback checks still need human-visible browser QA; the in-app browser blocks loopback. |
| **M5 — Local handoff and repository decision** | **Local handoff complete; remote still blocked** | `README.md`, architecture notes and milestone tracker are in the local repo; the snapshot is checkpointed through `6b6a9ee`. No GitHub remote exists. **Blocked for remote creation/push:** no GitHub authentication is available. If a GitHub remote is later desired, first establish auth and confirm repository name and visibility; until then do not claim remote backup, Pages publication, or deployment. |

## Work sequence and acceptance gates

1. Treat the imported commit as a rollback point; inspect and change only this local repository.
2. Dependency installation currently uses Node `v24.24.0` and npm `11.21.0`; `npm install --no-audit --no-fund` completed with network access and created `package-lock.json`. Preserve the lockfile decision deliberately; Bun is not installed, even though the source import contains `bun.lock`.
3. Inventory all asset manifests, stylesheet font URLs, and network requests. Copy verified project media to a local asset directory and update references. Keep media provenance and labels; remove unsupported or private assets rather than substitute unlicensed or misleading imagery.
4. Start the app locally on `127.0.0.1`, inspect the page at desktop and phone sizes, and test functionality/accessibility. Run the package scripts and fix concrete failures before marking M4 complete.
5. Prove offline behavior with network disabled after dependencies/assets are provisioned. Check browser network logs for non-local requests; a cached online page is not evidence of offline readiness.
6. Preserve the local Git history. Do not connect GitHub, publish the local build, overwrite the existing site, or make deployment changes in this plan.

## Architecture reference

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the source-to-local app flow, component/data boundaries, external-resource blockers, and commands. The app is a React + TypeScript + TanStack Start/Vite application, not the older static HTML prototype in the parent scratch folder.

## Current blockers and next action

- **Next:** run the local app in an allowed browser preview to inspect desktop/mobile visuals and check keyboard, reduced-motion, pause/replay, and WebGL-off fallback; verify the browser network panel with external access blocked. Consider splitting the 565 kB Three.js scene chunk.
- **Then:** address the inherited lint/format issues in a scoped formatting pass, rerun all checks, and finish the local handoff. A successful local HTTP response alone is not full offline QA (M4).
- **Remote GitHub:** no auth available; local-only repo for now (M5 remote portion blocked).

Do not mark any milestone complete based only on an attempted command. Record exact evidence and date when it passes.
