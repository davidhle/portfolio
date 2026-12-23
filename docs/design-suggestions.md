# Design suggestions (not applied)

From the EN/DE design pass (December 2026, branch `feat/i18n-de`), checked at
375, 768 and 1280px in both languages and both themes. The small,
low-risk fixes were applied directly (listed at the bottom). Everything
here changes layout or the look enough that it should be David's call
first. One line of rationale each.

## Layout

- **Top-right controls cover content on phones.** The fixed EN|DE pill +
  theme toggle (~150px wide) sit over headings as they scroll past at
  375px. Options: hide them on scroll-down and show them on scroll-up, or
  give phones a slim top bar. Why: a fixed overlay over the reading column
  is the most visible rough edge on mobile.
- **Side-nav tabs overlap the cards at ≤768px.** The active tab (tab
  width + 16px) reaches into the glass cards' left edge. Either widen the
  body gutter on tablets or let the cards' left padding absorb it. Why:
  the overlap reads as a collision, not as tabs on a page edge.
- **Hero is 90vh on phones**, so the first screen is the name and byline
  with the portrait below the fold. Consider `min-height: auto` under
  640px. Why: recruiters on phones see the About content one swipe sooner.
- **Case study header details (Supervision / Affiliations / Location /
  Period)** wrap into 3–5-line cells in German at 1024–1280px. A 2-column
  layout from 768–1280px would read better. Why: German institution names
  are long, and four narrow columns force ragged wrapping.
- **Outline panel width (240px)** makes German entries wrap to 3 lines
  ("Ideation-Workshop mit einer größeren Gruppe von Forschenden").
  Consider 260–280px from 1280px up. Why: shorter outline entries scan
  faster.

## Typography

- **About h3s are sentence-length** in both languages and take 4–6 lines
  of Unbounded at 375px. Either shorter headings (e.g. "Curiosity and
  creativity" / "Neugier und Kreativität") or a smaller mobile size for
  `.about__text h3`. Why: display type works best in short bursts.
- **Case study h2 vs h3:** h3 is now 19px (was 17px, the same as body).
  Consider h2 at up to 1.75rem on desktop to keep a clear three-step
  scale. Why: the outline relies on that hierarchy, so the page should
  show it too.
- **Patriot has no ß/ẞ.** `npm run check:i18n` now fails if a case study
  title contains ß (write "ss"). If a German page title ever needs a real
  ß, ask the foundry (republish@onbehalfof.studio) or switch that title to
  Unbounded. Why: a mid-word fallback to the system font is very visible
  in a display face. (ä ö ü Ä Ö Ü, „ “ and – are all in Patriot.)
  `text-transform: uppercase` is *not* a fix: Patriot's lowercase letters
  are alternate capitals (the star-dotted i, the Λ-shaped a), so
  uppercasing would change how every title looks.

## Color

- **Work tab (light mode)** now uses `--color-yellow-deep` (#996f00) so
  white text passes AA (4.54:1; white on the bright yellow was 2.05:1),
  as docs/SPEC.md asked. Alternative: keep the bright `--color-yellow`
  and switch that tab's text to ink (~8:1), which stays closer to the
  Bauhaus yellow. Why: the deep yellow reads more mustard than Bauhaus.

## Sharing / SEO

- **Open Graph image.** Link previews use the hero portrait
  (2115×3173, portrait), which LinkedIn/Slack crop to a 1.91:1 strip
  through the middle. Make a 1200×630 card (name, "User Experience Researcher & Designer", the
  portrait, the dot grid), one per language if the tagline is on it. Case
  studies already use their 1920×1080 covers, which crop fine.

## Applied in this pass (for reference)

- `hyphens: auto` for German (`:lang(de)`), limited to words of 10+
  letters (14+ in headings) and never in the title face, nav tabs, chips
  or CV lines; `overflow-wrap: break-word` on h1–h3.
- Contrast: Work tab in light mode (see above); the at-a-glance heading's
  red lifted in dark mode (4.1 → 5.3:1). Everything else checked passes AA
  (body, soft text, links and tabs on glass and paper, both themes).
- Prose measure: hero byline capped at 46ch (Dec 2026: now the intro sentence under the role line, 50ch) (case study prose, About and
  the at-a-glance text were already ≤68ch).
- Heading scale: case study h3 17px → 19px.
- Tap targets (WCAG 2.2, 24px minimum): mobile nav tabs 22 → 24px wide;
  prev/next/back links and outline entries ≥24px tall; carousel Pause
  button 28px tall. The new EN|DE options are 40×38px.
- At-a-glance box: less inner padding on phones, so its text column isn't
  squeezed to ~190px.
