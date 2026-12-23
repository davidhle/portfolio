import type { CaseStudySummary } from '../content/case-studies/types';
import { useT } from '../i18n';

/** Fixed order, same in every case study and language */
const FIELDS = ['problem', 'role', 'methods', 'decisions', 'outcome'] as const;

/** Its heading's id, also its entry in the outline */
export const AT_A_GLANCE_ID = 'at-a-glance';

// The five-field summary at the top of every case study, from the MDX
// frontmatter's `summary`: a recruiter-sized version of the whole story.
export function AtAGlance({ summary }: { summary: CaseStudySummary }) {
  const t = useT();
  const labels = t.caseStudy.glance;
  return (
    <section className="glance" aria-labelledby={AT_A_GLANCE_ID}>
      <h2 id={AT_A_GLANCE_ID} className="glance__heading">
        {labels.heading}
      </h2>
      <dl className="glance__list">
        {FIELDS.map((field) => (
          <div key={field} className="glance__item">
            <dt>{labels[field]}</dt>
            <dd>{summary[field]}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
