<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- All portfolio facts (projects, roles, links) live in `src/lib/portfolio-data.ts` and mirror the live site; components only render them. Why: keeps content honest and editable in one place.
- The project index filter is a URL search param on `/`. Why: filtered views stay linkable.
- Images are the public site's own media, each shown with the label that site gives it (photograph, drawing, recorded output or "Illustrative visualization"), plus stills of this page's own 3D scene labelled as conceptual; all are uploaded assets listed in `src/lib/portfolio-data.ts`. Why: no illustration or concept passes as project evidence.
- The hero scene is plain three.js in `src/components/phase/scene.ts`, loaded by dynamic import from the client only; read the `3d-game` skill before changing it. Why: WebGL must stay off the server and rendering faults have non-obvious causes.
