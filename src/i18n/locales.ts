// Which languages the site is built in. The one place to switch a language
// on or off.
//
// ALL_LANGS: every language with content in the repo (dictionaries in
// src/i18n/<lang>.ts, case studies in <id>.<lang>.mdx).
// ENABLED_LOCALES: the ones that are live. A language that isn't listed is
// left out of the build entirely: no /<lang>/ routes or prerendered pages,
// no option in the language switch, no hreflang or sitemap entries, and its
// dictionary and case study chunks aren't bundled. `npm run check:i18n`
// still checks it, but only warns.
//
// To enable Spanish: add 'es' to ENABLED_LOCALES, then `npm run build`.
//
// Imported by vite.config.ts too (to drop disabled languages from the
// bundle), so keep this file free of other imports.

export const ALL_LANGS = ['en', 'de', 'es'] as const;

export type Lang = (typeof ALL_LANGS)[number];

export const ENABLED_LOCALES: readonly Lang[] = ['en', 'de', 'es'];
