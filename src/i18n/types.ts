/** Site languages. English is the default and lives at the root; every other language under /<lang>/. */
export const LANGS = ['en', 'de'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

/** Native names, used by the language switch (same in every language) */
export const LANG_NAMES: Record<Lang, string> = { en: 'English', de: 'Deutsch' };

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
