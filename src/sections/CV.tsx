import { GlassCard } from '../components/GlassCard';
import { SocialIcon } from '../components/SocialIcon';
import { contactLinks } from '../data/cv';
import { Rich, useT } from '../i18n';

export function CV() {
  const t = useT();
  return (
    <GlassCard as="section" id="cv" className="section cv">
      <h2>{t.cv.heading}</h2>

      <div className="cv__groups">
        {t.cv.groups.map((group) => (
          <div key={group.heading} className="cv__group">
            <h3 className="cv__heading">{group.heading}</h3>
            <ul className="cv__list">
              {group.entries.map((entry) => (
                <li key={`${entry.years}-${entry.title}`} className="cv__entry">
                  <p className="cv__title">
                    ({entry.years}) {entry.title}
                  </p>
                  <p className="cv__place">{entry.place}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="cv__group">
          <h3 className="cv__heading">{t.cv.languagesHeading}</h3>
          <ul className="cv__list cv__list--compact">
            {t.cv.languages.map((language) => (
              <li key={language} className="cv__entry">
                {language}
              </li>
            ))}
          </ul>
          {t.cv.workEligibility && <p className="cv__eligibility">{t.cv.workEligibility}</p>}
        </div>
      </div>

      <ul className="cv__links">
        {contactLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
              <SocialIcon name={link.icon} />
            </a>
          </li>
        ))}
      </ul>

      <p className="cv__credit">
        <Rich text={t.cv.credit} />
      </p>
    </GlassCard>
  );
}
