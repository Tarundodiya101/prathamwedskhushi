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

- All invitation wording, names, dates, events and image references live in `src/content/wedding.ts`; components read from it and never hard-code personal details. Why: details arrive piecemeal from the family and must change in one place. A `null` value renders a marked "to be announced" line.
- Invitation translations remain in `src/content/wedding.ts` and are selected through `InvitationLanguageProvider`; preserve the same data in both languages. Why: one source of truth prevents details diverging between English and Gujarati.

- The sitemap derives public pages from the router via `src/lib/sitemap.ts`; every route declares its sitemap eligibility. Why: new pages stay synchronized without manual URL lists.

- Off Lovable hosting, `/__l5e/assets-v1/*` is fetched from the published site named in `src/lib/media-origin.ts`: `vite.config.ts` proxies it locally, `vercel.json` rewrites it, and `src/server.ts` redirects it as a fallback; keep media as CDN asset pointers rather than committing files. Why: media paths are relative and only Lovable serves them.
