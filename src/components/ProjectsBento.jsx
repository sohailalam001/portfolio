import { featuredProject, secondaryProjects } from '../data/projects.js';
import ProjectCard from './ProjectCard.jsx';

function ProjectsBento() {
  const publishedSecondaryProjects = secondaryProjects.filter(
    (project) => project.status === 'published' && project.title,
  );

  return (
    <section aria-labelledby="work-heading" className="projects-section" id="work">
      <div className="section-heading">
        <p className="eyebrow">Selected work</p>
        <h2 id="work-heading">Built with care and a clear purpose.</h2>
      </div>
      <div className="projects-bento">
        <ProjectCard featured project={featuredProject} />
        {publishedSecondaryProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

export default ProjectsBento;
