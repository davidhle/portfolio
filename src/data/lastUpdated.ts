import type { Lang } from '../i18n';

/**
 * When the case studies' content last changed, shown under "Selected Work".
 * Bump it (YYYY-MM-DD) whenever case study content changes.
 */
export const LAST_UPDATED = '2026-12-23';

// "23 December 2026" / "23.12.2026" / "23 de diciembre de 2026". UTC on both
// ends, so the prerendered page and the hydrated one agree whatever the
// visitor's time zone.
const FORMATS: Record<Lang, [locale: string, options: Intl.DateTimeFormatOptions]> = {
  en: ['en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }],
  de: ['de-DE', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' }],
  es: ['es', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }],
};

export function formatLastUpdated(lang: Lang) {
  const [locale, options] = FORMATS[lang];
  return new Intl.DateTimeFormat(locale, options).format(new Date(`${LAST_UPDATED}T00:00:00Z`));
}
