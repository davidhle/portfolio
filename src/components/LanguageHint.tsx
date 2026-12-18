import { useEffect, useState } from 'react';
import { dictionaries, useLang } from '../i18n';
import { handleLinkClick, routePath, switchLanguage, translateRoute, useRoute } from '../router';
import './LanguageHint.css';

const DISMISSED_KEY = 'language-hint-dismissed';

// "Diese Seite gibt es auch auf Deutsch": a dismissible note on English pages
// for visitors whose browser prefers German. A suggestion only — the URL
// decides the language, nothing redirects. Client-only (decided after
// hydration), so the prerendered HTML never contains it.
export function LanguageHint() {
  const lang = useLang();
  const route = useRoute();
  const [show, setShow] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = localStorage.getItem(DISMISSED_KEY) === '1';
    } catch {
      // Storage unavailable: show it, dismissal lasts for this page view
    }
    const prefersGerman = (navigator.languages ?? [navigator.language]).some((l) => l?.toLowerCase().startsWith('de'));
    setShow(!dismissed && prefersGerman);
  }, []);

  if (!show || lang !== 'en') return null;

  const de = dictionaries.de.languageHint;
  const dismiss = () => {
    setShow(false);
    try {
      localStorage.setItem(DISMISSED_KEY, '1');
    } catch {
      // Not persisted; fine
    }
  };

  return (
    <aside className="language-hint" lang="de" aria-label={de.text}>
      <p>
        {de.text}{' '}
        <a
          href={routePath(translateRoute(route, 'de'))}
          hrefLang="de"
          onClick={(event) =>
            handleLinkClick(event, () => {
              dismiss();
              void switchLanguage('de');
            })
          }
        >
          {de.link}
        </a>
      </p>
      <button type="button" className="language-hint__close" onClick={dismiss} aria-label={de.dismiss} title={de.dismiss}>
        ×
      </button>
    </aside>
  );
}
