# CLAUDE.md

This is David's personal portfolio site (a fresh repo — an earlier
Create-React-App-based portfolio repo was retired in favor of this one): a
one-page scrolling portfolio styled like a bullet journal (Leuchtturm1917
Bauhaus Edition — paper white background, a dot grid in Bauhaus red, blue
and yellow as accent colors), with dark/light mode and glassmorphism
("glass" blurred) cards holding photos, embedded prototypes/videos, and
body text. Main nav is fixed to the left edge, styled like sticky-note/
annotation tabs. Four projects (ChoreoMapper, Dabble, A Robot, Hey Siri)
sit in a responsive Work-section grid (1 row of 4 → 2×2 → 4×1, not a
carousel); each breaks out of the one-pager into a dedicated case study
view via a "turn the page" transition, with an in-page outline/TOC nav for
jumping within the case study once inside one. The old "Contact" section is
now "CV" — education/career copy plus LinkedIn/GitHub icons at the bottom.

**Read `docs/SPEC.md` before starting any work in this repo.** It has the
full vision, tech stack decisions, typography/palette notes, architecture,
and milestone roadmap. This file is just a pointer to it.

Note: an earlier version of this project was scoped as an infinite
pannable/zoomable canvas. That direction was dropped for a standard
one-page layout — see `docs/SPEC.md` → "Superseded decisions" — so don't
reintroduce canvas-engine code (`react-zoom-pan-pinch`, pan/zoom gesture
handling) from an earlier commit or conversation.

## Current status

**Milestone 1 is fully shipped and live at ledavid.me** (Cloudflare
Workers, deployed via Workers Builds from `main`). Includes the full
one-page shell, left-edge sticky-note nav, 4-card Work grid, CV section
with real content, dark/light toggle, and dot-grid theming.

**Milestone 3 (case studies + page-turn transition) is underway.**
ChoreoMapper and Hey Siri case study pages are both built (branch
`milestone-3-case-studies`), with the outline/TOC nav, prev/next navigation
between them, and Figma-embed fixes. A Robot and Dabble have pages that are
linked but marked `status: "under-construction"` (card ribbon + page
banner) until David finalizes them. ChoreoMapper is also marked
under construction while David reorders it (final prototype first). A Work card links to its case study
once `src/content/case-studies/<project id>.mdx` exists; that case study's
images live in `src/content/case-studies/assets/<project id>/` and MDX `src`
values are filenames relative to it. See `docs/SPEC.md` → Vision → "Source
content to port" for each file's status.

**English/German (branch `feat/i18n-de`, Dec 2026, awaiting review on
the Workers Builds preview before merging to `main`).** The site is
bilingual (English at `/`, German under `/de/`, EN | DE switch beside the
theme toggle), every route is prerendered to static HTML at build time
and hydrated, and each page has its own SEO head, hreflang alternates,
sitemap entry and JSON-LD. Copy follows David's updated CVs (hero role
line "User Experience Researcher & Designer" plus the sentence "I work
with communities to understand their stories and needs, then design with
them, from tested prototypes to clear visual storytelling.", Work order chronological, newest
first: Dabble, ChoreoMapper, Hey Siri, Seestadt ARobot). Every case study opens with an "At a
glance" block from frontmatter `summary`. See `docs/SPEC.md` → "Languages
(EN/DE) and prerendering", and `docs/design-suggestions.md` for open
design items.

**Spanish (same branch, Dec 2026, first iteration, off by default).**
All Spanish copy exists (`src/i18n/es.ts`, `<id>.es.mdx`), but `es` is
only built once it's added to `ENABLED_LOCALES` in
`src/i18n/locales.ts`. See `docs/SPEC.md` → "Spanish (es): locale flag"
and "Spanish style guide".

Milestone 2 (real About copy, static stickers, confirmed palette hex
values) is intentionally deferred since it doesn't block Milestone 3 — see
`docs/SPEC.md` → Roadmap for the full breakdown.

Update this section as these land.

## Deployment

Cloudflare Workers (static assets, via Workers Builds — not classic Pages),
connected to this repo for continuous deployment on push to `main`. Build
command `npm run build`, output dir `dist`, deploy command
`npx wrangler deploy`. `npm run build` runs `check:i18n`, the client
build, an SSR build of `src/entry-server.tsx` and `scripts/prerender.mjs`,
which writes one static HTML file per route and language
(`dist/de/work/<id>.html` etc.) plus `sitemap.xml`. Domain: ledavid.me (already on Cloudflare).
SPA fallback is handled by `not_found_handling: single-page-application`
in `wrangler.jsonc` — **no `_redirects` file**, it causes a redirect-loop
deploy failure. See `docs/SPEC.md` → Tech stack decisions → Deployment.

## Stack quick-reference

- Vite + React + TypeScript
- Standard CSS Grid/Flexbox layout, anchor-link nav, smooth scroll — no
  pan/zoom library
- Fonts: **Patriot** (h1 titles only, self-hosted, on trial) + **Unbounded**
  (h2 onwards and other display text, Google Fonts) + **Sora** (body,
  Google Fonts) — see `docs/SPEC.md` → Typography
- Theming: CSS custom properties + `data-theme` attribute, default from
  `prefers-color-scheme`, persisted via `localStorage`
- `GlassCard`: `backdrop-filter: blur(...)` container with solid-background
  fallback
- Transitions: native View Transitions API + custom CSS 3D page-curl, for
  the Work ↔ case-study transition
- Framer Motion for supporting animation
- i18n: in-house, no library. `src/i18n/en.ts` defines the dictionary
  shape and `de.ts` must match it; case studies are `<id>.mdx` +
  `<id>.de.mdx`; the language comes from the URL (`/de/…`)
- Prerendering: custom Vite SSR script (`vite build --ssr` +
  `scripts/prerender.mjs`, `react-dom/server`), no extra dependency. Keep
  code SSR-safe: no `window`/`document` at import time or in render

## Conventions

- Each milestone gets its own branch; merge to `main` only when it's
  deployable/demo-able. `main` is shared as a live progress link, so keep
  it in a working state.
- Any copy change goes into both languages: dictionaries in
  `src/i18n/`, case studies in `<id>.mdx` and `<id>.de.mdx` (same `##`
  structure). `npm run check:i18n` (also run by `build`) catches drift.
  German style rules: `docs/SPEC.md` → "German style guide".
- Missing facts in copy are `{/* TODO(David): … */}` MDX comments, never
  visible placeholder text.
- Check in before big structural decisions (folder layout, deployment
  target, new dependencies) and before resolving any of the "Open design
  decisions" in `docs/SPEC.md` when more than one reasonable option exists.