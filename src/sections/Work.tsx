import { ProjectThumbnail } from '../components/ProjectThumbnail';
import { formatLastUpdated, LAST_UPDATED } from '../data/lastUpdated';
import { projects } from '../data/projects';
import { useLang, useT } from '../i18n';

// Not wrapped in a GlassCard: the project cards are the glass layer here,
// which avoids glass-on-glass and leaves room for 4 cards per row.
export function Work() {
  const t = useT();
  const lang = useLang();
  // The label stays on one line, quotes included („In Arbeit“)
  const [before, after = ''] = t.work.statusNote.split('{label}');
  const quoteOpen = before.slice(-1);
  const quoteClose = after.slice(0, 1);
  return (
    <section id="work" className="section">
      <h2>{t.work.heading}</h2>
      <p className="work__note text-panel">
        {/* Key to the cards' caution-tape ribbon */}
        <span className="work__note-swatch" aria-hidden="true" />
        <span>
          {before.slice(0, -1)}
          <span className="work__note-label">{quoteOpen + t.work.underConstruction + quoteClose}</span>
          {after.slice(1)} {t.work.lastUpdated}{' '}
          <time dateTime={LAST_UPDATED}>{formatLastUpdated(lang)}</time>.
        </span>
      </p>
      <div className="work__grid">
        {projects.map((project) => (
          <ProjectThumbnail key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
