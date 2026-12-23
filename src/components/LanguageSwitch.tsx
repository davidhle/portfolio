import { caseStudyLang } from '../content/case-studies';
import { LANG_NAMES, LANGS, useLang, useT } from '../i18n';
import { handleLinkClick, routePath, switchLanguage, translateRoute, useRoute } from '../router';
import './LanguageSwitch.css';

// EN | DE | ES segmented control (enabled languages only, src/i18n/locales.ts), beside the theme toggle. Each option is a real
// link to the same page in that language (crawlable, works without JS,
// opens in a new tab on a modified click); a plain click switches in place
// and keeps the reading position.
export function LanguageSwitch() {
  const t = useT();
  const lang = useLang();
  const route = useRoute();

  return (
    <nav className="language-switch" aria-label={t.controls.languageLabel}>
      {LANGS.map((option) => {
        const target = translateRoute(route, option);
        // A case study without this language yet would only show English: don't offer it
        const available = target.name === 'home' || caseStudyLang(target.id, option) === option;
        if (!available && option !== lang) return null;
        return (
          <a
            key={option}
            href={routePath(target)}
            hrefLang={option}
            lang={option}
            className="language-switch__option"
            aria-current={option === lang ? 'page' : undefined}
            title={LANG_NAMES[option]}
            onClick={(event) => handleLinkClick(event, () => void switchLanguage(option))}
          >
            <span aria-hidden="true">{option.toUpperCase()}</span>
            <span className="visually-hidden">{LANG_NAMES[option]}</span>
          </a>
        );
      })}
    </nav>
  );
}
