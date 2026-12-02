import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { projects } from '../data/projectsData.js';
import ScrollReveal from './ScrollReveal.jsx';
import './SelectedWork.css';

function ProjectAction({ href, children }) {
  if (!href) {
    return (
      <span aria-disabled="true" className="selected-work-action is-disabled" title="Project link coming soon">
        {children}
      </span>
    );
  }

  return (
    <a className="selected-work-action" href={href} rel="noreferrer" target="_blank">
      {children}
      <span aria-hidden="true">↗</span>
    </a>
  );
}

function ProjectPreview({ project }) {
  return (
    <div aria-hidden="true" className="selected-work-preview">
      <div className="work-browser">
        <div className="work-browser-bar">
          <span className="work-browser-dots"><i /><i /><i /></span>
          <span className="work-browser-address">{project.title.toLowerCase().replaceAll(' ', '')}.app</span>
          <span className="work-browser-menu">•••</span>
        </div>
        <div className="work-preview-ui">
          <aside className="work-preview-sidebar">
            <span className="work-preview-mark" />
            <i /><i /><i /><i />
            <span className="work-preview-avatar" />
          </aside>
          <div className="work-preview-content">
            <div className="work-preview-heading">
              <div><span /><b /><small /></div>
              <button type="button" tabIndex={-1}>+ New</button>
            </div>
            <div className="work-preview-stats">
              <div><small /><b /><span /></div>
              <div><small /><b /><span /></div>
              <div><small /><b /><span /></div>
            </div>
            <div className="work-preview-chart">
              <div className="work-preview-chart-heading"><b /><small /></div>
              <div className="work-preview-bars">
                {Array.from({ length: 12 }, (_, index) => <i key={index} />)}
              </div>
            </div>
            <div className="work-preview-rows"><i /><i /><i /></div>
          </div>
        </div>
      </div>
      <span className="work-preview-glow" />
    </div>
  );
}

function WorkCard({ project, index, scrollYProgress, onNavigate }) {
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const scale = useTransform(scrollYProgress, (progress) => {
    if (prefersReducedMotion || index === projects.length - 1) return 1;
    const start = (index + 1) / projects.length;
    const end = (index + 2) / projects.length;
    const progressThroughStack = Math.min(1, Math.max(0, (progress - start) / (end - start)));
    return 1 - progressThroughStack * 0.06;
  });
  const opacity = useTransform(scale, [0.94, 1], [0.72, 1]);
  const cardStyle = {
    '--project-bg': project.bg,
    '--project-text': project.textColor,
    '--project-accent': project.accentBg,
    '--project-accent-text': project.accentText,
    '--stack-top': `calc(8vh + ${index * 24}px)`,
    '--stack-top-mobile': `calc(7vh + ${index * 14}px)`,
    zIndex: index + 1,
    scale,
    opacity,
  };

  function handleCardClick(event) {
    if (event.target.closest('a, button, [role="button"]')) return;
    onNavigate(`/case-study/${project.slug}`);
  }

  function handleCardKeyDown(event) {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onNavigate(`/case-study/${project.slug}`);
    }
  }

  return (
    <motion.article
      aria-labelledby={`work-project-${project.id}`}
      className="selected-work-card"
      data-cursor="VIEW"
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
      tabIndex={0}
      aria-label={`Open ${project.title} case study`}
      ref={cardRef}
      style={cardStyle}
    >
      <div className="selected-work-details">
        <div className={`selected-work-status${project.isOngoing ? ' is-ongoing' : ''}`}>
          {project.isOngoing && <span aria-hidden="true" className="selected-work-status-dot" />}
          {project.status}
        </div>
        <p className="selected-work-index">{project.id} <span aria-hidden="true">/ 04</span></p>
        <h3 id={`work-project-${project.id}`}>{project.title}</h3>
        <p className="selected-work-description">{project.description}</p>
        <ul aria-label={`${project.title} technologies`} className="selected-work-tech">
          {project.tech.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <div className="selected-work-actions">
          <ProjectAction href={project.liveUrl}>Live Preview</ProjectAction>
          <ProjectAction href={project.sourceUrl}>Source Code</ProjectAction>
          <button className="selected-work-action selected-work-case-study" onClick={() => onNavigate(`/case-study/${project.slug}`)} type="button">
            Case Study <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
      <div
        aria-label={`Open the ${project.title} case study`}
        className="selected-work-preview-control"
        onClick={() => onNavigate(`/case-study/${project.slug}`)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onNavigate(`/case-study/${project.slug}`);
          }
        }}
        role="button"
        tabIndex={0}
      >
        <ProjectPreview project={project} />
      </div>
    </motion.article>
  );
}

function SelectedWork({ onNavigate }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section aria-labelledby="selected-work-heading" className="selected-work-section" id="work" ref={sectionRef}>
      <div className="selected-work-inner">
        <header className="selected-work-heading">
          <ScrollReveal><p className="selected-work-eyebrow"><span /> SELECTED WORK</p></ScrollReveal>
          <ScrollReveal className="scroll-reveal-mask" delay={0.1} yOffset={42}><h2 id="selected-work-heading">THINGS I’VE BUILT.</h2></ScrollReveal>
          <ScrollReveal delay={0.18}><p className="selected-work-intro">A few products, platforms, and ideas brought to life.</p></ScrollReveal>
        </header>
        <div className="selected-work-stack">
          {projects.map((project, index) => (
            <WorkCard
              index={index}
              key={project.id}
              project={project}
              scrollYProgress={scrollYProgress}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default SelectedWork;
