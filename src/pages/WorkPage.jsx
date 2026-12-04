import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { projects } from '../data/projectsData.js';
import PageIntro from './PageIntro.jsx';
import './DedicatedPage.css';
import './WorkPage.css';
import ScrollReveal from '../components/ScrollReveal.jsx';

const filters = ['All', 'Full-Stack', 'Frontend & UI', 'Backend'];
const categoriesBySlug = {
  'dev-sprint': ['Full-Stack', 'Frontend & UI', 'Backend'],
  'pulse-pay': ['Frontend & UI', 'Backend'],
  'cartflow-ai': ['Full-Stack', 'Frontend & UI', 'Backend'],
  'synapse-docs': ['Full-Stack', 'Frontend & UI', 'Backend'],
};

function slidesForProject(project) {
  const slides = [];
  if (project.image) slides.push({ type: 'image', title: 'Live product interface', body: project.imageAlt });
  slides.push({ type: 'story', title: 'Product direction', body: project.overview });
  slides.push({ type: 'story', title: 'Engineering approach', body: project.caseStudy.architecture });
  if (project.caseStudy.highlights?.length) {
    slides.push({ type: 'highlights', title: 'Key decisions', items: project.caseStudy.highlights });
  }
  return slides;
}

function ProjectGallery({ project }) {
  const slides = useMemo(() => slidesForProject(project), [project]);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const slide = slides[activeIndex];
  const offset = (step) => setActiveIndex((index) => (index + step + slides.length) % slides.length);

  return (
    <div aria-label={`${project.title} project gallery`} className="archive-gallery" role="region" aria-roledescription="carousel">
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          animate={{ opacity: 1, x: 0 }}
          className={`archive-gallery-slide is-${slide.type}`}
          exit={{ opacity: 0, x: prefersReducedMotion ? 0 : -14 }}
          initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 14 }}
          key={`${project.id}-${activeIndex}`}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
        >
          {slide.type === 'image' ? (
            <img alt={project.imageAlt} loading="lazy" src={project.image} />
          ) : (
            <div className="archive-gallery-copy">
              <span>{slide.type === 'highlights' ? 'ENGINEERING NOTES' : project.image ? 'CASE STUDY' : 'PROJECT BRIEF — CONCEPT, NOT A LIVE PRODUCT'}</span>
              <h3>{slide.title}</h3>
              {slide.body && <p>{slide.body}</p>}
              {slide.items && <ul>{slide.items.map((item) => <li key={item}>{item}</li>)}</ul>}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
      <div className="archive-gallery-controls">
        <span aria-live="polite">{String(activeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
        <div>
          <button aria-label={`Previous ${project.title} gallery item`} onClick={() => offset(-1)} type="button">←</button>
          <button aria-label={`Next ${project.title} gallery item`} onClick={() => offset(1)} type="button">→</button>
        </div>
      </div>
    </div>
  );
}

function ProjectArchiveCard({ project, index }) {
  const categories = categoriesBySlug[project.slug] || [];

  return (
    <motion.article className="archive-project-card" layout key={project.id} style={{ '--archive-accent': project.accentBg || project.bg, '--archive-ink': project.textColor }}>
      <div className="archive-project-copy">
        <p className="archive-project-index">{String(index + 1).padStart(2, '0')} / {project.status}</p>
        <h2>{project.title}</h2>
        <p className="archive-project-description">{project.overview || project.description}</p>
        <div className="archive-project-categories" aria-label="Project categories">
          {categories.map((category) => <span key={category}>{category}</span>)}
        </div>
        <ul aria-label={`${project.title} technologies`} className="archive-tech-list">
          {project.tech.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <div className="archive-project-actions">
          <Link className="archive-action-primary" to={`/case-study/${project.slug}`}>Read Full Case Study <span aria-hidden="true">↗</span></Link>
          {project.liveUrl ? (
            <a className="archive-action-secondary" href={project.liveUrl} rel="noopener noreferrer" target="_blank">Live Preview <span aria-hidden="true">↗</span></a>
          ) : (
            <span className="archive-action-unavailable" title="This entry is a project brief; no live product is published.">Live Preview unavailable</span>
          )}
        </div>
      </div>
      <ProjectGallery project={project} />
    </motion.article>
  );
}

function WorkPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const visibleProjects = projects.filter((project) => activeFilter === 'All' || categoriesBySlug[project.slug]?.includes(activeFilter));
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <PageIntro
        description="A working archive of shipped products and clearly labeled project briefs. I build scalable full-stack web applications by connecting thoughtful interfaces, dependable APIs, and maintainable data systems."
        eyebrow="PORTFOLIO ARCHIVE"
        title="CRAFTED PRODUCTS & SYSTEMS."
      />
      <section aria-label="Project archive" className="work-archive-section">
        <ScrollReveal>
        <div className="work-archive-toolbar">
          <div aria-label="Filter projects by discipline" className="work-archive-filters" role="group">
            {filters.map((filter) => (
              <button aria-pressed={activeFilter === filter} className={activeFilter === filter ? 'is-active' : ''} key={filter} onClick={() => setActiveFilter(filter)} type="button">
                {activeFilter === filter && <motion.span aria-hidden="true" className="work-filter-indicator" layoutId="work-filter-indicator" transition={{ duration: prefersReducedMotion ? 0 : 0.28 }} />}
                <span>{filter}</span>
              </button>
            ))}
          </div>
          <p>{String(visibleProjects.length).padStart(2, '0')} PROJECTS / BRIEFS</p>
        </div>
        </ScrollReveal>
        <motion.div className="work-archive-list" layout>
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => <ScrollReveal key={project.id} delay={projects.indexOf(project) * 0.07}><ProjectArchiveCard index={projects.indexOf(project)} project={project} /></ScrollReveal>)}
          </AnimatePresence>
        </motion.div>
      </section>
    </>
  );
}

export default WorkPage;
