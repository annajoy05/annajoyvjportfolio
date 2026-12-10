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

- All portfolio copy and links live in `src/content/portfolio.ts`; components read from it and hold no copy of their own. Why: the owner edits content in one place.
- A link with `url: null` renders through `PlaceholderLink` as a "coming soon" control. Why: no invented URLs ship.
- Page sections are in `src/components/portfolio/`, shared motion primitives (Reveal, MaskText, Magnetic, Tilt, Marquee) in `motion.tsx`. Why: one motion vocabulary across sections.
- Page-wide scroll motion (progress line, fixed backdrop) lives in `ambient.tsx`; the backdrop stays hidden over the hero and every piece stops for reduced motion. Why: the hero orb is left as is and motion never blocks reading.
- The 3D orb (`orb.tsx`) is loaded with `React.lazy` inside `<ClientOnly>` and uses hex colours mirroring the CSS tokens. Why: Three.js is browser-only and cannot read oklch tokens.
- Contact messages are saved by the `submitContact` server function with server credentials; the table has no visitor-facing policies. Why: visitors may write but never read submissions.
- Contact messages are also forwarded to the owner's inbox from the browser by `forwardToInbox` (Web3Forms), in parallel with the save. Why: the free Web3Forms plan refuses server-side requests, and its access key is public by design.
