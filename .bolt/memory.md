# Project memory

## Product intent & audience

- Browser-based educational/entertainment app named **Cadencia** (music practice/theory), with multiple games, audio, levels, scoring, a theory guide, and footer pages.
- Designed for production use; fully featured and visually polished (not cookie-cutter).
- Runs 100% client-side; no external services or environment variables required.
- Custom branding (thumbnail, icon, title, Spanish description) configured for social/preview sharing.
- App identity and metadata are in Spanish.
- New direction: `/teoria` is expanding into a blog — user-authored articles both teaching how to use the game and sharing valuable music-theory content. Articles flow: user writes → assistant publishes under `/teoria/slug/` with SEO title, description, category, cover image, internal links, related articles, and CTAs to minigames; `/teoria/` becomes a library with search and categories; `/admin/seo/` panel for drafts → user reviews → presses «Publicar».

## Brand personality & voice

- Authoritative `.bolt/prompt` exists (see global instructions); not restated here.

## Visual design & UX direction

- Beautiful, non-generic UI; production-worthy aesthetics across all pages.
- Tailwind CSS for styling; Lucide React for icons/logos; `@/` path alias for imports.
- No additional UI/icon packages unless explicitly requested.
- Blog UI plan: article pages with cover image, categories, related-articles section, internal linking, and CTA buttons toward the games; library page with search + category filtering.

## Decisions, constraints & rationale

- Supabase fully removed (client, imports, network calls) after production crash ("supabaseUrl is required"); bundle reduced ~106 KB.
- Progress persistence via localStorage layer in `progress.ts`; exported interfaces unchanged.
- Standalone route `/teoria` implemented with hand-rolled `window.history.pushState` + `popstate` (no react-router-dom); full guide renders on direct entry; «Volver a Practicar» returns to `/`.
- Dynamic SEO title on `/teoria`: "Guía de Teoría Musical Gratis | Cadencia".
- `public/_redirects` (`/* /index.html 200`) so Netlify serves `/teoria` on reload.
- Blog image strategy agreed: user-supplied Cadencia screenshots/thumbnails, Pexels stock (with credit), or AI-generated images; direct AI image generation in Bolt requires a paid plan, so integrate supplied/stock images for now.
- Publishing flow: articles enter as drafts, go public only after user review via «Publicar»; deployment through Bolt's Publish menu.
- Existing games, styles, and progress untouched; build passes.

## Open questions & assumptions

- localStorage is per-browser/device; no cross-device sync (acceptable, fully client-side).
- Multi-user/server-side features out of scope unless reintroduced.
- Social platforms may cache old thumbnails; not a build bug.
- Blog article storage mechanism not yet decided (hardcoded content vs. draft data structures in `/admin/seo/`) — pending first article implementation.
- Accessibility, color, and typography specifics still undefined beyond "beautiful, production-worthy".
- Hand-rolled routing may not scale to many blog slugs; consider react-router-dom if route count grows.