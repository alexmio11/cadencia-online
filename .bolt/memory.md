# Project memory

## Product intent & audience

- Browser-based educational/entertainment app named **Cadencia**, featuring multiple games, audio, levels, scoring, a theory guide, and footer pages.
- Designed for production use; fully featured and visually polished (not cookie-cutter).
- Runs 100% client-side with no external services or environment variables required.
- User wants custom branding: own thumbnail image, icon, title, and Spanish description for social/preview sharing (replacing Bolt's generic defaults).

## Brand personality & voice

- Authoritative `.bolt/prompt` exists (see global instructions); not restated here.
- App identity and metadata are in Spanish.

## Visual design & UX direction

- Beautiful, non-generic UI; production-worthy aesthetics expected across all pages.
- Tailwind CSS for styling; Lucide React for icons/logos.
- Components/modules imported via `@/` path alias (maps to `src/`).
- UI themes and icon packages not installed unless explicitly requested.
- Custom social preview metadata configured (thumbnail, favicon, title, description) in Spanish, replacing Bolt's generic preview image.

## Decisions, constraints & rationale

- Supabase fully removed (client file, imports, network calls) due to production crash ("supabaseUrl is required").
- Progress persistence replaced with localStorage-based layer in `progress.ts`; same exported interfaces and function signatures kept so consumers were unaffected.
- No external environment variables needed; app is self-contained for deployment.
- Stack: Vite + React (JSX), React hooks; no additional UI/icon packages beyond what the template provides.
- Build and typecheck pass after Supabase removal; bundle reduced ~106 KB.
- Custom thumbnail/favicon and Spanish metadata added to replace Bolt's generic defaults; app still compiles after changes.

## Open questions & assumptions

- localStorage persistence is per-browser/per-device; no cross-device sync (acceptable given intentional move to fully client-side).
- Multi-user or server-side progress features are out of scope unless explicitly reintroduced.
- Social/preview platforms may serve cached thumbnails for a period after metadata change; not a build bug.
- Accessibility, color, and typography specifics not yet defined beyond general "beautiful, production-worthy" direction.