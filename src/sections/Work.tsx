import { ProjectThumbnail } from '../components/ProjectThumbnail';
import { projects } from '../data/projects';
import { useT } from '../i18n';

// Not wrapped in a GlassCard: the project cards are the glass layer here,
// which avoids glass-on-glass and leaves room for 4 cards per row.
export function Work() {
  const t = useT();
  return (
    <section id="work" className="section">
      <h2>{t.work.heading}</h2>
      <div className="work__grid">
        {projects.map((project) => (
          <ProjectThumbnail key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
