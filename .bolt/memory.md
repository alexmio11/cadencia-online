# Project memory

## Product intent & audience

- Browser-based educational/entertainment app named **Cadencia** (music practice/theory), with multiple games, audio, levels, scoring, a theory guide, and footer pages.
- Designed for production use; fully featured and visually polished (not cookie-cutter).
- Runs 100% client-side; no external services or environment variables required.
- User wants custom branding: own thumbnail image, icon, title, and Spanish description for social/preview sharing (replacing Bolt's generic defaults).
- App identity and metadata are in Spanish.

## Brand personality & voice

- Authoritative `.bolt/prompt` exists (see global instructions); not restated here.

## Visual design & UX direction

- Beautiful, non-generic UI; production-worthy aesthetics expected across all pages.
- Tailwind CSS for styling; Lucide React for icons/logos.
- Components/modules imported via `@/` path alias (maps to `src/`).
- No additional UI/icon packages installed unless explicitly requested.
- Custom social preview metadata configured (thumbnail, favicon, title, description) in Spanish.

## Decisions, constraints & rationale

- Supabase fully removed (client file, imports, network calls) due to production crash ("supabaseUrl is required"); bundle reduced ~106 KB.
- Progress persistence uses localStorage-based layer in `progress.ts`; exported interfaces/signatures unchanged so consumers were unaffected.
- Stack: Vite + React (JSX), React hooks; app self-contained for deployment.
- Implemented standalone route `/teoria` for the Music Theory Guide without react-router-dom, using `window.history.pushState` + `popstate` handling; footer and nav links update the URL (not just the view).
- `/teoria` renders the full guide view on direct entry; «Volver a Practicar» button returns to `/`.
- Dynamic SEO title on `/teoria`: "Guía de Teoría Musical Gratis | Cadencia".
- Added `public/_redirects` with `/* /index.html 200` so Netlify serves `/teoria` on reload without 404s.
- Existing game modes, styles, and progress remain untouched; build passes after all changes.

## Open questions & assumptions

- localStorage persistence is per-browser/per-device; no cross-device sync (acceptable given fully client-side approach).
- Multi-user or server-side progress features are out of scope unless explicitly reintroduced.
- Social platforms may serve cached thumbnails after metadata change; not a build bug.
- Accessibility, color, and typography specifics not yet defined beyond general "beautiful, production-worthy" direction.
- Routing is a hand-rolled pushState/popstate solution; react-router-dom was not added (not previously installed). If more routes are needed, revisiting a router may be warranted.