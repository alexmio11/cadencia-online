# Project memory

## Product intent & audience

- Browser-based educational/entertainment app named **Cadencia** (music practice/theory), with multiple games, audio, levels, scoring, a theory guide, and footer pages.
- Designed for production use; fully featured and visually polished (not cookie-cutter).
- Runs 100% client-side; no external services or environment variables required.
- App identity and metadata are in Spanish; configured for social/preview sharing.
- `/teoria` is a blog: user-authored articles teaching how to use the game and sharing music-theory content. Flow: user writes → assistant publishes under `/teoria/slug/` with SEO title, description, category, cover image, internal links, related articles, CTAs to minigames; `/teoria/` is a library with search and categories; `/admin/seo/` panel: drafts → user review → «Publicar».

## Brand personality & voice

- Authoritative `.bolt/prompt` exists (see global instructions); not restated here.

## Visual design & UX direction

- Beautiful, non-generic UI; Tailwind CSS, Lucide React icons, `@/` path alias; no extra UI/icon packages unless requested.
- Blog UI: article pages with cover image, categories, related-articles section, internal linking, CTAs to games; library page with search + category filtering.

## Decisions, constraints & rationale

- Supabase fully removed after production crash ("supabaseUrl is required"); bundle reduced ~106 KB. Progress persists via localStorage layer in `progress.ts`; exported interfaces unchanged.
- Standalone routing via hand-rolled `window.history.pushState` + `popstate` (no react-router-dom); `public/_redirects` (`/* /index.html 200`) so Netlify serves routes on reload.
- Route consolidation (user request): `/guia` and `/teoria-guia` removed; the Guía de Teoría (pentagrama, figuras, alteraciones, intervalos) is now a published blog article at **`/teoria/guia`** (slug `guia`, category «Guía del juego», cover, tables, game CTAs). It appears in the library and is linked as related from other articles; sitemap updated.
- The three-strikes failure popup in minigames now links to `/teoria/guia`.
- Blog images: user-supplied Cadencia screenshots/thumbnails or Pexels stock (with credit); direct AI image generation in Bolt requires a paid plan, so use supplied/stock images for now.
- Publishing flow: articles are drafts, public only after user presses «Publicar»; deployment via Bolt's Publish menu.
- Existing games, styles, and progress untouched; build passes.

## Open questions & assumptions

- localStorage is per-browser/device; no cross-device sync (acceptable, fully client-side). Multi-user/server-side features out of scope unless reintroduced.
- Social platforms may cache old thumbnails; not a build bug.
- Blog article storage mechanism not fully settled (hardcoded content vs. draft data in `/admin/seo/`) — pending further article implementation.
- Accessibility, color, and typography specifics still undefined beyond "beautiful, production-worthy".
- Hand-rolled routing may not scale to many blog slugs; consider react-router-dom if route count grows.
- Old `/guia` / `/teoria-guia` URLs have no redirects; backlinks/bookmarks will 404 (redirects not yet requested).