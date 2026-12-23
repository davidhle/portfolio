import { useEffect, useState } from 'react';
import { DEFAULT_LANG, dictionaries, LANGS, useLang, type Lang } from '../i18n';
import { handleLinkClick, routePath, switchLanguage, translateRoute, useRoute } from '../router';
import './LanguageHint.css';

const DISMISSED_KEY = 'language-hint-dismissed';

/** The first of the visitor's browser languages the site has (enabled), other than English */
function preferredOtherLang(): Lang | undefined {
  for (const tag of navigator.languages ?? [navigator.language]) {
    const match = LANGS.find((lang) => lang !== DEFAULT_LANG && tag?.toLowerCase().startsWith(lang));
    if (match) return match;
  }
  return undefined;
}

// "Diese Seite gibt es auch auf Deutsch" / "Esta página también está en
// español": a dismissible note on English pages for visitors whose browser
// prefers another site language, written in that language. A suggestion
// only — the URL decides the language, nothing redirects. Client-only
// (decided after hydration), so the prerendered HTML never contains it.
export function LanguageHint() {
  const lang = useLang();
  const route = useRoute();
  const [target, setTarget] = useState<Lang | undefined>();

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = localStorage.getItem(DISMISSED_KEY) === '1';
    } catch {
      // Storage unavailable: show it, dismissal lasts for this page view
    }
    if (!dismissed) setTarget(preferredOtherLang());
  }, []);

  if (!target || lang !== DEFAULT_LANG) return null;

  const hint = dictionaries[target].languageHint;
  const dismiss = () => {
    setTarget(undefined);
    try {
      localStorage.setItem(DISMISSED_KEY, '1');
    } catch {
      // Not persisted; fine
    }
  };

  return (
    <aside className="language-hint" lang={target} aria-label={hint.text}>
      <p>
        {hint.text}{' '}
        <a
          href={routePath(translateRoute(route, target))}
          hrefLang={target}
          onClick={(event) =>
            handleLinkClick(event, () => {
              dismiss();
              void switchLanguage(target);
            })
          }
        >
          {hint.link}
        </a>
      </p>
      <button type="button" className="language-hint__close" onClick={dismiss} aria-label={hint.dismiss} title={hint.dismiss}>
        ×
      </button>
    </aside>
  );
}
