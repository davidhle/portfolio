import { ALL_LANGS, ENABLED_LOCALES, type Lang } from './locales';

export type { Lang } from './locales';
export { ALL_LANGS } from './locales';

/**
 * The site's live languages (ENABLED_LOCALES in ./locales.ts, in
 * ALL_LANGS order). English is the default and lives at the root; every
 * other language under /<lang>/. Routes, the language switch, hreflang,
 * the sitemap and the prerender all iterate over this.
 */
export const LANGS: readonly Lang[] = ALL_LANGS.filter((lang) => ENABLED_LOCALES.includes(lang));
export const DEFAULT_LANG: Lang = 'en';

/** Native names, used by the language switch (same in every language) */
export const LANG_NAMES: Record<Lang, string> = { en: 'English', de: 'Deutsch', es: 'Español' };

/**
 * The shape of a dictionary, with every string literal widened to `string`:
 * en.ts is written `as const`, and every other language must match its keys
 * exactly (missing or extra keys are type errors) while using its own text.
 * Array lengths aren't checked here; `npm run check:i18n` does that.
 */
export type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : T extends object
      ? { readonly [K in keyof T]: Widen<T[K]> }
      : T;
