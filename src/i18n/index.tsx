import { createContext, Fragment, useContext, type ReactNode } from 'react';
import { de } from './de';
import { en, type Dictionary } from './en';
import { DEFAULT_LANG, LANGS, type Lang } from './types';

export { DEFAULT_LANG, LANG_NAMES, LANGS, type Lang } from './types';
export type { Dictionary } from './en';

export const dictionaries: Record<Lang, Dictionary> = { en, de };

// The language comes from the URL (see src/router.ts); App provides it here
// for everything below. A plain context: two languages and a few hundred
// strings don't need an i18n library.
const LangContext = createContext<Lang>(DEFAULT_LANG);
export const LangProvider = LangContext.Provider;

export function useLang() {
  return useContext(LangContext);
}

/** The current language's dictionary */
export function useT() {
  return dictionaries[useContext(LangContext)];
}

export function isLang(value: string | undefined): value is Lang {
  return (LANGS as readonly string[]).includes(value ?? '');
}

/** URL prefix for a language: '' for English (the root), '/de' for German */
export function langPrefix(lang: Lang) {
  return lang === DEFAULT_LANG ? '' : `/${lang}`;
}

/** Fills {name} placeholders: fmt('{n} of {total}', { n: 1, total: 4 }) */
export function fmt(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}

const INLINE = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*(.+?)\*\*/g;

/**
 * Dictionary text with its inline markup: [text](url) links (external ones
 * open in a new tab) and **bold**. Anything else renders as plain text.
 */
export function Rich({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(INLINE)) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const [, label, href, bold] = match;
    if (bold !== undefined) {
      parts.push(<strong key={match.index}>{bold}</strong>);
    } else {
      const external = /^https?:/.test(href);
      parts.push(
        <a
          key={match.index}
          href={href}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {label}
        </a>,
      );
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <Fragment>{parts}</Fragment>;
}
