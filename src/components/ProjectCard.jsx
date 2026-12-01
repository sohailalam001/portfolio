import { getSafeLinkProps } from '../utils/url.js';

function ProjectCard({ project, featured = false }) {
  if (!project || project.status !== 'published' || !project.title) {
    return null;
  }

  const liveLink = getSafeLinkProps(project.liveUrl);
  const sourceLink = getSafeLinkProps(project.sourceUrl);
  const cardClass = featured ? 'project-card project-card-featured' : 'project-card';

  return (
    <article aria-labelledby={`${project.id}-title`} className={cardClass}>
      <div className="project-card-content">
        <p className="eyebrow">{featured ? 'Featured project' : 'Selected project'}</p>
        <h3 id={`${project.id}-title`}>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>

        {project.highlights?.length > 0 && (
          <ul aria-label={`${project.title} engineering highlights`} className="project-highlights">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}

        {project.technologies?.length > 0 && (
          <ul aria-label={`${project.title} technologies`} className="technology-list">
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        )}

        <div className="project-links">
          {liveLink && (
            <a {...liveLink} className="text-link">
              Visit project <span aria-hidden="true">↗</span>
            </a>
          )}
          {sourceLink && (
            <a {...sourceLink} className="text-link">
              Source code <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>

      {featured && (
        <div aria-hidden="true" className="project-visual">
          <span className="project-visual-label">Project stack</span>
          <strong>DevSprint</strong>
          <span className="project-visual-stack">React <i /> Vite</span>
          <span className="project-visual-stack">Node.js <i /> Express</span>
          <span className="project-visual-stack">MongoDB Atlas</span>
        </div>
      )}
    </article>
  );
}

export default ProjectCard;
