# Portfolio Site — Project Spec

Personal portfolio for David Lê. Put this file at `docs/SPEC.md` in the
`portfolio` repo (a fresh repo — an earlier Create-React-App-based
portfolio repo was retired in favor of this one). It's the reference for
every Claude Code session working on this project — each session starts
fresh with no memory of past ones, so this file (plus `CLAUDE.md` at the
repo root) is what carries context forward.

## Vision

A traditional one-page portfolio: a single scrolling page with anchor-linked
sections, not a pannable/zoomable canvas (that direction was explored and
dropped — see "Superseded decisions" below). It keeps the bullet-journal
aesthetic throughout.

**Palette:** paper white as the base, with a dot grid in Bauhaus red —
matching the red dot grid of the Leuchtturm1917 Bauhaus Edition notebook —
and blue and yellow as highlight/accent colors. This red/blue/yellow triad
is a deliberate bridge between both schools, not just a Bauhaus reference:
it's the primary color triad from Bauhaus color pedagogy itself (Itten/
Kandinsky — red, yellow, blue as the foundational hues taught at the
Bauhaus, which Bauhaus-Universität Weimar's visual identity still traces
back to), and it happens to overlap naturally with Georgia Tech's palette —
GT's accent gold ("Buzz," `#EAAA00`) sits close enough to a Bauhaus yellow
that one accent color can honor both schools instead of picking a side. GT
Navy (`#051E39`) is a candidate for the dark-mode background (see Theming),
so the two schools show up as a considered color choice rather than a
literal team-colors mashup.

**Dark/light mode:** user-switchable, defaulting to system preference.

**Content containers:** page content — photos, embedded prototypes/videos,
body text — sits inside "glass" panels: a frosted, blurred, semi-transparent
card treatment that softens the dot grid behind it so the grid reads as
texture rather than noise, without hiding the content.

**Sections (page order):**
- **Hero/intro** — "Hi, my name is" greeting, the name as a looping
  typewriter animation between "David Lê" and "Đạt Lê" (see "Hero name
  animation" below), and a byline ("M.Sc. HCI Graduate based in Berlin,
  Germany" — placeholder, may change). *(Dec 2026: the byline is now two
  paragraphs under the `h1` name: a role line, "User Experience
  Researcher & Designer" — spelled out on purpose, since "UX" isn't
  widely known outside tech, and the same in German — and a sentence
  below it, "I work with communities to understand their stories and
  needs, then design with them, from tested prototypes to clear visual
  storytelling." (DE: „Ich arbeite mit Communities daran, ihre
  Geschichten und Bedürfnisse zu verstehen, und gestalte mit ihnen – von
  getesteten Prototypen bis zu klarem visuellem Storytelling.“; "with",
  not "for", on purpose: participatory design),
  from `hero.role` / `hero.intro` in the dictionaries. Hierarchy: name
  (Patriot) > role line (Sora 600, 1.25rem, full ink) > sentence (Sora
  400, 1.0625rem, `--color-ink-soft`, max 50ch). Both use `text-wrap:
  balance`. Both sit on one `.text-panel` (`src/styles/global.css`), a
  small glass panel that keeps the dot grid out of the letters. The same role is the home `<title>`, `jobTitle` in the
  JSON-LD Person and the start of the meta/OG/Twitter description. Sora
  is loaded as a variable font (100–800), so no extra weights are
  needed.)* No project cards in the hero itself
  (superseded — see "Open design decisions"); the hero's job is the intro,
  Work is where all projects live. A real portrait (`david-landing.jpg`,
  added to the repo under `/content/` 2026-10-13 — no longer a placeholder)
  sits to the right of the hero text, inside an organic horizontal-oblong
  shape (an asymmetric, flowing blob outline — not a simple ellipse/circle
  — per David's reference image; a CSS `border-radius` blob or SVG
  `clip-path` both work). The blob frame is sized **25% larger** than the
  first build's placeholder version.
- **About**
- **Work** — the project grid: four cards today (ChoreoMapper, Dabble,
  A Robot, Hey Siri), each leading into its own case study via the
  page-turn transition. See "Work section layout" below for the responsive
  behavior.
- **CV** *(renamed from "Contact")* — CV content (education, career), with
  contact links (LinkedIn, GitHub) as icons at the bottom of the section.
  See "CV content" below for the actual copy.
- **Stickers** — the currently-listening music widget, currently-reading
  book/reading list, and illustrated hobby stickers (pole dance, bouldering,
  crochet) live within the page layout now (a dedicated area, a sidebar, or
  scattered with a bit of playful rotation inside sections) rather than
  scattered across an infinite canvas. Hobby stickers may eventually also
  "turn the page" into more detail, same pattern as the case studies.

**Case studies remain the one exception to the single page.** Clicking a
project card in Work triggers a "turn the page" transition out of the
one-pager into a dedicated case study view. Pressing back, or clicking the
"David Lê" signature (styled as a sticker, same calligraphy style as the
name), returns to the page via the same transition in reverse.

**Case study internal navigation:** once inside a case study, a secondary
nav layer — styled like an outline/table of contents (think Word/Google
Docs heading navigator) — appears hierarchically below the main site nav
and lists that case study's own sections/headings for quick in-page
jumping. See "Navigation" below.

**Source content to port:**
- ChoreoMapper — final copy delivered 2026-10-12 as
  `src/content/case-studies/choreomapper.mdx` (see Architecture →
  Case study content as MDX). Includes working embeds (2 Figma prototypes,
  a YouTube video, a Notion page) — photos are still placeholders pending
  the actual image files, but this is no longer "text only," embeds are in
  scope now. Original source: https://ledavid.framer.website/work/choreomapper
  *Restructure planned (2026-10-15), marked `status: "under-construction"`
  meanwhile:* David will lead with the final prototype iteration, then walk
  through how it got there, then the evaluation's results and insights —
  highlighting the takeaways that went on to inform some of Dabble's design
  choices.
- Hey Siri — final copy delivered 2026-10-12 as
  `src/content/case-studies/hey-siri.mdx` (see Architecture →
  Case study content as MDX). Includes 8 real participant-response card
  images (not placeholders — see `ParticipantResponseCarousel` below) plus
  2 still-placeholder image spots (the 16-page probe booklet, and the
  final probe-design photo). Original source:
  https://ledavid.framer.website/work/voice
  Dec 2026: closing section "Summaery Exhibition" (David's stand at the
  Bauhaus-Universität Summaery, `summaery-stand.jpg`, a resized,
  EXIF-stripped copy of the camera photo, as a `ZoomableImage` in the
  MediaSplit `media` slot so the portrait photo isn't cropped) and the
  group's Summaery deck that David designed, as a `SlidesEmbed`.
- Dabble — MDX written as `src/content/case-studies/dabble.mdx` (first
  drafted 2026-10-13 from the app's own Home/About copy, since expanded by
  David). Its card is live in the Work grid, with light/dark thumbnails
  that invert the portfolio's theme (`cover` in `src/data/projects.ts`).
  The hero spot at the top is one live `<LiveAppEmbed>` of the deployed
  app (opening on the Constellation view), with a sticky note pointing at
  the app's own view switcher (Constellation / Linear Timeline / Spiral
  Timeline) — confirmed 2026-10-13 that GitHub Pages sends no
  X-Frame-Options/CSP header and that the views render inside an iframe.
  (Until 2026-10-15 there was one embed per view under "Three Views of One
  Practice"; consolidated into the hero since the app switches views
  itself, so those subsections are text-only now.) The other image spots are still placeholders. Live app:
  https://davidhle.github.io/dabble
- A Robot — first-draft copy delivered 2026-10-13 as
  `src/content/case-studies/arobot.mdx` (see Architecture → Case study
  content as MDX), drafted from the final presentation PDF and the summary
  site. Confirmed metadata: tags Speculative Design, Design Futures,
  Augmented Reality, Design Thinking, Gamification; location Vienna,
  Austria (Seestadt Aspern); year 2022; affiliation Technische Universität
  Wien (Erasmus semester). The first team project among the case studies —
  credits Mira Thieme and Lily Hecke via the `collaborators` frontmatter
  field. Includes real images (the hero/cover, the storyboard, the
  design-workshop whiteboard sketch, and two Seestadt field-trip photos in
  an `ImageSlideshow`)
  plus one still-placeholder spot (the cardboard prototype). The
  research-question blockquote is a proposed framing, not from the source
  materials — confirm it before publishing. Original source:
  https://thedavidle.wixsite.com/home/arobot

### Hero name animation

The hero name alternates between "David Lê" and "Đạt Lê" (David's
Vietnamese given name) as a looping per-letter typewriter reveal: type one
name out with a blinking cursor, pause, clear it, type the other, pause,
repeat. Built 2026-10-13 as `src/components/TypewriterName.tsx`, set in the
title font (Patriot — see Typography); it backspaces to clear
rather than crossfading, and the timings are constants at the top of the
file.

- **Not true handwriting animation.** Per-stroke "being written" animation
  would need hand-traced SVG stroke paths for both names — a font's glyphs
  are filled outlines, not pen-stroke paths, so they can't be drawn on
  stroke by stroke. That path art doesn't exist yet; it's a possible future
  upgrade, not current scope. Don't fake it by over-animating the
  typewriter.
- **Reduced motion:** with `prefers-reduced-motion: reduce`, it shows
  "David Lê" statically, with no loop and no cursor.
- **Starts fully typed** (since Dec 2026): "David Lê" is on screen from
  the first paint (and in the prerendered HTML), holds, then the loop
  begins by backspacing it.
- **Screen readers** get both names once ("David Lê, also Đạt Lê", the
  Vietnamese marked `lang="vi"`), not every keystroke.
- **Layout:** both full names sit invisibly underneath the typed text, so
  the longer one's size is always reserved and typing never reflows the
  hero. The name is sized to its text column (container query units) so
  "David Lê" always fits on one line, with extra space below for the dot
  under ạ, which hangs well below the baseline.
- **Use Đ U+0110** (Vietnamese D with stroke), not the lookalike Ð U+00D0
  (Icelandic eth): Patriot has the former but not the latter, so U+00D0
  silently falls back to a system font.

Replaces the earlier plan for a custom illustrated PNG of the name — see
Superseded decisions.

### Navigation

Main nav is fixed to the left edge of the viewport (in the left padding/
margin area), not a conventional top navbar. Visual treatment: each nav
item reads as an annotation tab or sticky note — the kind of paper flag
you'd stick on a book or journal page edge to bookmark a section — in
keeping with the bullet-journal aesthetic. Stays fixed/visible while
scrolling the one-pager.

When a case study is open, a second nav layer appears hierarchically below
the main left-edge nav: an outline/table-of-contents of that case study's
own sections/headings (same idea as Word's or Google Docs' heading
navigator), letting the reader jump within the case study rather than
scrolling through it linearly. This outline is specific to the case study
view and goes away when the reader returns to the one-pager.

### Case study page chrome

- **Outline/TOC nav sits on the right**, not the left (first build had it on
  the left, stacked under the main nav — moved per feedback on the first
  real case study). It has a collapse/expand toggle — a directional arrow
  icon (`→` to collapse/slide the panel out, `←` to expand/bring it back),
  not a `<`/`>` chevron-button pair — that slides it fully off-screen to
  the right when collapsed. When collapsed, the case-study content column
  resizes to match the same width/left-alignment the home page's sections
  use (see Layout above), so the page-turn transition between home and a
  case study reads as seamless rather than a layout jump.
- **Previous/next case study navigation**, alongside "← Back to Work" —
  lets a reader page through case studies sequentially. With only
  ChoreoMapper live so far, there's nothing to page to yet; build the
  mechanism now (ordered by the Work section's card order) so it
  activates naturally as Hey Siri, Dabble, and A Robot get real pages.

### Work section layout

*(Dec 2026: a short note sits under the "Selected Work" heading,
`work.statusNote` + `work.lastUpdated` in the dictionaries: what the
"Under construction" / „In Arbeit“ ribbon means, and when the work was
last updated. The label in it is filled from `work.underConstruction`, so
it always matches the ribbon. The date is one constant, `LAST_UPDATED`
in `src/data/lastUpdated.ts`, formatted per language with
`Intl.DateTimeFormat` ("23 December 2026" / "23.12.2026") inside a
`<time datetime>`. **Bump `LAST_UPDATED` whenever case study content
changes.** Sora 400, 0.875rem, `--color-ink-soft`, max 60ch, with a
small caution-stripe swatch as a key to the ribbon. It sits on a
`.text-panel`, like the hero's role line and sentence. The card ribbon was
moved further in from the corner (same band, 250px long) so the full
"Under construction" label fits instead of being clipped at the edges.)*

*(Dec 2026: order is now chronological, most recent first, regardless of
under-construction status: Dabble, ChoreoMapper, Hey Siri, Seestadt ARobot;
titles and dates follow David's CVs. See "Languages (EN/DE) and
prerendering".)*

Four project cards today (ChoreoMapper, Dabble, A Robot, Hey Siri), laid
out as a responsive grid, not a carousel:
- Full-width desktop: one row of 4.
- Mid-width: 2×2.
- Narrow/mobile: a single column, one card per row (4 rows of 1).
- Side padding sized so the breakpoint above actually fits 4 cards in one
  row at typical desktop widths, rather than wrapping prematurely.
- **Each card shows its tags** (the same tag list from that case study's MDX
  frontmatter, e.g. ChoreoMapper's Design Research / Design Methods /
  Participatory Design / Prototyping) — small labels/chips on the card
  itself, not just visible after opening the case study, so a visitor can
  gauge a project's focus at a glance from the grid.
- **Each card's thumbnail image comes from that case study's `coverImage`
  frontmatter field** (new — see Architecture → Case study content as
  MDX). Hey Siri's is a real photo now (added directly to the repo,
  2026-10-12); ChoreoMapper's isn't set yet, so its card can fall back to
  a placeholder/pattern treatment until one is chosen.

**Why a grid over a carousel:** with a small, fixed number of items (4),
a grid keeps every project visible without requiring an interaction, which
matters for a portfolio where the goal is a recruiter or collaborator
seeing all the work at a glance. Carousels solve a real problem when there
are more items than fit in a view, but research on rotating carousels
(e.g. Yale's usability guidance, and the broader "nobody clicks past slide
one" findings common in carousel UX writing) consistently shows low
engagement with anything past the first visible item — a real cost for a
portfolio where every project should get equal visibility. A carousel is
worth reconsidering later if the project count grows enough that a grid
stops fitting comfortably, but isn't the right call at 4 items.

### Layout

All section content (hero, about, work, CV) shares one left alignment,
matching the Work section's existing left edge — the Milestone 1 build had
About/CV content inset further right than Work, which reads as
inconsistent; fix by aligning every section's content block to the same
left margin Work already uses.

### CV content

Real copy, ready to use as-is (not a placeholder):

```
EDUCATION
(2020–2025) M.Sc. Human-Computer Interaction
Bauhaus-Universität Weimar, Weimar, Germany

(2021–2022) M.Sc. Media & Human-Centered Computing (Erasmus)
Technische Universität Wien, Vienna, Austria

(2015–2020) B.Sc. Computational Media
Georgia Institute of Technology, Atlanta, USA

(2019) Bachelor in Film, Television & Media Studies (Erasmus)
Universidad Carlos III Madrid, Getafe, Spain

(2017) Faculty-Led Undergraduate Summer Program
Universitat Politècnica de Catalunya, Barcelona, Spain

CAREER
(2022–2023) HCI Research Intern
Ex)Situ, Université Paris-Saclay, Paris, France

(2019) Program Manager Intern
Microsoft, Redmond, Washington, USA

(2018) Strategic Solutions Engineer Intern
Zuora, Atlanta, Georgia, USA

(2017) Software Engineer Intern
CareerBuilder, Norcross, Georgia, USA
```

Contact links at the bottom of the section, as icons:
- LinkedIn: https://www.linkedin.com/in/davidle97/
- GitHub: https://github.com/davidhle

### Accessibility note — nav contrast

The Work nav tab's text should be white; check actual contrast against the
current yellow background and darken the yellow (just enough to pass WCAG
AA, ~4.5:1 for normal-size text) if white doesn't read cleanly. The yellow
is a shared design token used elsewhere in the palette, so confirm a
darkened value still works everywhere else it's used before changing it
globally — introduce a separate token instead if other uses would suffer.

### Superseded decisions

An earlier version of this spec scoped an infinite pannable/zoomable canvas
(Prezi-style) as the navigation model, with `react-zoom-pan-pinch` driving
pan/gesture handling and sections positioned as nodes in canvas space. That
direction is dropped in favor of the one-page layout above — noted here so
a Claude Code session doesn't resurrect canvas-engine code from an earlier
commit or conversation.

The hero name was planned as a custom illustrated PNG in a Vietnamese-
calligraphy-inspired style. Dropped 2026-10-13 for the typewriter animation
(see "Hero name animation" above): a static image can't be typed out
letter by letter. The "David Lê" signature sticker that returns from a case
study was meant to share that PNG's style; it's live text in the display
font for now.

## Known bugs

- **Dark-mode theme-toggle icon** on the case study page falls back to a
  missing-glyph box (square with a question mark) instead of the moon
  icon that renders correctly on the home page — icon reference/import is
  broken specifically in that view.
- **Home button (the "David Lê" signature pill) has a stray white border**
  in both themes — remove it; doesn't match the rest of the chrome.

## Open design decisions

Flagging these rather than silently picking one, since they shape layout
work directly:

- **Exact hex values for paper white / Bauhaus red / blue / yellow** below
  are a reasonable starting palette, not confirmed against the actual
  notebook or a swatch. Treat them as placeholders to refine once David can
  compare against the physical journal or a proper photo of its dot grid
  and cover.
- **Light-mode dot-grid opacity** needs a specific value — see Architecture
  above.
- **A Robot's copy** is a first draft pending David's proofread and the
  proposed research question (ChoreoMapper, Hey Siri and Dabble are
  written — see Vision → Source content to port).
- **Sticky-note nav visual details** (exact shape/texture of the tabs,
  spacing, active-state styling) aren't specified beyond the "annotation
  tab on a book/journal edge" direction in Navigation above — there's room
  for a few rounds of visual iteration here.
- **Header/display font — decided: Unbounded.** Body font — decided: Sora.
  See Typography below.

## Typography

**Header/display font: Unbounded** (Google Fonts, free, variable weight
100–900). Matches the blocky, geometric, poster-like feel David liked in
the reference image's "CANCER" wordmark (that image was used only for its
font style — its moondust/daybreak/pebble/seaglass/harbor-night color
palette is not part of this project's palette). Use Unbounded for section
headers (About, Work, Contact), the nav, and any display-scale type,
including the hero name animation (see Vision → Hero name animation).

**Testing: Patriot** *(trialed as the whole display font on 2026-10-13;
narrowed on 2026-10-15 to page titles only — the `h1`s, i.e. the hero name
and case study titles — because it was too much at smaller header sizes.
Unbounded is back for h2 onwards, the nav, and all other display text)*. Self-hosted, not from Google
Fonts. Designed by Hoàng Lê and released through Republish (republi.sh), a
non-profit project of Behalf Studio. Inspired by the hand-lettering on a
historic songbook cover archived in the Hồ Chí Minh Museum. A bold,
geometric display sans with uniform weight — in the foundry's words, "no
flourishes nor distinctions between thick and thin lines." It's also
unicase: lowercase letters draw as capitals, so all headers read in caps.
Weights: Light, Regular, Normal, Medium, Bold, UltraBold, Black (Normal is
lighter than Regular; see Architecture → Self-hosted fonts). The foundry
lists "Basic Latin & Vietnamese" as its supported languages.

Caveats:
- **License.** The republi.sh page doesn't publish license terms, and the
  downloaded package (`Patriot-v1.0`) has no license file. What it does
  have: `Documentation/contribute-support.pdf` says "The typefaces in
  Republish are open-source, which means they are free to be used for
  commercials and personal projects … Please remember to credit us
  whenever & wherever possible." The font files' own metadata says only
  "Copyright © 2020 by Behalf Studio. All rights reserved." with no
  license fields. Fine for this personal portfolio with credit given; for
  anything beyond that, confirm terms with the foundry
  (republish@onbehalfof.studio).
- **Vietnamese coverage** — confirmed 2026-10-13: Đ/đ (U+0110/U+0111) and
  ạ (U+1EA1) are in all seven weights and render in the webfont in the
  browser, with no system-font fallback. The lookalike Ð U+00D0 is *not* in
  the font; always type the name with U+0110.
- **Not handwriting.** Being bold, geometric and uniform-weight, it won't
  read as flowing handwriting when animated. It fits section headers and
  the nav (same poster-like family as Unbounded); David has seen it on the
  hero name animation and is happy with it (2026-10-13), but it's still on
  trial overall.
- **Credit** — done: the CV section shows "Header typeface: Patriot by
  Hoàng Lê, via Republish" under the contact links, linking to
  https://republi.sh/. Keep it as long as Patriot is in use.

Two tokens in `src/styles/tokens.css`: `--font-title` (Patriot, used only
by the `h1` rule in `global.css`) and `--font-display` (Unbounded,
everything else). To drop Patriot entirely, point `--font-title` at
`var(--font-display)`.

**Body font: Sora** (Google Fonts, free, variable weight) — David's pick
over the earlier Inter suggestion, to pair with Unbounded. Sora is a
rounded-geometric grotesque, which reads as more of a family resemblance to
Unbounded's own geometric construction than a neutral default like Inter
would, while staying calmer and lighter-weight so it doesn't compete at
body size inside the glass cards. If a Vietnamese word ever needs to appear
in a header or body copy, double-check Sora's and Unbounded's accented-
character glyph coverage before relying on either — this wasn't confirmed
and a fallback stack may be needed for full diacritic support.

Unbounded and Sora are both free and available via Google Fonts — no
licensing decision needed (Patriot's caveats are above).

### Spacing (content rhythm)

Apple-style (apple.com / HIG), added 2026-10-15. Body copy is 17px on a
25px line (`--body-size`, `--body-leading`). Text spacing is in `em` so it
scales with the text: `--flow-text` (0.8em — paragraph → paragraph,
heading → its text) and `--flow-tight` (0.4em — prose list items). Text
blocks get space only below; figures, embeds, quotes and splits carry
`--flow-block` margins that collapse with it. Block spacing is px on the
8pt grid and steps down at Apple's breakpoints:

| Token            | >1068px | ≤1068px | ≤734px | Used for                          |
| ---------------- | ------- | ------- | ------ | --------------------------------- |
| `--flow-block`   | 48      | 40      | 32     | media/quotes/splits, h3 above     |
| `--flow-section` | 80      | 64      | 48     | case study h2 above               |
| `--flow-page`    | 96      | 80      | 64     | one-pager section gap, page top   |

The `--space-1…6` steps (4/8/16/24/40/64) stay for component internals
(padding, gaps inside cards, nav, controls).

## Tech stack decisions

- **Vite + React + TypeScript**, scaffolded fresh in the new `portfolio`
  repo (the old Create React App-based repo has been retired — CRA was
  officially sunset by the React team in Feb 2025). Not Next.js — there's
  no dynamic data/SSR need, so Next's routing/server machinery isn't worth
  the complexity for incremental builds.
- **No pan/zoom library needed** — the canvas-engine direction is dropped
  (see Superseded decisions). Layout is standard CSS Grid/Flexbox with
  native anchor-link navigation and smooth scrolling (`scroll-behavior:
  smooth`, or a small scroll-spy for highlighting the active nav link).
- **Theming:** CSS custom properties for every color token, swapped via a
  `data-theme="light" | "dark"` attribute on `<html>`. Default from
  `prefers-color-scheme`, with the user's explicit toggle choice persisted
  (e.g., `localStorage`) and taking precedence on return visits.
- **Glassmorphism:** a shared `GlassCard` component using `backdrop-filter:
  blur(...)` over a semi-transparent background, subtle border and shadow.
  Needs a solid-background fallback (`@supports not (backdrop-filter:
  blur(1px))`) for the rare browser without support.
- **Transitions:** native View Transitions API (broadly supported across
  major browsers as of 2026) drives the Work-section ↔ case-study "page
  turn," layered with a custom CSS 3D effect (`perspective` + `rotateY`)
  for the literal paper-curl look. Build the simple version first
  (crossfade/morph via `view-transition-name` on the thumbnail); treat the
  full page-curl physics as a later polish pass.
- **Framer Motion** for supporting UI animation (scroll-reveal, hover
  states) as needed.
- **Deployment: Cloudflare Workers (static assets)**, connected to the
  `portfolio` GitHub repo via Workers Builds for continuous deployment
  (auto-build + `wrangler deploy` on every push to `main`). Chosen over
  GitHub Pages/Vercel because the domain (`ledavid.me`) is already on
  Cloudflare. Note this is the modern Workers-assets path, not classic
  Cloudflare Pages — Cloudflare's current default for a new Git-connected
  project. Build command `npm run build` (Vite default), output directory
  `dist`, deploy command `npx wrangler deploy`. SPA fallback routing (so
  direct links to case-study routes like `/work/choreomapper` don't 404)
  is handled automatically via `"assets": { "not_found_handling":
  "single-page-application" }` in the auto-generated `wrangler.jsonc` —
  **do not add a `public/_redirects` file**, it conflicts with that
  setting and causes a redirect-loop deploy failure (hit and fixed on
  2026-10-12).

## Architecture

- **Section components.** Hero, About, Work, CV, and the sticker area are
  each their own component, composed on one page.
- **`GlassCard` as a shared primitive.** Since nearly every piece of content
  sits inside a glass panel, build this early and reuse it everywhere
  rather than letting each section reimplement the blur/border/shadow
  treatment.
- **Design tokens file** drives color (paper white / Bauhaus red / blue /
  yellow accents, plus light and dark variants of each), typography, and
  the dot-grid background (a repeating CSS `radial-gradient`, not an image,
  recolored per theme). In light mode the dots were too strong against
  body text in the Milestone 1 build and need a lower opacity (reduce until
  text reads cleanly over them — no confirmed value yet, tune by eye). Dark
  mode already uses a dimmed/desaturated variant so it recedes rather than
  fighting the content; re-check it once light mode's opacity is fixed, in
  case the two need different treatment.
- **Self-hosted fonts.** Patriot is the project's first self-hosted
  typeface (Unbounded and Sora come from Google Fonts via `index.html`).
  Files live at `src/assets/fonts/patriot/`, one per weight, `.woff2`
  preferred. Each weight gets its own `@font-face` rule at the top of
  `src/styles/tokens.css`, next to the `--font-title`/`--font-display`/`--font-body`
  tokens. Map weights from each file's actual weight, not its name:
  Patriot's Regular and Normal both claim 400, but Normal is visibly
  lighter, so it's declared at 350.
- **Case study content as MDX** (decided — not JSON): real content turned
  out to interleave prose, headings, bullet lists, and media (photos,
  Figma embeds, a YouTube video, a Notion embed) at specific points within
  the flow, which MDX expresses naturally and a block-schema JSON would
  just end up reinventing. One `.mdx` file per case study (e.g.
  `src/content/case-studies/choreomapper.mdx`), frontmatter for page
  metadata (title, subtitle, tags, `collaborators`, affiliations,
  location, year, and `coverImage` — a path to an asset under that case study's own assets
  folder, used as the Work-grid card thumbnail; optional, a case study
  without one yet falls back to a placeholder/pattern card). For team
  projects, `collaborators` is a list of teammates' names (e.g.
  `collaborators: [Mira Thieme, Lily Hecke]`, first used for A Robot);
  the case study header shows them as a "Collaborators" detail, before
  Affiliations. Leave it out for solo work rather than listing David
  alone, and still name the teammates once in the opening paragraph so the
  credit reads in the prose too. `status` marks how finished a case
  study is: `"published"` (the default when omitted — Hey Siri leaves
  it out) or `"under-construction"` (real copy and media,
  but not final). Under construction, the Work card gets a diagonal
  black/yellow caution-tape ribbon across its top-right corner, and the
  case study page gets a matching banner below the title/metadata ("Under
  construction — this case study is still being finalized, so its content
  may change"), for visitors who land on the URL directly. Both are
  heads-ups only: the card stays fully linked and in the prev/next
  sequence. The caution colors are their own tokens (`--caution-yellow`,
  `--caution-black`, `--caution-stripes` in `tokens.css`), fixed in both
  themes like real tape. Dabble and A Robot currently use
  `"under-construction"` (since 2026-10-13), and ChoreoMapper too (since
  2026-10-15, while David reorders it — see Source content to port); drop
  the line once each is final. This is separate from `comingSoon` in `src/data/projects.ts`,
  which means a project has no page at all (muted, inert card with a
  "Coming soon" pill) — don't conflate the two states or their styling.
  Body
  content as markdown + a small shared component vocabulary:
  `<ImagePlaceholder label count />` (photos not yet supplied — renders a
  placeholder box), `<VideoEmbed src label />`, `<FigmaEmbed src label />`,
  `<NotionEmbed src label />` (Figma embed URLs should use `scaling=
  fit-width`, not the default `scale-down` — the latter letterboxes the
  prototype inside its frame instead of filling the available width,
  which was a problem on the first real embed; try `scale-down-width` as
  a fallback if `fit-width` crops awkwardly for a given prototype. Also
  give the `FigmaEmbed` component's `<iframe>` enough height to show the
  prototype's full height, not just its width — the current fixed/short
  iframe height crops the bottom of the prototype regardless of the
  `scaling` value. The black bars are top/bottom only, not left/right —
  confirmed on the "Timeline prototype" embed after the first attempt at
  this fix — which means the container's aspect ratio is still too tall
  for the actual frame; a generic default ratio (the earlier "3:4 if not
  given" guess) isn't good enough. **All three ChoreoMapper Figma frames
  are confirmed 1440×1024px** — set `<FigmaEmbed>`'s container to
  `aspect-ratio: 1440 / 1024` (≈ 1.40625) for all three embeds in
  `choreomapper.mdx`, rather than any guessed/default ratio, so the
  container's shape matches the prototypes exactly and there's no leftover
  space on any side for black bars to appear in. Keep `frameWidth`/
  `frameHeight` as props on `<FigmaEmbed>` (defaulting to 1440/1024) so a
  future case study's embeds — which will likely use different frame
  dimensions — can override them per instance. Where a sliver is still
  unavoidable, set that container's background to match the page's
  glass-card/theme background instead of plain black, so it blends in),
  `<LiveAppEmbed src label note? />` (new 2026-10-13, used for Dabble's
  hero — a live, interactive iframe of a deployed web app, e.g.
  `https://davidhle.github.io/dabble/#/spiral`. Lazy-loaded, with `label`
  as the iframe's `title` and caption, plus an "Open in new tab ↗" link in
  the caption as a fallback and for full-size use. Since it's a
  responsive app rather than a fixed design frame, the frame is a fixed
  height, `clamp(480px, 75vh, 760px)`, not an aspect ratio. Optional
  `note` (text/JSX) renders a taped-on yellow sticky note overlapping the
  frame's top edge — for pointing visitors at the app's own controls; keep
  it short so it doesn't cover them. Before using
  it on a new site, check that the site doesn't send `X-Frame-Options` or
  a CSP `frame-ancestors` that blocks embedding; if it does, use
  screenshots instead of shipping a broken embed),
  `<SlidesEmbed src title label href? />` (new 2026-12-23, first used for
  ARobot's final presentation — a slide deck, e.g. a Google Slides
  `…/embed?…` URL, in a 16:9 frame styled like the other embeds. `title`
  is the iframe's accessible title (say what the deck is and its language
  if it isn't the page's), `label` the caption. A "View presentation ↗"
  link (new tab, `rel="noopener noreferrer"`) always follows the caption,
  pointing at `href` (e.g. the deck's view/share link), or `src` if no
  `href` is given. The deck must be shared as "Anyone with the link can
  view" or published to the web; check with `curl -sI` that the embed URL
  returns 200 rather than redirecting to a Google sign-in),
  `<ThemeComparison previous updated />`
  (a before/after theme-list card, first used for ChoreoMapper's interview
  section — reusable wherever a similar comparison comes up), and
  `<ParticipantResponseCarousel label items />` (new, first used in
  Hey Siri's Key Findings section — `items` is an array of `{ src, alt }`
  pairs pointing at real image assets, not placeholders; renders as a
  horizontally scrollable row of cards, matching the source Framer
  carousel's behavior: auto-scrolls, and pauses on hover/pointer-over so a
  reader can actually read a card. Image assets for a given case study
  live at `src/content/case-studies/assets/<case-study-slug>/`, e.g.
  `src/content/case-studies/assets/hey-siri/participant-2-sex-question.png`
  — `src` values in `items` are filenames relative to that folder), and
  `<ImageSlideshow label items />` (new — same `items` shape as
  `ParticipantResponseCarousel`, but a different interaction pattern:
  one image visible at a time, with prev/next arrow buttons and a dot
  pagination indicator below, matching the reference Framer carousel
  used for the Hey Siri cultural-probe booklet's 16 pages — not
  auto-scrolling, reader-driven instead), `<MediaSplit side image alt
  placeholderLabel media?>` (new — wraps a block of prose as its children and
  lays it out in two columns against an image: text on one side, image on
  the other (`side="left" | "right"` picks which), collapsing to a single
  stacked column on narrow viewports. Pass `image` for a real asset path,
  or `placeholderLabel` to render an `ImagePlaceholder` in that slot
  instead when there's no real photo yet. `side` names the image's side;
  `alt` and `label` (caption) describe the image. Layout (2026-10-13):
  columns are top-aligned (`align-items: start`), and in the two-column
  layout the text sets the row height — the image fills that height with
  `object-fit: cover` (never below 200px) rather than a tall photo
  stretching the row past a short text block; stacked, the image keeps its
  natural proportions. Media slot (2026-12-23): `media={<SlidesEmbed … />}`
  (or any other embed/block) takes the image's place and wins over
  `image`/`placeholderLabel`. Unlike an image it keeps its own aspect
  ratio and stays top-aligned instead of filling the text's height
  (`media-split--slot`); stacked, text still comes first. First used in
  ARobot's "Visual Identity & Final Presentation". In ChoreoMapper it's used twice:
  pairing a real photo (with caption, "Me competing at a shuffle dance
  tournament") against the section's opening research-question blockquote
  in "Project Context & Personal Motivation" (`side="right"`) — moved
  here from the shorter Personal Motivation subsection text after that
  pairing read as unbalanced (too much empty space below the short
  paragraph, next to the taller portrait photo; the quote block's own
  padding/accent bar gives it more visual weight to pair against) — and
  the Interview Setup photo under Semi-Structured Interviews (`side=
  "right"`, still a placeholder, replacing the plain `<ImagePlaceholder
  label="Interview setup" />` block that was there before). General
  guidance for this component: top-align the two columns (`align-items:
  start`) rather than centering, so if one side is taller, the extra
  space reads as a natural trailing gap rather than an awkward
  imbalance — and if a future pairing still looks off, prefer capping the
  image's height to roughly match its paired text (via `object-fit:
  cover`) over leaving a tall image stretching the row.
- **Hero portrait fine positioning:** the photo's crop/position within the
  blob frame should leave a small gap between the top of David's head and
  the blob's top edge (~10px) rather than sitting flush against it —
  nudge via `object-position` or a small `transform: translateY(...)` on
  the image inside the clipped frame, whichever fits how the frame's
  already built.
- `<ZoomableImage src alt placeholderLabel />` (new — opens a
  pan-and-zoom lightbox on click/tap, for an image with enough fine detail
  that it needs to be explored rather than just viewed larger, the way
  you'd zoom into a Miro board itself. First use: an affinity-mapping/
  Miro-board image under ChoreoMapper's Key Insights subsection — the
  interview coding step described in that text doesn't have an image yet,
  so this is currently a placeholder (`placeholderLabel="Affinity mapping
  (Miro board)"`) until the real board screenshot is supplied; confirm
  that's the intended spot for it before building further case studies'
  equivalent images on this pattern). Needs an MDX integration for Vite
  (e.g. `@mdx-js/rollup`) if not already set up.
  `##`/`###` headings in the MDX double as the source for the in-case-study
  outline/TOC nav (see Navigation) — keep heading structure clean and
  consistent for that reason, independent of visual styling.
- **Stickers** share a common wrapper component (tilt, shadow, washi-tape
  styling) and differ only in content/data.
  - **Built (2026-10-15)** as `src/components/Sticker.tsx` + `Sticker.css`:
    - `Sticker` — the wrapper. Tilt (`rotate` in degrees), a white die-cut
      border (paper white in both themes, like a real sticker), and a
      `drop-shadow` filter on the wrapper so the shadow follows the
      outline. Optional `shape` clips it to one of three organic blob
      outlines (`blob-a` is the hero portrait's pebble; `blob-b`, `blob-c`
      are variants), defined once as SVG `clipPath`s by `StickerDefs`
      (rendered in `App.tsx`). With `onToggle` it's a button that lifts to
      the foreground: higher z-index, scaled up 8%, rotation eased to a
      quarter, deeper shadow. Lift triggers on hover (only on
      `(hover: hover)` devices), keyboard focus, or tap/Enter toggling
      `raised`. No idle animation; transitions are dropped under
      `prefers-reduced-motion`. Washi tape isn't built yet.
    - `StickerScatter` — a zigzag row of photo stickers (every second one
      drops lower; wraps to two-up on phones). One photo at a time can be
      tapped forward; tapping it again or anywhere else puts it back.
      Images are `loading="lazy"` with their aspect ratio reserved.
  - **First use: About section photo scatter.** Five photos (portrait on a
    terrace, pole, beach portrait, slab boulder at Bahratal, the Bauhaus
    University staircase), blob-framed with the three outlines rotated
    through them, come to the foreground on hover/tap. This replaced the
    single pole photo in a `MediaSplit`. From 1024px they fill a right
    column beside the text (3fr text / 2fr photos), zigzagging top to
    bottom and stretched to the text's height (overlap is fine — the
    hover/tap lift is how you see one whole), via `StickerScatter free` and
    each photo's `place`. Below 1024px they drop to the zigzag row under
    the text. Web-sized copies (≤1000px long edge; the beach portrait
    cropped to mostly David) live in `src/content/about/`; the originals in
    `src/content/about-*.{jpg,JPG,jpeg}` aren't imported.
  - **Milestone 2's hobby icon stickers** (and the music/reading widgets)
    should reuse this same `Sticker` wrapper with illustrated content
    instead of photos — including swapping the emoji in About's "I can
    also be found..." list for the site's own sticker icons.

## Languages (EN/DE) and prerendering

Added December 2026 (branch `feat/i18n-de`). The site exists in English and
German, for Berlin roles with German-speaking teams and for academic
readers. The German copy is written in David's voice, not translated
word for word.

### Routing

- **The language comes from the URL**, never from the browser. English
  stays at the root (`/`, `/work/<id>`), German lives under `/de/`
  (`/de/`, `/de/work/<id>`). Nothing redirects by `navigator.language`
  (that would break crawlers and shared links). German-preferring browsers
  get a small dismissible note on English pages instead ("Diese Seite gibt
  es auch auf Deutsch", `LanguageHint`; dismissal is kept in
  `localStorage['language-hint-dismissed']`).
- Still no router library: `src/router.ts` parses `/<lang>/…` into
  `Route = { name, lang, id? }`. `homePath(lang)`, `caseStudyPath(id,
  lang)`, `routePath(route)` and `translateRoute(route, lang)` build every
  internal link, so the side nav, signature, pager and cards stay in the
  current language.
- **Language switch** (`LanguageSwitch`, an EN | DE segmented control next
  to the theme toggle, inside `.top-controls`): each option is a real
  `<a href hreflang lang>` to the same page in that language, with
  `aria-current="page"` on the active one. A plain click switches in place
  (`switchLanguage`) without the page turn, and keeps the reading position:
  it remembers the anchor (section/h2/h3) nearest the top of the viewport by
  *index*, which works because both languages have the same structure (see
  `check:i18n`). Back/forward across a switch work too.
- `<html lang>`, the title and all head tags follow the route
  (`applyHead` in `src/head.ts`). English snippets on German pages
  (participant quotes, English-only titles, embed UI) are wrapped in
  `lang="en"` or captioned "(auf Englisch)". `titleLang` (frontmatter, and
  `titleLang` in `src/data/projects.ts`) marks a title that stays English
  in every language (Hey Siri).

### Where copy lives

- **UI and section copy:** `src/i18n/en.ts` (written `as const`; it
  *defines* the dictionary's shape) and `src/i18n/de.ts` (typed as
  `Dictionary`, so a missing or extra key is a type error). `useT()`
  returns the current language's dictionary, `useLang()` the language,
  `fmt()` fills `{name}` placeholders, and `<Rich text>` renders the only
  inline markup allowed in dictionary strings: `[text](url)` and
  `**bold**`. No i18n library: a context, a hook and two objects.
  Project card titles and taglines are in `projects` (keyed by project id),
  the CV in `cv`, and the built-in text of the MDX components (slideshow
  arrows, Pause, "Open in new tab", lightbox controls…) in `media`.
  `cv.workEligibility` is optional: set it to `''` in both files to hide
  the line.
- **Case studies:** one MDX file per language: `<id>.mdx` (English) and
  `<id>.de.mdx` (German) in `src/content/case-studies/`. Images stay shared
  in `assets/<id>/`. Frontmatter is translated too (title, subtitle, tags,
  affiliations, location, `period`, `summary`), and so is every `alt`,
  `label` and caption prop. If a language file is missing, the English one
  is served (and the switch doesn't offer that language for that page),
  but `check:i18n` fails the build, so that's only a dev-time state.
- **Frontmatter additions:** `period` (replaces `year`; written per
  language, e.g. "Sep 2022 – Apr 2025" / "Sep. 2022 – Apr. 2025",
  "Sep 2026 – present" / "seit Sep. 2026"), `supervisors` (list,
  "Supervision"/"Betreuung" in the header), `titleLang`, and `summary`:
  `{problem, role, methods, decisions, outcome}`. `summary` renders as the
  **At a glance** block (`src/case-study/AtAGlance.tsx`) at the top of the
  case study body, with fixed labels and order (EN: Problem, My role,
  Methods, Key decisions, Outcome; DE: Problem, Meine Rolle, Methoden,
  Zentrale Entscheidungen, Ergebnis), 1–2 sentences each. It's the first
  entry of the outline (`#at-a-glance`).
- Missing facts (participant counts, results) are left as
  `{/* TODO(David): … */}` MDX comments next to the sentence, never as
  visible placeholder text.

### `npm run check:i18n`

`scripts/check-i18n.mjs`, run first in every `npm run build`. It fails when:
dictionary keys or list lengths differ from `en.ts`; a case study lacks
its counterpart in a language; two versions of a case study have a
different number of `##` headings (the language switch relies on matching
structure); their frontmatter keys differ (one level deep, so every
`summary` field is checked; `titleLang` may differ); or a case study title
contains ß (Patriot, the h1 face, has no ß; write "ss").

### Prerendering (static HTML, then hydrate)

Before this, every URL served an empty `<div id="root">`, so crawlers and
link previews saw nothing. Now `npm run build` is:

1. `check:i18n` → `tsc -b` → `vite build` (client; `build.manifest` on)
2. `vite build --ssr src/entry-server.tsx --outDir dist-ssr`
3. `node scripts/prerender.mjs`: renders every route in every language
   with `renderToString`, writes it into `dist/index.html`'s template
   (`<html lang>`, the per-page head, `<div id="root"
   data-prerendered="<path>">`), adds `modulepreload` for the case
   study's lazy chunk, writes `sitemap.xml`, then deletes `dist-ssr/` and
   `dist/.vite/`.

Output layout matches Cloudflare's asset routing (`html_handling`
auto-trailing-slash), so canonical URLs are served directly, with no
redirect: `/` → `index.html`, `/de/` → `de/index.html`, `/work/<id>` →
`work/<id>.html`, `/de/work/<id>` → `de/work/<id>.html`. (`/de` and
`/work/<id>/` redirect to those.) Unknown paths still fall back to
`index.html` via `not_found_handling: single-page-application`, still
with **no `_redirects` file**. `src/main.tsx` hydrates when
`data-prerendered` matches the route being opened, and otherwise (dev
server, SPA fallback) renders from scratch. Verified with `vite preview`
and `wrangler dev` (locally that needs `--compatibility-date 2026-05-03`,
because the pinned wrangler's runtime is older than the config's date).

**SSR-safety rules** (the app is rendered in Node at build time): no
`window`/`document`/`localStorage` at module level or in render. Read
browser-only state in effects, or with `useSyncExternalStore` and a
server snapshot, as `useTheme` (reads `<html data-theme>`, set by the
pre-paint script; server: light), `useReducedMotion` (server: false) and
`useRoute` do. The outline's open state starts as `null`
(`data-open="auto"`: docked open from 1024px, closed below, decided by
CSS) and becomes a boolean after hydration. The hero name starts fully
typed, so the static page shows "David Lê". Don't put block elements
inside `<p>` in MDX (e.g. `<Columns><p>` around markdown): the browser
re-nests invalid HTML and hydration fails; use `<div>`.

**SEO per page and language** (`src/head.ts`): title, meta description
(home: `meta.homeDescription`; case study: its subtitle), canonical,
`hreflang` alternates (en, de, x-default → English), Open Graph (title,
description, image, url, `og:locale` en_US/de_DE + `og:locale:alternate`)
and Twitter card. The OG image is the case study cover, or the hero
portrait on the one-pager. A proper 1200×630 card is still wanted, see
docs/design-suggestions.md. JSON-LD `Person` on the one-pager.
`public/robots.txt` points to `/sitemap.xml`.

### German style guide (for future copy)

First person ("ich"); clear and modern; no Denglisch where a good German
word exists, but established terms stay (UX Research, Prototyp,
Usability-Test, Co-Design, Cultural Probe, Fallstudie for "case study").
Neutral forms (Teilnehmende, Studierende, Forschende, Tanzende, "eine
Person aus dem Team") instead of gender stars or colons. Don't infer
anyone's gender from their name: no Kollegin/Experte etc. unless known,
and that includes David (first person or neutral phrasing). German quotes
„…“, dashes with spaces ( – ), dates "Sep. 2022 – Apr. 2025",
"seit Sep. 2026". Proper nouns and official names stay as they are
(Bauhaus-Universität Weimar, Technische Universität Wien, course and
degree titles like "M.Sc. Human-Computer Interaction"). Participant
quotes and English-only embeds (Figma, Miro, Notion) stay in English,
marked `lang="en"` or with "(auf Englisch)" in the caption. German body
text hyphenates automatically (`:lang(de)` in `global.css`, long words
only).

### How to add a case study

1. Add the project to `src/data/projects.ts` (order = Work grid and
   prev/next order) and its `title`/`tagline` under `projects.<id>` in
   **every** `src/i18n/<lang>.ts` (the type forces this).
2. Write `src/content/case-studies/<id>.mdx` and `<id>.de.mdx` with the
   same `##` structure and the same frontmatter keys, including `summary`.
   Images go in `assets/<id>/`, used by filename from both files.
3. `npm run check:i18n`, then `npm run build`. The prerender picks up the
   new pages and the sitemap lists them.

### How to add a language (e.g. `es`)

*(Dec 2026: step 1 is now `ALL_LANGS` + `ENABLED_LOCALES` in
`src/i18n/locales.ts`, and step 2 also needs a build-time switch like
`__ES_ENABLED__`; see "Spanish (es): locale flag" below. The rest
still applies.)*

1. Add it to `LANGS` (and `LANG_NAMES`) in `src/i18n/types.ts`.
2. Create `src/i18n/es.ts` typed as `Dictionary` (copy `de.ts`, translate)
   and register it in `dictionaries` in `src/i18n/index.tsx`. Set
   `meta.ogLocale` (e.g. `es_ES`).
3. Add `<id>.es.mdx` for every case study.
4. Routing, the switch, hreflang, sitemap, prerender and `check:i18n`
   all iterate over `LANGS`, so nothing else changes. Check the layout
   with the longer strings (nav tabs, ribbon, pager).

### Spanish (es): locale flag

Added December 2026 as a first iteration, for review before it goes
live. All the Spanish content is in the repo (`src/i18n/es.ts`,
`<id>.es.mdx` for every case study), but it's **off by default**.

- **One switch:** `src/i18n/locales.ts`. `ALL_LANGS` lists every
  language with content (`en`, `de`, `es`); `ENABLED_LOCALES` lists the
  live ones (default `['en', 'de']`). `LANGS` in `src/i18n/types.ts` is
  derived from it, and routing, the language switch, hreflang, the
  sitemap, the prerender and `LanguageHint` all iterate over `LANGS`.
- **To enable Spanish:** add `'es'` to `ENABLED_LOCALES`, then
  `npm run build` (and `npm run dev` restarts on its own, since
  `vite.config.ts` imports the file). Nothing else changes.
- **Disabled means not built:** `vite.config.ts` turns
  `ENABLED_LOCALES.includes('es')` into the build-time constant
  `__ES_ENABLED__` (typed in `src/globals.d.ts`). While it's false, the
  Spanish dictionary and the `*.es.mdx` chunks are dropped as dead code
  (`src/i18n/index.tsx`, `src/content/case-studies/index.ts`), so no
  unreviewed Spanish ships in the JS. There are no `/es/` pages, no ES
  option in the switch, no `hreflang="es"` and no sitemap entries, and
  `/es/…` URLs fall back to the English page.
- **`check:i18n`** checks every language in `ALL_LANGS` (dictionary
  keys and list lengths, case study counterparts, `##` heading counts,
  frontmatter keys). Problems in an enabled language fail the build; in
  a disabled one they're printed as warnings only.
- **SEO:** `/es/` and `/es/work/<id>` with `<html lang="es">`, hreflang
  alternates `en`, `de`, `es` and `x-default` (English), `og:locale`
  `es_ES` and `og:locale:alternate` for the others, JSON-LD and meta
  description from `es.ts`.
- **Dates:** `LAST_UPDATED` is formatted with `Intl.DateTimeFormat('es')`
  ("23 de diciembre de 2026"). Periods in the CV and case study
  frontmatter are strings, as in the other languages: "sep. 2022 – abr.
  2025", "desde sep. 2026" (Intl's own short form would be "sept 2022").
- **Hyphenation:** `:lang(es)` gets `hyphens: auto` like German
  (`hyphenate-limit-chars: 9 4 3`), with the same never-hyphenate list
  (title face, nav tabs, chips, ribbon, CV lines, Work note), which now
  also covers the elements inside them.
- **Fonts:** Patriot (every weight), Unbounded and Sora all have
  ñ Ñ ¿ ¡ á é í ó ú ü, their capitals and « », checked Dec 2026.
- **LanguageHint** now suggests whichever enabled language the browser
  prefers (German or Spanish), in that language.

### Spanish style guide

- **Neutral international Spanish**, in David's voice, not a word-for-
  word translation. No regionalisms, slang or voseo. Where Spain and
  Latin America use different words, pick one both understand or
  rephrase: *smartphone* (not móvil/celular), *equipo portátil*,
  *gimnasio de escalada* (not rocódromo), *pasatiempo*, *automóvil*,
  *binoculares*, *pizarra blanca*, *adhesivos*, *pausa del mediodía*.
- **First person singular** throughout ("Diseñé…", "Trabajo junto a
  comunidades…"). No vosotros/ustedes: write in the first person or
  impersonally; address the reader with the tú imperative ("Haz clic",
  "Prueba la aplicación").
- **Gender-neutral wording**, never @, x or e endings: *personas
  participantes*, *estudiantes*, *equipo*, *quienes se dedican a la
  danza*, *una persona experta*, *una persona del equipo*. Don't infer
  anyone's gender from their name, David included: no adjectives or
  nouns that would gender David (*realizado*, *usuario*, *bailarín*);
  rephrase instead ("Bailo", "cuando la uso"). Feminine forms only where
  the English says so (the female participants of Hey Siri and
  ChoreoMapper: *las participantes*, *bailarinas*).
- **Terms:** keep field and method names in English where that's how
  they're used: Design Thinking, Augmented Reality, Gamification,
  Personal Informatics, Design Futures, UX, HCI, input visualization.
  Translate descriptive ones: Diseño especulativo, Diseño participativo,
  Investigación en diseño, Métodos de diseño, HCI feminista,
  Visualización de datos, Desarrollo web, Prototipado. Cultural probes
  are *sondas culturales* (the English term in italics once). Case
  studies are *casos de estudio*.
- **Quotes** «…» (RAE), with “…” inside them if needed. Dates "sep.
  2022 – abr. 2025", "desde sep. 2026", "23 de diciembre de 2026".
  `EE. UU.` with a non-breaking space.
- **Untranslated:** proper nouns, institutions, degree titles and course
  names, project names, participant quotes, and English or German
  embeds (Figma, Miro, Notion, the German ARobot slides), marked with
  `lang="en"`/`lang="de"` or a caption note such as "(en inglés)",
  "(diapositivas en alemán)".
- **Same wording rules as English:** "aplicación web", never
  "full-stack" or "vibe coded"; AI-assisted development in plain words
  ("dirigiendo a Claude Code, revisando y depurando lo que generaba").
- **TODO(David) comments** stay aligned with the English file, in
  Spanish.
- **Role line** (Dec 2026, David's call): in Spanish it's translated,
  unlike English and German: „Investigador y diseñador de experiencia
  de usuario“ (hero, `<title>`, JSON-LD `jobTitle`, meta description).
  Spanish readers here are often outside tech, so the spelled-out
  Spanish title is clearer than the English one; masculine because
  David identifies as male.

## Working conventions

- Build each milestone on its own branch (e.g., `milestone-1-one-page-shell`),
  merge to `main` only once it's in a deployable/demo-able state. `main`
  should always be safe to point people at, since the deployed link gets
  shared as work-in-progress.
- Prefer small, reviewable diffs per session; check in before big structural
  decisions (folder layout, deployment target, new dependencies, and the
  open design decisions above) when more than one reasonable option exists.

## Roadmap

### Milestone 1 — Static one-page shell *(shipped)*

1. ✅ Fresh Vite + React + TypeScript project.
2. ✅ Design tokens file (palette + dot-grid background); light-mode dot
   opacity was tuned down after the first look.
3. ✅ `GlassCard` component.
4. ✅ Dark/light toggle, persisted.
5. ✅ Hero section (placeholder name treatment, byline in Sora, portrait
   placeholder in an organic oblong frame).
6. ✅ Hero / About / Work / CV sections with working left-edge sticky-note
   nav (not the original top anchor-link nav — upgraded per David's
   request) and consistent left alignment across sections.
7. ✅ Work section as a responsive 4-card grid (1 row of 4 → 2×2 → 4×1),
   holding all four projects (ChoreoMapper, Dabble, A Robot, Hey Siri) with
   "coming soon" states where content isn't ready yet.
8. ✅ CV section (renamed from Contact) with real education/career copy and
   LinkedIn/GitHub icon links.
9. ✅ Deployed: Cloudflare Workers (static assets) via Workers Builds,
   connected to `main`, custom domain `ledavid.me` attached and live
   (deploy issues from 2026-10-12 — uncommitted `wrangler.jsonc` causing a
   `_redirects` conflict — are resolved, see Tech stack decisions →
   Deployment).

**Status: fully shipped**, including the follow-on polish round (dot
opacity, Sora body font, grid behavior, left-edge nav redesign, CV content,
hero portrait placeholder, nav contrast). Still open from this milestone:
exact palette hex values aren't confirmed against the actual notebook, and
the sticky-note nav's precise visual styling was a first pass, not
necessarily final (see Open design decisions above).

### Milestone 2 — Real content + static stickers *(partially done)*

- CV copy is real and shipped (done, moved under Milestone 1 above since it
  landed with that round of work).
- **Still open:** real About copy (still placeholder); static sticker
  widgets (music, reading, hobby icons) not built yet; palette hex values
  not confirmed against the actual notebook/swatch. Typography is already
  decided — Unbounded + Sora, see Typography above.
- Not a blocker for Milestone 3 below — the case-study work doesn't depend
  on any of these, so it's reasonable to defer them and come back after.

### Milestone 3 — Case studies + page-turn transition *(current — starting now)*

- Dedicated case-study view template, with ChoreoMapper and Hey Siri
  content ported first (copy is finalized for both — text only; images and
  other media come later). *(Done.)* A Robot's first-draft copy and images
  landed 2026-10-13 (pending David's proofread and the proposed research
  question); Dabble has a draft too, pending review.
- Wire up the Work section's four project cards so clicking one triggers
  the transition into its case study (only ChoreoMapper and Hey Siri will
  have real destinations until the other two have content — Dabble/A Robot
  cards can stay visually present but inert, or get a "coming soon" state,
  until then). *(Done for all four. Dabble, A Robot and ChoreoMapper are linked with
  `status: "under-construction"` in their frontmatter — a ribbon and
  banner, not a block — until their copy is final; see Architecture →
  Case study content as MDX. `comingSoon` stays available for a future
  project with no page yet.)*
- In-case-study outline/TOC nav: a secondary nav layer, generated from that
  case study's own section headings, appearing hierarchically below the
  main left-edge nav (see Navigation above) for jumping within the case
  study.
- Page-turn transition: start with a View-Transitions-driven crossfade/
  morph from the card; refine toward the full 3D page-curl once the
  pattern works end-to-end.
- Back navigation / signature-click returns to the page via the same
  transition in reverse.

### Milestone 4 — Interactive stickers + live data

- Hobby stickers become clickable, reusing the case-study "turn the page"
  pattern for hobby detail views.
- Currently-listening / currently-reading widgets wired to live data. This
  likely needs a small serverless function (Spotify/Last.fm API, Goodreads/
  StoryGraph, or a manually-updated JSON file) — scope as its own sub-task.