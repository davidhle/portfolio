import { GlassCard } from '../components/GlassCard';
import { mdxComponents } from '../components/mdx';
import { Signature } from '../components/Signature';
import { CaseStudyIdContext, caseStudyAssetUrl } from '../content/case-studies/assets';
import { type CaseStudyModule, isUnderConstruction } from '../content/case-studies/types';
import { useT } from '../i18n';
import { pageTurnName } from '../router';
import { AtAGlance } from './AtAGlance';
import { CaseStudyPager } from './CaseStudyPager';
import './CaseStudy.css';

interface CaseStudyPageProps {
  id: string;
  study: CaseStudyModule;
  /** The outline is open beside the column (the column makes room for it); null = not yet decided, docked open from 1024px */
  outlineOpen: boolean | null;
}

// Template for every case study: header from the MDX frontmatter, body from
// the MDX content. The header shares a view-transition-name with the Work
// card it was opened from, so the card morphs into it.
// (The document title, lang and meta tags are set per route in src/head.ts.)
export function CaseStudyPage({ id, study, outlineOpen }: CaseStudyPageProps) {
  const t = useT();
  const { default: Content, frontmatter: meta } = study;
  const cover = meta.coverImage && caseStudyAssetUrl(id, meta.coverImage);
  const labels = t.caseStudy.details;

  const details = [
    [labels.collaborators, meta.collaborators?.join(', ')],
    [labels.supervisors, meta.supervisors?.join(', ')],
    [labels.affiliations, meta.affiliations],
    [labels.location, meta.location],
    [labels.period, meta.period],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]));

  return (
    <main className={`page case-study${outlineOpen !== false ? ' case-study--outline-open' : ''}`}>
      <div className="case-study__top">
        <Signature />
        <CaseStudyPager id={id} label={t.caseStudy.pagerLabel} />
      </div>

      <GlassCard
        as="header"
        id="top"
        className="case-study__header"
        style={{ viewTransitionName: pageTurnName(id) }}
      >
        {/* Same image (or placeholder art) as the Work card, so the morph reads as one object.
            Decorative: the title below names the project. */}
        {cover ? (
          <img className="case-study__cover case-study__cover--image" src={cover} alt="" decoding="async" />
        ) : (
          <div className="case-study__cover" aria-hidden="true" />
        )}
        {meta.tags && meta.tags.length > 0 && (
          <ul className="case-study__tags" aria-label={t.caseStudy.tagsLabel}>
            {meta.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
        <h1 className="case-study__title" lang={meta.titleLang}>
          {meta.title}
        </h1>
        {meta.subtitle && <p className="case-study__subtitle">{meta.subtitle}</p>}
        {details.length > 0 && (
          <dl className="case-study__details">
            {details.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
        {/* Same heads-up as the Work card's ribbon, for anyone landing here directly */}
        {isUnderConstruction(meta) && (
          <p className="case-study__status" role="note">
            <strong>{t.caseStudy.underConstructionTitle}</strong> — {t.caseStudy.underConstructionText}
          </p>
        )}
      </GlassCard>

      <GlassCard as="article" className="case-study__body">
        {meta.summary && <AtAGlance summary={meta.summary} />}
        <CaseStudyIdContext value={id}>
          <Content components={mdxComponents} />
        </CaseStudyIdContext>
      </GlassCard>

      <footer className="case-study__footer">
        <CaseStudyPager id={id} label={t.caseStudy.pagerLabelEnd} />
      </footer>
    </main>
  );
}
